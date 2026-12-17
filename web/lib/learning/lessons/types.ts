import type { LocalizedText } from "@codigdex/game-core/i18n/locale";
import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";

export type LearningQuestion = QuizQuestion & {
  scenario?: string;
  concept?: string;
  reference?: string;
  task?: "recognize" | "apply" | "diagnose" | "verify" | "integrate";
};

export interface LearningLesson {
  goal: LocalizedText;
  explanation: LocalizedText;
  example: string;
  source: string;
  questions: readonly LearningQuestion[];
}
