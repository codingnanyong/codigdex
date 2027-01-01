"use client";

import { useEffect, useRef, useState } from "react";
import type Phaser from "phaser";
import { WALLPAPERS } from "@codigdex/game-assets/visuals";
import { assetUrl } from "@/lib/assets";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@codigdex/game-core/i18n/locale";
import { type GameControls } from "@/lib/phaser/gameControls";
import { LOCALE_CHANGE_EVENT } from "@/lib/phaser/i18nEvents";
import { startGameRuntime } from "@/lib/phaser/startGameRuntime";
import Link from "next/link";
import GameHeader from "./GameHeader";
import { AccountPanel } from "../save/AccountPanel";
import { OpenSourcePanel } from "../learning/OpenSourcePanel";
import { GameIcon } from "./GameIcon";
import { MusicPanel } from "../music/MusicPanel";
import type { MusicPlayer } from "@/lib/musicPlayer";
import { ReviewPanel } from "../learning/ReviewPanel";
import { SaveConflictDialog } from "../save/SaveConflictDialog";
import { GameHelp } from "../help/GameHelp";
import { SaveSlotsDialog } from "../save/SaveSlotsDialog";
import { SETTINGS_CONTENT_REQUEST, type SettingsContentRequest } from "@/lib/help/events";

// Firefox restores dynamic button disabled state on reload unless autocomplete
// is off. Keep the server-rendered boot state intact until React owns it.
const nonPersistentButtonState = { autoComplete: "off" };

const ACCESSIBLE_COPY: Readonly<
  Record<Locale, { label: string; controls: string; loading: string; ready: string; failed: string }>
> = {
  ko: {
    label: "코딩덱스 코딩 교육 게임",
    controls: "Enter 또는 Space로 시작하고, 방향키나 WASD로 이동합니다.",
    loading: "게임을 불러오는 중입니다.",
    ready: "게임을 시작할 준비가 되었습니다.",
    failed: "게임을 불러오지 못했습니다.",
  },
  en: {
    label: "Codigdex coding education game",
    controls: "Press Enter or Space to start, then move with the arrow keys or WASD.",
    loading: "Loading the game.",
    ready: "The game is ready to play.",
    failed: "The game could not be loaded.",
  },
};

