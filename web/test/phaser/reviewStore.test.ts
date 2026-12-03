import { describe, expect, it } from "vitest";
import { drawMixedQuizQuestions } from "@codigdex/game-core/domain/dex/quiz";
import { loadMixedQuizPack } from "@codigdex/quiz-content";
import { GIT_CHAPTER } from "@codigdex/game-content/domain/chapters/git";
import { ReviewStore, REVIEW_KEY, questionSignature, reviewKey } from "@/lib/learning/reviewStore";
import { resolveReviewContent } from "@/lib/learning/reviewContent";

const stage = GIT_CHAPTER.stages[0];
const pack = await loadMixedQuizPack(stage.quizPackId);
const choiceQuestion = pack.questions.find(question => question.type !== "freeText")!;
function storage(initial: string | null = null) {
  const values = new Map<string, string>(); if (initial !== null) values.set(REVIEW_KEY, initial);
  return { values, getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); } };
}
describe("local mistake history", () => {
  it("deduplicates shuffled questions, updates recency, clears completion and caps at 50", () => {
    const disk = storage(), store = new ReviewStore(disk);
    for (let i = 0; i < 60; i++) store.recordWrong(`stage-${i}`, pack.descriptor, choiceQuestion);
    expect(store.snapshot().entries).toHaveLength(50);
    expect(store.snapshot().entries.at(-1)?.stageId).toBe("stage-10");
    const drawn = drawMixedQuizQuestions(pack.questions, pack.questions.length, () => 0.1);
    const original = choiceQuestion, shuffled = drawn.find(question => question.id === original.id)!;
    expect(questionSignature(shuffled)).toBe(questionSignature(original));
    store.markReviewed(reviewKey(store.snapshot().entries[0]), store.snapshot().entries[0].signature);
    store.recordWrong("stage-59", pack.descriptor, shuffled);
    expect(store.snapshot().entries[0]).toMatchObject({ stageId: "stage-59", wrongCount: 2 });
    expect(store.snapshot().entries[0].reviewedAt).toBeUndefined();
    expect([...disk.values.keys()]).toEqual([REVIEW_KEY]);
    expect(new ReviewStore(disk).snapshot().entries).toHaveLength(50);
  });
  it("keeps a quota-failed session usable and retries deletion without touching save v3", () => {
    const disk = storage(); disk.values.set("codigdex:save:v3", "untouched");
    let fail = true;
    const store = new ReviewStore({ getItem: disk.getItem, setItem: (key, value) => { if (fail) throw Error("quota"); disk.setItem(key, value); } });
    store.recordWrong(stage.id, pack.descriptor, pack.questions[0]);
    expect(store.snapshot().persistence).toBe("session");
    expect(store.snapshot().entries).toHaveLength(1);
    fail = false; store.retry();
    expect(store.snapshot().persistence).toBe("saved");
    store.clear(); expect(new ReviewStore(disk).snapshot().entries).toEqual([]);
    expect(disk.values.get("codigdex:save:v3")).toBe("untouched");
  });
  it("preserves damaged/newer bytes and valid sibling entries until explicit reset", () => {
    const normal = storage(), seed = new ReviewStore(normal);
    seed.recordWrong(stage.id, pack.descriptor, pack.questions[0]);
    const entry = seed.snapshot().entries[0];
    for (const raw of ["bad json", JSON.stringify({ version: 2, entries: [entry] }), JSON.stringify({ version: 1, entries: [entry, { bad: true }] })]) {
      const disk = storage(raw), store = new ReviewStore(disk);
      expect(store.snapshot().persistence).toBe("damaged");
      store.recordWrong(stage.id, pack.descriptor, pack.questions[1]);
      expect(disk.getItem(REVIEW_KEY)).toBe(raw);
      store.clear(); expect(JSON.parse(disk.getItem(REVIEW_KEY)!).entries).toEqual([]);
    }
    expect(new ReviewStore({ getItem() { throw Error("disabled"); }, setItem() {} }).snapshot().persistence).toBe("damaged");
  });
  it("never overwrites an unreadable existing slot just because writing is possible", () => {
    const disk = storage("existing-unreadable-history");
    const store = new ReviewStore({ getItem() { throw Error("read blocked"); }, setItem: disk.setItem });
    store.recordWrong(stage.id, pack.descriptor, choiceQuestion);
    expect(store.snapshot().entries).toHaveLength(1);
    expect(disk.getItem(REVIEW_KEY)).toBe("existing-unreadable-history");
    store.retry(); expect(disk.getItem(REVIEW_KEY)).toBe("existing-unreadable-history");
    store.clear(); expect(JSON.parse(disk.getItem(REVIEW_KEY)!).entries).toEqual([]);
  });
  it("resolves current content, gates changed answers and preserves other/deleted-content records", async () => {
    const store = new ReviewStore(storage());
    store.recordWrong(stage.id, pack.descriptor, pack.questions[0]);
    const current = store.snapshot().entries[0];
    expect((await resolveReviewContent(current)).status).toBe("current");
    expect((await resolveReviewContent({ ...current, signature: "old answer" })).status).toBe("changed");
    expect((await resolveReviewContent({ ...current, stageId: "deleted" })).status).toBe("unavailable");
    expect((await resolveReviewContent({ ...current, questionId: "deleted" })).status).toBe("unavailable");
    store.recordWrong(stage.id, pack.descriptor, pack.questions[1]);
    store.remove(reviewKey(current));
    expect(store.snapshot().entries.map(entry => entry.questionId)).toEqual([pack.questions[1].id]);
  });
});
