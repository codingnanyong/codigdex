"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { CloudSaveController } from "@codigdex/game-account/cloud/controller";
import { createCloudRemote, type CloudRemote } from "@codigdex/game-account/cloud/remote";
import { PROVIDER_LABELS, type CloudIdentity, type SocialProvider } from "@codigdex/game-account/cloud/identity";
import type { ConsentVersions } from "@codigdex/game-core/save/cloud";
import { browserCloudIdentity } from "@/lib/account/identity";
import { cloudLegal } from "@/lib/account/legalConfig";
import { CLOUD_ENABLED, installCloudStorage } from "@/lib/account/cloudStorage";

export interface CloudGameAccount {
  identity: CloudIdentity | null;
  controller: CloudSaveController;
  remote?: CloudRemote;
  providers: readonly SocialProvider[];
}

const Context = createContext<CloudGameAccount | undefined>(undefined);
export function useCloudGameAccount() {
  const account = useContext(Context);
  if (!account) throw new Error("Cloud game has not loaded");
  return account;
}

type Gate = { state: "loading" | "welcome" }
  | { state: "error"; resetRequired?: boolean }
  | { state: "consent"; identity: CloudIdentity; remote: CloudRemote; versions: ConsentVersions }
  | { state: "playing"; account: CloudGameAccount };

export function CloudGame({ children, legalReady, providers }: {
  children: ReactNode; legalReady: boolean; providers: readonly SocialProvider[];
}) {
  if (!CLOUD_ENABLED) return children;
  return <AccountGate legalReady={legalReady} providers={providers}>{children}</AccountGate>;
}

