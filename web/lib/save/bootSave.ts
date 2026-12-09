import { parseSave, type StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import { validateBackupSave } from "@codigdex/game-core/save/backup";
import { SAVE_STORAGE_KEYS } from "@codigdex/game-core/save/storage";
import { normalizePromotionSelection } from "@codigdex/game-content/domain/gameProgress";
import { findJob } from "@codigdex/game-content/domain/player/jobs";

export const SAVE_PROTECTION_EVENT = "codigdex-save-protection";
export const SAVE_ARCHIVE_EVENT = "codigdex-save-archive";
export const SAVE_RECOVERY_PREFIX = "codigdex:save:recovery:";
export const MAX_RECOVERY_ARCHIVES = 3;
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

/** Read failures have no records; known originals on an unavailable state come from failed compensation. */
export function hasRecoveryOriginals(state: BootSave | undefined): state is BootSave & { records: SaveRecords } {
  return state?.status === "unavailable" && state.records !== undefined;
}

export function storedOriginalsMatch(records: SaveRecords, storage?: Pick<Storage, "getItem">): boolean {
  if (!storage) return false;
  try { return SAVE_KEYS.every(key => storage.getItem(key) === records[key]); }
  catch { return false; }
}

function inspect(raw: string) {
  try {
    const value = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) return { status: "damaged" as const };
    if (typeof value.version !== "number") return { status: "damaged" as const };
    if (![1, 2, 3].includes(value.version)) return { status: "unsupported" as const };
    const captures = value.version === 1 ? value.captures : value.progress?.captures;
    if (!Array.isArray(captures)) return { status: "damaged" as const };
    const save = parseSave(raw);
    if (!save) return { status: "damaged" as const };
    validateBackupSave(save);
    // Boot migration may supply old defaults, but must not silently discard records.
    if (captures.length !== save.progress.captures.length ||
      (value.version === 3 && (value.progress.careers.length !== save.progress.careers.length ||
        (value.progress.projects !== undefined && value.progress.projects.length !== (save.progress.projects?.length ?? 0))))) {
      return { status: "damaged" as const, salvage: save };
    }
    if (value.version === 3) validateBackupSave(value);
    // Apply the same supported legacy job aliases and promotion repair as runtime hydration.
    const migrated = value.version < 3 ? normalizePromotionSelection({
      ...save, player: { ...save.player, primaryJobId: findJob(save.player.primaryJobId).id },
    }) : save;
    return { status: "ready" as const, save: migrated };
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

export function readSaveRecords(storage: Pick<Storage, "getItem">): SaveRecords {
  return Object.fromEntries(SAVE_KEYS.map(key => [key, storage.getItem(key)]));
}

export function setSaveProtection(registry: object, state: BootSave) {
  if (isProtectedSave(state)) protection.set(registry, state);
  else protection.delete(registry);
  if (typeof window !== "undefined") window.dispatchEvent(new Event(SAVE_PROTECTION_EVENT));
}

type ArchiveStorage = Pick<Storage, "getItem" | "setItem"> & Partial<Pick<Storage, "length" | "key">>;

export function recoveryArchiveCount(storage: Partial<Pick<Storage, "length" | "key">>): number {
  if (storage.length === undefined || !storage.key) throw new Error("Cannot inspect recovery archives");
  let count = 0;
  for (let index = 0; index < storage.length; index++) {
    if (storage.key(index)?.startsWith(SAVE_RECOVERY_PREFIX)) count++;
  }
  return count;
}

function archiveId(content: string): string {
  // Deterministic, secure-context independent lookup; exact bytes below resolve hash collisions.
  let first = 2166136261, second = 5381;
  for (let index = 0; index < content.length; index++) {
    first = Math.imul(first ^ content.charCodeAt(index), 16777619);
    second = Math.imul(second, 33) ^ content.charCodeAt(index);
  }
  return `${(first >>> 0).toString(16)}-${(second >>> 0).toString(16)}-${content.length}`;
}

/** Archive once per original, or use the user's explicitly confirmed downloaded copy. */
export function archiveProtectedSave(registry: object, storage: ArchiveStorage, externalCopyConfirmed = false) {
  const state = getSaveProtection(registry);
  if (!state) return;
  if (!state.records) throw new Error("Save storage must be readable before recovery");
  // Failed compensation retains the prior bytes in memory even when disk contains the replacement.
  // commitRestore separately checks the current disk/live snapshot against its explicit preview.
  if (!hasRecoveryOriginals(state) && !storedOriginalsMatch(state.records, storage)) {
    throw new Error("Protected records changed; check them again");
  }
  if (externalCopyConfirmed) return;
  const content = recoveryFile(state.records);
  const base = `${SAVE_RECOVERY_PREFIX}${archiveId(content)}`;
  let key = base;
  for (let collision = 0; ; collision++) {
    const existing = storage.getItem(key);
    if (existing === content) return;
    if (existing === null) break;
    key = `${base}-${collision}`;
  }
  if (recoveryArchiveCount(storage) >= MAX_RECOVERY_ARCHIVES) throw new Error("Recovery archive limit reached");
  storage.setItem(key, content);
  if (typeof window !== "undefined") window.dispatchEvent(new Event(SAVE_ARCHIVE_EVENT));
}

export function recoveryFile(records: SaveRecords): string {
  return JSON.stringify({ format: "codigdex-save-recovery", formatVersion: 1, records }, null, 2);
}
