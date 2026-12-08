// @vitest-environment happy-dom
import type Phaser from "phaser";
import { expect, it, vi } from "vitest";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { encodeBackup } from "@codigdex/game-core/save/backup";
import { SAVE_STORAGE_KEYS } from "@codigdex/game-core/save/storage";
import { ensureDexDefaults, hydrateRegistry, initializeRegistryPersistence, persistRegistry, resetGameProgress, snapshotRegistry } from "@/lib/phaser/registryAdapter";
import { getSaveProtection, readBootSave, SAVE_RECOVERY_PREFIX } from "@/lib/save/bootSave";
import { commitRestore, prepareRestore } from "@/lib/save/backupWorkflow";

function fixture(records: Record<string, string> = {}) {
  const disk = new Map(Object.entries(records));
  const storage = {
    getItem: (key: string) => disk.get(key) ?? null,
    setItem: (key: string, value: string) => { disk.set(key, value); },
    removeItem: (key: string) => { disk.delete(key); },
  } as Storage;
  const data = new Map<string, unknown>(), listeners: (() => void)[] = [];
  const registry = {
    get: (key: string) => data.get(key),
    set(key: string, value: unknown) { data.set(key, value); for (const listener of listeners) listener(); },
    events: { on(_event: string, fn: () => void) { listeners.push(fn); } },
  } as unknown as Phaser.Data.DataManager;
  const restart = vi.fn();
  const game = { registry, scene: {
    getScenes: () => [{ sys: { isActive: () => true, isPaused: () => false, settings: { key: "intro" } } }],
    getScene: () => ({ scene: { restart } }),
  } } as unknown as Phaser.Game;
  return { disk, storage, registry, game, restart };
}

const current = SAVE_STORAGE_KEYS.current;
const previous = SAVE_STORAGE_KEYS.previous;
const legacy = SAVE_STORAGE_KEYS.legacy;
const good = JSON.stringify(createEmptySave("en"));

it("compensates a partially failed ordinary new-game application", () => {
  const saved = createEmptySave("en");
  saved.ui.tutorialOnboardingSeen = true;
  const raw = JSON.stringify(saved), f = fixture({ [current]: raw });
  initializeRegistryPersistence(f.registry, f.storage);
  const before = snapshotRegistry(f.registry);
  vi.spyOn(f.registry, "set").mockImplementationOnce(() => { throw Error("registry unavailable"); });
  expect(resetGameProgress(f.registry, f.storage)).toBe(false);
  expect(f.disk.get(current)).toBe(raw);
  expect(snapshotRegistry(f.registry)).toEqual(before);
});

it.each(["{bad", "", "null", '{"version":99}', JSON.stringify({ ...createEmptySave(), progress: { captures: [null], careers: [] } })])(
  "keeps damaged or unsupported bytes through defaults, settings, retry save and normal reset: %s", raw => {
    const f = fixture({ [current]: raw });
    initializeRegistryPersistence(f.registry, f.storage);
    ensureDexDefaults(f.registry);
    f.registry.set("locale", "en");
    f.registry.set("tutorialOnboardingSeen", true);
    expect(persistRegistry(f.registry, f.storage)).toBe(false);
    expect(resetGameProgress(f.registry, f.storage)).toBe(false);
    expect(f.disk.get(current)).toBe(raw);
    expect(getSaveProtection(f.registry)).toBeDefined();
  },
);

it("distinguishes absent, valid, damaged, unsupported and unreadable saves", () => {
  expect(readBootSave(fixture().storage).status).toBe("empty");
  expect(readBootSave(fixture({ [current]: good }).storage).status).toBe("ready");
  expect(readBootSave(fixture({ [current]: "{" }).storage).status).toBe("damaged");
  expect(readBootSave(fixture({ [current]: '{"version":99}' }).storage).status).toBe("unsupported");
  expect(readBootSave({ getItem() { throw Error("denied"); } }).status).toBe("unavailable");
});

