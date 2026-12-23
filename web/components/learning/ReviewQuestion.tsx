"use client";

import { useEffect, useState } from "react";
import { localize, type Locale } from "@codigdex/game-core/i18n/locale";
import { checkQuizAnswer, type QuizAnswer, type QuizAnswerResult } from "@codigdex/game-core/domain/dex/quiz";
import { reviewKey, reviewStore, type ReviewEntry } from "@/lib/learning/reviewStore";
import { resolveReviewContent, type ReviewContent } from "@/lib/learning/reviewContent";

/** Remounted when the session, selected question or content version changes. */
export function ReviewQuestion({ entry, name, locale, onAttempt, onExplanation }: {
  entry: ReviewEntry; name: string; locale: Locale;
  onAttempt?: (correct: boolean) => void;
  onExplanation?: () => void;
}) {
  const [content, setContent] = useState<ReviewContent>();
  const [result, setResult] = useState<QuizAnswerResult>();
  const [revealed, setRevealed] = useState(false), [draft, setDraft] = useState("");
  const [reload, setReload] = useState(0);
  const [composing, setComposing] = useState(false);
  const ko = locale === "ko";
  useEffect(() => {
    let cancelled = false;
    void resolveReviewContent(entry).then(next => { if (!cancelled) setContent(next); });
    return () => { cancelled = true; };
  }, [entry, reload]);
  const question = content && "question" in content ? content.question : undefined;
  const reveal = () => {
    setRevealed(true);
    reviewStore().markExplanationViewed(reviewKey(entry), entry.signature);
    onExplanation?.();
  };
  const answer = (value: QuizAnswer) => {
    if (!question || content?.status !== "current" || result) return;
    const next = checkQuizAnswer(question, value);
    if (next === "invalid") return;
    setResult(next);
    reviewStore().recordPractice(reviewKey(entry), entry.signature, next === "correct");
    onAttempt?.(next === "correct");
    reveal();
  };
  return <section className="review-question" aria-label={ko ? "문제 다시 풀기" : "Retry question"}>
    <h3>{name}</h3>
    {!content ? <p role="status">{ko ? "문제를 불러오는 중입니다." : "Loading question…"}</p> : null}
    {content?.status === "unavailable" ? <p>{ko ? "현재 콘텐츠에 이 문항이 없어 복습할 수 없습니다. 다른 기록을 선택하거나 이 기록만 삭제할 수 있습니다." : "This question is no longer available. Select another entry or delete this record."}</p> : null}
    {content?.status === "load-failed" ? <p>{ko ? "문제를 불러오지 못했습니다." : "The question could not be loaded."}<button onClick={() => { setContent(undefined); setReload(value => value + 1); }}>{ko ? "다시 시도" : "Retry"}</button></p> : null}
    {content?.status === "changed" ? <p role="status">{ko ? "문항이 변경되었습니다. 이전 정답 대신 최신 문항을 확인한 뒤 복습하세요." : "This question changed. Review the current content before practicing; the old answer is not used."}
      <button onClick={() => reviewStore().useLatest(reviewKey(entry), content.pack.descriptor, content.question)}>{ko ? "최신 문항으로 복습" : "Use current question"}</button></p> : null}
    {question ? <>
      <p className="review-prompt">{localize(question.prompt, locale)}</p>
      {content?.status === "current" ? <>
        {question.type === "freeText" ? <form onSubmit={event => { event.preventDefault(); if (!composing) answer(draft); }}>
          <label>{ko ? "복습 답안" : "Practice answer"}<input value={draft} disabled={!!result} autoComplete="off"
            onChange={event => setDraft(event.target.value)} onCompositionStart={() => setComposing(true)} onCompositionEnd={() => setComposing(false)}
            onKeyDown={event => { if (event.key === "Enter" && (event.nativeEvent.isComposing || composing || event.keyCode === 229)) event.preventDefault(); }} /></label>
          <button disabled={!!result || !draft.trim() || composing}>{ko ? "정답 확인" : "Check answer"}</button>
        </form> : <div className="review-choices">{question.choices.map((choice, index) => <button key={index} disabled={!!result} onClick={() => answer(index)}>{localize(choice, locale)}</button>)}</div>}
        {result ? <p role="status">{result === "correct" ? (ko ? "정답 · 복습 완료" : "Correct · review complete") : (ko ? "오답 · 정답과 해설을 확인하고 다시 도전하세요." : "Incorrect · review the answer and try again.")}</p> : null}
        <button onClick={reveal}>{ko ? "정답·해설 보기" : "Show answer and explanation"}</button>
        {revealed ? <div className="review-explanation"><strong>{ko ? "정답: " : "Answer: "}{question.type === "freeText" ? question.acceptedAnswers.join(" / ") : localize(question.choices[question.answerIndex], locale)}</strong>
          <p>{question.explanation ? localize(question.explanation, locale) : (ko ? "이 문항에는 별도 해설이 없습니다." : "No explanation is available for this question.")}</p></div> : null}
        {result ? <button onClick={() => { setResult(undefined); setRevealed(false); setDraft(""); }}>{ko ? "다시 풀기" : "Try again"}</button> : null}
      </> : null}
    </> : null}
    <button className="review-delete" onClick={() => reviewStore().remove(reviewKey(entry))}>{ko ? "이 기록 삭제" : "Delete this entry"}</button>
  </section>;
}
