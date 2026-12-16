// @vitest-environment happy-dom
import type Phaser from "phaser";
import { expect, it, vi } from "vitest";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { encodeBackup } from "@codigdex/game-core/save/backup";
import { SAVE_STORAGE_KEYS } from "@codigdex/game-core/save/storage";
import { ensureDexDefaults, hydrateRegistry, initializeRegistryPersistence, persistRegistry, resetGameProgress, SAVE_CHANGE_EVENT, snapshotRegistry } from "@/lib/phaser/registryAdapter";
import { assertSaveUnchanged } from "@/lib/save/saveConflict";
import { archiveProtectedSave, getSaveProtection, MAX_RECOVERY_ARCHIVES, readBootSave, SAVE_ARCHIVE_EVENT, SAVE_RECOVERY_PREFIX } from "@/lib/save/bootSave";
import { commitRestore, prepareRestore, retryStoredSave } from "@/lib/save/backupWorkflow";
import { LOCALE_CHANGE_EVENT } from "@/lib/phaser/i18nEvents";

function fixture(records: Record<string, string> = {}) {
  const disk = new Map(Object.entries(records));
  const storage = {
    getItem: (key: string) => disk.get(key) ?? null,
    setItem: (key: string, value: string) => { disk.set(key, value); },
    removeItem: (key: string) => { disk.delete(key); },
    key: (index: number) => [...disk.keys()][index] ?? null,
    get length() { return disk.size; },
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

it("refreshes cached React save and locale after a failed boot read is retried", () => {
  const recovered = createEmptySave("en");
  recovered.ui.tutorialOnboardingSeen = true;
  const original = JSON.stringify(recovered), f = fixture({ [current]: original });
  const read = vi.spyOn(f.storage, "getItem").mockImplementation(() => { throw Error("denied"); });
  initializeRegistryPersistence(f.registry, f.storage);
  f.registry.set("locale", "ko");
  let cached = snapshotRegistry(f.registry), locale: unknown;
  const saved = () => { cached = snapshotRegistry(f.registry); };
  const changedLocale = (event: Event) => { locale = (event as CustomEvent).detail; };
  window.addEventListener(SAVE_CHANGE_EVENT, saved);
  window.addEventListener(LOCALE_CHANGE_EVENT, changedLocale);
  try {
    read.mockRestore();
    retryStoredSave(f.game, false, f.storage);
    expect(cached).toEqual(recovered);
    expect(locale).toBe("en");
    expect(document.documentElement.lang).toBe("en");
    expect(f.disk.get(current)).toBe(original);
    expect(f.restart).toHaveBeenCalledOnce();
  } finally {
    window.removeEventListener(SAVE_CHANGE_EVENT, saved);
    window.removeEventListener(LOCALE_CHANGE_EVENT, changedLocale);
  }
});

it("previews and restores a supported legacy data alias while archiving its exact original bytes", () => {
  const raw = JSON.stringify({ version: 1, captures: [], selectedJob: "data", tutorialOnboardingSeen: true });
  const f = fixture({ [current]: "{broken", [legacy]: raw });
  initializeRegistryPersistence(f.registry, f.storage);
  const fallback = getSaveProtection(f.registry)!.save!;
  expect(fallback.player.primaryJobId).toBe("data-analyst");
  const preview = prepareRestore(encodeBackup(JSON.stringify(fallback)), f.game, f.storage);
  commitRestore(preview, f.game, false, f.storage);
  expect(snapshotRegistry(f.registry).player.primaryJobId).toBe("data-analyst");
  const archive = [...f.disk].find(([key]) => key.startsWith(SAVE_RECOVERY_PREFIX));
  expect(JSON.parse(archive![1]).records[legacy]).toBe(raw);
  expect(JSON.parse(archive![1]).records[current]).toBe("{broken");
});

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
  expect(() => commitRestore(preview, f.game, false, f.storage)).toThrow("changed");
  expect(f.disk.get(current)).toBe("{broken");
});

