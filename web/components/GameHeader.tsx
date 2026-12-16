"use client";

import { useEffect, useRef, useState, type PropsWithChildren } from "react";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import { GameIcon } from "./GameIcon";

/** An in-game HUD; it never reserves space outside the game canvas. */
export default function GameHeader({ children, locale, onClose, compact = false }: PropsWithChildren<{ locale: Locale; compact?: boolean; onClose(): void }>) {
  const [open, setOpen] = useState(!compact);
  const [previousCompact, setPreviousCompact] = useState(compact);
  if (previousCompact !== compact) { setPreviousCompact(compact); if (compact) setOpen(false); }
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  const close = () => { setOpen(false); onClose(); toggle.current?.focus(); };
  useEffect(() => {
    const viewport = window.matchMedia("(max-width: 600px), (max-height: 500px)");
    const collapse = () => { if (viewport.matches) setOpen(false); };
    collapse();
    viewport.addEventListener("change", collapse);
    return () => viewport.removeEventListener("change", collapse);
  }, []);
  useEffect(() => {
    const showSaveError = () => setOpen(true);
    let previousAlert: HTMLElement | null = null;
    const observer = new MutationObserver(() => {
      const rail = menu.current;
      const alert = rail?.querySelector<HTMLElement>(".game-rail-alert button");
      if (alert === previousAlert) return;
      previousAlert = alert ?? null;
      if (rail && alert) {
        const bottom = alert.getBoundingClientRect().bottom - rail.getBoundingClientRect().bottom + 8;
        if (bottom > 0) rail.scrollTop += bottom;
      }
    });
    if (menu.current) observer.observe(menu.current, { childList: true, subtree: true });
    window.addEventListener("codigdex-save-error", showSaveError);
    return () => {
      observer.disconnect();
      window.removeEventListener("codigdex-save-error", showSaveError);
    };
  }, []);
  return <>
    <header className="game-toolbar" onKeyDown={event => { event.stopPropagation(); if (event.key === "Escape") close(); }}>
      <button ref={toggle} className="game-menu-toggle" aria-expanded={open} aria-controls="game-icon-menu" aria-label={locale === "ko" ? "게임 메뉴" : "Game menu"} title={locale === "ko" ? "게임 메뉴 접기·펼치기" : "Collapse or expand game menu"} onClick={() => open ? close() : setOpen(true)}><GameIcon name="menu" /></button>
      <nav ref={menu} id="game-icon-menu" hidden={!open} className="game-toolbar-actions" aria-label={locale === "ko" ? "게임 메뉴" : "Game menu"}>{children}</nav>
    </header>
    <p className="rotate-hint">{locale === "ko" ? "휴대폰을 가로로 돌리면 더 크게 플레이할 수 있어요" : "Turn your phone sideways for a bigger game screen"}</p>
  </>;
}
