"use client";

import { useEffect, useState } from "react";
import { getBrowserSupabase } from "@/lib/account/client";
import Link from "next/link";
import { CLOUD_ENABLED } from "@/lib/account/cloudStorage";
import { browserCloudIdentity, notifyAccountChange } from "@/lib/account/identity";

export default function AuthCallback() {
  const [failed, setFailed] = useState(false);
  const [locale, setLocale] = useState<"ko" | "en">("ko");
  const [error, setError] = useState<string | null>(null);
  const [linking, setLinking] = useState(false);
  useEffect(() => {
    const query = new URL(window.location.href).searchParams;
    const language = query.get("lang") === "en" ? "en" : "ko";
    queueMicrotask(() => {
      setLocale(language);
      setError(query.get("error"));
      setLinking(query.get("flow") === "link");
    });
    if (CLOUD_ENABLED) {
      let active = true;
      if (query.has("error")) {
        queueMicrotask(() => { if (active) setFailed(true); });
        return () => { active = false; };
      }
      void browserCloudIdentity().then(auth => auth.session()).then(session => {
        if (!active) return;
        if (session) { notifyAccountChange(); window.location.replace(`/?lang=${language}`); }
        else setFailed(true);
      }).catch(() => { if (active) setFailed(true); });
      return () => { active = false; };
    }
    const client = getBrowserSupabase();
    const code = new URL(window.location.href).searchParams.get("code");
    // A single exchange also survives React StrictMode's repeated effects.
    let active = true;
    if (!client || !code) { queueMicrotask(() => { if (active) setFailed(true); }); return () => { active = false; }; }
    const pending = exchange(client, code);
    void pending.then((ok) => { if (active) { if (ok) window.location.replace("/"); else setFailed(true); } });
    return () => { active = false; };
  }, []);
  const needsSignup = !linking && (error === "signup_disabled" || error === "user_not_found");
  return <main style={{ padding: 24 }} lang={locale}>
    <p role="status">{failed ? "계정 연결에 실패했습니다. / Account connection failed."
      : "계정을 연결하고 있습니다. / Connecting your account."}</p>
    {failed && CLOUD_ENABLED && needsSignup ? <p>
      계정이 없다면 가입 확인을 먼저 진행해 주세요. / New players must confirm signup first.{" "}
      <Link href={`/?lang=${locale}&account=sign-up`}>회원가입 / Create an account</Link>
    </p> : null}
    {failed && linking ? <p>{locale === "ko"
      ? "기존 계정으로 돌아가 다른 로그인 수단을 다시 연결해 주세요."
      : "Return to your existing account and retry connecting the sign-in method."}</p> : null}
    <Link href={`/?lang=${locale}`}>게임으로 돌아가기 / Return to game</Link>
  </main>;
}

let codeExchange: { code: string; pending: Promise<boolean> } | undefined;
function exchange(client: NonNullable<ReturnType<typeof getBrowserSupabase>>, code: string) {
  if (codeExchange?.code === code) return codeExchange.pending;
  const pending = client.auth.exchangeCodeForSession(code).then(({ error }) => !error, () => false);
  codeExchange = { code, pending };
  return pending;
}
