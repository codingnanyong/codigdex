"use client";

import { useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type Phaser from "phaser";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import { useCloudGameAccount } from "./CloudGame";
import { browserCloudIdentity } from "@/lib/account/identity";
import { cloudLegal } from "@/lib/account/legalConfig";
import { CloudLinkedAccounts } from "./CloudLinkedAccounts";
import { GameIcon } from "../game/GameIcon";
import { migrateBrowserSaves } from "@/lib/account/migrateBrowserSaves";
import { isSocialProvider, PROVIDER_LABELS, type SocialProvider } from "@codigdex/game-account/cloud/identity";

export function CloudAccountPanel({ game, locale, open, onOpenChange }: {
  game: Phaser.Game; locale: Locale; open: boolean; onOpenChange(open: boolean): void;
}) {
  const { identity, controller, providers } = useCloudGameAccount();
  const status = useSyncExternalStore(controller.subscribe, controller.snapshot, controller.snapshot);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [deleteProviders, setDeleteProviders] = useState<SocialProvider[]>([]);
  const ko = locale === "ko";
  const labels = {
    "account-changed": ko ? "계정이 변경되었거나 세션이 만료되었습니다. 새로고침해 주세요." : "Your account changed or the session expired. Reload to continue.",
    guest: ko ? "체험 중 · 진행 상황은 임시로 유지됩니다." : "Guest trial · progress is temporary.",
    saved: ko ? "AWS 계정 저장 완료" : "Saved to your AWS account",
    saving: ko ? "AWS에 저장 중…" : "Saving to AWS…",
    pending: ko ? "저장 대기 중 · 페이지를 닫지 마세요." : "Save pending · keep this page open.",
    error: ko ? "AWS 저장 실패 · 진행은 메모리에 남아 있습니다. 다시 저장해 주세요." : "Cloud save failed · progress remains in memory. Retry before leaving.",
    conflict: ko ? "다른 기기에서 기록이 변경됐습니다. 최신 계정 기록을 확인해 주세요." : "Another device changed this save. Review the latest account records.",
  };
  const run = async (action: () => Promise<void>) => {
    setBusy(true); setMessage("");
    try { await action(); }
    catch { setMessage(ko ? "작업을 완료하지 못했습니다. 기록을 확인하고 다시 시도해 주세요." : "Could not complete this action. Check your records and retry."); }
    finally { setBusy(false); }
  };
  const signOut = async () => {
    await controller.flush();
    if (controller.hasUnsavedChanges()) throw new Error("Unsaved progress");
    await (await browserCloudIdentity()).signOut();
    controller.stop();
    window.location.replace("/");
  };
  const reload = () => {
    if (!controller.hasUnsavedChanges() || window.confirm(ko
      ? "아직 AWS에 저장되지 않은 이 페이지의 변경 사항을 버리고 최신 계정 기록을 불러올까요?"
      : "Discard this page's unsaved changes and load the latest account save?")) {
      controller.stop();
      window.location.reload();
    }
  };
  const host = game.canvas.closest(".game-shell");
  return <div className="account-menu">
    <button aria-expanded={open} onClick={() => onOpenChange(!open)} title={ko ? "계정 · 저장" : "ACCOUNT · SAVE"}>
      <GameIcon name="account" /><span className="sr-only">{ko ? "계정 · 저장" : "ACCOUNT · SAVE"}</span>
      {["error", "conflict", "pending"].includes(status) ? <span className="game-tool-badge" aria-hidden="true" /> : null}
    </button>
    {host && open ? createPortal(<section className="account-panel" aria-label={ko ? "계정과 저장" : "Account and save"}
      onKeyDown={event => { event.stopPropagation(); if (event.key === "Escape") onOpenChange(false); }}>
      <button autoFocus onClick={() => onOpenChange(false)}>{ko ? "닫기" : "Close"}</button>
      <p role="status">{labels[status]}</p>
      {identity ? <>
        <p>{identity.email ?? identity.id}</p>
        <CloudLinkedAccounts key={identity.id} userId={identity.id} providers={providers} ko={ko} busy={busy} run={run}
          flush={async () => {
            await controller.flush();
            if (controller.hasUnsavedChanges()) throw new Error("Unsaved progress");
          }} />
        <p>{ko ? "세 개의 모험과 이어하기 기록은 이 계정에 저장됩니다." : "All three adventures and continue records belong to this account."}</p>
        <button disabled={busy || status === "conflict"} onClick={() => void run(() => controller.flush())}>{ko ? "지금 저장 / 다시 저장" : "Save now / Retry"}</button>
        <button disabled={busy} onClick={reload}>{ko ? "최신 계정 기록 불러오기" : "Load latest account save"}</button>
        <button disabled={busy} onClick={() => void run(async () => {
          const count = await migrateBrowserSaves(controller, window.localStorage);
          setMessage(ko ? count + "개 저장 공간을 AWS로 이관했습니다." : "Imported " + count + " browser saves to AWS.");
          if (count) reload();
        })}>{ko ? "기존 브라우저 기록 이관·삭제" : "Import and remove old browser saves"}</button>
        <p>{ko ? "비어 있는 계정 슬롯에만 가져옵니다. AWS 저장 성공 후 원본과 같은 브라우저 기록만 삭제합니다."
          : "Only empty account slots are imported. Browser records are removed only after AWS confirms the save and the originals still match."}</p>
        <button disabled={busy} onClick={() => void run(signOut)}>{ko ? "로그아웃" : "Sign out"}</button>
        <p>{ko ? "탈퇴 시 소셜 제공자의 권한 철회도 시도합니다. 제공자 장애나 토큰 만료로 완료되지 않으면 해당 제공자 설정에서 연결을 해제해 주세요."
          : "Account deletion also attempts provider permission revocation. If a provider is unavailable or a token has expired, disconnect Codigdex in that provider's settings."}</p>
        <button disabled={busy} onClick={() => void run(async () => {
          const accounts = await (await browserCloudIdentity()).linkedAccounts();
          const linked = [...new Set(accounts.map(account => account.providerId).filter(isSocialProvider))];
          if (!linked.length) throw new Error("No linked social identity");
          setDeleteProviders(linked);
        })}>{ko ? "계정·저장 기록 삭제" : "Delete account and saves"}</button>
        {deleteProviders.length ? <fieldset disabled={busy}>
          <legend>{ko ? "탈퇴 전 소셜 계정 본인 확인" : "Verify your social account before deletion"}</legend>
          <p>{ko ? "연결된 소셜 계정으로 다시 인증한 뒤 삭제를 최종 확인합니다. 실명이나 나이를 확인하는 절차는 아닙니다."
            : "Authenticate again with a linked provider, then confirm deletion. This does not verify your legal name or age."}</p>
          {deleteProviders.map(provider => <button key={provider} onClick={() => void run(async () => {
            await (await browserCloudIdentity()).reauthenticate(provider, identity.id, locale);
          })}>{PROVIDER_LABELS[provider]}{ko ? "로 본인 확인" : " verification"}</button>)}
          <button onClick={() => setDeleteProviders([])}>{ko ? "취소" : "Cancel"}</button>
        </fieldset> : null}
      </> : <>
        <p>{ko ? "계정 저장은 소셜 로그인 후 사용할 수 있습니다. 로그인하면 현재 체험 기록은 이어지지 않습니다."
          : "Sign in with a social account to use account saving. Current guest-trial progress will not carry over."}</p>
        <button onClick={() => window.location.reload()}>{ko ? "계정 로그인 화면으로" : "Go to account sign-in"}</button>
      </>}
      {cloudLegal.published ? <p><a href="/legal/terms" target="_blank" rel="noreferrer">{ko ? "이용약관" : "Terms"}</a>{" · "}
        <a href="/legal/privacy" target="_blank" rel="noreferrer">{ko ? "개인정보 처리방침" : "Privacy"}</a></p> : null}
      {message ? <p role="status">{message}</p> : null}
    </section>, host) : null}
  </div>;
}
