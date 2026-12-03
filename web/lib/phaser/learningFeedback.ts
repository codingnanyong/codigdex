import type Phaser from "phaser";
import { DIFFICULTIES, UNDERSTANDING, feedbackStore, type LearningFeedback } from "../learning/feedback";
import { sceneLocale } from "./i18n";
import { pauseForOpenSourceNotes } from "./openSourceNotes";

export function learningFeedbackLabel(scene: Phaser.Scene) {
  return sceneLocale(scene) === "ko" ? "선택형 학습 피드백" : "OPTIONAL LEARNING FEEDBACK";
}
/** Open only from an explicit result/lesson action, never from a completion event. */
export function showLearningFeedback(scene: Phaser.Scene) {
  if (document.querySelector(".learning-feedback-dialog")) return;
  const ko = sceneLocale(scene) === "ko", store = feedbackStore();
  const dialog = document.createElement("dialog");
  dialog.className = "source-dialog learning-feedback-dialog";
  dialog.setAttribute("aria-labelledby", "learning-feedback-title");
  dialog.addEventListener("keydown", event => event.stopPropagation());
  const add = <K extends keyof HTMLElementTagNameMap>(tag: K, copy = "", parent: HTMLElement = dialog) => {
    const node = document.createElement(tag); node.textContent = copy; parent.append(node); return node;
  };
  const button = (copy: string, action: () => void, parent: HTMLElement = dialog) => {
    const node = add("button", copy, parent); node.type = "button"; node.onclick = action; return node;
  };
  const focus = document.activeElement instanceof HTMLElement ? document.activeElement : scene.game.canvas;
  const resume = pauseForOpenSourceNotes(scene.game);
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true; dialog.close(); dialog.remove(); resume();
    scene.events.off("shutdown", close); scene.game.events.off("destroy", close);
    if (focus.isConnected) focus.focus({ preventScroll: true });
  };
  scene.events.once("shutdown", close); scene.game.events.once("destroy", close);
  dialog.addEventListener("cancel", event => { event.preventDefault(); close(); });
  dialog.addEventListener("close", close);
  const heading = add("div"); heading.className = "source-heading";
  add("h2", ko ? "배포 항구 학습 피드백" : "Release Harbor learning feedback", heading).id = "learning-feedback-title";
  const dismiss = button("×", close, heading); dismiss.setAttribute("aria-label", ko ? "피드백 닫기" : "Close feedback");
  add("p", ko ? "선택 사항입니다. 응답은 이 브라우저에만 저장되며 외부로 전송되지 않습니다. 원하면 내 응답을 파일로 내보낼 수 있습니다. 포획·승급·게임 진행에는 영향을 주지 않습니다."
    : "Optional. Your response stays in this browser and is not sent anywhere. You can export it yourself. Feedback does not affect captures, promotions or game progress.");
  const form = add("form"); form.className = "learning-feedback-form";
  const initial = store.snapshot().response;
  const choices = (name: keyof LearningFeedback, title: string, values: readonly string[], labels: readonly string[]) => {
    const group = add("fieldset", "", form); add("legend", title, group);
    values.forEach((value, index) => {
      const label = add("label", "", group), input = add("input", "", label);
      input.type = "radio"; input.name = name; input.value = value; input.required = true; input.checked = initial?.[name] === value;
      label.append(document.createTextNode(labels[index]));
    });
  };
  choices("difficulty", ko ? "학습 난이도" : "Learning difficulty", DIFFICULTIES, ko ? ["쉬움", "적절", "어려움"] : ["Easy", "About right", "Hard"]);
  choices("understanding", ko ? "설명 이해도" : "Explanation clarity", UNDERSTANDING, ko ? ["이해됨", "일부 어려움", "이해 어려움"] : ["Clear", "Partly clear", "Hard to understand"]);
  const status = add("p"); status.setAttribute("role", "status");
  const actions = add("div", "", form); actions.className = "learning-feedback-actions";
  const save = add("button", ko ? "응답 저장" : "Save response", actions); save.type = "submit";
  const exportButton = button(ko ? "내 응답 파일로 내보내기" : "Export my response", () => {
    const value = store.export(); if (!value) return;
    const url = URL.createObjectURL(new Blob([value], { type: "application/json" }));
    const link = add("a"); link.href = url; link.download = "codigdex-release-harbor-feedback.json";
    link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, actions);
  const retry = button(ko ? "저장 다시 시도" : "Retry saving", () => { store.retry(); update(); }, actions);
  const confirmation = add("div"); confirmation.hidden = true; confirmation.className = "learning-feedback-actions";
  add("span", ko ? "이 브라우저의 피드백 응답을 삭제할까요?" : "Delete the feedback response in this browser?", confirmation);
  button(ko ? "삭제 확인" : "Confirm deletion", () => {
    store.clear(); form.querySelectorAll<HTMLInputElement>("input").forEach(input => { input.checked = false; });
    confirmation.hidden = true; update(ko ? "응답을 삭제했습니다." : "Response deleted.");
  }, confirmation);
  button(ko ? "취소" : "Cancel", () => { confirmation.hidden = true; }, confirmation);
  const remove = button(ko ? "내 응답 삭제" : "Delete my response", () => { confirmation.hidden = false; });
  button(ko ? "건너뛰기 / 닫기" : "Skip / close", close);
  const update = (notice?: string) => {
    const { response, persistence } = store.snapshot();
    const data = new FormData(form);
    save.disabled = !data.get("difficulty") || !data.get("understanding") || persistence === "damaged";
    exportButton.disabled = !response; remove.disabled = !response && persistence !== "damaged";
    retry.hidden = persistence !== "session";
    status.textContent = persistence === "damaged"
      ? (ko ? "기존 피드백을 읽지 못했습니다. 원본을 보존합니다. 명시적으로 삭제한 뒤 새 응답을 저장할 수 있습니다." : "Existing feedback could not be read. The original is preserved. Explicitly delete it before saving a new response.")
      : persistence === "session" ? (ko ? "저장하지 못했습니다. 변경 내용은 현재 세션에만 남습니다. 삭제한 응답이 새로고침 후 돌아올 수 있습니다. 게임 진행은 계속할 수 있습니다." : "Could not save. Changes remain in this session; deleted responses may return after reload. Game progress can continue.")
      : notice ?? (response ? (ko ? "저장된 내 응답입니다. 선택을 바꿔 다시 저장할 수 있습니다." : "Your saved response. Change your selections to update it.") : (ko ? "두 항목을 선택하거나 응답 없이 닫으세요." : "Select both options or close without responding."));
  };
  form.addEventListener("change", () => update());
  form.addEventListener("submit", event => {
    event.preventDefault(); const data = new FormData(form);
    store.save({ difficulty: data.get("difficulty"), understanding: data.get("understanding") } as LearningFeedback);
    update(ko ? "응답을 이 브라우저에 저장했습니다." : "Response saved in this browser.");
  });
  update();
  (scene.game.canvas.closest(".game-shell") ?? scene.game.canvas.parentElement!).append(dialog);
  dialog.showModal(); dismiss.focus();
}