it("does not turn a temporary read failure into permission to overwrite once writes work", () => {
  const f = fixture({ [current]: good });
  const getItem = vi.spyOn(f.storage, "getItem").mockImplementation(() => { throw Error("denied"); });
  initializeRegistryPersistence(f.registry, f.storage);
  getItem.mockRestore();
  ensureDexDefaults(f.registry);
  expect(persistRegistry(f.registry, f.storage)).toBe(false);
  expect(f.disk.get(current)).toBe(good);
  hydrateRegistry(f.registry, f.storage);
  expect(getSaveProtection(f.registry)).toBeUndefined();
  expect(persistRegistry(f.registry, f.storage)).toBe(true);
});

it("loads a valid fallback read-only without overwriting the damaged current slot", () => {
  const f = fixture({ [current]: "{broken", [previous]: good });
  initializeRegistryPersistence(f.registry, f.storage);
  ensureDexDefaults(f.registry);
  expect(snapshotRegistry(f.registry)).toEqual(createEmptySave("en"));
  expect(getSaveProtection(f.registry)?.fallback).toBe(true);
  expect(f.disk.get(current)).toBe("{broken");
  expect(f.disk.get(previous)).toBe(good);
});

it.each([1, 2])("migrates a valid v%i fallback without deleting its original", version => {
  const value = version === 1
    ? { version, captures: [], selectedJob: "junior", tutorialOnboardingSeen: false }
    : { ...createEmptySave("en"), version };
  const key = version === 1 ? legacy : previous;
  const raw = JSON.stringify(value), f = fixture({ [key]: raw });
  initializeRegistryPersistence(f.registry, f.storage);
  expect(getSaveProtection(f.registry)).toBeUndefined();
  expect(JSON.parse(f.disk.get(current)!).version).toBe(3);
  expect(f.disk.get(key)).toBe(raw);
});

it("archives all exact originals before confirmed restoration and re-enables ordinary saving", () => {
  const f = fixture({ [current]: "{broken", [previous]: good, [legacy]: "legacy bytes" });
  initializeRegistryPersistence(f.registry, f.storage);
  const preview = prepareRestore(encodeBackup(good), f.game, f.storage);
  expect([...f.disk.keys()].filter(key => key.startsWith(SAVE_RECOVERY_PREFIX))).toHaveLength(0);
  commitRestore(preview, f.game, false, f.storage);
  const archive = [...f.disk].find(([key]) => key.startsWith(SAVE_RECOVERY_PREFIX));
  expect(JSON.parse(archive![1]).records).toEqual({ [current]: "{broken", [previous]: good, [legacy]: "legacy bytes" });
  expect(f.disk.get(current)).toBe(good);
  expect(f.disk.get(previous)).toBe(good);
  expect(getSaveProtection(f.registry)).toBeUndefined();
  expect(persistRegistry(f.registry, f.storage)).toBe(true);
});

it.each(["archive", "replacement"])("keeps protected bytes and live state when %s writes fail", failure => {
  const f = fixture({ [current]: "{broken" });
  initializeRegistryPersistence(f.registry, f.storage);
  const before = snapshotRegistry(f.registry), preview = prepareRestore(encodeBackup(good), f.game, f.storage);
  const originalSet = f.storage.setItem.bind(f.storage);
  vi.spyOn(f.storage, "setItem").mockImplementation((key, value) => {
    if (failure === "archive" || key === current) throw Error("quota");
    originalSet(key, value);
  });
  expect(() => commitRestore(preview, f.game, false, f.storage)).toThrow("storage");
  expect(f.disk.get(current)).toBe("{broken");
  expect(snapshotRegistry(f.registry)).toEqual(before);
  expect(getSaveProtection(f.registry)).toBeDefined();
});

it("retains protection on live-apply failure and rejects a changed fallback before replacing", () => {
  const f = fixture({ [current]: "{broken", [previous]: good });
  initializeRegistryPersistence(f.registry, f.storage);
  const preview = prepareRestore(encodeBackup(good), f.game, f.storage);
  f.restart.mockImplementationOnce(() => { throw Error("scene unavailable"); });
  expect(() => commitRestore(preview, f.game, false, f.storage)).toThrow("restore");
  expect(f.disk.get(current)).toBe("{broken");
  expect(getSaveProtection(f.registry)).toBeDefined();
  f.disk.set(previous, "other tab");
  expect(() => commitRestore(preview, f.game, false, f.storage)).toThrow("storage");
  expect(f.disk.get(current)).toBe("{broken");
});
