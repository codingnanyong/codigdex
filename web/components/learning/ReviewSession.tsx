"use client";

import { useRef, useState } from "react";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import { reviewKey, type ReviewEntry } from "@/lib/learning/reviewStore";
import { reviewQueue, reviewStageName, type BattleReviewScope, type ReviewFilters } from "@/lib/learning/reviewSession";
import { ReviewQuestion } from "./ReviewQuestion";

export function ReviewSession({ entries, locale, scope, onShowAll }: {
  entries: readonly ReviewEntry[];
  locale: Locale;
  scope?: BattleReviewScope;
  onShowAll: () => void;
}) {
  const ko = locale === "ko";
  const [filters, setFilters] = useState<ReviewFilters>({ stageId: scope?.stageId ?? "", status: "all" });
  const [keys, setKeys] = useState(() => reviewQueue(entries, filters, scope));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [sessionRevision, setSessionRevision] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [viewed, setViewed] = useState<Record<string, boolean>>({});
  const [skipped, setSkipped] = useState<Record<string, boolean>>({});
  const heading = useRef<HTMLParagraphElement>(null);
  const queue = keys.flatMap(key => {
    const entry = entries.find(item => reviewKey(item) === key);
    return entry ? [entry] : [];
  });
  const position = Math.min(index, Math.max(0, queue.length - 1));
  const entry = queue[position];
  const entryId = entry && reviewKey(entry);
  const stageIds = [...new Set(entries.map(item => item.stageId))];
  const changeFilters = (next: ReviewFilters) => {
    setSessionRevision(current => current + 1);
    setFilters(next);
    setKeys(reviewQueue(entries, next, scope));
    setIndex(0);
    setFinished(false);
    setAnswers({});
    setViewed({});
    setSkipped({});
  };
  const move = (next: number) => {
    setIndex(Math.max(0, Math.min(queue.length - 1, next)));
    setFinished(false);
    heading.current?.focus({ preventScroll: true });
  };
  const recordAnswer = (correct: boolean) => {
    if (!entryId) return;
    setAnswers(current => ({ ...current, [entryId]: correct }));
    setSkipped(current => Object.fromEntries(Object.entries(current).filter(([key]) => key !== entryId)));
  };

  return <>
    <div className="review-filters">
      {scope ? <><strong>{ko ? "이번 전투의 오답" : "Mistakes from this battle"}</strong>
        <button onClick={onShowAll}>{ko ? "전체 기록 보기" : "Show all history"}</button></> : null}
      <label>{ko ? "지역" : "Region"}<select value={filters.stageId} disabled={!!scope}
        onChange={event => changeFilters({ ...filters, stageId: event.target.value })}>
        <option value="">{ko ? "모든 지역" : "All regions"}</option>
        {stageIds.map(id => <option key={id} value={id}>{reviewStageName(id, locale)}</option>)}
      </select></label>
      <label>{ko ? "복습 상태" : "Review status"}<select value={filters.status}
        onChange={event => changeFilters({ ...filters, status: event.target.value as ReviewFilters["status"] })}>
        <option value="all">{ko ? "전체" : "All"}</option>
        <option value="pending">{ko ? "아직 맞히지 못한 문제" : "Not yet correct"}</option>
        <option value="reviewed">{ko ? "정답으로 복습한 문제" : "Practiced correctly"}</option>
      </select></label>
      <button onClick={() => changeFilters({ stageId: scope?.stageId ?? "", status: "all" })}>
        {ko ? "필터 초기화" : "Reset filters"}
      </button>
    </div>
    <p ref={heading} tabIndex={-1} className="review-session-progress" aria-live="polite">
      {ko ? `문항 ${queue.length ? position + 1 : 0}/${queue.length} · 답안 제출 ${Object.keys(answers).length} · 해설 열람 ${Object.keys(viewed).length} · 건너뜀 ${Object.keys(skipped).length}`
        : `Question ${queue.length ? position + 1 : 0}/${queue.length} · Answered ${Object.keys(answers).length} · Explanations viewed ${Object.keys(viewed).length} · Skipped ${Object.keys(skipped).length}`}
    </p>
    {finished ? <section aria-label={ko ? "복습 세션 결과" : "Review session results"}>
      <h3>{ko ? "복습 세션을 마쳤습니다." : "Review session finished."}</h3>
      <p>{ko ? `정답 ${Object.values(answers).filter(Boolean).length} · 제출 ${Object.keys(answers).length} · 건너뜀 ${Object.keys(skipped).length}`
        : `Correct ${Object.values(answers).filter(Boolean).length} · Submitted ${Object.keys(answers).length} · Skipped ${Object.keys(skipped).length}`}</p>
      <button onClick={() => changeFilters(filters)}>{ko ? "새 세션 시작" : "Start a new session"}</button>
    </section> : !entry ? <p>{entries.length ? (ko ? "조건에 맞는 오답이 없습니다. 필터를 초기화해 보세요." : "No mistakes match. Try resetting the filters.")
      : (ko ? "아직 오답 기록이 없습니다. 전투에서 틀린 문제를 여기서 다시 풀 수 있습니다." : "No mistakes yet. Questions answered incorrectly in battle will appear here.")}</p>
      : <>
        <div className="review-actions" aria-label={ko ? "연속 복습" : "Review session"}>
          <button disabled={position === 0} onClick={() => move(position - 1)}>{ko ? "이전 문제" : "Previous question"}</button>
          <button disabled={position + 1 >= queue.length} onClick={() => move(position + 1)}>{ko ? "다음 문제" : "Next question"}</button>
          <button onClick={() => {
            if (!(entryId! in answers)) setSkipped(current => ({ ...current, [entryId!]: true }));
            if (position + 1 >= queue.length) setFinished(true);
            else move(position + 1);
          }}>{ko ? "건너뛰고 다음" : "Skip to next"}</button>
          {position + 1 === queue.length ? <button onClick={() => setFinished(true)}>{ko ? "복습 마치기" : "Finish review"}</button> : null}
        </div>
        <div className="review-layout">
          <nav aria-label={ko ? "복습 목록" : "Review list"} className="review-list">
            {queue.map((item, number) => <button key={reviewKey(item)} aria-pressed={number === position}
              onClick={() => move(number)}>
              {reviewStageName(item.stageId, locale)} · {ko ? `오답 ${item.wrongCount}회` : `${item.wrongCount} mistakes`}{item.reviewedAt ? " ✓" : ""}
              <small>{ko ? "문항 " : "Question "}{Number(item.questionId.match(/\.q(\d+)$/)?.[1]) || "—"}</small>
            </button>)}
          </nav>
          <ReviewQuestion key={JSON.stringify([sessionRevision, entryId, entry.signature, entry.packId, entry.contentVersion])}
            entry={entry} name={reviewStageName(entry.stageId, locale)} locale={locale}
            onAttempt={recordAnswer}
            onExplanation={() => setViewed(current => ({ ...current, [entryId!]: true }))} />
        </div>
      </>}
  </>;
}
