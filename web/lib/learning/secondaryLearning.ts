import { evolutionIdentity } from "@codigdex/game-content/domain/secondaryEvolutionIds";
import type { CapturedCard, MonsterDefinition } from "@codigdex/game-core/domain/chapters/types";
import { validateQuizPack, type QuizPack } from "@codigdex/quiz-content";
import { releaseHarborLesson } from "./lessons/releaseHarbor";
import type { LearningLesson } from "./lessons/types";
import { SIGNAL_LIGHTHOUSE_LESSONS } from "./signalLighthouse";

export function secondaryLesson(stageId: string): LearningLesson | undefined {
  const identity = evolutionIdentity(stageId);
  return identity?.coreId === "platform-signal-owl"
    ? SIGNAL_LIGHTHOUSE_LESSONS[identity.level - 1]
    : releaseHarborLesson(stageId);
}

/** Separately versioned Web learning packs leave shared/mobile packs unchanged. */
export function webBattleQuizPack(base: QuizPack): QuizPack {
  // Level-specific shared packs now serve every client, including Mobile.
  if (base.descriptor.version >= 2) return base;
  const lesson = secondaryLesson(base.descriptor.stageId);
  if (!lesson) return base;
  const signal = evolutionIdentity(base.descriptor.stageId)?.coreId === "platform-signal-owl";
  const revision = signal ? 2 : 1;
  const id = base.descriptor.id.replace(/\.v\d+$/, `.web-learning.v${revision}`);
  const questions = lesson.questions.map((question, index) => {
    if (question.type === "freeText") throw new Error("Secondary learning uses authored choices");
    const shift = index % question.choices.length;
    return {
      ...question, id: `${id}.q${index + 1}`,
      choices: [...question.choices.slice(shift), ...question.choices.slice(0, shift)],
      answerIndex: (question.answerIndex - shift + question.choices.length) % question.choices.length,
      difficulty: base.descriptor.difficulty,
      tags: [base.descriptor.chapterId, base.descriptor.stageId, "web-learning",
        `level-${base.descriptor.difficulty}`,
        ...(question.reference ? [`reference:${question.reference}`] : []),
        ...(question.scenario ? [`scenario:${question.scenario}`, `concept:${question.concept}`, `task:${question.task}`] : [])],
    };
  });
  const pack = {
    descriptor: { ...base.descriptor, id, version: revision, questionCount: questions.length },
    questions,
  };
  const issues = validateQuizPack(pack);
  if (issues.length) throw new Error(issues.join("; "));
  return pack;
}

export function webLearningMonster(monster: MonsterDefinition): MonsterDefinition {
  const lesson = secondaryLesson(monster.id);
  return lesson ? { ...monster, briefing: lesson.goal, preBattleLine: lesson.goal,
    classification: lesson.goal, description: lesson.explanation,
    snippet: { ko: lesson.example, en: lesson.example } } : monster;
}

/** Render the latest lesson without rewriting an earned card's stored bytes. */
export function webLearningCard(card: CapturedCard): CapturedCard {
  const lesson = secondaryLesson(card.id);
  return lesson ? { ...card, classification: lesson.goal, description: lesson.explanation,
    snippet: { ko: lesson.example, en: lesson.example } } : card;
}
