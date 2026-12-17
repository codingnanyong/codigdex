"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type Phaser from "phaser";
import { localize, type Locale } from "@codigdex/game-core/i18n/locale";
import { findStage } from "@codigdex/game-content/domain/chapters";
import { REVIEW_CHANGED, reviewKey, reviewStore, type ReviewEntry } from "@/lib/learning/reviewStore";
import { pauseForOpenSourceNotes } from "@/lib/phaser/openSourceNotes";
import { GameIcon } from "../game/GameIcon";
import { ReviewQuestion } from "./ReviewQuestion";

export function ReviewPanel({ game, locale }: { game: Phaser.Game; locale: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null), launcher = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [stored, setStored] = useState(() => reviewStore().snapshot());
  const [selected, setSelected] = useState<string>();
  const [confirmClear, setConfirmClear] = useState(false);
  const entry = stored.entries.find(entry => reviewKey(entry) === selected) ?? stored.entries[0];
  const entryId = entry ? reviewKey(entry) : undefined;
  const ko = locale === "ko";
  useEffect(() => {
    const update = () => setStored(reviewStore().snapshot());
    window.addEventListener(REVIEW_CHANGED, update);
    return () => window.removeEventListener(REVIEW_CHANGED, update);
  }, []);
  useEffect(() => {
    if (!open || !dialog.current) return;
    const element = dialog.current;
    const focus = document.activeElement instanceof HTMLElement ? document.activeElement : launcher.current;
    const resume = pauseForOpenSourceNotes(game);
    element.showModal();
    return () => { element.close(); resume(); if (focus?.isConnected) focus.focus(); };
  }, [open, game]);
  const name = (entry: ReviewEntry) => {
    try { return localize(findStage(entry.stageId).monster.name, locale); } catch { return ko ? "사용할 수 없는 지역" : "Unavailable region"; }
  };
  const host = game.canvas.parentElement?.closest(".game-shell");
  return <>
    <button ref={launcher} className="review-launch" title={ko ? "오답 복습" : "REVIEW MISTAKES"} aria-haspopup="dialog"
      onKeyDown={event => event.stopPropagation()} onClick={() => { setConfirmClear(false); setOpen(true); }}>
      <GameIcon name="review" /><span className="sr-only">{ko ? "오답 복습" : "REVIEW MISTAKES"}</span>
      {stored.entries.some(entry => !entry.reviewedAt) ? <span className="game-tool-badge" aria-hidden="true" /> : null}
    </button>
    {host ? createPortal(<dialog ref={dialog} className="source-dialog review-dialog" aria-labelledby="review-title"
      onCancel={() => setOpen(false)} onClose={() => setOpen(false)} onKeyDown={event => event.stopPropagation()}>
      <div className="source-heading"><div><h2 id="review-title">{ko ? "오답 복습" : "REVIEW MISTAKES"}</h2>
        <p>{ko ? "최근 오답 50개를 이 브라우저에 보관합니다. 복습은 포획·승급·전투 기록에 영향을 주지 않습니다. 새 게임을 시작해도 복습 기록은 유지됩니다."
          : "The latest 50 mistakes stay in this browser. Practice does not affect captures, promotions or battle records. Starting a new game keeps this review history."}</p></div>
        <button autoFocus aria-label={ko ? "복습 닫기" : "Close review"} onClick={() => setOpen(false)}>×</button>
      </div>
      {stored.persistence !== "saved" ? <p role="status">{stored.persistence === "damaged"
        ? (ko ? "일부 복습 기록을 읽지 못했습니다. 남은 기록은 사용할 수 있지만, 전체 삭제 전까지 원본을 덮어쓰지 않습니다." : "Some review data could not be read. Available records remain usable; the original data will not be overwritten until you clear it.")
        : (ko ? "복습 기록을 저장하지 못했습니다. 현재 세션에서는 사용할 수 있습니다. 삭제한 기록도 새로고침 후 돌아올 수 있으니 저장을 다시 시도하세요." : "Review history could not be saved. It remains available this session. Deleted entries may return after reload; retry saving.")}
        {stored.persistence === "session" ? <button onClick={() => reviewStore().retry()}>{ko ? "저장 다시 시도" : "Retry saving"}</button> : null}</p> : null}
      <div className="review-actions"><span>{stored.entries.length}/50</span>
        <button disabled={!stored.entries.length && stored.persistence !== "damaged"} onClick={() => setConfirmClear(true)}>{ko ? "기록 전체 삭제" : "Clear history"}</button>
        {confirmClear ? <><span>{ko ? "이 브라우저의 복습 기록을 모두 삭제할까요?" : "Clear all review records in this browser?"}</span>
          <button onClick={() => { reviewStore().clear(); setConfirmClear(false); }}>{ko ? "전체 삭제 확인" : "Confirm clear"}</button>
          <button onClick={() => setConfirmClear(false)}>{ko ? "취소" : "Cancel"}</button></> : null}
      </div>
      {!entry ? <p>{ko ? "아직 오답 기록이 없습니다. 전투에서 틀린 문제를 여기서 다시 풀 수 있습니다." : "No mistakes yet. Questions answered incorrectly in battle will appear here."}</p>
        : <div className="review-layout"><nav aria-label={ko ? "복습 목록" : "Review list"} className="review-list">
          {stored.entries.map(item => <button key={reviewKey(item)} aria-pressed={reviewKey(item) === entryId} onClick={() => setSelected(reviewKey(item))}>
            {name(item)} · {ko ? `오답 ${item.wrongCount}회` : `${item.wrongCount} ${item.wrongCount === 1 ? "mistake" : "mistakes"}`}{item.reviewedAt ? " ✓" : ""}<small>{ko ? "문항 " : "Question "}{Number(item.questionId.match(/\.q(\d+)$/)?.[1]) || "—"}</small>
          </button>)}
        </nav>{open ? <ReviewQuestion key={JSON.stringify([entryId, entry.signature, entry.packId, entry.contentVersion])} entry={entry} name={name(entry)} locale={locale} /> : null}</div>}
    </dialog>, host) : null}
  </>;
}