export default function PhaserGame({ qaEnabled = false }: { qaEnabled?: boolean }) {
  const shellRef = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenAvailable, setFullscreenAvailable] = useState(false);
  const [fullscreenError, setFullscreenError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [backdrop, setBackdrop] = useState(assetUrl(WALLPAPERS.field));
  const [runtime, setRuntime] = useState<Phaser.Game | null>(null);
  const [music, setMusic] = useState<MusicPlayer>();
  const [activeScene, setActiveScene] = useState("");
  const [hudCompact, setHudCompact] = useState(false);
  const [controls, setControls] = useState<GameControls>({});
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountFromSettings, setAccountFromSettings] = useState(false);
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);
  const [attempt, setAttempt] = useState(0);
  const [reloadOnly, setReloadOnly] = useState(false);
  const [saveBlocked, setSaveBlocked] = useState<"busy" | "unavailable">();
  const retrying = useRef(false);
  const [bootState, setBootState] = useState<"loading" | "ready" | "failed" | "blocked">("loading");

  useEffect(() => {
    const changed = () => setFullscreen(document.fullscreenElement === shellRef.current);
    document.addEventListener("fullscreenchange", changed);
    return () => document.removeEventListener("fullscreenchange", changed);
  }, []);

  const toggleFullscreen = async () => {
    setFullscreenError(false);
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await shellRef.current?.requestFullscreen();
    } catch { setFullscreenError(true); }
  };

  useEffect(() => {
    const onLocaleChange = (event: Event) => {
      const next = (event as CustomEvent<unknown>).detail;
      if (isLocale(next)) setLocale(next);
    };
    window.addEventListener(LOCALE_CHANGE_EVENT, onLocaleChange);
    return () => window.removeEventListener(LOCALE_CHANGE_EVENT, onLocaleChange);
  }, []);

  useEffect(() => {
    const openAccount = (event: Event) => {
      const request = (event as CustomEvent<SettingsContentRequest>).detail;
      if (!runtime || request?.game !== runtime || request.section !== "account") return;
      setAccountFromSettings(true);
      setAccountOpen(true);
    };
    window.addEventListener(SETTINGS_CONTENT_REQUEST, openAccount);
    return () => window.removeEventListener(SETTINGS_CONTENT_REQUEST, openAccount);
  }, [runtime]);

  const changeAccountOpen = (open: boolean) => {
    if (open) setAccountFromSettings(false);
    setAccountOpen(open);
  };

  useEffect(() => {
    const container = containerRef.current;
    const shell = shellRef.current;
    if (!container || !shell) return;
    return startGameRuntime(container, shell, qaEnabled, {
      setLocale, setMusic, setHudCompact, setAccountOpen, setControls, setBackdrop,
      setBootState, setRuntime, setFullscreenAvailable, setActiveScene,
      onSaveBlocked: reason => { setSaveBlocked(reason); setBootState("blocked"); },
      onFailed: reload => {
        setRuntime(null);
        setMusic(undefined);
        setControls({});
        setActiveScene("");
        setFullscreenAvailable(false);
        setReloadOnly(reload);
        retrying.current = false;
        setBootState("failed");
      },
    });
  }, [qaEnabled, attempt]);

  const retryBoot = () => {
    if (retrying.current || reloadOnly || bootState !== "failed") return;
    retrying.current = true;
    setBootState("loading");
    setAttempt(value => value + 1);
  };

  useEffect(() => {
    if (attempt === 0 || bootState !== "ready") return;
    const frame = requestAnimationFrame(() => {
      containerRef.current?.querySelector<HTMLButtonElement>(".intro-continue")?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [attempt, bootState]);

  const copy = ACCESSIBLE_COPY[locale];
  const status = bootState === "ready" ? copy.ready : bootState === "failed" || bootState === "blocked" ? copy.failed : copy.loading;

  return (
    <div ref={shellRef} className="game-shell">
      <div className="game-backdrop" aria-hidden="true" style={{ backgroundImage: `url(${JSON.stringify(backdrop)})` }} />
      <GameHeader compact={hudCompact} locale={locale} onClose={() => setAccountOpen(false)}>
        <button {...nonPersistentButtonState} className="game-home-toggle" disabled={!controls.home} onClick={() => { setAccountOpen(false); controls.home?.(); }} title={locale === "ko" ? "홈으로" : "HOME"}>
          <GameIcon name="home" /><span className="sr-only">{locale === "ko" ? "홈으로" : "HOME"}</span>
        </button>
        <button {...nonPersistentButtonState} className="game-settings-toggle" disabled={!controls.settings} onClick={() => { setAccountOpen(false); controls.settings?.(); }} title={locale === "ko" ? "설정" : "SETTINGS"}>
          <GameIcon name="settings" /><span className="sr-only">{locale === "ko" ? "설정" : "SETTINGS"}</span>
        </button>
        {qaEnabled ? <Link href="/qa" aria-label={locale === "ko" ? "로컬 QA · 테스트 시작점 바꾸기" : "Local QA · choose a test starting point"}>QA</Link> : null}
        {runtime ? <OpenSourcePanel game={runtime} locale={locale} /> : null}
        {runtime ? <ReviewPanel game={runtime} locale={locale} /> : null}
        {runtime ? <GameHelp game={runtime} locale={locale} /> : null}
        {music ? <MusicPanel player={music} locale={locale} /> : null}
        {runtime ? <AccountPanel game={runtime} locale={locale} open={accountOpen}
          fromSettings={accountFromSettings} onOpenChange={changeAccountOpen} /> : null}
        {fullscreenAvailable ? <button className="fullscreen-toggle" aria-pressed={fullscreen} onKeyDown={(event) => event.stopPropagation()} onClick={() => void toggleFullscreen()}>
          <GameIcon name={fullscreen ? "exit-fullscreen" : "fullscreen"} />
          <span className="sr-only">{locale === "ko" ? (fullscreen ? "전체화면 종료" : "전체화면") : (fullscreen ? "EXIT FULLSCREEN" : "FULLSCREEN")}</span>
        </button> : null}
      </GameHeader>
      {fullscreenError ? <p role="status" className="fullscreen-notice">{locale === "ko" ? "전체화면을 열지 못했습니다. 브라우저에서 다시 시도해 주세요." : "Fullscreen could not open. Try again in your browser."}</p> : null}
      <div
        ref={containerRef}
        className="pixel-canvas"
        role="application"
        tabIndex={0}
        aria-label={copy.label}
        aria-describedby="codigdex-controls codigdex-status"
        aria-busy={bootState === "loading"}
        data-scene={activeScene}
      />
      {runtime ? <SaveConflictDialog game={runtime} locale={locale} /> : null}
      {runtime ? <SaveSlotsDialog game={runtime} locale={locale} onRecover={() => changeAccountOpen(true)} /> : null}
      {bootState === "blocked" ? <section className="game-boot-recovery" aria-labelledby="save-writer-title" onKeyDown={event => event.stopPropagation()}>
        <h2 id="save-writer-title">{saveBlocked === "busy"
          ? (locale === "ko" ? "다른 탭에서 플레이 중입니다" : "Another tab is playing")
          : (locale === "ko" ? "이 브라우저에서 안전하게 저장할 수 없습니다" : "Safe saving is unavailable in this browser")}</h2>
        <p>{saveBlocked === "busy"
          ? (locale === "ko" ? "진행을 보호하기 위해 한 탭에서만 플레이할 수 있습니다. 다른 게임 탭을 닫고 최신 기록을 불러오세요." : "To protect progress, play in one tab at a time. Close the other game tab, then load the latest save.")
          : (locale === "ko" ? "최신 Chrome 또는 Firefox의 일반 창에서 다시 열어주세요. 저장 기록은 변경하지 않았습니다." : "Open the game in a regular window of current Chrome or Firefox. No save records were changed.")}</p>
        <button autoFocus onClick={() => window.location.reload()}>{locale === "ko" ? "최신 기록 불러오기" : "Load latest save"}</button>
      </section> : null}
      {bootState === "failed" ? <section className="game-boot-recovery" aria-labelledby="boot-failure-title" onKeyDown={event => event.stopPropagation()}>
        <h2 id="boot-failure-title">{copy.failed}</h2>
        <p>{locale === "ko" ? "연결 상태를 확인한 뒤 다시 시도하세요. 저장된 게임 기록은 초기화하지 않습니다." : "Check your connection and try again. Your stored game records will not be reset."}</p>
        {!reloadOnly ? <button type="button" autoFocus onClick={retryBoot}>{locale === "ko" ? "다시 시도" : "Retry"}</button> : null}
        <button type="button" autoFocus={reloadOnly} onClick={() => window.location.reload()}>{locale === "ko" ? "페이지 새로고침" : "Reload page"}</button>
        <p>{locale === "ko" ? "같은 오류가 계속되면 페이지를 새로고침하세요." : "If the same error continues, reload the page."}</p>
      </section> : null}
      <p id="codigdex-controls" className="sr-only">
        {copy.controls}
      </p>
      <p id="codigdex-status" className="sr-only" role="status" aria-live="polite">
        {status}
      </p>
    </div>
  );
}
