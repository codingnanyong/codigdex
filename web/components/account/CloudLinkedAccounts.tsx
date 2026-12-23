"use client";

import { useEffect, useState } from "react";
import {
  isSocialProvider,
  PROVIDER_LABELS,
  type SocialProvider,
} from "@codigdex/game-account/cloud/identity";
import { browserCloudIdentity } from "@/lib/account/identity";

interface LinkedAccount {
  id: string;
  providerId: string;
}

export function CloudLinkedAccounts({ userId, providers, ko, busy, run, flush }: {
  userId: string;
  providers: readonly SocialProvider[];
  ko: boolean;
  busy: boolean;
  run(action: () => Promise<void>): Promise<void>;
  flush(): Promise<void>;
}) {
  const [accounts, setAccounts] = useState<LinkedAccount[]>();
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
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
  return <>
    {accounts.filter(account => isSocialProvider(account.providerId)).map(account => {
      const label = PROVIDER_LABELS[account.providerId as SocialProvider];
      return <div key={account.id}>
        <span>{label} {ko ? "연결됨" : "linked"}</span>{" "}
        <button disabled={busy || accounts.length < 2} onClick={() => {
          if (!window.confirm(ko
            ? label + " 로그인 연결을 해제할까요? 저장 기록은 유지됩니다. 제공자에 부여한 권한은 해당 제공자 설정에서 별도로 해제할 수 있습니다."
            : "Unlink " + label + " sign-in? Your saves remain. You can separately revoke permissions in the provider settings.")) return;
          void run(async () => {
            await flush();
            const auth = await browserCloudIdentity();
            await auth.unlink(account.id);
            setAccounts(await auth.linkedAccounts());
          });
        }}>{label} {ko ? "연결 해제" : "Unlink"}</button>
      </div>;
    })}
    <p>{ko ? "마지막 로그인 연결은 해제할 수 없습니다. 연결 해제에는 최근 로그인이 필요합니다."
      : "Keep at least one sign-in method. Unlinking requires a recent sign-in."}</p>
    {providers.filter(provider => !accounts.some(account => account.providerId === provider)).map(provider =>
      <button key={provider} disabled={busy} onClick={() => void run(async () => {
        await flush();
        await (await browserCloudIdentity()).link(provider);
      })}>{PROVIDER_LABELS[provider]} {ko ? "연결 추가" : "Link account"}</button>)}
  </>;
}
