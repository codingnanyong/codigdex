import type Phaser from "phaser";
import { BackupError, decodeBackup, validateBackupSave } from "@codigdex/game-core/save/backup";
import type { StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import { normalizePromotionSelection } from "@codigdex/game-content/domain/gameProgress";
import { findJob, findSecondaryJob, findTertiaryJob } from "@codigdex/game-content/domain/player/jobs";
import { applySaveToRegistry, readLocale, SAVE_CHANGE_EVENT, SAVE_STORAGE_KEY, snapshotRegistry } from "../phaser/registryAdapter";
import { announceLocale } from "../phaser/i18n";
import { archiveProtectedSave, getSaveProtection, setSaveProtection } from "./bootSave";

export interface RestorePreview {
  save: StoredGameStateV3;
  previousRaw: string | null;
  previousLive: string;
}

export function canRestoreAtHome(game: Phaser.Game): boolean {
  const scenes = game.scene.getScenes(false).filter(scene => scene.sys.isActive() || scene.sys.isPaused());
  return scenes.length === 1 && scenes[0].sys.settings.key === "intro";
}

function validateContent(save: StoredGameStateV3): StoredGameStateV3 {
  if (findJob(save.player.primaryJobId).id !== save.player.primaryJobId ||
      (save.player.secondaryJobId !== null && !findSecondaryJob(save.player.secondaryJobId)) ||
      (save.player.tertiaryJobId !== null && !findTertiaryJob(save.player.tertiaryJobId))) {
    throw new BackupError("invalid");
  }
  const normalized = normalizePromotionSelection(save);
  // Reject records that today's runtime would silently repair, rather than claim exact restoration.
  if (JSON.stringify(validateBackupSave(normalized)) !== JSON.stringify(save)) throw new BackupError("invalid");
  return save;
}

export function prepareRestore(raw: string, game: Phaser.Game, storage: Pick<Storage, "getItem">): RestorePreview {
  const save = validateContent(decodeBackup(raw));
  try {
    return { save, previousRaw: storage.getItem(SAVE_STORAGE_KEY), previousLive: JSON.stringify(snapshotRegistry(game.registry)) };
  } catch { throw new BackupError("storage"); }
}

/** Persist first; compensate both state stores if applying the live state fails. */
export function commitRestore(
  preview: RestorePreview, game: Phaser.Game, blocked: boolean,
  storage: Pick<Storage, "getItem" | "setItem" | "removeItem">,
) {
  if (blocked || !canRestoreAtHome(game)) throw new BackupError("blocked");
  try {
    if (storage.getItem(SAVE_STORAGE_KEY) !== preview.previousRaw ||
        JSON.stringify(snapshotRegistry(game.registry)) !== preview.previousLive) throw new BackupError("changed");
    archiveProtectedSave(game.registry, storage);
    storage.setItem(SAVE_STORAGE_KEY, JSON.stringify(preview.save));
  } catch (error) {
    if (error instanceof BackupError) throw error;
    throw new BackupError("storage");
  }
  try {
    applySaveToRegistry(game.registry, preview.save, { persist: false });
    announceLocale(readLocale(game.registry));
    game.scene.getScene("intro").scene.restart();
    setSaveProtection(game.registry, { status: "ready" });
    window.dispatchEvent(new Event(SAVE_CHANGE_EVENT));
  } catch {
    let recovered = true;
    try {
      applySaveToRegistry(game.registry, JSON.parse(preview.previousLive), { persist: false });
      announceLocale(readLocale(game.registry));
    } catch { recovered = false; }
    if (!recovered && !getSaveProtection(game.registry)) {
      setSaveProtection(game.registry, { status: "unavailable" });
    }
    try {
      if (preview.previousRaw === null) storage.removeItem(SAVE_STORAGE_KEY);
      else storage.setItem(SAVE_STORAGE_KEY, preview.previousRaw);
    } catch { recovered = false; }
    window.dispatchEvent(new Event(SAVE_CHANGE_EVENT));
    throw new BackupError(recovered ? "restore" : "recovery");
  }
}
