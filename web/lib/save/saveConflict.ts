import { readSaveRecords, type SaveRecords } from "./bootSave";

export const SAVE_CONFLICT_EVENT = "codigdex-save-conflict";
const baselines = new WeakMap<object, WeakMap<object, SaveRecords>>();
const conflicts = new WeakSet<object>();

export function hasSaveConflict(registry: object): boolean {
  return conflicts.has(registry);
}

export function markSaveConflict(registry: object) {
  conflicts.add(registry);
  if (typeof window !== "undefined") window.dispatchEvent(new Event(SAVE_CONFLICT_EVENT));
}

export function rememberSaveRecords(registry: object, storage: Pick<Storage, "getItem">, records = readSaveRecords(storage)) {
  let stores = baselines.get(registry);
  if (!stores) { stores = new WeakMap(); baselines.set(registry, stores); }
  stores.set(storage, records);
}

/** The browser writer lock serializes read/check/write. Compare exact bytes too:
 * old app tabs or other same-origin clients may not participate in that lock.
 */
export function assertSaveUnchanged(registry: object, storage: Pick<Storage, "getItem">) {
  const baseline = baselines.get(registry)?.get(storage);
  const records = readSaveRecords(storage);
  if (conflicts.has(registry) || (baseline &&
    JSON.stringify(records) !== JSON.stringify(baseline))) {
    markSaveConflict(registry);
    throw new Error("Save changed in another tab");
  }
  return records;
}
