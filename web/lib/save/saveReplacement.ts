import { BackupError } from "@codigdex/game-core/save/backup";
import { SAVE_STORAGE_KEYS } from "@codigdex/game-core/save/storage";
import type { SaveRecords } from "./bootSave";

type StorageWriter = Pick<Storage, "setItem" | "removeItem">;

/** Attempt every compensation even if one key is temporarily unavailable. */
export function restoreSaveRecords(storage: StorageWriter, records: SaveRecords): boolean {
  let recovered = true;
  for (const [key, raw] of Object.entries(records)) {
    try {
      if (raw === null) storage.removeItem(key);
      else storage.setItem(key, raw);
    } catch { recovered = false; }
  }
  return recovered;
}

export function replaceSaveRecords(storage: StorageWriter, raw: string, previous: SaveRecords, reset = false) {
  let written = false;
  try {
    storage.setItem(SAVE_STORAGE_KEYS.current, raw);
    written = true;
    if (reset) {
      storage.removeItem(SAVE_STORAGE_KEYS.previous);
      storage.removeItem(SAVE_STORAGE_KEYS.legacy);
    }
  } catch {
    if (written && !restoreSaveRecords(storage, previous)) throw new BackupError("recovery");
    throw new BackupError("storage");
  }
}
