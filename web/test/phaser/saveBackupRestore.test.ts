// @vitest-environment happy-dom
import type Phaser from "phaser";
import { expect, it, vi } from "vitest";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { encodeBackup } from "@codigdex/game-core/save/backup";
import { hydrateRegistry, SAVE_STORAGE_KEY, snapshotRegistry } from "@/lib/phaser/registryAdapter";
import { commitRestore, prepareRestore } from "@/lib/save/backupWorkflow";
import { CHAPTERS } from "@codigdex/game-content/domain/chapters";

function fixture(scene = "intro") {
  const data = new Map<string, unknown>(), disk = new Map<string, string>();
  const registry = {
    get: (key: string) => data.get(key),
    set: (key: string, value: unknown) => { data.set(key, value); },
  } as unknown as Phaser.Data.DataManager;
  const restart = vi.fn();
  const game = { registry, scene: {
    getScenes: () => [{ sys: { isActive: () => false, isPaused: () => true, settings: { key: scene } } }],
    getScene: () => ({ scene: { restart } }),
  } } as unknown as Phaser.Game;
  const storage = { getItem: (key: string) => disk.get(key) ?? null,
    setItem: (key: string, value: string) => { disk.set(key, value); } };
  const original = createEmptySave("ko");
  storage.setItem(SAVE_STORAGE_KEY, JSON.stringify(original));
  hydrateRegistry(registry, storage as Storage);
  const incoming = createEmptySave("en");
  incoming.progress.captures = [{ id: CHAPTERS[0].stages[0].id, capturedAt: "2026-12-08T00:00:00Z" }];
  incoming.ui.tutorialOnboardingSeen = true;
  return { game, storage, disk, restart, original, incoming, raw: encodeBackup(JSON.stringify(incoming)) };
}

it("previews without writing and commits storage before applying live progress", () => {
  const f = fixture(), before = snapshotRegistry(f.game.registry);
  const preview = prepareRestore(f.raw, f.game, f.storage);
  expect(snapshotRegistry(f.game.registry)).toEqual(before);
  expect(JSON.parse(f.storage.getItem(SAVE_STORAGE_KEY)!)).toEqual(f.original);
  const write = vi.fn((key: string, value: string) => {
    expect(snapshotRegistry(f.game.registry)).toEqual(before);
    f.storage.setItem(key, value);
  });
  commitRestore(preview, f.game, false, { ...f.storage, setItem: write });
  expect(write).toHaveBeenCalledTimes(1);
  expect(snapshotRegistry(f.game.registry)).toEqual(f.incoming);
  expect(f.restart).toHaveBeenCalledOnce();
});

it("keeps both disk and live state intact on quota failure or blocked restoration", () => {
  for (const blocked of [false, true]) {
    const f = fixture(), before = snapshotRegistry(f.game.registry);
    const preview = prepareRestore(f.raw, f.game, f.storage);
    expect(() => commitRestore(preview, f.game, blocked, { ...f.storage, setItem: () => { throw Error("quota"); } }))
      .toThrow(blocked ? "blocked" : "storage");
    expect(snapshotRegistry(f.game.registry)).toEqual(before);
    expect(JSON.parse(f.storage.getItem(SAVE_STORAGE_KEY)!)).toEqual(f.original);
    expect(f.restart).not.toHaveBeenCalled();
  }
});

it("announces the actual runtime locale for an older v3 backup with no saved language", () => {
  const f = fixture(), incoming = createEmptySave();
  const preview = prepareRestore(encodeBackup(JSON.stringify(incoming)), f.game, f.storage);
  commitRestore(preview, f.game, false, f.storage);
  expect(document.documentElement.lang).toBe(snapshotRegistry(f.game.registry).ui.locale);
});

it("rejects stale previews, in-flight battles and unearned promotion selections", () => {
  const f = fixture(), preview = prepareRestore(f.raw, f.game, f.storage);
  f.disk.set(SAVE_STORAGE_KEY, "newer-other-tab-record");
  expect(() => commitRestore(preview, f.game, false, f.storage)).toThrow("changed");
  expect(f.disk.get(SAVE_STORAGE_KEY)).toBe("newer-other-tab-record");
  const battle = fixture("code-battle");
  expect(() => commitRestore(prepareRestore(battle.raw, battle.game, battle.storage), battle.game, false, battle.storage)).toThrow("blocked");
  const promoted = { ...f.incoming, player: { ...f.incoming.player, secondaryJobId: "platform-engineer" } };
  expect(() => prepareRestore(encodeBackup(JSON.stringify(promoted)), f.game, f.storage)).toThrow("invalid");
});
