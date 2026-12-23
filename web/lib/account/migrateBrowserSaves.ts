import { CLOUD_SLOT_IDS, isCloudAuxiliaryKey } from "@codigdex/game-core/save/cloud";
import { SAVE_STORAGE_KEYS } from "@codigdex/game-core/save/storage";
import type { CloudSaveController } from "@codigdex/game-account/cloud/controller";
import { readBootSave } from "../save/bootSave";
import { slotStorage } from "../save/saveSlots";

/** Explicit import never overwrites an occupied cloud slot or removes unconfirmed bytes. */
export async function migrateBrowserSaves(controller: CloudSaveController, browser: Storage) {
  if (!controller.isWritable() || controller.snapshot() !== "saved" || controller.hasUnsavedChanges()) {
    throw new Error("Cloud saves must be confirmed before importing");
  }
  let count = 0;
  for (const slot of CLOUD_SLOT_IDS) {
    const target = slotStorage(controller.storage, slot);
    if (target.getItem(SAVE_STORAGE_KEYS.current)) continue;
    const source = slotStorage(browser, slot);
    const boot = readBootSave(source);
    if (!boot.save || !["ready", "migrated"].includes(boot.status)) continue;
    const records: { key: string; raw: string }[] = [];
    for (let index = 0; index < source.length; index++) {
      const key = source.key(index)!;
      if ((Object.values(SAVE_STORAGE_KEYS) as string[]).includes(key) || isCloudAuxiliaryKey(key)) {
        const raw = source.getItem(key);
        if (raw !== null) records.push({ key, raw });
      }
    }
    target.setItem(SAVE_STORAGE_KEYS.current, JSON.stringify(boot.save));
    for (const record of records) {
      if (isCloudAuxiliaryKey(record.key)) target.setItem(record.key, record.raw);
    }
    await controller.flush();
    if (!controller.isWritable() || controller.snapshot() !== "saved" || controller.hasUnsavedChanges()) {
      throw new Error("Cloud import was not confirmed");
    }
    for (const { key, raw } of records) {
      if (source.getItem(key) === raw) source.removeItem(key);
    }
    count++;
  }
  return count;
}
