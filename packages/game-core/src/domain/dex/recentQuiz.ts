import type { QuizQuestion } from "../chapters/types";
import { drawMixedQuizQuestions } from "./quiz";

/** Pack ids and shuffled choices do not make an identical prompt a new question. */
export function quizExposureKey(question: QuizQuestion): string {
  return JSON.stringify([question.prompt.ko, question.prompt.en]
    .map(text => text.normalize("NFC").replace(/\s+/gu, " ").trim()));
}

/** Preserve valid authored pools' first draw, input mix and mandatory checks;
 * collapse invalid duplicate keys and prefer older exposures on subsequent draws. */
export function drawRecentQuizQuestions<Q extends QuizQuestion>(
  pool: readonly Q[],
  count: number,
  recent: readonly (readonly string[])[],
  rng: () => number = Math.random,
  keyOf: (question: Q) => string = quizExposureKey,
): Q[] {
  const unique = new Map<string, Q>();
  for (const question of pool) {
    const key = keyOf(question);
    if (!unique.has(key) || question.required) unique.set(key, question);
  }
  const candidatesPool = [...unique.values()];
  const baseline = drawMixedQuizQuestions(candidatesPool, count, rng);
  if (!recent.some(round => round.length)) return baseline;
  const scores = new Map<string, number>();
  recent.slice(-2).forEach((round, index) => {
    for (const key of round) scores.set(key, index + 1);
  });
  // History from another topic must not perturb an otherwise first-time draw.
  if (!candidatesPool.some(question => scores.has(keyOf(question)))) return baseline;
  const used = new Set(baseline.filter(q => q.required).map(keyOf));
  return baseline.map(question => {
    if (question.required) return question;
    const candidates = candidatesPool.filter(candidate => !candidate.required
      && (candidate.type === "freeText") === (question.type === "freeText")
      && !used.has(keyOf(candidate)));
    if (!candidates.length) return question;
    const oldest = Math.min(...candidates.map(q => scores.get(keyOf(q)) ?? 0));
    const eligible = candidates.filter(q => (scores.get(keyOf(q)) ?? 0) === oldest);
    const selected = eligible[Math.min(eligible.length - 1, Math.floor(rng() * eligible.length))];
    used.add(keyOf(selected));
    // Reuse the existing grader-safe choice shuffling rather than mutate the pool.
    return drawMixedQuizQuestions([selected], 1, rng)[0];
  });
}
