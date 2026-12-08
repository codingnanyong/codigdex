import type Phaser from "phaser";
import { BackupError, decodeBackup } from "@codigdex/game-core/save/backup";
import type { StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import { normalizePromotionSelection } from "@codigdex/game-content/domain/gameProgress";
import { findJob, findSecondaryJob, findTertiaryJob } from "@codigdex/game-content/domain/player/jobs";
import { applySaveToRegistry, readLocale, SAVE_CHANGE_EVENT, SAVE_STORAGE_KEY, snapshotRegistry } from "../phaser/registryAdapter";
import { announceLocale } from "../phaser/i18n";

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
  if (JSON.stringify(normalized) !== JSON.stringify(save)) throw new BackupError("invalid");
  return save;
}

export function prepareRestore(raw: string, game: Phaser.Game, storage: Pick<Storage, "getItem">): RestorePreview {
  const save = validateContent(decodeBackup(raw));
  try {
    return { save, previousRaw: storage.getItem(SAVE_STORAGE_KEY), previousLive: JSON.stringify(snapshotRegistry(game.registry)) };
  } catch { throw new BackupError("storage"); }
}

/** Synchronous commit: storage succeeds before any live game fields can change. */
export function commitRestore(
  preview: RestorePreview, game: Phaser.Game, blocked: boolean, storage: Pick<Storage, "getItem" | "setItem">,
) {
  if (blocked || !canRestoreAtHome(game)) throw new BackupError("blocked");
  try {
    if (storage.getItem(SAVE_STORAGE_KEY) !== preview.previousRaw ||
        JSON.stringify(snapshotRegistry(game.registry)) !== preview.previousLive) throw new BackupError("changed");
    storage.setItem(SAVE_STORAGE_KEY, JSON.stringify(preview.save));
  } catch (error) {
    if (error instanceof BackupError) throw error;
    throw new BackupError("storage");
  }
  applySaveToRegistry(game.registry, preview.save, { persist: false });
  announceLocale(readLocale(game.registry));
  window.dispatchEvent(new Event(SAVE_CHANGE_EVENT));
  game.scene.getScene("intro").scene.restart();
}
