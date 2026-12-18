import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import type { LocalizedText } from "@codigdex/game-core/i18n/locale";

export type LearningTask = "recognize" | "apply" | "diagnose" | "verify" | "integrate";
export type Copy = readonly [ko: string, en: string];

export type LearningQuestion = QuizQuestion & {
  scenario?: string;
  concept?: string;
  reference?: string;
  task?: LearningTask;
};

export interface LearningLesson {
  goal: LocalizedText;
  explanation: LocalizedText;
  example: string;
  source: string;
  questions: readonly LearningQuestion[];
}

export interface AuthoredQuestion {
  prompt: Copy;
  /** Include the lesson's table/code when the prompt depends on that evidence. */
  includeExample?: boolean;
  /** The author puts the answer first; presentation always shuffles positions. */
  choices: readonly [Copy, Copy, Copy, Copy];
  explanation: Copy;
  concept: string;
  reference: string;
}

export interface AuthoredLesson {
  goal: Copy;
  example: string;
  questions: readonly AuthoredQuestion[];
}

export interface AuthoredTopic {
  levels: readonly [AuthoredLesson, AuthoredLesson, AuthoredLesson, AuthoredLesson, AuthoredLesson];
}

export const LEARNING_TASKS: readonly LearningTask[] = [
  "recognize", "apply", "diagnose", "verify", "integrate",
];
