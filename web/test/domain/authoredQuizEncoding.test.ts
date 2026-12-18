import { expect, it } from "vitest";
import topic from "../../../packages/quiz-content/src/sources/progression/topics/oss-yarn";
import { validateAuthoredTopic } from "../../../scripts/content/topic-validation.mjs";

it("rejects decoding damage in prompts, wrong choices, explanations and lesson copy", () => {
  expect(validateAuthoredTopic("oss-yarn", topic)).toEqual([]);
  const corruptions = [
    (copy: typeof topic) => { copy.levels[0].questions[0].prompt[0] = "\uFFFD"; },
    (copy: typeof topic) => { copy.levels[0].questions[0].choices[1][0] = "\uFFFD"; },
    (copy: typeof topic) => { copy.levels[0].questions[0].explanation[0] = "\uFFFD"; },
    (copy: typeof topic) => { copy.levels[0].goal[0] = "\uFFFD"; },
  ];
  for (const corrupt of corruptions) {
    const copy = structuredClone(topic);
    corrupt(copy);
    expect(validateAuthoredTopic("oss-yarn", copy)).toContain(
      "oss-yarn: replacement character in authored content"
    );
  }
  expect(validateAuthoredTopic("oss-yarn", topic)).toEqual([]);
});
