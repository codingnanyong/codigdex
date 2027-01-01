"use client";

import { useState, useSyncExternalStore } from "react";
import type Phaser from "phaser";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import { useCloudGameAccount } from "./CloudGame";
import { browserCloudIdentity, notifyAccountChange } from "@/lib/account/identity";
import { cloudLegal } from "@/lib/account/legalConfig";
import { CloudLinkedAccounts } from "./CloudLinkedAccounts";
import { GameIcon } from "../game/GameIcon";
import { migrateBrowserSaves } from "@/lib/account/migrateBrowserSaves";
import { GameDialog } from "../shared/GameDialog";
import { LegalDocumentLinks } from "./LegalDocumentLinks";

export function CloudAccountPanel({ game, locale, open, fromSettings = false, onOpenChange }: {
  game: Phaser.Game; locale: Locale; open: boolean; fromSettings?: boolean; onOpenChange(open: boolean): void;
}) {
  const { identity, controller, providers, remote } = useCloudGameAccount();
  const status = useSyncExternalStore(controller.subscribe, controller.snapshot, controller.snapshot);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const ko = locale === "ko";
  const labels = {
    "account-changed": ko ? "계정이 변경되었거나 세션이 만료되었습니다. 새로고침해 주세요." : "Your account changed or the session expired. Reload to continue.",
    guest: ko ? "체험 중 · 진행 상황은 임시로 유지됩니다." : "Guest trial · progress is temporary.",
    saved: ko ? "저장 완료" : "Saved",
    saving: ko ? "저장 중…" : "Saving…",
    pending: ko ? "저장 대기 중 · 페이지를 닫지 마세요." : "Save pending · keep this page open.",
    error: ko ? "저장하지 못했습니다. 진행 기록을 유지하고 있으니 떠나기 전에 다시 저장해 주세요." : "Could not save. Your progress is still here. Retry before leaving.",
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
      ? "아직 저장되지 않은 이 페이지의 변경 사항을 버리고 최신 기록을 불러올까요?"
      : "Discard this page's unsaved changes and load the latest account save?")) {
      controller.stop();
      window.location.reload();
    }
  };
  const deleteAccount = async (lastProvider?: string) => {
    const prompt = lastProvider
      ? (ko ? `${lastProvider}는 마지막 로그인 연결입니다. 해제하면 Codigdex 계정과 모든 모험 기록이 삭제되며 되돌릴 수 없습니다. 탈퇴하시겠습니까?`
        : `${lastProvider} is your last sign-in method. Removing it deletes your Codigdex account and all adventures. This cannot be undone. Delete your account?`)
      : (ko ? "Codigdex를 탈퇴하시겠습니까? 모든 모험 기록과 소셜 로그인 연결이 삭제되며 되돌릴 수 없습니다."
        : "Delete your Codigdex account? All adventures and social sign-in connections will be removed. This cannot be undone.");
    if (!window.confirm(prompt)) return;
    await run(async () => {
      if (!remote) throw new Error("Account service unavailable");
      await remote.deleteAccount();
      controller.stop();
      try { notifyAccountChange(); } catch { /* Other tabs also check on focus. */ }
      window.location.replace(`/?lang=${locale}`);
    });
  };
  return <>
    {!open && ["error", "conflict"].includes(status) ? <div className="account-menu">
      <p className="game-rail-alert" role="alert"><button onClick={() => onOpenChange(true)}
        title={ko ? "저장 확인 필요 · 계정 관리" : "Save needs attention · Account settings"}>
        <GameIcon name="retry" /><span className="sr-only">{labels[status]}</span>
      </button></p>
    </div> : null}
    {open ? <GameDialog game={game} title={ko ? "계정 · 저장" : "Account and save"}
      className="account-dialog"
      closeLabel={fromSettings ? (ko ? "설정으로 돌아가기" : "Back to settings") : (ko ? "닫기" : "Close")}
      onClose={() => onOpenChange(false)}>
      <section className="account-panel" aria-label={ko ? "계정과 저장" : "Account and save"}>
      <div className={`account-summary${["error", "conflict", "pending"].includes(status) ? " needs-attention" : ""}`}>
        <p role="status">{labels[status]}</p>
        {identity ? <strong>{identity.email ?? identity.id}</strong> : null}
      </div>
      {identity ? <>
        <section className="account-section" aria-labelledby="account-connections-title">
        <h3 id="account-connections-title">{ko ? "로그인 수단" : "Sign-in methods"}</h3>
        <CloudLinkedAccounts key={identity.id} userId={identity.id} providers={providers} ko={ko} busy={busy} run={run} deleteAccount={deleteAccount}
          flush={async () => {
            await controller.flush();
            if (controller.hasUnsavedChanges()) throw new Error("Unsaved progress");
          }} />
        </section>
        <section className="account-section" aria-labelledby="account-saves-title">
        <h3 id="account-saves-title">{ko ? "모험 저장" : "Adventure saves"}</h3>
        <p>{ko ? "세 개의 모험과 이어하기 기록은 이 계정에 저장됩니다." : "All three adventures and continue records belong to this account."}</p>
        <div className="account-action-grid">
        <button disabled={busy || status === "conflict"} onClick={() => void run(() => controller.flush())}>{ko ? "지금 저장 / 다시 저장" : "Save now / Retry"}</button>
        <button disabled={busy} onClick={reload}>{ko ? "최신 계정 기록 불러오기" : "Load latest account save"}</button>
        </div>
        <button disabled={busy} onClick={() => void run(async () => {
          const count = await migrateBrowserSaves(controller, window.localStorage);
          setMessage(ko ? count + "개 브라우저 기록을 계정으로 가져왔습니다." : "Imported " + count + " browser saves to your account.");
          if (count) reload();
        })}>{ko ? "기존 브라우저 기록 이관·삭제" : "Import and remove old browser saves"}</button>
        <p>{ko ? "비어 있는 저장 공간에만 가져옵니다. 저장이 완료되고 원본이 그대로인 경우에만 해당 브라우저 기록을 지웁니다."
          : "Only empty save slots are imported. Browser records are removed only after saving succeeds and the originals still match."}</p>
        </section>
        <section className="account-section" aria-labelledby="account-session-title">
        <h3 id="account-session-title">{ko ? "계정 관리" : "Account management"}</h3>
        <button disabled={busy} onClick={() => void run(signOut)}>{ko ? "로그아웃" : "Sign out"}</button>
        <details className="account-deletion">
        <summary>{ko ? "계정 탈퇴" : "Delete account"}</summary>
        <p>{ko ? "Codigdex를 탈퇴하면 이 계정과 모든 모험 기록을 삭제하고, 연결된 모든 소셜 서비스에 권한 철회를 요청합니다."
          : "Deleting your Codigdex account removes all your adventures and requests permission revocation from every linked social service."}</p>
        <p>{ko ? "외부 서비스 문제로 권한 철회가 완료되지 않으면 해당 서비스 설정에서 Codigdex 연결을 해제해 주세요."
          : "If a social service cannot complete revocation, disconnect Codigdex in that service's settings."}</p>
        <button className="account-danger" disabled={busy} onClick={() => void deleteAccount()}>{ko ? "Codigdex 탈퇴" : "Delete Codigdex account"}</button>
        </details>
        </section>
      </> : <>
        <p>{ko ? "계정 저장은 소셜 로그인 후 사용할 수 있습니다. 로그인하면 현재 체험 기록은 이어지지 않습니다."
          : "Sign in with a social account to use account saving. Current guest-trial progress will not carry over."}</p>
        <button onClick={() => window.location.reload()}>{ko ? "계정 로그인 화면으로" : "Go to account sign-in"}</button>
      </>}
      {cloudLegal.published ? <LegalDocumentLinks locale={locale} /> : null}
      {message ? <p role="status">{message}</p> : null}
      </section>
    </GameDialog> : null}
  </>;
}
