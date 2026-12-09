// @vitest-environment happy-dom
import type Phaser from "phaser";
import { expect, it, vi } from "vitest";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { encodeBackup } from "@codigdex/game-core/save/backup";
import { hydrateRegistry, SAVE_STORAGE_KEY, snapshotRegistry } from "@/lib/phaser/registryAdapter";
import { getSaveProtection, SAVE_RECOVERY_PREFIX } from "@/lib/save/bootSave";
import { commitRestore, prepareRestore, retryStoredSave } from "@/lib/save/backupWorkflow";

function failedRollback() {
  const original = createEmptySave("ko");
  original.ui.tutorialOnboardingSeen = true;
  original.progress.captures = [{ id: "infinite-loop-slime", capturedAt: "2026-12-09T00:00:00Z" }];
  const originalRaw = JSON.stringify(original), disk = new Map<string, string>([[SAVE_STORAGE_KEY, originalRaw]]);
  let writes = 0;
  const storage = {
    getItem: (key: string) => disk.get(key) ?? null,
    setItem(key: string, raw: string) {
      if (++writes === 2) throw Error("transient rollback quota failure");
      disk.set(key, raw);
    },
    removeItem: (key: string) => { disk.delete(key); },
    key: (index: number) => [...disk.keys()][index] ?? null,
    get length() { return disk.size; },
  } as Storage;
  const data = new Map<string, unknown>();
  const registry = {
    get: (key: string) => data.get(key),
    set: (key: string, value: unknown) => { data.set(key, value); },
  } as unknown as Phaser.Data.DataManager;
  hydrateRegistry(registry, storage);
  const restart = vi.fn().mockImplementationOnce(() => { throw Error("scene restart failed"); });
  const game = { registry, scene: {
    getScenes: () => [{ sys: { isActive: () => true, isPaused: () => false, settings: { key: "intro" } } }],
    getScene: () => ({ scene: { restart } }),
  } } as unknown as Phaser.Game;
  const incoming = createEmptySave("en");
  const preview = prepareRestore(encodeBackup(JSON.stringify(incoming)), game, storage);
  expect(() => commitRestore(preview, game, false, storage)).toThrow("recovery");
  return { game, storage, disk, original, originalRaw, incoming };
}

it("does not silently discard a retained original when retry reads a valid replacement after failed compensation", () => {
  const f = failedRollback();
  expect(f.disk.get(SAVE_STORAGE_KEY)).toBe(JSON.stringify(f.incoming));
  expect(getSaveProtection(f.game.registry)?.records?.[SAVE_STORAGE_KEY]).toBe(f.originalRaw);
  expect(() => retryStoredSave(f.game, false, f.storage)).toThrow("recovery");
  expect(snapshotRegistry(f.game.registry)).toEqual(f.original);
  expect(getSaveProtection(f.game.registry)?.records?.[SAVE_STORAGE_KEY]).toBe(f.originalRaw);
});

it("clears failed-compensation protection on retry only when the original stored bytes really recovered", () => {
  const f = failedRollback();
  f.storage.setItem(SAVE_STORAGE_KEY, f.originalRaw);
  retryStoredSave(f.game, false, f.storage);
  expect(snapshotRegistry(f.game.registry)).toEqual(f.original);
  expect(getSaveProtection(f.game.registry)).toBeUndefined();
});

it("can explicitly restore while archiving the retained original instead of the failed replacement", () => {
  const f = failedRollback();
  const preview = prepareRestore(encodeBackup(f.originalRaw), f.game, f.storage);
  commitRestore(preview, f.game, false, f.storage);
  expect(f.disk.get(SAVE_STORAGE_KEY)).toBe(f.originalRaw);
  expect(getSaveProtection(f.game.registry)).toBeUndefined();
  const archive = [...f.disk].find(([key]) => key.startsWith(SAVE_RECOVERY_PREFIX));
  expect(JSON.parse(archive![1]).records[SAVE_STORAGE_KEY]).toBe(f.originalRaw);
});

it("keeps explicit recovery compare-and-swap protection when a different tab changes storage", () => {
  const f = failedRollback();
  const preview = prepareRestore(encodeBackup(f.originalRaw), f.game, f.storage);
  f.disk.set(SAVE_STORAGE_KEY, "a different new record");
  expect(() => commitRestore(preview, f.game, false, f.storage)).toThrow("changed");
  expect(f.disk.get(SAVE_STORAGE_KEY)).toBe("a different new record");
  expect(getSaveProtection(f.game.registry)?.records?.[SAVE_STORAGE_KEY]).toBe(f.originalRaw);
});
