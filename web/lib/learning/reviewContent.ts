import { findStage } from "@codigdex/game-content/domain/chapters";
import { loadMixedQuizPack, type PackagedQuizQuestion, type QuizPack } from "@codigdex/quiz-content";
import { webBattleQuizPack } from "./releaseHarbor";
import { questionSignature, type ReviewEntry } from "./reviewStore";

export type ReviewContent = { status: "current" | "changed"; question: PackagedQuizQuestion; pack: QuizPack }
  | { status: "unavailable" | "load-failed" };
export async function resolveReviewContent(entry: ReviewEntry): Promise<ReviewContent> {
  let packId: string;
  try { packId = findStage(entry.stageId).monster.quizPackId; } catch { return { status: "unavailable" }; }
  try {
    const pack = webBattleQuizPack(await loadMixedQuizPack(packId));
    const question = pack.questions.find(question => question.id === entry.questionId);
    if (!question) return { status: "unavailable" };
    return { status: pack.descriptor.id === entry.packId && pack.descriptor.version === entry.contentVersion
      && questionSignature(question) === entry.signature ? "current" : "changed", question, pack };
  } catch { return { status: "load-failed" }; }
}
