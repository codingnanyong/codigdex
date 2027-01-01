import type Phaser from "phaser";
import { BackupError, decodeBackup, validateBackupSave } from "@codigdex/game-core/save/backup";
import type { StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import { normalizePromotionSelection } from "@codigdex/game-content/domain/gameProgress";
import { findJob, findSecondaryJob, findTertiaryJob } from "@codigdex/game-content/domain/player/jobs";
import { applySaveToRegistry, hydrateRegistry, readLocale, SAVE_CHANGE_EVENT, SAVE_STORAGE_KEY, snapshotRegistry } from "../phaser/registryAdapter";
import { announceLocale } from "../phaser/i18n";
import { archiveProtectedSave, getSaveProtection, hasRecoveryOriginals, readSaveRecords, setSaveProtection, type SaveRecords } from "./bootSave";
import { replaceSaveRecords, restoreSaveRecords } from "./saveReplacement";
import { assertSaveUnchanged, hasSaveConflict, rememberSaveRecords } from "./saveConflict";

export interface RestorePreview {
  save: StoredGameStateV3;
  previousRaw: string | null;
  previousLive: string;
  previousRecords: SaveRecords;
}

export function canRestoreAtHome(game: Phaser.Game): boolean {
  // Settings is an overlay; the underlying adventure still determines whether
  // a restore is safe. A battle beneath settings must remain blocked.
  const scenes = game.scene.getScenes(false).filter(scene =>
    (scene.sys.isActive() || scene.sys.isPaused()) && scene.sys.settings.key !== "settings");
  return scenes.length === 1 && scenes[0].sys.settings.key === "intro";
}

/** Refresh the engine and its React consumers together after storage access recovers. */
export function retryStoredSave(game: Phaser.Game, blocked: boolean, storage: Storage) {
  if (blocked || hasSaveConflict(game.registry) || !canRestoreAtHome(game)) throw new BackupError("blocked");
  const restored = hydrateRegistry(game.registry, storage);
  if (!restored && hasRecoveryOriginals(getSaveProtection(game.registry))) throw new BackupError("recovery");
  announceLocale(readLocale(game.registry));
  game.scene.getScene("intro").scene.restart();
  window.dispatchEvent(new Event(SAVE_CHANGE_EVENT));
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
    const previousRecords = readSaveRecords(storage);
    return { save, previousRecords, previousRaw: previousRecords[SAVE_STORAGE_KEY], previousLive: JSON.stringify(snapshotRegistry(game.registry)) };
  } catch { throw new BackupError("storage"); }
}

/** Persist first; compensate both state stores if applying the live state fails. */
export function commitRestore(
  preview: RestorePreview, game: Phaser.Game, blocked: boolean,
  storage: Pick<Storage, "getItem" | "setItem" | "removeItem"> & Partial<Pick<Storage, "length" | "key">>,
  options: { externalCopyConfirmed?: boolean; reset?: boolean } = {},
) {
  if (blocked || !canRestoreAtHome(game)) throw new BackupError("blocked");
  try {
    try { assertSaveUnchanged(game.registry, storage); }
    catch { throw new BackupError("changed"); }
    if (JSON.stringify(readSaveRecords(storage)) !== JSON.stringify(preview.previousRecords) ||
        JSON.stringify(snapshotRegistry(game.registry)) !== preview.previousLive) throw new BackupError("changed");
    archiveProtectedSave(game.registry, storage, options.externalCopyConfirmed);
    replaceSaveRecords(storage, JSON.stringify(preview.save), preview.previousRecords, options.reset);
  } catch (error) {
    if (error instanceof BackupError && error.code === "recovery") {
      setSaveProtection(game.registry, { status: "unavailable", records: preview.previousRecords });
    }
    if (error instanceof BackupError) throw error;
    throw new BackupError("storage");
  }
  try {
    applySaveToRegistry(game.registry, preview.save, { persist: false });
    announceLocale(readLocale(game.registry));
    game.scene.getScene("intro").scene.restart();
    rememberSaveRecords(game.registry, storage, options.reset ? {
      ...Object.fromEntries(Object.keys(preview.previousRecords).map(key => [key, null])),
      [SAVE_STORAGE_KEY]: JSON.stringify(preview.save),
    } : { ...preview.previousRecords, [SAVE_STORAGE_KEY]: JSON.stringify(preview.save) });
    setSaveProtection(game.registry, { status: "ready" });
    window.dispatchEvent(new Event(SAVE_CHANGE_EVENT));
  } catch {
    let recovered = true;
    try {
      applySaveToRegistry(game.registry, JSON.parse(preview.previousLive), { persist: false });
      announceLocale(readLocale(game.registry));
    } catch { recovered = false; }
    if (!restoreSaveRecords(storage, preview.previousRecords)) recovered = false;
    // A failed rollback may leave our own replacement on disk. Track those
    // known bytes while retaining the originals in save protection for recovery.
    try { rememberSaveRecords(game.registry, storage, recovered ? preview.previousRecords : undefined); } catch { recovered = false; }
    if (!recovered) setSaveProtection(game.registry, { status: "unavailable", records: preview.previousRecords });
    window.dispatchEvent(new Event(SAVE_CHANGE_EVENT));
    throw new BackupError(recovered ? "restore" : "recovery");
  }
}
