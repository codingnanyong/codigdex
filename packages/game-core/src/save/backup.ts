import { createSave, type StoredGameStateV3 } from "./schema";
import { isLocale } from "../i18n/locale";

export const MAX_BACKUP_BYTES = 2 * 1024 * 1024;
export const BACKUP_FORMAT = "codigdex-save-backup";
export type BackupErrorCode =
  | "size" | "format" | "version" | "invalid" | "missing"
  | "storage" | "changed" | "blocked" | "restore" | "recovery";

export class BackupError extends Error {
  constructor(public readonly code: BackupErrorCode) {
    super(code);
  }
}

type RecordValue = Record<string, unknown>;
const record = (value: unknown): value is RecordValue =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const identifier = (value: unknown): value is string =>
  typeof value === "string" && value.length > 0 && value.length <= 128 && !/[\u0000-\u001f]/.test(value);
const timestamp = (value: unknown): value is string =>
  typeof value === "string" && value.length <= 64 && Number.isFinite(Date.parse(value));

function entries<T>(value: unknown, valid: (entry: RecordValue) => boolean): T[] {
  if (!Array.isArray(value) || value.length > 10000) throw new BackupError("invalid");
  const ids = new Set<string>();
  for (const entry of value) {
    if (!record(entry) || !identifier(entry.id) || ids.has(entry.id) || !valid(entry)) {
      throw new BackupError("invalid");
    }
    ids.add(entry.id);
  }
  return value as T[];
}

/** Unlike boot-time parseSave, file import must never silently drop broken entries. */
export function validateBackupSave(value: unknown): StoredGameStateV3 {
  if (!record(value)) throw new BackupError("invalid");
  if (value.version !== 3) throw new BackupError("version");
  const { progress, player, ui } = value;
  if (!record(progress) || !record(player) || !record(ui)) throw new BackupError("invalid");
  if (!identifier(player.primaryJobId) ||
      !(player.secondaryJobId === null || identifier(player.secondaryJobId)) ||
      !(player.tertiaryJobId === null || identifier(player.tertiaryJobId)) ||
      typeof ui.tutorialOnboardingSeen !== "boolean" ||
      (ui.locale !== undefined && !isLocale(ui.locale)) ||
      (ui.checkpointId !== undefined && !identifier(ui.checkpointId))) {
    throw new BackupError("invalid");
  }
  const captures = entries<StoredGameStateV3["progress"]["captures"][number]>(
    progress.captures, entry => timestamp(entry.capturedAt),
  );
  const careers = entries<StoredGameStateV3["progress"]["careers"][number]>(
    progress.careers, entry => timestamp(entry.unlockedAt) &&
      (entry.selectedAt === undefined || timestamp(entry.selectedAt)) &&
      (entry.masteredAt === undefined || timestamp(entry.masteredAt)),
  );
  const projects = progress.projects === undefined ? [] : entries<
    NonNullable<StoredGameStateV3["progress"]["projects"]>[number]
  >(progress.projects, entry => timestamp(entry.completedAt));
  // Copy only game fields. Auth/account metadata and extra imported fields never travel.
  return createSave({
    captures: captures.map(({ id, capturedAt }) => ({ id, capturedAt })),
    careers: careers.map(({ id, unlockedAt, selectedAt, masteredAt }) => ({
      id, unlockedAt, ...(selectedAt ? { selectedAt } : {}), ...(masteredAt ? { masteredAt } : {}),
    })),
    projects: projects.map(({ id, completedAt }) => ({ id, completedAt })),
    primaryJobId: player.primaryJobId,
    secondaryJobId: player.secondaryJobId,
    tertiaryJobId: player.tertiaryJobId,
    tutorialOnboardingSeen: ui.tutorialOnboardingSeen,
    locale: isLocale(ui.locale) ? ui.locale : undefined,
    checkpointId: typeof ui.checkpointId === "string" ? ui.checkpointId : undefined,
  });
}

function parse(raw: string): unknown {
  if (new TextEncoder().encode(raw).byteLength > MAX_BACKUP_BYTES) throw new BackupError("size");
  try { return JSON.parse(raw); } catch { throw new BackupError("format"); }
}

export function readStoredBackupSave(raw: string | null): StoredGameStateV3 {
  if (raw === null) throw new BackupError("missing");
  return validateBackupSave(parse(raw));
}

export function encodeBackup(raw: string | null, now = new Date().toISOString()): string {
  const save = readStoredBackupSave(raw);
  if (!timestamp(now)) throw new BackupError("invalid");
  const encoded = JSON.stringify({ format: BACKUP_FORMAT, formatVersion: 1, exportedAt: now, save }, null, 2);
  if (new TextEncoder().encode(encoded).byteLength > MAX_BACKUP_BYTES) throw new BackupError("size");
  return encoded;
}

export function decodeBackup(raw: string): StoredGameStateV3 {
  const value = parse(raw);
  if (!record(value) || value.format !== BACKUP_FORMAT) throw new BackupError("format");
  if (value.formatVersion !== 1) throw new BackupError("version");
  if (!timestamp(value.exportedAt)) throw new BackupError("invalid");
  return validateBackupSave(value.save);
}
