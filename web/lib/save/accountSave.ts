import type Phaser from "phaser";
import type { StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import { BackupError } from "@codigdex/game-core/save/backup";
import { applySaveToRegistry, SAVE_CHANGE_EVENT, SAVE_STORAGE_KEY, snapshotRegistry } from "../phaser/registryAdapter";
import { getSaveProtection, setSaveProtection } from "./bootSave";
import { assertSaveUnchanged, rememberSaveRecords } from "./saveConflict";
import { replaceSaveRecords, restoreSaveRecords } from "./saveReplacement";

/** Account sync is another same-tab writer, not an external storage change. */
export function writeAccountSave(
  registry: Phaser.Data.DataManager,
  next: StoredGameStateV3,
  storage: Pick<Storage, "getItem" | "setItem" | "removeItem">,
) {
  if (getSaveProtection(registry)) throw new BackupError("blocked");
  const records = assertSaveUnchanged(registry, storage);
  const previous = snapshotRegistry(registry);
  const raw = JSON.stringify(next);
  replaceSaveRecords(storage, raw, records);
  try {
    // Avoid a second, intermediate autosave against the prior disk baseline.
    applySaveToRegistry(registry, next, { persist: false });
  } catch {
    let recovered = restoreSaveRecords(storage, records);
    try { applySaveToRegistry(registry, previous, { persist: false }); }
    catch { recovered = false; }
    try { rememberSaveRecords(registry, storage, recovered ? records : undefined); }
    catch { recovered = false; }
    if (!recovered) setSaveProtection(registry, { status: "unavailable", records });
    throw new BackupError(recovered ? "restore" : "recovery");
  }
  rememberSaveRecords(registry, storage, { ...records, [SAVE_STORAGE_KEY]: raw });
  window.dispatchEvent(new Event(SAVE_CHANGE_EVENT));
}
