"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { CloudSaveController } from "@codigdex/game-account/cloud/controller";
import { createCloudRemote, type CloudRemote } from "@codigdex/game-account/cloud/remote";
import { type CloudIdentity, type SocialProvider } from "@codigdex/game-account/cloud/identity";
import type { ConsentVersions } from "@codigdex/game-core/save/cloud";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import { WALLPAPERS } from "@codigdex/game-assets/visuals";
import { assetUrl } from "@/lib/assets";
import { browserCloudIdentity } from "@/lib/account/identity";
import { cloudLegal } from "@/lib/account/legalConfig";
import { CLOUD_ENABLED, installCloudStorage } from "@/lib/account/cloudStorage";
import { AccountEntry, type AccountEntryMode } from "./AccountEntry";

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

export function CloudGame({
  children, legalReady, providers, accountAvailable = true, locale = "ko", initialEntry = "welcome",
}: {
  children?: ReactNode; legalReady: boolean; providers: readonly SocialProvider[];
  accountAvailable?: boolean;
  locale?: Locale;
  initialEntry?: "welcome" | "sign-in" | "sign-up";
}) {
  if (!CLOUD_ENABLED) return children;
  return <AccountGate legalReady={legalReady} providers={providers}
    accountAvailable={accountAvailable} locale={locale}
    initialEntry={initialEntry}>{children}</AccountGate>;
}

function AccountGate({ children, legalReady, providers, accountAvailable, locale, initialEntry }: {
  children: ReactNode; legalReady: boolean; providers: readonly SocialProvider[];
  accountAvailable: boolean;
  locale: Locale;
  initialEntry: "welcome" | "sign-in" | "sign-up";
}) {
  const [gate, setGate] = useState<Gate>({ state: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [entryMode, setEntryMode] = useState<AccountEntryMode>(initialEntry);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const pending = useRef(false);
  const bootRevision = useRef(0);

  useEffect(() => {
    const restore = (event: PageTransitionEvent) => {
      if (!event.persisted || !pending.current) return;
      pending.current = false;
      setBusy(false);
      setFailed(false);
      setGate({ state: "loading" });
      setAttempt(value => value + 1);
    };
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, []);

  useEffect(() => {
    let active = true;
    const revision = ++bootRevision.current;
    const ownsBoot = () => active && revision === bootRevision.current;
    let controller: CloudSaveController | undefined;
    const boot = async () => {
      if (!legalReady || !cloudLegal.published || !accountAvailable) {
        if (ownsBoot()) setGate({ state: "welcome" });
        return;
      }
      const auth = await browserCloudIdentity();
      const identity = await auth.session();
      if (!ownsBoot()) return;
      if (!identity) { setGate({ state: "welcome" }); return; }
      const remote = createCloudRemote(window.location.origin + "/api/cloud", { ownerId: identity.id });
      const profile = await remote.account();
      if (!ownsBoot()) return;
      if (profile.requiredConsent.terms !== cloudLegal.terms ||
          profile.requiredConsent.privacy !== cloudLegal.privacy) {
        throw new Error("Legal versions do not match");
      }
      if (profile.consent?.terms !== cloudLegal.terms || profile.consent.privacy !== cloudLegal.privacy) {
        setGate({ state: "consent", identity, remote, versions: profile.requiredConsent });
        return;
      }
      const slots = await remote.slots();
      if (!ownsBoot()) return;
      const account = { identity, remote, providers, controller: new CloudSaveController(remote) };
      controller = account.controller;
      controller.seed(slots);
      installCloudStorage(controller);
      setGate({ state: "playing", account });
    };
    void boot().catch(() => { if (ownsBoot()) setGate({ state: "error" }); });
    return () => { active = false; controller?.stop(); };
  }, [attempt, legalReady, providers, accountAvailable]);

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
    bootRevision.current++;
    const account = { identity: null, providers, controller: new CloudSaveController() };
    installCloudStorage(account.controller);
    setGate({ state: "playing", account });
  };
  const authenticate = async (provider: SocialProvider, signUp: boolean) => {
    if (pending.current || !legalReady || !cloudLegal.published || !accountAvailable) return;
    pending.current = true;
    setBusy(true);
    setFailed(false);
    try {
      const identity = await browserCloudIdentity();
      if (signUp) await identity.signUp(provider, locale);
      else await identity.signIn(provider, locale);
    } catch {
      pending.current = false;
      setFailed(true);
      setBusy(false);
    }
  };
  const consent = async () => {
    if (pending.current || gate.state !== "consent" || !legalReady || !accountAvailable) return;
    pending.current = true;
    setBusy(true);
    setFailed(false);
    try {
      await gate.remote.consent(gate.versions, true);
      setGate({ state: "loading" });
      setAttempt(value => value + 1);
    } catch { setFailed(true); }
    finally { pending.current = false; setBusy(false); }
  };

  if (gate.state === "playing") {
    return <Context.Provider value={gate.account}>{children}</Context.Provider>;
  }
  return <main className="cloud-entry" style={{
    backgroundImage: `linear-gradient(90deg, #180f0838, #180f080a 55%, #180f0830), url(${JSON.stringify(assetUrl(WALLPAPERS.field))})`,
  }}>
    <div className="cloud-entry-layout">
    <header className="cloud-entry-brand" lang={locale}>
      <h1 id="cloud-entry-title">CODIGDEX</h1>
      <p>{locale === "ko" ? "코딩을 배우고, 버그를 수집하는 모험"
        : "Learn to code. Collect bug monsters. Start your adventure."}</p>
    </header>
    <section className="cloud-entry-card" lang={locale} aria-labelledby="cloud-entry-title">
      {gate.state === "loading" ? <p role="status">계정과 저장된 모험을 확인하고 있습니다. / Loading your account and adventures.</p>
        : gate.state === "error" ? <>
          <p role="alert">계정 저장을 불러오지 못했습니다. 빈 기록으로 덮어쓰지 않습니다. / Could not load your account save. Your cloud records have not been replaced.</p>
          {!gate.resetRequired ? <button onClick={() => { setGate({ state: "loading" }); setAttempt(value => value + 1); }}>다시 시도 / Retry</button> : null}
          <button onClick={() => window.location.reload()}>새로고침 / Reload</button>
        </> : <>
          <AccountEntry key={gate.state === "consent" ? "consent" : entryMode}
            mode={gate.state === "consent" ? "consent" : entryMode}
            locale={locale} providers={providers} busy={busy} failed={failed}
            unavailable={!accountAvailable ? "service"
              : !legalReady || !cloudLegal.published ? "legal" : undefined}
            onModeChange={mode => { setFailed(false); setEntryMode(mode); }}
            onAuthenticate={(provider, signUp) => void authenticate(provider, signUp)}
            onConsent={() => void consent()} onGuest={guest} />
        </>}
    </section>
    </div>
  </main>;
}