function AccountGate({ children, legalReady, providers }: {
  children: ReactNode; legalReady: boolean; providers: readonly SocialProvider[];
}) {
  const [gate, setGate] = useState<Gate>({ state: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [age, setAge] = useState(false);
  const [terms, setTerms] = useState(false);
  const [privacy, setPrivacy] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let controller: CloudSaveController | undefined;
    const boot = async () => {
      if (!legalReady || !cloudLegal.published) {
        if (active) setGate({ state: "welcome" });
        return;
      }
      const auth = await browserCloudIdentity();
      const identity = await auth.session();
      if (!active) return;
      if (!identity) { setGate({ state: "welcome" }); return; }
      const remote = createCloudRemote(window.location.origin + "/api/cloud", { ownerId: identity.id });
      const profile = await remote.account();
      if (!active) return;
      if (profile.requiredConsent.terms !== cloudLegal.terms ||
          profile.requiredConsent.privacy !== cloudLegal.privacy) {
        throw new Error("Legal versions do not match");
      }
      if (profile.consent?.terms !== cloudLegal.terms || profile.consent.privacy !== cloudLegal.privacy) {
        setGate({ state: "consent", identity, remote, versions: profile.requiredConsent });
        return;
      }
      const slots = await remote.slots();
      if (!active) return;
      const account = { identity, remote, providers, controller: new CloudSaveController(remote) };
      controller = account.controller;
      controller.seed(slots);
      installCloudStorage(controller);
      setGate({ state: "playing", account });
    };
    void boot().catch(() => { if (active) setGate({ state: "error" }); });
    return () => { active = false; controller?.stop(); };
  }, [attempt, legalReady, providers]);

  useEffect(() => {
    if (gate.state !== "playing") return;
    const { controller } = gate.account;
    const accountChanged = () => {
      if (controller.snapshot() === "account-changed") {
        controller.stop();
        setGate({ state: "error", resetRequired: true });
      }
    };
    const unsubscribeStorage = controller.subscribe(accountChanged);
    const beforeUnload = (event: BeforeUnloadEvent) => {
      if (controller.hasUnsavedChanges()) { event.preventDefault(); event.returnValue = ""; }
    };
    const retry = () => { void controller.flush(); };
    const visibility = () => { if (document.visibilityState === "hidden") retry(); };
    window.addEventListener("beforeunload", beforeUnload);
    window.addEventListener("online", retry);
    document.addEventListener("visibilitychange", visibility);
    let active = true;
    let unsubscribe = () => {};
    if (gate.account.identity) {
      void browserCloudIdentity().then(auth => {
        if (!active) return;
        unsubscribe = auth.subscribe(() => {
          controller.stop();
          setGate({ state: "error", resetRequired: true });
        }, gate.account.identity!.id);
      });
    }
    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      window.removeEventListener("online", retry);
      document.removeEventListener("visibilitychange", visibility);
      active = false;
      unsubscribe();
      unsubscribeStorage();
      controller.stop();
    };
  }, [gate]);

  const guest = () => {
    const account = { identity: null, providers, controller: new CloudSaveController() };
    installCloudStorage(account.controller);
    setGate({ state: "playing", account });
  };
  const signIn = async (provider: SocialProvider) => {
    if (!age || !terms || !privacy || !legalReady || !cloudLegal.published) return;
    setBusy(true);
    setFailed(false);
    try { await (await browserCloudIdentity()).signIn(provider); }
    catch { setFailed(true); setBusy(false); }
  };
  const consent = async () => {
    if (gate.state !== "consent" || !age || !terms || !privacy || !legalReady) return;
    setBusy(true);
    setFailed(false);
    try {
      await gate.remote.consent(gate.versions, age);
      setGate({ state: "loading" });
      setAttempt(value => value + 1);
    } catch { setFailed(true); }
    finally { setBusy(false); }
  };

  if (gate.state === "playing") {
    return <Context.Provider value={gate.account}>{children}</Context.Provider>;
  }
  return <main className="cloud-entry">
    <section className="cloud-entry-card" aria-labelledby="cloud-entry-title">
      <h1 id="cloud-entry-title">Codigdex</h1>
      {gate.state === "loading" ? <p role="status">계정과 저장된 모험을 확인하고 있습니다. / Loading your account and adventures.</p>
        : gate.state === "error" ? <>
          <p role="alert">계정 저장을 불러오지 못했습니다. 빈 기록으로 덮어쓰지 않습니다. / Could not load your account save. Your cloud records have not been replaced.</p>
          {!gate.resetRequired ? <button onClick={() => { setGate({ state: "loading" }); setAttempt(value => value + 1); }}>다시 시도 / Retry</button> : null}
          <button onClick={() => window.location.reload()}>새로고침 / Reload</button>
        </> : <>
          <h2>{gate.state === "consent" ? "계정 저장 이용 동의 / Account saving consent" : "모험을 이어가세요 / Continue your adventure"}</h2>
          <p>소셜 계정으로 로그인하면 저장된 모험을 불러오고, 진행 상황을 AWS에 보관합니다. / Sign in with a social account to load your adventures and save progress to your account.</p>
          {!legalReady || !cloudLegal.published ? <p role="status">계정 저장은 이용약관과 개인정보 처리방침 공개 후 사용할 수 있습니다. / Account saving will open after the terms and privacy policy are published.</p> : <>
            <p><Link href="/legal/terms" target="_blank">이용약관 / Terms</Link>{" · "}
              <Link href="/legal/privacy" target="_blank">개인정보 처리방침 / Privacy</Link></p>
            <label><input type="checkbox" checked={age} onChange={event => setAge(event.target.checked)} />
              만 14세 이상입니다. / I am at least 14 years old.</label>
              <label><input type="checkbox" checked={terms} onChange={event => setTerms(event.target.checked)} />
                이용약관에 동의합니다. / I agree to the terms.</label>
              <label><input type="checkbox" checked={privacy} onChange={event => setPrivacy(event.target.checked)} />
                개인정보 수집·이용 안내에 동의합니다. / I consent to the described processing of account data.</label>
            {gate.state === "consent" ? <>
              <button disabled={busy || !age || !terms || !privacy} onClick={() => void consent()}>동의하고 모험 불러오기 / Agree and load adventures</button>
            </> : providers.length ? providers.map(provider =>
              <button key={provider} disabled={busy || !age || !terms || !privacy}
                onClick={() => void signIn(provider)}>{PROVIDER_LABELS[provider]} 로그인 / Sign in with {PROVIDER_LABELS[provider]}</button>)
              : <p role="status">소셜 로그인 연결을 준비 중입니다. / Social sign-in is being configured.</p>}
          </>}
          {failed ? <p role="alert">연결을 완료하지 못했습니다. 다시 시도해 주세요. / Could not complete the connection. Please retry.</p> : null}
          <button disabled={busy} onClick={guest}>저장 없이 체험하기 / Play without saving</button>
          <p>체험은 전 연령 이용 가능하며, 진행 기록은 이 페이지를 닫으면 사라집니다. / All ages may try the game. Guest progress is temporary and disappears when the page closes.</p>
        </>}
    </section>
  </main>;
}
