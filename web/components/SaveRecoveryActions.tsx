"use client";

import { useState } from "react";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import type { StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import { recoveryFile, type BootSave } from "@/lib/save/bootSave";

export function SaveRecoveryActions({ locale, state, allowed, onRetry, onPreview, onReset, onError }: {
  locale: Locale;
  state: BootSave;
  allowed: boolean;
  onRetry(): void;
  onPreview(save: StoredGameStateV3): void;
  onReset(): void;
  onError(error: unknown): void;
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const ko = locale === "ko";
  return <section className="backup-preview" aria-label={ko ? "저장 원본 보호" : "Original save protection"}>
    <h3>{ko ? "저장 원본을 보호하고 있습니다" : "Your original save is protected"}</h3>
    <p role="alert">{state.status === "unavailable"
      ? (ko ? "브라우저 저장소를 읽지 못했습니다. 접근이 복구될 때까지 원본을 교체하지 않습니다." : "Browser storage could not be read. The original will not be replaced until access is restored.")
      : state.status === "unsupported"
        ? (ko ? "현재 게임에서 지원하지 않는 저장 버전입니다." : "This save version is not supported by this game.")
        : (ko ? "저장 내용을 정상적으로 읽지 못했습니다." : "The stored game could not be read completely.")}</p>
    <p>{ko ? "기본값·설정 변경·게임 진행으로 원본을 덮어쓰지 않습니다. 복구를 마칠 때까지 새 진행은 저장되지 않습니다."
      : "Defaults, settings and gameplay will not overwrite the original. New progress is not saved until recovery is complete."}</p>
    {state.records ? <button onClick={() => {
      try {
        const url = URL.createObjectURL(new Blob([recoveryFile(state.records!)], { type: "application/json" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = "codigdex-original-save-recovery.json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch (error) { onError(error); }
    }}>{ko ? "원본 보관 파일 내려받기" : "Download original records"}</button> : null}
    <p>{ko ? "원본 보관 파일은 손상 내용도 그대로 담는 분석·보관용이며 일반 백업 복원 파일과 다릅니다. 정상 백업은 아래에서 선택하세요."
      : "The original-records file preserves even damaged text for safekeeping and diagnosis. It is different from a game backup. Choose a valid backup below."}</p>
    <button disabled={!allowed} onClick={onRetry}>{ko ? "저장소 다시 확인" : "Check storage again"}</button>
    {state.fallback && state.save ? <button disabled={!allowed} onClick={() => onPreview(state.save!)}>
      {ko ? "이전 정상 기록 복원 미리보기" : "Preview previous valid save"}
    </button> : null}
    <p>{ko ? "복원·초기화를 확인하면 현재 원본을 브라우저에 별도 보관한 뒤 교체합니다. 보관이나 저장에 실패하면 교체하지 않습니다."
      : "Confirmed recovery keeps a separate original copy in this browser before replacement. If archiving or saving fails, replacement is blocked."}</p>
    {!confirmReset ? <button disabled={!allowed || !state.records} onClick={() => setConfirmReset(true)}>
      {ko ? "새 게임으로 초기화…" : "Reset to a new game…"}
    </button> : <div>
      <h3>{ko ? "원본을 보관하고 새 게임으로 초기화할까요?" : "Keep the original and reset to a new game?"}</h3>
      <p>{ko ? "현재 게임 진행을 빈 기록으로 교체합니다. 별도 오답 복습·피드백은 유지합니다."
        : "This replaces game progress with an empty save. Separate reviews and feedback are kept."}</p>
      <button disabled={!allowed} onClick={onReset}>{ko ? "원본 보관 후 초기화 확인" : "Confirm archive and reset"}</button>
      <button onClick={() => setConfirmReset(false)}>{ko ? "초기화 취소" : "Cancel reset"}</button>
    </div>}
  </section>;
}
