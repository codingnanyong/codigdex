import { afterEach, describe, expect, it, vi } from "vitest";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { SAVE_STORAGE_KEYS } from "@codigdex/game-core/save/storage";
import { SAVE_RECOVERY_PREFIX, recoveryArchiveCount } from "@/lib/save/bootSave";
import { readSlotSelection, requestSlotLaunch, SLOT_SESSION_KEY, slotKey, slotStorage } from "@/lib/save/saveSlots";
import { saveSlotSummaries } from "@/lib/save/slotSummary";

function storage(): Storage {
  const disk = new Map<string, string>();
  return {
    getItem: key => disk.get(key) ?? null,
    setItem: (key, value) => { disk.set(key, value); },
    removeItem: key => { disk.delete(key); },
    key: index => [...disk.keys()][index] ?? null,
    get length() { return disk.size; },
    clear: () => disk.clear(),
  };
}

describe("independent adventure slots", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("retains legacy slot 1 bytes and isolates progress and auxiliary records", () => {
    const disk = storage();
    const first = slotStorage(disk, 1), second = slotStorage(disk, 2), third = slotStorage(disk, 3);
    const keys = [SAVE_STORAGE_KEYS.current, SAVE_STORAGE_KEYS.previous,
      "codigdex:review:v1", "codigdex:learning-feedback:v1", "codigdex:open-source:encounters:v1"];
    for (const key of keys) {
      first.setItem(key, "first"); second.setItem(key, "second"); third.setItem(key, "third");
      expect(disk.getItem(key)).toBe("first");
      expect(second.getItem(key)).toBe("second");
      expect(third.getItem(key)).toBe("third");
    }
    second.clear();
    expect(second.length).toBe(0);
    expect(first.getItem(SAVE_STORAGE_KEYS.current)).toBe("first");
    expect(third.getItem(SAVE_STORAGE_KEYS.current)).toBe("third");
    expect(slotStorage(disk, 3)).toBe(third);
  });

  it("counts and exposes recovery archives only for the selected adventure", () => {
    const disk = storage(), second = slotStorage(disk, 2);
    disk.setItem(`${SAVE_RECOVERY_PREFIX}first`, "original1");
    second.setItem(`${SAVE_RECOVERY_PREFIX}second`, "original2");
    slotStorage(disk, 3).setItem(`${SAVE_RECOVERY_PREFIX}third`, "original3");
    expect(recoveryArchiveCount(disk)).toBe(1);
    expect(recoveryArchiveCount(second)).toBe(1);
    expect(second.key(0)).toBe(`${SAVE_RECOVERY_PREFIX}second`);
  });

  it("distinguishes empty, saved and protected slots without writing any records", () => {
    const disk = storage(), save = createEmptySave("ko");
    save.ui.tutorialOnboardingSeen = true;
    save.progress.captures.push({ id: "infinite-loop-slime", capturedAt: "2026-12-17T00:00:00Z" });
    disk.setItem(SAVE_STORAGE_KEYS.current, JSON.stringify(save));
    slotStorage(disk, 3).setItem(SAVE_STORAGE_KEYS.current, "{broken-original");
    const write = vi.spyOn(disk, "setItem");
    const summaries = saveSlotSummaries("ko", disk);
    expect(summaries.map(slot => [slot.hasProgress, slot.protected])).toEqual([
      [true, false], [false, false], [false, true],
    ]);
    expect(summaries[0].captures).toBe(1);
    expect(summaries[0].checkpoint).toBeTruthy();
    expect(summaries[2].title).toBe("보관된 기록");
    expect(write).not.toHaveBeenCalled();
  });

  it("shows unavailable slots as protected and never offers them as empty", () => {
    expect(saveSlotSummaries("en").every(slot => slot.protected && !slot.hasProgress)).toBe(true);
    const disk = storage();
    disk.getItem = () => { throw Error("denied"); };
    expect(saveSlotSummaries("en", disk).every(slot => slot.protected)).toBe(true);
  });

  it("selects a slot with one metadata write, preserving all adventure data", () => {
    const disk = storage(), session = storage();
    disk.setItem(SAVE_STORAGE_KEYS.current, "original");
    requestSlotLaunch(3, session);
    expect(readSlotSelection(session)).toBe(3);
    expect(JSON.parse(session.getItem(SLOT_SESSION_KEY)!)).toEqual({ slot: 3, launch: true });
    expect(disk.getItem(SAVE_STORAGE_KEYS.current)).toBe("original");
    session.setItem(SLOT_SESSION_KEY, '{"slot":9}');
    expect(() => readSlotSelection(session)).toThrow("Invalid save slot selection");
    expect(() => slotKey(9 as 1, "save")).toThrow("Unknown save slot");
  });

  it("pins the active engine and consumes launch once while preserving a new slot's language", async () => {
    vi.resetModules();
    const slots = await import("@/lib/save/saveSlots");
    const session = storage();
    vi.stubGlobal("window", { sessionStorage: session, localStorage: storage() });
    slots.requestSlotLaunch(3, session, "en");
    expect(slots.getActiveSlot()).toBe(3);
    expect(slots.slotLaunchLocale()).toBe("en");
    expect(slots.consumeSlotLaunch()).toBe(true);
    expect(slots.consumeSlotLaunch()).toBe(false);
    expect(slots.slotLaunchLocale()).toBe("en");
    slots.requestSlotLaunch(2, session, "ko");
    expect(slots.getActiveSlot()).toBe(3);
    expect(slots.consumeSlotLaunch()).toBe(false);
    expect(slots.gameStorage()).toBe(slots.slotStorage(window.localStorage, 3));
  });

  it("falls back to slot 1 without overwriting malformed selection metadata", async () => {
    vi.resetModules();
    const slots = await import("@/lib/save/saveSlots");
    const session = storage(); session.setItem(SLOT_SESSION_KEY, "{broken");
    vi.stubGlobal("window", { sessionStorage: session });
    expect(slots.getActiveSlot()).toBe(1);
    expect(slots.consumeSlotLaunch()).toBe(false);
    expect(session.getItem(SLOT_SESSION_KEY)).toBe("{broken");
  });

  it("uses the same validation for slot selection, launch and locale", async () => {
    vi.resetModules();
    const slots = await import("@/lib/save/saveSlots");
    const session = storage();
    vi.stubGlobal("window", { sessionStorage: session });
    const invalid = JSON.stringify({ slot: 99, launch: true, locale: "en" });
    session.setItem(SLOT_SESSION_KEY, invalid);
    expect(() => slots.readSlotSelection(session)).toThrow("Invalid save slot selection");
    expect(slots.getActiveSlot()).toBe(1);
    expect(slots.slotLaunchLocale()).toBeUndefined();
    expect(slots.consumeSlotLaunch()).toBe(false);
    expect(session.getItem(SLOT_SESSION_KEY)).toBe(invalid);
    session.setItem(SLOT_SESSION_KEY, JSON.stringify({ slot: 1, launch: true, locale: "unknown" }));
    expect(slots.slotLaunchLocale()).toBeUndefined();
    expect(slots.consumeSlotLaunch()).toBe(true);
    expect(JSON.parse(session.getItem(SLOT_SESSION_KEY)!)).toEqual({ slot: 1 });
  });
});
