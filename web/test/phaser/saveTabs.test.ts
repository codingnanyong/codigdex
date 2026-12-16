import type Phaser from "phaser";
import { expect, it } from "vitest";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { hydrateRegistry, persistRegistry, resetGameProgress, SAVE_STORAGE_KEY } from "@/lib/phaser/registryAdapter";
import { hasSaveConflict } from "@/lib/save/saveConflict";

function registry() {
  const data = new Map<string, unknown>();
  return { get: (key: string) => data.get(key), set: (key: string, value: unknown) => data.set(key, value) } as unknown as Phaser.Data.DataManager;
}

it("blocks a stale writer even before the storage event is delivered, including retries and reset", () => {
  const disk = new Map<string, string>([[SAVE_STORAGE_KEY, JSON.stringify(createEmptySave("ko"))]]);
  const storage = { getItem: (key: string) => disk.get(key) ?? null,
    setItem: (key: string, value: string) => disk.set(key, value),
    removeItem: (key: string) => disk.delete(key) } as unknown as Storage;
  const a = registry(), b = registry();
  hydrateRegistry(a, storage); hydrateRegistry(b, storage);
  a.set("tutorialOnboardingSeen", true);
  expect(persistRegistry(a, storage)).toBe(true);
  const latest = disk.get(SAVE_STORAGE_KEY);
  b.set("locale", "en");
  expect(persistRegistry(b, storage)).toBe(false);
  expect(hasSaveConflict(b)).toBe(true);
  expect(resetGameProgress(b, storage)).toBe(false);
  expect(hydrateRegistry(b, storage)).toBe(false);
  expect(persistRegistry(b, storage)).toBe(false);
  expect(disk.get(SAVE_STORAGE_KEY)).toBe(latest);
});

it("detects deletion and retains the absence instead of resurrecting stale progress", () => {
  const storage = new Map<string, string>([[SAVE_STORAGE_KEY, JSON.stringify(createEmptySave("en"))]]);
  const disk = { getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value) } as unknown as Storage;
  const state = registry(); hydrateRegistry(state, disk);
  storage.clear();
  expect(persistRegistry(state, disk)).toBe(false);
  expect(storage.size).toBe(0);
});

it("does not adopt foreign bytes that arrive after a successful write as its own baseline", () => {
  const original = JSON.stringify(createEmptySave("en"));
  let raw = original;
  const disk = { getItem: (key: string) => key === SAVE_STORAGE_KEY ? raw : null,
    setItem: () => { raw = "foreign write just after our setItem"; } } as unknown as Storage;
  const state = registry(); hydrateRegistry(state, disk);
  state.set("tutorialOnboardingSeen", true);
  expect(persistRegistry(state, disk)).toBe(true);
  expect(persistRegistry(state, disk)).toBe(false);
  expect(raw).toBe("foreign write just after our setItem");
});

it("keeps the exact hydrated bytes rather than adopting a second read during boot", () => {
  let raw = JSON.stringify(createEmptySave("ko")), first = true;
  const disk = { getItem: (key: string) => {
    if (key !== SAVE_STORAGE_KEY) return null;
    const value = raw;
    if (first) { first = false; raw = "foreign write during hydration"; }
    return value;
  }, setItem: (_key: string, value: string) => { raw = value; } } as unknown as Storage;
  const state = registry(); hydrateRegistry(state, disk);
  expect(persistRegistry(state, disk)).toBe(false);
  expect(raw).toBe("foreign write during hydration");
});
