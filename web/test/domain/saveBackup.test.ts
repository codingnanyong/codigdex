import { expect, it } from "vitest";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { BACKUP_FORMAT, BackupError, decodeBackup, encodeBackup, MAX_BACKUP_BYTES } from "@codigdex/game-core/save/backup";

const envelope = (save: unknown) => JSON.stringify({
  format: BACKUP_FORMAT, formatVersion: 1, exportedAt: "2026-12-08T00:00:00Z", save,
});

it("round-trips optional older v3 fields and forward content without copying account metadata", () => {
  const save = createEmptySave("en");
  save.progress.captures = [{ id: "future-monster", capturedAt: "2026-12-08T00:00:00Z" }];
  save.progress.careers = [{ id: "future-career", unlockedAt: "2026-12-08T00:00:00Z" }];
  const raw = JSON.stringify({ ...save, access_token: "do-not-export", ui: { ...save.ui, accountId: "private" } });
  const encoded = encodeBackup(raw);
  expect(encoded).not.toContain("do-not-export");
  expect(encoded).not.toContain("accountId");
  expect(decodeBackup(encoded)).toEqual(save);
  expect(decodeBackup(envelope(createEmptySave()))).toEqual(createEmptySave());
});

it("rejects partial corruption instead of dropping captures or repairing fields", () => {
  const valid = createEmptySave();
  for (const save of [
    { ...valid, progress: { ...valid.progress, captures: [{ id: "a" }] } },
    { ...valid, progress: { ...valid.progress, careers: [{ id: "a", unlockedAt: "bad-date" }] } },
    { ...valid, progress: { ...valid.progress, projects: [{ id: "a", completedAt: null }] } },
    { ...valid, player: { ...valid.player, primaryJobId: null } },
    { ...valid, ui: { tutorialOnboardingSeen: "true" } },
    { ...valid, ui: { ...valid.ui, locale: "de" } },
    { ...valid, ui: { ...valid.ui, checkpointId: "x".repeat(129) } },
    { ...valid, progress: { ...valid.progress, captures: [
      { id: "a", capturedAt: "2026-12-08" }, { id: "a", capturedAt: "2026-12-08" },
    ] } },
  ]) expect(() => decodeBackup(envelope(save))).toThrow(BackupError);
});

it("rejects missing data, unsupported versions, malformed JSON and oversized UTF-8", () => {
  expect(() => encodeBackup(null)).toThrow("missing");
  expect(() => decodeBackup("{")).toThrow("format");
  expect(() => decodeBackup(JSON.stringify({ format: BACKUP_FORMAT, formatVersion: 2 }))).toThrow("version");
  for (const version of [1, 2, 4]) {
    expect(() => decodeBackup(envelope({ ...createEmptySave(), version }))).toThrow("version");
  }
  expect(() => decodeBackup("한".repeat(Math.ceil(MAX_BACKUP_BYTES / 3) + 1))).toThrow("size");
});

it("accepts the exact UTF-8 file limit and rejects one additional byte", () => {
  const save = createEmptySave();
  const boundary = envelope(save).padEnd(MAX_BACKUP_BYTES, " ");
  expect(new TextEncoder().encode(boundary).byteLength).toBe(MAX_BACKUP_BYTES);
  expect(decodeBackup(boundary)).toEqual(save);
  expect(() => decodeBackup(boundary + " ")).toThrow("size");
});

it("keeps all 10000 valid entries and rejects a larger collection", () => {
  const save = createEmptySave();
  save.progress.captures = Array.from({ length: 10000 }, (_, i) => ({
    id: `future-${i}`, capturedAt: "2026-12-08T00:00:00Z",
  }));
  expect(decodeBackup(envelope(save)).progress.captures).toHaveLength(10000);
  save.progress.captures.push({ id: "one-too-many", capturedAt: "2026-12-08T00:00:00Z" });
  expect(() => decodeBackup(envelope(save))).toThrow("invalid");
});
