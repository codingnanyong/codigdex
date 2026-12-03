import { expect, it } from "vitest";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { evolutionStageId } from "@codigdex/game-content/domain/secondaryEvolutionIds";
import { FeedbackStore, FEEDBACK_KEY, FEEDBACK_REGION, canGiveLearningFeedback } from "@/lib/learning/feedback";

const answer = { difficulty: "right", understanding: "partly" } as const;
function disk(raw?: string) {
  const values = new Map<string, string>(raw ? [[FEEDBACK_KEY, raw]] : []);
  return { values, getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); } };
}
it("requires all five pilot captures, including earlier forms, without changing progress", () => {
  const save = createEmptySave("ko"), guardian = evolutionStageId(FEEDBACK_REGION, 5);
  save.progress.captures.push({ id: guardian, capturedAt: "2026-12-02T00:00:00Z" });
  expect(canGiveLearningFeedback(save, guardian)).toBe(false);
  for (let level = 1; level < 5; level++) save.progress.captures.push({ id: evolutionStageId(FEEDBACK_REGION, level), capturedAt: "2026-12-02T00:00:00Z" });
  const before = JSON.stringify(save);
  for (let level = 1; level <= 5; level++) expect(canGiveLearningFeedback(save, evolutionStageId(FEEDBACK_REGION, level))).toBe(true);
  expect(canGiveLearningFeedback(save, "platform-signal-owl")).toBe(false);
  expect(JSON.stringify(save)).toBe(before);
});
it("restores, updates, exports and deletes only the allowlisted response", () => {
  const storage = disk(); storage.values.set("codigdex:save:v3", "official save");
  const store = new FeedbackStore(storage);
  store.save({ ...answer, unexpected: "must not be persisted" } as typeof answer);
  expect(JSON.parse(store.export()!)).toEqual({ version: 1, region: FEEDBACK_REGION, contentVersion: 1, response: answer });
  const returned = store.snapshot(); returned.response!.difficulty = "hard";
  expect(new FeedbackStore(storage).snapshot().response).toEqual(answer);
  store.save({ difficulty: "easy", understanding: "clear" });
  expect(new FeedbackStore(storage).snapshot().response?.difficulty).toBe("easy");
  store.clear(); expect(new FeedbackStore(storage).snapshot().response).toBeNull(); expect(store.export()).toBeUndefined();
  expect(storage.values.get("codigdex:save:v3")).toBe("official save");
});
it("retains quota-failed edits and deletion in memory and retries without changing the official slot", () => {
  const storage = disk(), original = new FeedbackStore(storage); original.save(answer);
  const raw = storage.values.get(FEEDBACK_KEY); let fail = true;
  const store = new FeedbackStore({ getItem: storage.getItem, setItem: (key, value) => { if (fail) throw Error("quota"); storage.setItem(key, value); } });
  store.save({ difficulty: "hard", understanding: "unclear" });
  expect(store.snapshot()).toMatchObject({ response: { difficulty: "hard" }, persistence: "session" });
  expect(storage.values.get(FEEDBACK_KEY)).toBe(raw);
  expect(JSON.parse(store.export()!).response.difficulty).toBe("hard");
  store.clear(); expect(store.snapshot().response).toBeNull(); expect(storage.values.get(FEEDBACK_KEY)).toBe(raw);
  fail = false; store.retry(); expect(store.snapshot().persistence).toBe("saved");
  expect(new FeedbackStore(storage).snapshot().response).toBeNull();
});
it("preserves malformed, newer and mismatched records until an explicit deletion", () => {
  for (const raw of ["bad JSON", "null", JSON.stringify({ version: 2 }), JSON.stringify({ version: 1, region: "other", contentVersion: 1, response: answer }),
    JSON.stringify({ version: 1, region: FEEDBACK_REGION, contentVersion: 2, response: answer }),
    JSON.stringify({ version: 1, region: FEEDBACK_REGION, contentVersion: 1, response: { difficulty: "custom", understanding: "clear" } })]) {
    const storage = disk(raw), store = new FeedbackStore(storage);
    expect(store.snapshot().persistence).toBe("damaged"); store.save(answer); store.retry();
    expect(storage.values.get(FEEDBACK_KEY)).toBe(raw); expect(store.export()).toBeUndefined();
    store.clear(); store.save(answer); expect(new FeedbackStore(storage).snapshot().response).toEqual(answer);
  }
});
it("does not overwrite an unreadable slot even if writing is permitted", () => {
  const storage = disk("protected original"), store = new FeedbackStore({ getItem: () => { throw Error("blocked read"); }, setItem: storage.setItem });
  store.save(answer); store.retry(); expect(storage.values.get(FEEDBACK_KEY)).toBe("protected original");
  store.clear(); expect(JSON.parse(storage.values.get(FEEDBACK_KEY)!).response).toBeNull();
});
it("supports voluntary session-only responses without storage", () => {
  const store = new FeedbackStore(); store.save(answer);
  expect(store.snapshot()).toEqual({ response: answer, persistence: "session" });
  expect(JSON.parse(store.export()!).response).toEqual(answer);
});