it("reuses an identical original on retry without crypto UUID support", () => {
  const f = fixture({ [current]: "{broken" });
  initializeRegistryPersistence(f.registry, f.storage);
  const uuid = vi.spyOn(crypto, "randomUUID").mockImplementation(() => { throw Error("insecure context"); });
  const archived = vi.fn();
  window.addEventListener(SAVE_ARCHIVE_EVENT, archived);
  try {
    archiveProtectedSave(f.registry, f.storage);
    archiveProtectedSave(f.registry, f.storage);
    expect([...f.disk.keys()].filter(key => key.startsWith(SAVE_RECOVERY_PREFIX))).toHaveLength(1);
    expect(uuid).not.toHaveBeenCalled();
    expect(archived).toHaveBeenCalledOnce();
  } finally { uuid.mockRestore(); window.removeEventListener(SAVE_ARCHIVE_EVENT, archived); }
});

it("bounds archive growth and permits replacement only with explicit external-copy confirmation", () => {
  const f = fixture({ [current]: "{broken" });
  for (let index = 0; index < MAX_RECOVERY_ARCHIVES; index++) f.disk.set(`${SAVE_RECOVERY_PREFIX}${index}`, `kept-${index}`);
  initializeRegistryPersistence(f.registry, f.storage);
  const preview = prepareRestore(encodeBackup(good), f.game, f.storage);
  expect(() => commitRestore(preview, f.game, false, f.storage)).toThrow("storage");
  expect(f.disk.get(current)).toBe("{broken");
  commitRestore(preview, f.game, false, f.storage, { externalCopyConfirmed: true });
  expect(f.disk.get(current)).toBe(good);
  expect([...f.disk.keys()].filter(key => key.startsWith(SAVE_RECOVERY_PREFIX))).toHaveLength(MAX_RECOVERY_ARCHIVES);
  for (let index = 0; index < MAX_RECOVERY_ARCHIVES; index++) expect(f.disk.get(`${SAVE_RECOVERY_PREFIX}${index}`)).toBe(`kept-${index}`);
});

it("reset clears obsolete fallback slots and compensates every slot if deletion fails", () => {
  const f = fixture({ [current]: good, [previous]: "old v2 bytes", [legacy]: "old v1 bytes" });
  initializeRegistryPersistence(f.registry, f.storage);
  const remove = f.storage.removeItem.bind(f.storage);
  vi.spyOn(f.storage, "removeItem").mockImplementation(key => {
    if (key === legacy) throw Error("denied");
    remove(key);
  });
  expect(resetGameProgress(f.registry, f.storage)).toBe(false);
  expect(f.disk.get(current)).toBe(good);
  expect(f.disk.get(previous)).toBe("old v2 bytes");
  expect(f.disk.get(legacy)).toBe("old v1 bytes");
  vi.restoreAllMocks();
  expect(resetGameProgress(f.registry, f.storage)).toBe(true);
  expect(f.disk.has(previous)).toBe(false);
  expect(f.disk.has(legacy)).toBe(false);
});

it("keeps failed reset compensation recoverable instead of raising a foreign-write conflict", () => {
  const saved = createEmptySave("en");
  saved.progress.captures = [{ id: "infinite-loop-slime", capturedAt: "2026-12-16T00:00:00Z" }];
  const original = JSON.stringify(saved);
  const f = fixture({ [current]: original, [previous]: "old fallback" });
  hydrateRegistry(f.registry, f.storage);
  const write = f.storage.setItem.bind(f.storage);
  let writes = 0;
  vi.spyOn(f.storage, "setItem").mockImplementation((key, raw) => {
    if (key === current && ++writes === 2) throw Error("rollback quota");
    write(key, raw);
  });
  vi.spyOn(f.storage, "removeItem").mockImplementation(() => { throw Error("delete denied"); });
  expect(resetGameProgress(f.registry, f.storage)).toBe(false);
  expect(f.disk.get(current)).not.toBe(original);
  expect(getSaveProtection(f.registry)?.records?.[current]).toBe(original);
  expect(() => assertSaveUnchanged(f.registry, f.storage)).not.toThrow();
  f.disk.set(current, "a genuinely foreign write");
  expect(() => assertSaveUnchanged(f.registry, f.storage)).toThrow();
});
