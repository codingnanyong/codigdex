import type { AuthoredTopic } from "../../packages/quiz-content/src/sources/progression/types";

const normalized = (value: string) => value.normalize("NFC").replace(/\s+/gu, " ").trim();
const locales = [0, 1] as const;

/** Publication gate for authored source, before compression or answer rotation. */
export function validateAuthoredTopic(id: string, topic: AuthoredTopic): string[] {
  const errors: string[] = [];
  if (JSON.stringify(topic).includes("\uFFFD")) {
    errors.push(id + ": replacement character in authored content");
  }
  const seen = [new Set<string>(), new Set<string>()];
  if (topic.levels.length !== 5) errors.push(`${id}: expected five levels`);
  for (const [level, lesson] of topic.levels.entries()) {
    const prefix = `${id}:l${level + 1}`;
    if (lesson.questions.length !== 10) errors.push(`${prefix}: expected ten questions`);
    if (!lesson.goal.every(value => value.trim()) || !lesson.example.trim()) {
      errors.push(`${prefix}: missing goal/example`);
    }
    if (/[가-힣]/u.test(lesson.goal[1])) errors.push(`${prefix}: untranslated English goal`);
    for (const [index, question] of lesson.questions.entries()) {
      const key = `${prefix}:q${index + 1}`;
      if (question.choices.length !== 4) errors.push(`${key}: expected four choices`);
      for (const locale of locales) {
        const prompt = normalized(question.prompt[locale]);
        if (!prompt) errors.push(`${key}: blank prompt ${locale}`);
        if (seen[locale].has(prompt)) errors.push(`${key}: repeated prompt ${locale}`);
        seen[locale].add(prompt);
        const choices = question.choices.map(choice => normalized(choice[locale]));
        if (choices.some(choice => !choice) || new Set(choices).size !== 4) {
          errors.push(`${key}: blank/duplicate choices ${locale}`);
        }
        if (!question.explanation[locale].trim()) errors.push(`${key}: missing explanation ${locale}`);
      }
      if (question.prompt[0] === question.prompt[1] && /[가-힣]/u.test(question.prompt[1])) {
        errors.push(`${key}: untranslated prompt`);
      }
      if (!question.concept.trim()) errors.push(`${key}: missing concept`);
      if (/\b(the example|this example|example's|example query|example data|example table|example log|reading of the table|shown above)\b/i
        .test(question.prompt[1]) && !question.includeExample) {
        errors.push(`${key}: referenced example must be included with the question`);
      }
      try {
        const reference = new URL(question.reference);
        if (reference.protocol !== "https:" || reference.username || reference.password) {
          errors.push(`${key}: invalid reference`);
        }
      } catch { errors.push(`${key}: invalid reference`); }
    }
  }
  return errors;
}
