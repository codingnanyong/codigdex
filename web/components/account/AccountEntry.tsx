"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ProviderButton } from "./ProviderButton";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import {
  PROVIDER_LABELS,
  type SocialProvider,
} from "@codigdex/game-account/cloud/identity";

export type AccountEntryMode = "welcome" | "sign-in" | "sign-up" | "consent";

interface Props {
  mode: AccountEntryMode;
  locale: Locale;
  providers: readonly SocialProvider[];
  unavailable?: "service" | "legal";
  busy: boolean;
  failed: boolean;
  onModeChange(mode: AccountEntryMode): void;
  onAuthenticate(provider: SocialProvider, signUp: boolean): void;
  onConsent(): void;
  onGuest(): void;
}

/** Signup confirmation belongs to this view; an existing login creates no account. */
export function AccountEntry({
  mode, locale, providers, unavailable, busy, failed,
  onModeChange, onAuthenticate, onConsent, onGuest,
}: Props) {
  const ko = locale === "ko";
  const [age, setAge] = useState(false);
  const [terms, setTerms] = useState(false);
  const [privacy, setPrivacy] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => { title.current?.focus(); }, []);
  const confirmsSignup = mode === "sign-up" || mode === "consent";
  const confirmed = age && terms && privacy;
  const ready = !unavailable && providers.length > 0;
  const heading = mode === "welcome"
    ? (ko ? "어떤 모험을 시작할까요?" : "Choose your adventure")
    : mode === "sign-in"
      ? (ko ? "로그인" : "Sign in")
      : mode === "sign-up"
        ? (ko ? "가입 전 확인해 주세요" : "Confirm before creating an account")
        : (ko ? "변경된 이용 안내 확인" : "Review the updated terms");

  return <>
    <div className="account-entry-topbar">
      {mode !== "welcome" && mode !== "consent" ? (
        <button className="account-entry-back" disabled={busy}
          onClick={() => onModeChange("welcome")}>
          {ko ? "← 처음으로" : "← Back"}
        </button>
      ) : null}
      <nav className="account-entry-language" aria-label={ko ? "언어 선택" : "Language"}>
        {(["ko", "en"] as const).map(language => <Link key={language}
          href={`/?lang=${language}${mode === "sign-in" || mode === "sign-up" ? `&account=${mode}` : ""}`}
          hrefLang={language} aria-current={locale === language ? "page" : undefined}
          aria-disabled={busy || undefined} tabIndex={busy ? -1 : undefined}
          onClick={event => { if (busy) event.preventDefault(); }}>
          {language === "ko" ? "한국어" : "English"}
        </Link>)}
      </nav>
    </div>
    <h2 ref={title} tabIndex={-1}>{heading}</h2>
    {mode === "welcome" ? <p>{ko
      ? "계정으로 모험을 저장하고 다른 기기에서 이어갈 수 있어요."
      : "Save your adventures to your account and continue on another device."}</p> : null}
    {unavailable ? <p role="status">{unavailable === "service"
      ? (ko ? "계정 서비스를 잠시 사용할 수 없습니다. 저장 없이 체험하거나 나중에 다시 시도해 주세요."
        : "Account services are temporarily unavailable. Play without saving or return later.")
      : (ko ? "계정 저장은 이용약관과 개인정보 처리방침 공개 후 사용할 수 있습니다."
        : "Account saving will open after the terms and privacy policy are published.")}</p> : null}
    {mode === "welcome" ? <div className="account-entry-actions">
      {!unavailable && providers.length === 0 ? <p role="status">{ko
        ? "소셜 로그인 연결을 준비 중입니다."
        : "Social sign-in is being configured."}</p> : null}
      <button className="account-entry-primary" disabled={busy || !ready}
        onClick={() => onModeChange("sign-in")}>
        {ko ? "로그인" : "Sign in"}
      </button>
      <button disabled={busy || !ready} onClick={() => onModeChange("sign-up")}>
        {ko ? "처음이라면 회원가입" : "Create an account"}
      </button>
    </div> : !unavailable ? <>
      {confirmsSignup ? <fieldset className="account-entry-consent" disabled={busy}>
        <legend>{ko ? "필수 확인" : "Required confirmation"}</legend>
        <p>{ko ? "가입은 소셜 계정 인증으로 확인합니다. 소셜 비밀번호를 Codigdex에 입력하거나 저장하지 않으며, 실명·연령 인증을 뜻하지 않습니다."
          : "Signup verifies your social account. Codigdex does not collect or store its password; this is not legal-name or age verification."}</p>
        <div role="note" aria-label={ko ? "개인정보 수집·이용 요약" : "Account data processing summary"}>
          <p><strong>{ko ? "수집 항목: " : "Data: "}</strong>{ko
            ? "소셜 계정 식별자·이메일·확인 여부, 세션·암호화한 연결 토큰, 동의·만 14세 이상 자기 신고, 게임·학습 기록, 보안·복구 기록."
            : "Social account identifiers, email and verification status; sessions and encrypted connection tokens; consent and age 14+ self-declaration; game/learning records; security/recovery records."}</p>
          <p><strong>{ko ? "이용 목적: " : "Purposes: "}</strong>{ko
            ? "계정 인증, 저장·복원, 동의 증빙, 남용 방지와 중단된 가입·탈퇴 정리."
            : "Account authentication, saving/restoring progress, consent evidence, abuse prevention and interrupted signup/deletion cleanup."}</p>
          <p><strong>{ko ? "보관 기간: " : "Retention: "}</strong>{ko
            ? "계정·게임 기록은 탈퇴 시까지, 연결 토큰은 연결 해제·탈퇴 시까지 보관합니다. 세션은 30일 유효하며 이용 중 갱신될 수 있습니다. 보안·복구 기록과 백업·로그·문의의 별도 보관·파기 기준은 처리방침을 확인해 주세요."
            : "Account/game records remain until deletion; connection tokens until unlinking/deletion. Sessions last 30 days and may renew during use. See the policy for separate security/recovery, backup, log and inquiry retention/erasure rules."}</p>
          <p><strong>{ko ? "동의 거부: " : "If you decline: "}</strong>{ko
            ? "동의를 거부할 수 있으며, 가입·계정 저장은 이용할 수 없습니다. 저장 없는 게스트 체험은 계속 이용할 수 있습니다."
            : "You may decline. Account creation and account saving will be unavailable; guest play without saving remains available."}</p>
        </div>
        <p><Link href={`/legal/terms?lang=${locale}`} target="_blank" rel="noreferrer">
          {ko ? "이용약관 읽기" : "Read the terms"}</Link>{" · "}
          <Link href={`/legal/privacy?lang=${locale}`} target="_blank" rel="noreferrer">
            {ko ? "개인정보 처리방침 읽기" : "Read the privacy policy"}</Link></p>
        <label><input type="checkbox" checked={age}
          onChange={event => setAge(event.target.checked)} />
          {ko ? "만 14세 이상입니다." : "I am at least 14 years old."}</label>
        <label><input type="checkbox" checked={terms}
          onChange={event => setTerms(event.target.checked)} />
          {ko ? "이용약관에 동의합니다." : "I agree to the terms."}</label>
        <label><input type="checkbox" checked={privacy}
          onChange={event => setPrivacy(event.target.checked)} />
          {ko ? "안내된 개인정보 수집·이용에 동의합니다."
            : "I consent to the described processing of account data."}</label>
      </fieldset> : <p>{ko
        ? "가입한 소셜 계정을 선택하세요."
        : "Choose your connected account."}</p>}
      {mode === "consent" ? (
        <button className="account-entry-primary" disabled={busy || !confirmed}
          onClick={() => { if (confirmed && !busy) onConsent(); }}>
          {ko ? "동의하고 모험 불러오기" : "Agree and load adventures"}
        </button>
      ) : providers.length ? <>
        {mode === "sign-up" ? <p>{ko
          ? "아래 버튼을 누르고 소셜 인증을 마치면, 동의한 내용으로 Codigdex 계정을 만듭니다."
          : "Choose a provider and finish authentication to create your Codigdex account with these confirmations."}</p> : null}
        <div className="account-provider-actions">
          {providers.map(provider => <ProviderButton key={provider} provider={provider}
            disabled={busy || (confirmsSignup && !confirmed)}
            actionLabel={mode === "sign-up"
              ? (ko ? `동의하고 ${PROVIDER_LABELS[provider]}로 가입`
                : `Agree and sign up with ${PROVIDER_LABELS[provider]}`)
              : (ko ? `${PROVIDER_LABELS[provider]} 로그인`
                : `Sign in with ${PROVIDER_LABELS[provider]}`)}
            onClick={() => {
              if (!busy && (!confirmsSignup || confirmed)) {
                onAuthenticate(provider, mode === "sign-up");
              }
            }} />)}
        </div>
      </> : <p role="status">{ko ? "소셜 로그인 연결을 준비 중입니다."
        : "Social sign-in is being configured."}</p>}
      {mode === "sign-in" ? <button className="account-entry-switch" disabled={busy}
        onClick={() => onModeChange("sign-up")}>
        {ko ? "계정이 없나요? 회원가입" : "New here? Create an account"}
      </button> : null}
    </> : null}
    {failed ? <p role="alert">{ko
      ? "연결을 완료하지 못했습니다. 선택한 로그인 수단을 확인하고 다시 시도해 주세요."
      : "Could not complete the connection. Check your selected provider and retry."}</p> : null}
    {busy ? <p role="status">{ko ? "계정을 연결하고 있습니다…" : "Connecting your account…"}</p> : null}
    <div className="account-entry-guest">
      <button disabled={busy} onClick={onGuest}>
        {ko ? "저장 없이 체험하기" : "Play without saving"}
      </button>
      <p>{mode === "sign-in" ? (ko
        ? "체험 기록은 저장·이관되지 않습니다."
        : "Guest progress is not saved or transferred.") : ko
        ? "체험은 전 연령 이용 가능해요. 체험 기록은 페이지를 닫으면 사라지고, 가입한 계정으로 옮겨지지 않습니다."
        : "All ages can try the game. Guest progress ends when this page closes and is not transferred to an account."}</p>
    </div>
  </>;
}
