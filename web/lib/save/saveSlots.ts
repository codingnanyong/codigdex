/** Slot 1 retains the original storage keys; the other adventures are isolated. */
import { isLocale, type Locale } from "@codigdex/game-core/i18n/locale";
import { gameRootStorage } from "../account/cloudStorage";

export const SAVE_SLOT_IDS = [1, 2, 3] as const;
export type SaveSlotId = (typeof SAVE_SLOT_IDS)[number];
export const SLOT_SESSION_KEY = "codigdex:active-slot:v1";
export const OPEN_SAVE_SLOTS = "codigdex-open-save-slots";
const SLOT_PREFIX = "codigdex:slot:";
const stores = new WeakMap<Storage, Map<SaveSlotId, Storage>>();
let activeSlot: SaveSlotId | undefined;

interface SlotSelection {
  slot: SaveSlotId;
  launch: boolean;
  locale?: Locale;
}

function isSlotId(value: unknown): value is SaveSlotId {
  return SAVE_SLOT_IDS.some(id => id === value);
}

export function slotKey(id: SaveSlotId, key: string): string {
  if (!isSlotId(id)) throw new Error("Unknown save slot");
  return id === 1 ? key : `${SLOT_PREFIX}${id}:${key}`;
}

/** A stable identity is required by the save conflict baseline. */
export function slotStorage(storage: Storage, id: SaveSlotId): Storage {
  slotKey(id, "");
  if (id === 1) return storage;
  let slots = stores.get(storage);
  if (!slots) { slots = new Map(); stores.set(storage, slots); }
  const existing = slots.get(id);
  if (existing) return existing;
  const prefix = slotKey(id, "");
  const keys = () => {
    const result: string[] = [];
    for (let index = 0; index < storage.length; index++) {
      const key = storage.key(index);
      if (key?.startsWith(prefix)) result.push(key.slice(prefix.length));
    }
    return result;
  };
  const scoped: Storage = {
    getItem: key => storage.getItem(slotKey(id, key)),
    setItem: (key, value) => storage.setItem(slotKey(id, key), value),
    removeItem: key => storage.removeItem(slotKey(id, key)),
    key: index => keys()[index] ?? null,
    get length() { return keys().length; },
    clear: () => keys().forEach(key => storage.removeItem(slotKey(id, key))),
  };
  slots.set(id, scoped);
  return scoped;
}

/** One decoder for selection, launch and locale; malformed bytes stay untouched. */
function readSelection(session: Pick<Storage, "getItem">): SlotSelection | undefined {
  const raw = session.getItem(SLOT_SESSION_KEY);
  if (!raw) return undefined;
  const selection = JSON.parse(raw);
  if (!isSlotId(selection?.slot)) throw new Error("Invalid save slot selection");
  return {
    slot: selection.slot,
    launch: selection.launch === true,
    locale: isLocale(selection.locale) ? selection.locale : undefined,
  };
}

export function readSlotSelection(session: Pick<Storage, "getItem">): SaveSlotId {
  return readSelection(session)?.slot ?? 1;
}

export function getActiveSlot(): SaveSlotId {
  // Pin a running engine to its slot, including during navigation/teardown.
  if (activeSlot === undefined) {
    try { activeSlot = readSlotSelection(window.sessionStorage); }
    catch { activeSlot = 1; }
  }
  return activeSlot;
}

export function gameStorage(): Storage {
  return slotStorage(gameRootStorage(), getActiveSlot());
}

export function requestSlotLaunch(id: SaveSlotId, session: Pick<Storage, "setItem">, locale?: Locale) {
  if (!isSlotId(id)) throw new Error("Unknown save slot");
  // One atomic metadata write. No adventure data is copied or deleted.
  session.setItem(SLOT_SESSION_KEY, JSON.stringify({ slot: id, launch: true, ...(locale ? { locale } : {}) }));
}

/** Keep the chooser's language across retries until the adventure has its own save. */
export function slotLaunchLocale(): Locale | undefined {
  try {
    const selection = readSelection(window.sessionStorage);
    return selection?.slot === getActiveSlot() ? selection.locale : undefined;
  } catch { return undefined; }
}

export function consumeSlotLaunch(): boolean {
  const session = window.sessionStorage;
  let selection;
  try { selection = readSelection(session); }
  catch { return false; }
  if (selection?.slot !== getActiveSlot() || selection?.launch !== true) return false;
  session.setItem(SLOT_SESSION_KEY, JSON.stringify({
    slot: getActiveSlot(), ...(isLocale(selection.locale) ? { locale: selection.locale } : {}),
  }));
  return true;
}
