// @vitest-environment happy-dom
import type Phaser from "phaser";
import { expect, it, vi } from "vitest";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { hydrateRegistry, initializeRegistryPersistence, persistRegistry, SAVE_STORAGE_KEY, snapshotRegistry } from "@/lib/phaser/registryAdapter";
import { writeAccountSave } from "@/lib/save/accountSave";
import { assertSaveUnchanged, hasSaveConflict } from "@/lib/save/saveConflict";
import { getSaveProtection } from "@/lib/save/bootSave";
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import type { StoredGameStateV3 } from "@codigdex/game-core/save/schema";

const accountHost = vi.hoisted(() => ({
  writeSave: undefined as undefined | ((save: StoredGameStateV3) => Promise<void>),
  sync: vi.fn(),
}));
vi.mock("@/lib/account/client", () => ({ getBrowserSupabase: () => null }));
vi.mock("@codigdex/game-account", () => ({
  ACCOUNT_PROVIDERS: [],
  ACCOUNT_STATUS_COPY: { ko: { "signed-out": "로그아웃" }, en: { "signed-out": "Signed out" } },
  useAccount(options: { writeSave(save: StoredGameStateV3): Promise<void> }) {
    accountHost.writeSave = options.writeSave;
    return { session: null, status: "signed-out", authReady: true, sync: accountHost.sync };
  },
}));

function fixture(raw = JSON.stringify(createEmptySave("ko"))) {
  const disk = new Map<string, string>([[SAVE_STORAGE_KEY, raw]]);
  const storage = {
    getItem: (key: string) => disk.get(key) ?? null,
    setItem: (key: string, value: string) => { disk.set(key, value); },
    removeItem: (key: string) => { disk.delete(key); },
  };
  const data = new Map<string, unknown>(), listeners: (() => void)[] = [];
  const registry = {
    get: (key: string) => data.get(key),
    set(key: string, value: unknown) { data.set(key, value); for (const listener of listeners) listener(); },
    events: { on(_event: string, listener: () => void) { listeners.push(listener); } },
  } as unknown as Phaser.Data.DataManager;
  initializeRegistryPersistence(registry, storage as Storage);
  return { registry, storage, disk, raw };
}

it("accepts a different account save and then ordinary autosave without a false conflict", () => {
  const f = fixture(), incoming = createEmptySave("en");
  incoming.progress.captures = [{ id: "infinite-loop-slime", capturedAt: "2026-12-16T00:00:00Z" }];
  writeAccountSave(f.registry, incoming, f.storage);
  expect(snapshotRegistry(f.registry)).toEqual(incoming);
  expect(JSON.parse(f.disk.get(SAVE_STORAGE_KEY)!)).toEqual(incoming);
  f.registry.set("tutorialOnboardingSeen", true);
  expect(persistRegistry(f.registry, f.storage as Storage)).toBe(true);
  expect(hasSaveConflict(f.registry)).toBe(false);
  expect(JSON.parse(f.disk.get(SAVE_STORAGE_KEY)!).progress.captures).toEqual(incoming.progress.captures);
});

it("routes the actual account panel callback through guarded persistence", async () => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  const { AccountPanel } = await import("@/components/save/AccountPanel");
  const f = fixture();
  localStorage.clear(); localStorage.setItem(SAVE_STORAGE_KEY, f.raw);
  hydrateRegistry(f.registry, localStorage);
  const host = document.createElement("div"), canvas = document.createElement("canvas");
  host.className = "game-shell"; host.append(canvas); document.body.append(host);
  const mount = document.createElement("div"); host.append(mount);
  const root = createRoot(mount);
  const game = { registry: f.registry, canvas, scene: { getScenes: () => [] } } as unknown as Phaser.Game;
  try {
    await act(async () => root.render(createElement(AccountPanel, {
      game, locale: "ko", open: false, onOpenChange() {},
    })));
    const incoming = createEmptySave("en");
    incoming.progress.captures = [{ id: "infinite-loop-slime", capturedAt: "2026-12-16T00:00:00Z" }];
    await act(async () => accountHost.writeSave!(incoming));
    expect(snapshotRegistry(f.registry)).toEqual(incoming);
    expect(hasSaveConflict(f.registry)).toBe(false);
    expect(persistRegistry(f.registry, localStorage)).toBe(true);
    expect(JSON.parse(localStorage.getItem(SAVE_STORAGE_KEY)!)).toEqual(incoming);
  } finally {
    await act(async () => root.unmount()); host.remove(); localStorage.clear();
  }
});

it.each([false, true])("rejects foreign records before any account write, including an existing conflict (%s)", sticky => {
  const f = fixture(), before = snapshotRegistry(f.registry);
  const latest = JSON.stringify(createEmptySave("en"));
  f.disk.set(SAVE_STORAGE_KEY, latest);
  if (sticky) expect(() => assertSaveUnchanged(f.registry, f.storage)).toThrow();
  const write = vi.spyOn(f.storage, "setItem");
  expect(() => writeAccountSave(f.registry, createEmptySave("ko"), f.storage)).toThrow();
  expect(write).not.toHaveBeenCalled();
  expect(f.disk.get(SAVE_STORAGE_KEY)).toBe(latest);
  expect(snapshotRegistry(f.registry)).toEqual(before);
});

it("preserves protected originals and never applies an account save on quota failure", () => {
  const protectedState = fixture("{damaged-original");
  expect(() => writeAccountSave(protectedState.registry, createEmptySave("en"), protectedState.storage)).toThrow("blocked");
  expect(protectedState.disk.get(SAVE_STORAGE_KEY)).toBe("{damaged-original");
  const f = fixture(), before = snapshotRegistry(f.registry);
  vi.spyOn(f.storage, "setItem").mockImplementation(() => { throw Error("quota"); });
  expect(() => writeAccountSave(f.registry, createEmptySave("en"), f.storage)).toThrow("storage");
  expect(snapshotRegistry(f.registry)).toEqual(before);
  expect(f.disk.get(SAVE_STORAGE_KEY)).toBe(f.raw);
});

it.each([false, true])("restores both stores after failed application and retains originals if rollback fails (%s)", failedRollback => {
  const f = fixture(), before = snapshotRegistry(f.registry);
  const write = f.storage.setItem.bind(f.storage); let writes = 0;
  vi.spyOn(f.storage, "setItem").mockImplementation((key, value) => {
    if (++writes === 2 && failedRollback) throw Error("rollback quota");
    write(key, value);
  });
  const set = f.registry.set.bind(f.registry);
  vi.spyOn(f.registry, "set").mockImplementationOnce(set).mockImplementationOnce(() => { throw Error("apply"); });
  expect(() => writeAccountSave(f.registry, createEmptySave("en"), f.storage)).toThrow(failedRollback ? "recovery" : "restore");
  expect(snapshotRegistry(f.registry)).toEqual(before);
  if (failedRollback) {
    expect(getSaveProtection(f.registry)?.records?.[SAVE_STORAGE_KEY]).toBe(f.raw);
    expect(persistRegistry(f.registry, f.storage as Storage)).toBe(false);
  } else {
    expect(f.disk.get(SAVE_STORAGE_KEY)).toBe(f.raw);
    expect(persistRegistry(f.registry, f.storage as Storage)).toBe(true);
  }
});
