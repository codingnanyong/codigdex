import { findStage } from "@codigdex/game-content/domain/chapters";
import { localize, type Locale } from "@codigdex/game-core/i18n/locale";
import { reviewKey, type ReviewEntry } from "./reviewStore";

export const OPEN_MISTAKE_REVIEW = "codigdex-open-mistake-review";

export interface BattleReviewScope {
  stageId: string;
  questionIds: readonly string[];
}

export interface ReviewFilters {
  stageId: string;
  status: "all" | "pending" | "reviewed";
}

export function reviewStageName(stageId: string, locale: Locale) {
  try {
    return localize(findStage(stageId).monster.name, locale);
  } catch {
    return locale === "ko" ? "사용할 수 없는 지역" : "Unavailable region";
  }
}

/** Snapshot the queue: answering a pending question must not remove it mid-session. */
export function reviewQueue(
  entries: readonly ReviewEntry[],
  filters: ReviewFilters,
  scope?: BattleReviewScope,
) {
  return entries.filter(entry =>
    (!scope || (entry.stageId === scope.stageId && scope.questionIds.includes(entry.questionId)))
    && (!filters.stageId || entry.stageId === filters.stageId)
    && (filters.status === "all" || (filters.status === "reviewed" ? !!entry.reviewedAt : !entry.reviewedAt))
  ).map(reviewKey);
}

export function isBattleReviewScope(value: unknown): value is BattleReviewScope {
  if (!value || typeof value !== "object") return false;
  const scope = value as BattleReviewScope;
  return typeof scope.stageId === "string" && Array.isArray(scope.questionIds)
    && scope.questionIds.length > 0 && scope.questionIds.length <= 50
    && scope.questionIds.every(id => typeof id === "string");
}

export function openBattleReview(scope: BattleReviewScope) {
  if (isBattleReviewScope(scope)) {
    window.dispatchEvent(new CustomEvent(OPEN_MISTAKE_REVIEW, { detail: scope }));
  }
}
