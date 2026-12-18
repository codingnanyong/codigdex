import { evolutionIdentity } from "@codigdex/game-content/domain/secondaryEvolutionIds";
import { openSourceIdentity } from "@codigdex/game-content/domain/openSourceEvolutionIds";
import type { PackagedQuizQuestion, QuizPackDescriptor } from "@codigdex/quiz-content";

export function quizSeries(descriptor: QuizPackDescriptor) {
  const openSource = openSourceIdentity(descriptor.stageId);
  if (openSource) return `open-source:${openSource.toolId}`;
  return descriptor.chapterId;
}

export function quizScope(descriptor: QuizPackDescriptor) {
  if (openSourceIdentity(descriptor.stageId)) return "open-source";
  if (evolutionIdentity(descriptor.stageId)) return "secondary";
  if (descriptor.chapterId.startsWith("career:")) return "primary";
  if (descriptor.chapterId.startsWith("mastery:")) return "tertiary";
  return "common";
}

export const normalizedCopy = (copy: string) => copy.normalize("NFC").replace(/\s+/gu, " ").trim();

export function promptSet(questions: readonly PackagedQuizQuestion[], locale: "ko" | "en") {
  return new Set(questions.map(question => normalizedCopy(question.prompt[locale])));
}

export function overlap(previous: ReadonlySet<string>, current: ReadonlySet<string>) {
  return [...previous].filter(prompt => current.has(prompt)).length;
}
