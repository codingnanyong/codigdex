"use client";

import { useEffect, useState } from "react";
import {
  SOCIAL_PROVIDERS,
  PROVIDER_LABELS,
  type SocialProvider,
} from "@codigdex/game-account/cloud/identity";
import { browserCloudIdentity, FreshSessionRequiredError } from "@/lib/account/identity";
import { ProviderButton } from "./ProviderButton";

interface LinkedAccount {
  id: string;
  providerId: string;
}

export function CloudLinkedAccounts({ userId, providers, ko, busy, run, flush, deleteAccount }: {
  userId: string;
  providers: readonly SocialProvider[];
  ko: boolean;
  busy: boolean;
  run(action: () => Promise<void>): Promise<void>;
  flush(): Promise<void>;
  deleteAccount(lastProvider: string): Promise<void>;
}) {
  const [accounts, setAccounts] = useState<LinkedAccount[]>();
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [reauthenticate, setReauthenticate] = useState<SocialProvider>();
  const [notice, setNotice] = useState("");
  useEffect(() => {
    let active = true;
    void browserCloudIdentity().then(auth => auth.linkedAccounts()).then(result => {
      if (active) setAccounts(result);
    }).catch(() => { if (active) setLoadFailed(true); });
    return () => { active = false; };
  }, [userId, attempt]);

  if (loadFailed) {
    return <button disabled={busy} onClick={() => {
      setLoadFailed(false);
      setAccounts(undefined);
      setAttempt(value => value + 1);
    }}>
      {ko ? "연결된 로그인 목록 다시 불러오기" : "Retry loading linked accounts"}
    </button>;
  }
  if (!accounts) return <p role="status">{ko ? "로그인 연결 확인 중…" : "Loading linked accounts…"}</p>;
  const visibleProviders = SOCIAL_PROVIDERS.filter(provider => providers.includes(provider)
    || accounts.some(account => account.providerId === provider));
  return <>
    <div className="account-provider-actions" role="group"
      aria-label={ko ? "소셜 계정 연동" : "Linked social accounts"}>
    {visibleProviders.map(provider => {
      const account = accounts.find(account => account.providerId === provider);
      const last = !!account && accounts.length === 1;
      const label = PROVIDER_LABELS[provider];
      return <ProviderButton key={provider} provider={provider} linked={!!account}
        status={account ? (ko ? "연결됨" : "Linked") : (ko ? "연결 추가" : "Link")}
        actionLabel={account
          ? (last ? (ko ? `${label} 연결 해제 및 탈퇴` : `Unlink ${label} and delete account`)
            : (ko ? `${label} 연결 해제` : `Unlink ${label}`))
          : (ko ? `${label} 연결 추가` : `Link ${label} account`)}
        disabled={busy} onClick={() => {
          setReauthenticate(undefined); setNotice("");
          if (!account) {
            void run(async () => {
              await flush();
              await (await browserCloudIdentity()).link(provider, ko ? "ko" : "en");
            });
            return;
          }
          if (last) {
            void run(async () => {
              // Another tab may have added or removed a method since loading.
              // Confirm withdrawal only while this is still the final method.
              const latest = await (await browserCloudIdentity()).linkedAccounts();
              setAccounts(latest);
              if (latest.length !== 1 || latest[0].id !== account.id) {
                setNotice(ko ? "로그인 연결 목록이 변경됐습니다. 최신 목록에서 다시 선택해 주세요."
                  : "Your sign-in methods changed. Select again from the updated list.");
                return;
              }
              await deleteAccount(label);
            });
            return;
          }
          if (!window.confirm(ko
            ? label + " 로그인 연결을 해제할까요? 저장 기록은 유지됩니다. 제공자에 부여한 권한은 해당 제공자 설정에서 별도로 해제할 수 있습니다."
            : "Unlink " + label + " sign-in? Your saves remain. You can separately revoke permissions in the provider settings.")) return;
          void run(async () => {
            await flush();
            const auth = await browserCloudIdentity();
            try { await auth.unlink(account.id); }
            catch (error) {
              if (error instanceof FreshSessionRequiredError) {
                setReauthenticate(provider);
                return;
              }
              throw error;
            }
            setAccounts(await auth.linkedAccounts());
            setNotice(ko ? `${label} 로그인 연결을 해제했습니다. 모험 기록은 유지됩니다.`
              : `${label} sign-in was unlinked. Your adventures are kept.`);
          });
        }} />;
    })}
    </div>
    <p>{ko ? "아이콘을 눌러 연결하거나 해제할 수 있습니다. 마지막 로그인 연결을 해제하면 탈퇴 확인 후 계정과 모든 모험 기록을 삭제합니다. 개별 해제는 최근 15분 이내 로그인이 필요합니다."
      : "Select an icon to link or unlink. Removing the last sign-in method asks you to confirm deleting your account and all adventures. Individual unlinking requires a sign-in within the last 15 minutes."}</p>
    {notice ? <p role="status">{notice}</p> : null}
    {reauthenticate ? <div role="status">
      <p>{ko ? "연결을 해제하려면 다시 로그인해 주세요. 로그인 후 계정·저장 화면에서 해제를 다시 눌러 주세요. 모험 기록과 연결은 그대로 유지됩니다."
        : "Sign in again, then return to Account and save to retry unlinking. Your adventures and connections are unchanged."}</p>
      <button disabled={busy} onClick={() => void run(async () => {
        await flush();
        await (await browserCloudIdentity()).signIn(reauthenticate, ko ? "ko" : "en");
      })}>{PROVIDER_LABELS[reauthenticate]} {ko ? "다시 로그인" : "sign in again"}</button>
    </div> : null}
  </>;
}
