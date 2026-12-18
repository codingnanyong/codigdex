import { text } from "@codigdex/game-core/i18n/locale";
import { LEARNING_TASKS, type AuthoredTopic, type LearningLesson } from "./types";

/** No scenario templates: all prompts, choices and reasoning are authored per level. */
export function adaptTopic(key: string, topic: AuthoredTopic): readonly LearningLesson[] {
  return topic.levels.map((lesson, level): LearningLesson => ({
    goal: text(...lesson.goal),
    explanation: text(...lesson.goal),
    example: lesson.example,
    source: lesson.questions[0].reference,
    questions: lesson.questions.map((question, index) => ({
      type: "multipleChoice",
      prompt: text(
        question.prompt[0] + (question.includeExample ? `\n\n${lesson.example}` : ""),
        question.prompt[1] + (question.includeExample ? `\n\n${lesson.example}` : ""),
      ),
      choices: [...question.choices.slice(index % 4), ...question.choices.slice(0, index % 4)]
        .map(copy => text(...copy)),
      answerIndex: (4 - index % 4) % 4,
      explanation: text(...question.explanation),
      scenario: `progression.v2:${key}:l${level + 1}:q${index + 1}`,
      concept: question.concept,
      task: LEARNING_TASKS[level],
      reference: question.reference,
    })),
  }));
}
