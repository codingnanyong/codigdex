import { battleReadout } from "./readout";
import { gameViewport } from "../gameViewport";
import type Phaser from "phaser";
import type { BattleState } from "@codigdex/game-core/domain/dex/battle";
import type { QuizAnswer } from "@codigdex/game-core/domain/dex/quiz";
import { localize, type Locale } from "@codigdex/game-core/i18n/locale";

/** Native browser controls keep IME composition, keyboard access and text selection intact. */
export class MixedControls {
  private readonly root = document.createElement("section");
  private composing = false;

  constructor(scene: Phaser.Scene, private readonly reference?: string) {
    this.root.className = "battle-controls";
    this.root.setAttribute("aria-label", "Quiz / 퀴즈");
    const canvas = scene.game.canvas;
    const parent = canvas.parentElement!;
    parent.append(this.root);
    this.root.style.position = "absolute";
    this.root.style.transformOrigin = "top left";
    const position = () => {
      const bounds = canvas.getBoundingClientRect();
      const container = parent.getBoundingClientRect();
      const { zoom: scale, x, y } = gameViewport(bounds.width, bounds.height);
      this.root.style.left = `${bounds.left - container.left + x + 50 * scale}px`;
      this.root.style.top = `${bounds.top - container.top + y + 215 * scale}px`;
      this.root.style.transform = `scale(${scale})`;
    };
    position();
    const observer = new ResizeObserver(position);
    observer.observe(canvas);
    scene.scale.on("resize", position);
    // Phaser keyboard capture would otherwise consume space/arrows inside TextInput.
    const keyboard = scene.input.keyboard;
    const previous = keyboard?.enabled;
    if (keyboard) keyboard.enabled = false;
    scene.events.once("shutdown", () => {
      observer.disconnect();
      scene.scale.off("resize", position);
      this.root.remove();
      if (keyboard && previous !== undefined) keyboard.enabled = previous;
    });
  }

