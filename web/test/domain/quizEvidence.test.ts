import { expect, it } from "vitest";
import { loadQuizPack, QUIZ_PACK_MANIFEST } from "@codigdex/quiz-content";
import registry from "../../../packages/quiz-content/src/sources/progression/topics/mlops-registry-tortoise";
import delta from "../../../packages/quiz-content/src/sources/progression/topics/oss-delta-lake";
import type { AuthoredTopic } from "../../../packages/quiz-content/src/sources/progression/types";
import { validateAuthoredTopic } from "../../../scripts/content/topic-validation.mjs";

const cases = [
  {
    topic: "mlops-registry-tortoise",
    source: registry,
    level: 1,
    index: 7,
    prefix: "This team uses champion",
    evidence: ["v2  run=c34  aliases: champion", "v3  run=e56  aliases: challenger"],
  },
  {
    topic: "oss-delta-lake",
    source: delta,
    level: 3,
    index: 1,
    prefix: "A DELETE on date=2024-05-01",
    evidence: ["ConcurrentAppendException", "Files were added to partition [date=2024-05-01]"],
  },
];

it.each(cases)("delivers referenced $topic evidence in both battle languages", async example => {
  const descriptor = Object.values(QUIZ_PACK_MANIFEST).find(pack =>
    pack.difficulty === example.level && pack.stageId.includes(example.topic.replace(/^oss-/, "")))!;
  const pack = await loadQuizPack(descriptor.id);
  const question = pack.questions.find(question => question.prompt.en.startsWith(example.prefix))!;
  expect(question).toBeTruthy();
  for (const locale of ["ko", "en"] as const) {
    for (const evidence of example.evidence) expect(question.prompt[locale]).toContain(evidence);
  }
  if (question.type === "freeText") throw new Error("Expected an evidence-based choice question");
  const answer = question.choices[question.answerIndex].en;
  expect(answer).toBe(example.source.levels[example.level - 1].questions[example.index].choices[0][1]);
});

it.each(cases)("rejects $topic when its lesson evidence is omitted", example => {
  const broken: AuthoredTopic = structuredClone(example.source);
  delete broken.levels[example.level - 1].questions[example.index].includeExample;
  expect(validateAuthoredTopic(example.topic, broken)).toContain(
    example.topic + ":l" + example.level + ":q" + (example.index + 1)
      + ": referenced example must be included with the question"
  );
});
