import { parseSave, type StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import { validateBackupSave } from "@codigdex/game-core/save/backup";
import { SAVE_STORAGE_KEYS } from "@codigdex/game-core/save/storage";

export const SAVE_PROTECTION_EVENT = "codigdex-save-protection";
export const SAVE_RECOVERY_PREFIX = "codigdex:save:recovery:";
export const SAVE_KEYS = Object.values(SAVE_STORAGE_KEYS);
export type SaveRecords = Record<string, string | null>;
export type BootSaveStatus = "empty" | "ready" | "migrated" | "damaged" | "unsupported" | "unavailable";
export interface BootSave {
  status: BootSaveStatus;
  records?: SaveRecords;
  save?: StoredGameStateV3;
  fallback?: boolean;
}

const protection = new WeakMap<object, BootSave>();
export const isProtectedSave = (state: BootSave) =>
  state.status === "damaged" || state.status === "unsupported" || state.status === "unavailable";

function inspect(raw: string) {
  try {
    const value = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) return { status: "damaged" as const };
    if (typeof value.version !== "number") return { status: "damaged" as const };
    if (![1, 2, 3].includes(value.version)) return { status: "unsupported" as const };
    const save = parseSave(raw);
    if (!save) return { status: "damaged" as const };
    validateBackupSave(save);
    // Boot migration may supply old defaults, but must not silently discard records.
    const captures = value.version === 1 ? value.captures : value.progress?.captures;
    if (captures.length !== save.progress.captures.length ||
      (value.version === 3 && (value.progress.careers.length !== save.progress.careers.length ||
        (value.progress.projects !== undefined && value.progress.projects.length !== (save.progress.projects?.length ?? 0))))) {
      return { status: "damaged" as const, salvage: save };
    }
    if (value.version === 3) validateBackupSave(value);
    return { status: "ready" as const, save };
  } catch { return { status: "damaged" as const }; }
}

export function readBootSave(storage?: Pick<Storage, "getItem">): BootSave {
  if (!storage) return { status: "unavailable" };
  const records: SaveRecords = {};
  try {
    for (const key of SAVE_KEYS) records[key] = storage.getItem(key);
  } catch { return { status: "unavailable" }; }
  const populated = SAVE_KEYS.filter(key => records[key] !== null);
  if (!populated.length) return { status: "empty", records };
  const inspected = populated.map(key => ({ key, ...inspect(records[key]!) }));
  const first = inspected[0];
  const valid = inspected.find(entry => entry.status === "ready");
  if (first.status !== "ready") {
    return { status: first.status, records, save: valid?.save ?? first.salvage, fallback: !!valid };
  }
  return {
    status: first.key === SAVE_STORAGE_KEYS.current ? "ready" : "migrated",
    records, save: valid?.save,
  };
}

export function getSaveProtection(registry: object): BootSave | undefined {
  const state = protection.get(registry);
  return state && isProtectedSave(state) ? state : undefined;
}

export function setSaveProtection(registry: object, state: BootSave) {
  if (isProtectedSave(state)) protection.set(registry, state);
  else protection.delete(registry);
  if (typeof window !== "undefined") window.dispatchEvent(new Event(SAVE_PROTECTION_EVENT));
}

/** Keep every source byte before an explicitly confirmed replacement. Never replace an earlier archive. */
export function archiveProtectedSave(registry: object, storage: Pick<Storage, "getItem" | "setItem">) {
  const state = getSaveProtection(registry);
  if (!state) return;
  if (!state.records) throw new Error("Save storage must be readable before recovery");
  for (const key of SAVE_KEYS) {
    if (storage.getItem(key) !== state.records[key]) throw new Error("Protected records changed; check them again");
  }
  const id = crypto.randomUUID();
  storage.setItem(`${SAVE_RECOVERY_PREFIX}${id}`, recoveryFile(state.records));
}

export function recoveryFile(records: SaveRecords): string {
  return JSON.stringify({ format: "codigdex-save-recovery", formatVersion: 1, records }, null, 2);
}
