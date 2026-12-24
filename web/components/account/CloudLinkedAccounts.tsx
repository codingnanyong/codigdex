"use client";

import { useEffect, useState } from "react";
import {
  SOCIAL_PROVIDERS,
  PROVIDER_LABELS,
  type SocialProvider,
} from "@codigdex/game-account/cloud/identity";
import { browserCloudIdentity } from "@/lib/account/identity";
import { ProviderButton } from "./ProviderButton";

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
  const visibleProviders = SOCIAL_PROVIDERS.filter(provider => providers.includes(provider)
    || accounts.some(account => account.providerId === provider));
  return <>
    <div className="account-provider-actions" role="group"
      aria-label={ko ? "소셜 계정 연동" : "Linked social accounts"}>
    {visibleProviders.map(provider => {
      const account = accounts.find(account => account.providerId === provider);
      const label = PROVIDER_LABELS[provider];
      return <ProviderButton key={provider} provider={provider} linked={!!account}
        status={account ? (ko ? "연결됨" : "Linked") : (ko ? "연결 추가" : "Link")}
        actionLabel={account
          ? (ko ? `${label} 연결 해제` : `Unlink ${label}`)
          : (ko ? `${label} 연결 추가` : `Link ${label} account`)}
        disabled={busy || (!!account && accounts.length < 2)} onClick={() => {
          if (!account) {
            void run(async () => {
              await flush();
              await (await browserCloudIdentity()).link(provider, ko ? "ko" : "en");
            });
            return;
          }
          if (!window.confirm(ko
            ? label + " 로그인 연결을 해제할까요? 저장 기록은 유지됩니다. 제공자에 부여한 권한은 해당 제공자 설정에서 별도로 해제할 수 있습니다."
            : "Unlink " + label + " sign-in? Your saves remain. You can separately revoke permissions in the provider settings.")) return;
          void run(async () => {
            await flush();
            const auth = await browserCloudIdentity();
            await auth.unlink(account.id);
            setAccounts(await auth.linkedAccounts());
          });
        }} />;
    })}
    </div>
    <p>{ko ? "아이콘을 눌러 연결하거나 해제할 수 있습니다. 마지막 연결은 유지되며, 해제하려면 최근 로그인이 필요합니다."
      : "Select an icon to link or unlink. Keep one sign-in method; unlinking requires a recent sign-in."}</p>
  </>;
}
