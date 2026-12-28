"use client";

import { useEffect, useState } from "react";
import { getBrowserSupabase } from "@/lib/account/client";
import Link from "next/link";
import { CLOUD_ENABLED } from "@/lib/account/cloudStorage";
import { browserCloudIdentity, notifyAccountChange } from "@/lib/account/identity";
import { createCloudRemote } from "@codigdex/game-account/cloud/remote";
import type { CloudIdentity } from "@codigdex/game-account/cloud/identity";

export default function AuthCallback() {
  const [failed, setFailed] = useState(false);
  const [locale, setLocale] = useState<"ko" | "en">("ko");
  const [error, setError] = useState<string | null>(null);
  const [linking, setLinking] = useState(false);
  const [deletion, setDeletion] = useState<CloudIdentity | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteFailed, setDeleteFailed] = useState(false);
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
      if (query.get("flow") === "delete") {
        void fetch("/api/cloud/reauth", { credentials: "same-origin", cache: "no-store" })
          .then(async response => {
            if (!response.ok) throw new Error("Reauthentication was not confirmed");
            const identity = await response.json() as CloudIdentity;
            if (typeof identity.id !== "string" || !identity.id) throw new Error("Invalid identity");
            if (active) setDeletion(identity);
          }).catch(() => { if (active) setFailed(true); });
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
  if (deletion) return <main style={{ padding: 24 }} lang={locale}>
    <h1>{locale === "ko" ? "본인 확인 완료 · 탈퇴 최종 확인" : "Identity confirmed · confirm account deletion"}</h1>
    <p>{deletion.email ?? deletion.id}</p>
    <p>{locale === "ko" ? "한 번의 탈퇴로 Codigdex 계정, 모든 모험 기록과 모든 소셜 로그인 연결을 함께 삭제합니다. 연결된 모든 서비스에 권한 철회도 요청합니다."
      : "One confirmation deletes your Codigdex account, every adventure and every social sign-in connection. Permission revocation is requested from all linked services."}</p>
    <p>{locale === "ko" ? "계정과 기록의 삭제는 되돌릴 수 없습니다. 백업과 운영 기록은 별도 보관·파기 기준을 따릅니다."
      : "Account and save deletion cannot be undone. Backups and operational records follow separate retention and deletion rules."}</p>
    <button disabled={deleting} onClick={() => {
      setDeleting(true); setDeleteFailed(false);
      void createCloudRemote(window.location.origin + "/api/cloud", { ownerId: deletion.id }).deleteAccount()
        .then(() => {
          try { notifyAccountChange(); } catch { /* Other tabs also check on focus. */ }
          window.location.replace(`/?lang=${locale}`);
        }).catch(() => { setDeleteFailed(true); setDeleting(false); });
    }}>{locale === "ko" ? "Codigdex 탈퇴 및 모든 기록 삭제" : "Delete Codigdex account and all records"}</button>{" "}
    <Link href={`/?lang=${locale}`}>{locale === "ko" ? "취소하고 게임으로" : "Cancel and return to game"}</Link>
    {deleteFailed ? <p role="alert">{locale === "ko"
      ? "삭제 완료를 확인하지 못했습니다. 접수된 삭제 작업은 자동 재처리 대상이며, 본인 확인이 만료되면 다시 인증해야 합니다."
      : "Deletion could not be confirmed. Recorded deletion work is retried automatically. Authenticate again if verification has expired."}</p> : null}
  </main>;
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
