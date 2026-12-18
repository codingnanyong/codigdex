import type { PackagedQuizQuestion } from "@codigdex/quiz-content";
import { normalizedCopy } from "./quizAuditMetrics";

const stopWords = new Set(
  "a an the is are was were be been to of in on at for from with and or this that what which how why should can does do".split(" ")
);

function skeleton(value: string) {
  return normalizedCopy(value).toLowerCase().replace(/\d+(?:[.,]\d+)*/g, "#");
}

function words(value: string) {
  return new Set(
    (skeleton(value).match(/[a-z][a-z0-9_-]*|#/g) ?? []).filter(word => !stopWords.has(word))
  );
}

function dice(left: ReadonlySet<string>, right: ReadonlySet<string>) {
  if (!left.size || !right.size) return 0;
  const common = [...left].filter(word => right.has(word)).length;
  return (2 * common) / (left.size + right.size);
}

function answer(question: PackagedQuizQuestion) {
  return question.type === "freeText"
    ? question.acceptedAnswers.join(" ")
    : question.choices[question.answerIndex].en;
}

/** Lexical screening only. A shared concept can legitimately require different reasoning. */
export function similarQuizCandidates(
  questions: readonly { level: number; question: PackagedQuizQuestion }[]
) {
  const indexed = questions.map(item => ({
    ...item,
    skeleton: skeleton(item.question.prompt.en),
    words: words(item.question.prompt.en),
    answer: words(answer(item.question)),
  }));
  const candidates = [];
  for (const [index, left] of indexed.entries()) {
    for (const right of indexed.slice(index + 1)) {
      // Exact repeats have a separate bilingual check; keep this list for near copies.
      if (normalizedCopy(left.question.prompt.en) === normalizedCopy(right.question.prompt.en)) continue;
      const numericTemplate = left.skeleton === right.skeleton;
      const promptSimilarity = dice(left.words, right.words);
      const answerSimilarity = dice(left.answer, right.answer);
      if (!numericTemplate && (Math.min(left.words.size, right.words.size) < 8
        || promptSimilarity < 0.72 || answerSimilarity < 0.65)) continue;
      candidates.push({
        first: left.question.id, firstLevel: left.level,
        second: right.question.id, secondLevel: right.level,
        reason: numericTemplate ? "numeric-template" : "similar-prompt-and-answer",
        promptSimilarity: Number(promptSimilarity.toFixed(3)),
        answerSimilarity: Number(answerSimilarity.toFixed(3)),
      });
    }
  }
  return candidates;
}
