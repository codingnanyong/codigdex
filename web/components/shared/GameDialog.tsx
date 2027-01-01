"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type Phaser from "phaser";
import { pauseForOpenSourceNotes } from "@/lib/phaser/openSourceNotes";
import { restoreFocusTarget } from "@/lib/phaser/buttonFocus";

interface Props {
  game: Phaser.Game;
  title: string;
  children: ReactNode;
  closeLabel: string;
  onClose(): void;
  className?: string;
  confirm?: { label: string; prepare?(): boolean; action(): void };
}

/** One native modal owns input and pauses exactly the scenes it later resumes. */
export function GameDialog({ game, title, children, closeLabel, onClose, confirm, className = "" }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const resume = useRef<() => void>(() => {});
  const finished = useRef(false);
  const restoreOnClose = useRef(true);
  const heading = useId();
  const host = game.canvas.closest(".game-shell");

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    finished.current = false;
    restoreOnClose.current = true;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : undefined;
    resume.current = pauseForOpenSourceNotes(game);
    element.showModal();
    element.querySelector<HTMLButtonElement>("[data-dialog-dismiss]")?.focus();
    return () => {
      element.close();
      resume.current();
      const canvas = game.canvas?.closest<HTMLElement>('[role="application"]');
      if (canvas && restoreOnClose.current) restoreFocusTarget(opener, canvas);
    };
  }, [game]);

  const finish = (action?: () => void) => {
    if (finished.current) return;
    finished.current = true;
    // Confirmed navigation owns the next focus target. Restoring a disabled
    // title/battle opener can leave a delayed fallback that steals it later.
    restoreOnClose.current = !action;
    resume.current();
    onClose();
    action?.();
  };

  if (!host) return null;
  return createPortal(
    <dialog ref={dialog} className={`source-dialog game-help-dialog ${className}`} aria-labelledby={heading}
      onCancel={event => {
        // React portals preserve ancestry: a nested backup dialog's cancel
        // must not dismiss the account dialog that opened it.
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        finish();
      }}
      onKeyDown={event => {
        event.stopPropagation();
        if (event.nativeEvent.isComposing || event.keyCode === 229 || event.repeat) event.preventDefault();
        if (event.key === "Tab") {
          const controls = [...event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), summary, [tabindex="0"]',
          )].filter(element => element.getClientRects().length > 0);
          const target = event.shiftKey ? controls.at(-1) : controls[0];
          const edge = event.shiftKey ? controls[0] : controls.at(-1);
          if (document.activeElement === edge && target) {
            event.preventDefault();
            target.focus();
          }
        }
      }}
      onKeyUp={event => event.stopPropagation()}>
      <header className="game-dialog-heading">
        <h2 id={heading}>{title}</h2>
        <button type="button" className="game-dialog-close"
          aria-label={`${title} · ${closeLabel}`} onClick={() => finish()}>×</button>
      </header>
      <div className="game-dialog-body">{children}</div>
      <footer className="game-dialog-actions">
        <button type="button" data-dialog-dismiss onClick={() => finish()}>{closeLabel}</button>
        {confirm ? <button type="button" onClick={() => {
          if (confirm.prepare && !confirm.prepare()) return;
          finish(confirm.action);
        }}>{confirm.label}</button> : null}
      </footer>
    </dialog>, host,
  );
}
