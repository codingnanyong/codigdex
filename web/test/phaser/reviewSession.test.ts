import { describe, expect, it } from "vitest";
import { loadMixedQuizPack } from "@codigdex/quiz-content";
import { GIT_CHAPTER } from "@codigdex/game-content/domain/chapters/git";
import { ReviewStore, reviewKey } from "@/lib/learning/reviewStore";
import { isBattleReviewScope, reviewQueue } from "@/lib/learning/reviewSession";

const stage = GIT_CHAPTER.stages[0];
const pack = await loadMixedQuizPack(stage.quizPackId);

describe("review session isolation", () => {
  it("selects only this battle's stage and attempted mistakes, including same-id questions elsewhere", () => {
    const store = new ReviewStore();
    store.recordWrong(stage.id, pack.descriptor, pack.questions[0]);
    store.recordWrong(stage.id, pack.descriptor, pack.questions[1]);
    store.recordWrong("another-stage", pack.descriptor, pack.questions[0]);
    const queue = reviewQueue(store.snapshot().entries, { stageId: "", status: "all" },
      { stageId: stage.id, questionIds: [pack.questions[0].id] });
    expect(queue).toEqual([reviewKey({ stageId: stage.id, questionId: pack.questions[0].id })]);
  });

  it("records viewing separately from correct/incorrect submission and preserves a snapshot queue", () => {
    const store = new ReviewStore();
    store.recordWrong(stage.id, pack.descriptor, pack.questions[0]);
    const entry = store.snapshot().entries[0];
    const key = reviewKey(entry);
    const queue = reviewQueue(store.snapshot().entries, { stageId: "", status: "pending" });
    store.markExplanationViewed(key, entry.signature);
    expect(store.snapshot().entries[0].reviewedAt).toBeUndefined();
    expect(store.snapshot().entries[0].practiceCount).toBeUndefined();
    store.recordPractice(key, entry.signature, false);
    expect(store.snapshot().entries[0]).toMatchObject({ practiceCount: 1, lastPracticeResult: "incorrect" });
    expect(store.snapshot().entries[0].reviewedAt).toBeUndefined();
    store.recordPractice(key, entry.signature, true);
    expect(store.snapshot().entries[0]).toMatchObject({ practiceCount: 2, lastPracticeResult: "correct" });
    expect(store.snapshot().entries[0].reviewedAt).toBeDefined();
    expect(queue).toEqual([key]);
    expect(reviewQueue(store.snapshot().entries, { stageId: "", status: "pending" })).toEqual([]);
    expect(reviewQueue(store.snapshot().entries, { stageId: stage.id, status: "reviewed" })).toEqual([key]);
  });

  it("ignores grading of stale content and clears practice evidence when switching versions", () => {
    const store = new ReviewStore();
    store.recordWrong(stage.id, pack.descriptor, pack.questions[0]);
    const entry = store.snapshot().entries[0];
    store.recordPractice(reviewKey(entry), "outdated", true);
    expect(store.snapshot().entries[0].reviewedAt).toBeUndefined();
    store.recordPractice(reviewKey(entry), entry.signature, true);
    store.useLatest(reviewKey(entry), pack.descriptor, pack.questions[1]);
    expect(store.snapshot().entries[0].lastPracticeResult).toBeUndefined();
    expect(store.snapshot().entries[0].reviewedAt).toBeUndefined();
  });

  it("rejects malformed external requests without throwing", () => {
    for (const value of [null, {}, { stageId: "a", questionIds: "q1" }, { stageId: "a", questionIds: [] },
      { stageId: "a", questionIds: [1] }]) expect(isBattleReviewScope(value)).toBe(false);
  });
});
