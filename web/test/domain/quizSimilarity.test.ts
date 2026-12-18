import { expect, it } from "vitest";
import type { PackagedQuizQuestion } from "@codigdex/quiz-content";
import { similarQuizCandidates } from "@/lib/learning/quizSimilarity";

function item(id: string, prompt: string, answer: string, level = 4) {
  return { level, question: {
    id, type: "multipleChoice", prompt: { ko: prompt, en: prompt },
    choices: [{ ko: answer, en: answer }], answerIndex: 0, difficulty: 4, tags: [],
  } satisfies PackagedQuizQuestion };
}

it("flags number-only scenario rewrites even when their answers differ", () => {
  const result = similarQuizCandidates([
    item("a", "A queue has 200 jobs and drains at 10 jobs/s. When is it empty?", "20 seconds"),
    item("b", "A queue has 400 jobs and drains at 10 jobs/s. When is it empty?", "40 seconds", 5),
  ]);
  expect(result).toHaveLength(1);
  expect(result[0].reason).toBe("numeric-template");
  expect(result[0].secondLevel).toBe(5);
});

it("screens reworded prompts with overlapping answers without conflating a shared concept", () => {
  const result = similarQuizCandidates([
    item("a", "How should a stable unique task identifier preserve row draft ownership after reorder?", "Use stable task IDs"),
    item("b", "Which stable unique task identifier should preserve draft row ownership after reorder?", "Use stable task IDs", 5),
    item("c", "A temporary ID changes after save. How can UI identity survive that transition?", "Use a lifetime UI key", 5),
  ]);
  expect(result.map(pair => [pair.first, pair.second])).toEqual([["a", "b"]]);
});

it("leaves exact copies to the exact-repeat audit and does not treat a short answer as proof", () => {
  expect(similarQuizCandidates([
    item("a", "What does fetch change?", "Tracking refs"),
    item("b", "What does fetch change?", "Tracking refs", 5),
    item("c", "Which remote state is cached?", "Tracking refs", 5),
  ])).toEqual([]);
});