  show(battle: BattleState, locale: Locale, handlers: { answer(index: number, answer: QuizAnswer): void; hint(index: number): void; next(): void }, feedback?: BattleState) {
    const ko = locale === "ko";
    const question = battle.questions[battle.questionIndex];
    const draft = this.root.querySelector("input")?.value ?? "";
    this.root.replaceChildren();
    this.composing = false;
    const body = document.createElement("div");
    body.className = "battle-body";
    if (feedback) {
      body.tabIndex = 0;
      body.setAttribute("role", "region");
      body.setAttribute("aria-label", ko ? "문제와 해설" : "Question and explanation");
    }
    const actions = document.createElement("div");
    actions.className = "battle-feedback-actions";
    this.root.append(body, actions);
    const progress = document.createElement("p");
    progress.className = "battle-progress";
    const current = feedback ?? battle;
    const readout = battleReadout(current, locale, battle.questionIndex + 1);
    this.root.dataset.battleStatus = current.status;
    // Feedback still refers to the question that was just answered.
    progress.textContent = readout.progress;
    const threshold = document.createElement("p");
    threshold.className = "battle-threshold";
    threshold.textContent = readout.threshold;
    const prompt = document.createElement("p");
    prompt.className = "battle-prompt";
    prompt.textContent = localize(question.prompt, locale);
    body.append(progress, threshold, prompt);
    if (question.required) {
      const criterion = document.createElement("p");
      criterion.className = "battle-hint";
      criterion.textContent = ko ? "필수 설계 판단 · 틀리면 프로젝트를 다시 검증합니다." : "REQUIRED DESIGN CHECK · A wrong answer requires project verification again.";
      body.append(criterion);
    }
    for (const hint of (question.hints ?? []).slice(0, feedback ? feedback.attempts.at(-1)!.hintsUsed : battle.hintsUsed)) {
      const line = document.createElement("p");
      line.className = "battle-hint";
      line.textContent = localize(hint, locale);
      body.append(line);
    }
    const button = (label: string, action: () => void) => {
      const element = document.createElement("button");
      element.type = "button";
      element.textContent = label;
      element.addEventListener("click", action);
      return element;
    };
    if (feedback) {
      const attempt = feedback.attempts.at(-1)!;
      const line = document.createElement("div");
      line.className = "battle-feedback";
      line.setAttribute("role", "status");
      const answer = question.type === "freeText" ? question.acceptedAnswers[0] : localize(question.choices[question.answerIndex], locale);
      line.textContent = `${attempt.correct ? (ko ? "정답!" : "Correct!") : (ko ? "오답" : "Incorrect")} · ${ko ? "정답" : "Answer"}: ${answer}\n${question.explanation ? localize(question.explanation, locale) : ""}\n${ko ? "공격 위력" : "Attack strength"}: ${attempt.damage}`;
      const next = button(feedback.status === "active" ? (ko ? "다음 문제" : "NEXT QUESTION") : (ko ? "결과 확인" : "SHOW RESULT"), handlers.next);
      body.append(line);
      const questionReference = "tags" in question && Array.isArray(question.tags)
        ? question.tags.find((tag: unknown): tag is string => typeof tag === "string"
          && tag.startsWith("reference:https://"))?.slice("reference:".length) : undefined;
      const source = questionReference ?? this.reference;
      if (source) {
        const reference = document.createElement("a");
        reference.className = "battle-reference";
        reference.textContent = ko ? "해설의 공식 근거 ↗" : "EXPLANATION REFERENCE ↗";
        reference.href = source; reference.target = "_blank"; reference.rel = "noopener noreferrer";
        actions.append(reference);
      }
      if (attempt.hintsUsed) {
        const hintEffect = document.createElement("p");
        hintEffect.className = "battle-hint";
        hintEffect.textContent = ko ? "힌트는 공격 위력만 낮춥니다. 필요한 정답 수는 같습니다." : "Hints reduce attack strength; the correct-answer target stays the same.";
        body.append(hintEffect);
      }
      actions.append(next);
      next.focus({ preventScroll: true });
      return;
    }
    if (question.type === "freeText") {
      const form = document.createElement("form");
      form.className = "battle-answer-form";
      const input = document.createElement("input");
      input.type = "text";
      input.value = draft;
      input.autocomplete = "off";
      input.spellcheck = false;
      input.autocapitalize = "off";
      input.setAttribute("aria-label", ko ? "단답 답안" : "Short answer");
      input.placeholder = ko ? "명령어 또는 키워드를 입력하세요" : "Type a command or keyword";
      const submit = document.createElement("button");
      submit.type = "submit";
      submit.textContent = ko ? "제출" : "SUBMIT";
      submit.disabled = !input.value.trim();
      input.addEventListener("input", () => { submit.disabled = !input.value.trim() || this.composing; });
      input.addEventListener("compositionstart", () => { this.composing = true; submit.disabled = true; });
      input.addEventListener("compositionend", () => { this.composing = false; submit.disabled = !input.value.trim(); });
      input.addEventListener("keydown", (event) => { if (event.key === "Enter" && (event.isComposing || this.composing || event.keyCode === 229)) event.preventDefault(); });
      form.addEventListener("submit", (event) => { event.preventDefault(); if (!this.composing && input.value.trim()) handlers.answer(battle.questionIndex, input.value); });
      form.append(input, submit);
      body.append(form);
    } else {
      const choices = document.createElement("div");
      choices.className = "battle-choices";
      question.choices.forEach((choice, index) => choices.append(button(`${String.fromCharCode(65 + index)}. ${localize(choice, locale)}`, () => handlers.answer(battle.questionIndex, index))));
      body.append(choices);
    }
    if ((question.hints?.length ?? 0) > 0) {
      const hint = button(`${ko ? "힌트" : "HINT"} ${battle.hintsUsed}/${Math.min(2, question.hints!.length)} · ${ko ? "공격 위력" : "Attack"} ${[100, 75, 50][battle.hintsUsed]}`, () => handlers.hint(battle.questionIndex));
      hint.disabled = battle.hintsUsed >= Math.min(2, question.hints!.length);
      body.append(hint);
    }
  }
}
