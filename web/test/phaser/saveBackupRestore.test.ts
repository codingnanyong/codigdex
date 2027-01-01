// @vitest-environment happy-dom
import type Phaser from "phaser";
import { expect, it, vi } from "vitest";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { encodeBackup } from "@codigdex/game-core/save/backup";
import { hydrateRegistry, SAVE_STORAGE_KEY, snapshotRegistry } from "@/lib/phaser/registryAdapter";
import { canRestoreAtHome, commitRestore, prepareRestore } from "@/lib/save/backupWorkflow";
import { CHAPTERS } from "@codigdex/game-content/domain/chapters";
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { SaveBackupPanel } from "@/components/save/SaveBackupPanel";

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

it("allows home restoration through settings while keeping battle restoration blocked", () => {
  for (const underlying of ["intro", "code-battle", "world-map"]) {
    const game = { scene: { getScenes: () => [underlying, "settings"].map(key => ({
      sys: { isActive: () => false, isPaused: () => true, settings: { key } },
    })) } } as unknown as Phaser.Game;
    expect(canRestoreAtHome(game)).toBe(underlying === "intro");
  }
});

function fixture(scene = "intro", empty = false) {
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
    setItem: (key: string, value: string) => { disk.set(key, value); },
    removeItem: (key: string) => { disk.delete(key); } };
  const original = createEmptySave("ko");
  if (!empty) storage.setItem(SAVE_STORAGE_KEY, JSON.stringify(original));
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

it("rolls back a partially applied registry and the original storage bytes", () => {
  const f = fixture(), before = snapshotRegistry(f.game.registry);
  const preview = prepareRestore(f.raw, f.game, f.storage);
  const originalSet = f.game.registry.set.bind(f.game.registry);
  vi.spyOn(f.game.registry, "set")
    .mockImplementationOnce(originalSet)
    .mockImplementationOnce(() => { throw Error("registry unavailable"); });
  expect(() => commitRestore(preview, f.game, false, f.storage)).toThrow("restore");
  expect(snapshotRegistry(f.game.registry)).toEqual(before);
  expect(f.storage.getItem(SAVE_STORAGE_KEY)).toBe(preview.previousRaw);
  expect(f.restart).not.toHaveBeenCalled();
});

it("removes a newly created storage key when applying fails with no original disk save", () => {
  const f = fixture("intro", true), before = snapshotRegistry(f.game.registry);
  const preview = prepareRestore(f.raw, f.game, f.storage);
  f.restart.mockImplementationOnce(() => { throw Error("scene restart failed"); });
  expect(() => commitRestore(preview, f.game, false, f.storage)).toThrow("restore");
  expect(f.storage.getItem(SAVE_STORAGE_KEY)).toBeNull();
  expect(snapshotRegistry(f.game.registry)).toEqual(before);
});

it("reports a failed compensation honestly and retains the prior live snapshot for recovery", () => {
  const f = fixture(), before = snapshotRegistry(f.game.registry);
  const preview = prepareRestore(f.raw, f.game, f.storage);
  f.restart.mockImplementationOnce(() => { throw Error("scene restart failed"); });
  let writes = 0;
  const storage = { ...f.storage, setItem(key: string, value: string) {
    if (++writes > 1) throw Error("rollback quota");
    f.storage.setItem(key, value);
  } };
  expect(() => commitRestore(preview, f.game, false, storage)).toThrow("recovery");
  expect(snapshotRegistry(f.game.registry)).toEqual(before);
  expect(JSON.parse(preview.previousLive)).toEqual(before);
  expect(JSON.parse(f.storage.getItem(SAVE_STORAGE_KEY)!)).toEqual(f.incoming);
});

it("retains unknown capture, career and project IDs through actual registry hydration", () => {
  const f = fixture();
  f.incoming.progress.captures.push({ id: "future-monster", capturedAt: "2026-12-08T00:00:00Z" });
  f.incoming.progress.careers.push({ id: "future-career", unlockedAt: "2026-12-08T00:00:00Z" });
  f.incoming.progress.projects = [{ id: "future-project", completedAt: "2026-12-08T00:00:00Z" }];
  const preview = prepareRestore(encodeBackup(JSON.stringify(f.incoming)), f.game, f.storage);
  commitRestore(preview, f.game, false, f.storage);
  expect(snapshotRegistry(f.game.registry)).toEqual(f.incoming);
});

it("does not show an unusable launcher without a dialog host", async () => {
  const f = fixture(), host = document.createElement("div"), root = createRoot(host);
  const game = { ...f.game, canvas: document.createElement("canvas") } as unknown as Phaser.Game;
  try {
    await act(async () => root.render(createElement(SaveBackupPanel, { game, locale: "en", blocked: false })));
    expect(host.querySelector("button")).toBeNull();
  } finally { await act(async () => root.unmount()); }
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
