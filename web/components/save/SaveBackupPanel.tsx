"use client";

import { gameStorage } from "@/lib/save/saveSlots";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type Phaser from "phaser";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import { BackupError, encodeBackup, MAX_BACKUP_BYTES, type BackupErrorCode } from "@codigdex/game-core/save/backup";
import { readLocale, SAVE_STORAGE_KEY } from "@/lib/phaser/registryAdapter";
import { createEmptySave, type StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import { getSaveProtection, SAVE_PROTECTION_EVENT } from "@/lib/save/bootSave";
import { SaveRecoveryActions } from "./SaveRecoveryActions";
import { pauseForOpenSourceNotes } from "@/lib/phaser/openSourceNotes";
import { homeProgress } from "@/lib/learning/homeProgress";
import { canRestoreAtHome, commitRestore, prepareRestore, retryStoredSave, type RestorePreview } from "@/lib/save/backupWorkflow";

const errors: Record<Locale, Record<BackupErrorCode, string>> = {
  ko: {
    size: "파일이 너무 큽니다. 2MB 이하의 백업을 선택하세요.",
    format: "코딩덱스 백업 파일을 읽지 못했습니다. 올바른 JSON 백업을 선택하세요.",
    version: "지원하지 않는 백업 또는 저장 버전입니다.",
    invalid: "백업 내용이 불완전하거나 현재 게임과 맞지 않습니다. 기록을 변경하지 않았습니다.",
    missing: "아직 정상 저장된 게임 기록이 없습니다.",
    storage: "브라우저 저장소를 읽거나 쓰지 못했습니다. 기존 기록을 유지합니다.",
    changed: "미리보기 이후 기록이 바뀌었습니다. 파일을 다시 선택해 확인하세요.",
    blocked: "계정에서 로그아웃하고 게임 홈으로 돌아온 뒤 복원하세요.",
    restore: "복원을 완료하지 못해 기존 기록으로 되돌렸습니다. 다시 시도하세요.",
    recovery: "복원을 안전하게 되돌리지 못했습니다. 새로고침 전에 아래 복구용 파일을 내려받으세요.",
  },
  en: {
    size: "The file is too large. Choose a backup no larger than 2MB.",
    format: "This file could not be read as a Codigdex JSON backup.",
    version: "This backup or save version is not supported.",
    invalid: "The backup is incomplete or incompatible with this game. No records were changed.",
    missing: "There is no successfully stored game save yet.",
    storage: "Browser storage could not be read or written. Existing records are kept.",
    changed: "Records changed after the preview. Select the file again to review it.",
    blocked: "Sign out of your account and return to the game home before restoring.",
    restore: "Restore could not finish. The previous records were restored. Try again.",
    recovery: "Restore could not be safely undone. Download the recovery file below before reloading.",
  },
};

function downloadBackup(content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `codigdex-save-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function SaveBackupPanel({ game, locale, blocked }: {
  game: Phaser.Game;
  locale: Locale;
  blocked: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const generation = useRef(0);
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<RestorePreview>();
  const [error, setError] = useState<BackupErrorCode>();
  const [notice, setNotice] = useState<"exported" | "restored" | "reset">();
  const [reading, setReading] = useState(false);
  const [protection, setProtection] = useState(() => getSaveProtection(game.registry));
  const [externalCopyConfirmed, setExternalCopyConfirmed] = useState(false);
  useEffect(() => {
    const update = () => { setProtection(getSaveProtection(game.registry)); setExternalCopyConfirmed(false); };
    window.addEventListener(SAVE_PROTECTION_EVENT, update);
    return () => window.removeEventListener(SAVE_PROTECTION_EVENT, update);
  }, [game]);
  const ko = locale === "ko";
  const host = game.canvas.parentElement?.closest(".game-shell");
  const allowed = !blocked && canRestoreAtHome(game);
  const close = () => { generation.current++; setOpen(false); };
  const fail = (error: unknown) => setError(error instanceof BackupError ? error.code : "storage");

  useEffect(() => {
    if (!open || !dialog.current) return;
    const element = dialog.current;
    const requests = generation;
    const focusTarget = launcher.current;
    const resume = pauseForOpenSourceNotes(game);
    element.showModal();
    return () => {
      requests.current++;
      element.close();
      resume();
      focusTarget?.focus();
    };
  }, [open, game]);

  async function selectFile(file?: File) {
    const turn = ++generation.current;
    setPreview(undefined);
    setError(undefined);
    setNotice(undefined);
    setReading(false);
    if (!file) return;
    setReading(true);
    try {
      if (file.size > MAX_BACKUP_BYTES) throw new BackupError("size");
      const raw = await file.text();
      if (turn !== generation.current) return;
      setPreview(prepareRestore(raw, game, gameStorage()));
    } catch (error) {
      if (turn === generation.current) fail(error);
    } finally {
      if (turn === generation.current) setReading(false);
    }
  }

  function exportFile() {
    setError(undefined);
    setNotice(undefined);
    try {
      downloadBackup(encodeBackup(gameStorage().getItem(SAVE_STORAGE_KEY)));
      setNotice("exported");
    } catch (error) { fail(error); }
  }

  function restore() {
    if (!preview) return;
    setError(undefined);
    try {
      commitRestore(preview, game, blocked, gameStorage(), { externalCopyConfirmed });
      setPreview(undefined);
      setNotice("restored");
      if (fileInput.current) fileInput.current.value = "";
    } catch (error) { fail(error); }
  }

  function previewSave(save: StoredGameStateV3) {
    setError(undefined);
    setNotice(undefined);
    try { setPreview(prepareRestore(encodeBackup(JSON.stringify(save)), game, gameStorage())); }
    catch (error) { fail(error); }
  }

  function resetProtected() {
    setError(undefined);
    try {
      const next = prepareRestore(encodeBackup(JSON.stringify(createEmptySave(readLocale(game.registry)))), game, gameStorage());
      commitRestore(next, game, blocked, gameStorage(), { externalCopyConfirmed, reset: true });
      setPreview(undefined);
      setNotice("reset");
    } catch (error) { fail(error); }
  }

  const summary = preview ? homeProgress(preview.save, locale) : undefined;
  if (!host) return null;
  return <>
    <button ref={launcher} aria-haspopup="dialog" onClick={() => {
      generation.current++;
      setExternalCopyConfirmed(false);
      setPreview(undefined);
      setError(undefined);
      setNotice(undefined);
      setReading(false);
      if (fileInput.current) fileInput.current.value = "";
      setOpen(true);
    }}>{ko ? "게임 기록 백업·복원" : "BACK UP / RESTORE GAME"}</button>
    {host ? createPortal(
      <dialog ref={dialog} className="source-dialog save-backup-dialog" aria-labelledby="backup-title"
        onCancel={close} onClose={() => setOpen(false)} onKeyDown={event => event.stopPropagation()}>
        <div className="source-heading">
          <h2 id="backup-title">{ko ? "게임 기록 백업·복원" : "GAME BACKUP / RESTORE"}</h2>
          <button autoFocus aria-label={ko ? "백업 닫기" : "Close backup"} onClick={close}>×</button>
        </div>
        {protection ? <SaveRecoveryActions locale={locale} state={protection} allowed={allowed}
          externalCopyConfirmed={externalCopyConfirmed} onExternalCopyConfirmed={setExternalCopyConfirmed}
          onError={fail} onPreview={previewSave} onReset={resetProtected} onRetry={() => {
            setError(undefined);
            try { retryStoredSave(game, blocked, gameStorage()); setPreview(undefined); }
            catch (error) { fail(error); }
          }} /> : null}
        <p>{ko
          ? "현재 브라우저에 정상 저장된 게임 진행·포획·직업·설정을 파일로 보관합니다. 오답 복습·학습 피드백·음악 설정·계정 정보는 포함하지 않습니다."
          : "Back up game progress, captures, careers and settings successfully stored in this browser. Mistake reviews, learning feedback, music preferences and account data are excluded."}</p>
        <button onClick={exportFile}>{ko ? "백업 파일 내려받기" : "Download backup"}</button>
        <p>{ko
          ? "복원은 게임 홈에서 로그아웃 상태로만 가능합니다. 파일을 선택해도 확인 전에는 기존 게임 기록을 바꾸지 않습니다."
          : "Restore from the game home while signed out. Selecting a file leaves your game records unchanged until you confirm."}</p>
        <label>{ko ? "백업 파일 선택 (JSON, 최대 2MB)" : "Choose a backup (JSON, up to 2MB)"}
          <input ref={fileInput} type="file" accept=".json,application/json" disabled={!allowed || notice === "restored"}
            onChange={event => void selectFile(event.target.files?.[0])} />
        </label>
        {!allowed && notice !== "restored" ? <p role="status">{errors[locale].blocked}</p> : null}
        {reading ? <p role="status">{ko ? "백업 확인 중…" : "Checking backup…"}</p> : null}
        {preview && summary ? <section aria-label={ko ? "복원 미리보기" : "Restore preview"} className="backup-preview">
          <h3>{ko ? "이 기록으로 교체할까요?" : "Replace with this save?"}</h3>
          <p>{summary.job}</p>
          <p>{summary.region} · {summary.stage}</p>
          <p>{ko ? `포획 ${preview.save.progress.captures.length}개 · 직업 기록 ${preview.save.progress.careers.length}개`
            : `${preview.save.progress.captures.length} captures · ${preview.save.progress.careers.length} career records`}</p>
          {summary.recovery ? <p>{summary.recovery}</p> : null}
          <p>{ko
            ? "현재 게임 진행을 교체합니다. 자동으로 합치지 않습니다. 기존 진행이 필요하면 먼저 백업하세요. 별도 오답·피드백 기록은 그대로 유지합니다."
            : "This replaces your current game progress without merging. Back up first if you need the current save. Separate reviews and feedback stay unchanged."}</p>
          <button disabled={!allowed || reading} onClick={restore}>{ko ? "현재 기록을 교체하고 복원" : "Replace current save and restore"}</button>
          <button onClick={() => {
            generation.current++;
            setPreview(undefined);
            setError(undefined);
            if (fileInput.current) fileInput.current.value = "";
            fileInput.current?.focus();
          }}>{ko ? "취소" : "Cancel"}</button>
        </section> : null}
        {error ? <p role="alert">{errors[locale][error]}</p> : null}
        {error === "recovery" && preview ? <button onClick={() => {
          try { downloadBackup(encodeBackup(preview.previousLive)); }
          catch { setError("recovery"); }
        }}>{ko ? "이전 게임 기록 복구 파일 내려받기" : "Download previous game recovery file"}</button> : null}
        {notice ? <p role="status">{notice === "reset"
          ? (ko ? "원본을 보관하고 새 게임 기록을 저장했습니다." : "Original records archived. A new game was saved.")
          : notice === "restored"
          ? (ko ? "게임 기록을 복원했습니다. 닫은 뒤 이어서 플레이하세요." : "Game restored. Close this dialog to continue playing.")
          : (ko ? "백업 파일 다운로드를 요청했습니다." : "Backup download requested.")}</p> : null}
      </dialog>, host,
    ) : null}
  </>;
}
