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
  confirm?: { label: string; action(): void };
}

/** One native modal owns input and pauses exactly the scenes it later resumes. */
export function GameDialog({ game, title, children, closeLabel, onClose, confirm }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const resume = useRef<() => void>(() => {});
  const finished = useRef(false);
  const heading = useId();
  const host = game.canvas.closest(".game-shell");

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    finished.current = false;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : undefined;
    resume.current = pauseForOpenSourceNotes(game);
    element.showModal();
    return () => {
      element.close();
      resume.current();
      const canvas = game.canvas?.closest<HTMLElement>('[role="application"]');
      if (canvas) restoreFocusTarget(opener, canvas);
    };
  }, [game]);

  const finish = (action?: () => void) => {
    if (finished.current) return;
    finished.current = true;
    resume.current();
    onClose();
    action?.();
  };

  if (!host) return null;
  return createPortal(
    <dialog ref={dialog} className="source-dialog game-help-dialog" aria-labelledby={heading}
      onCancel={event => { event.preventDefault(); finish(); }}
      onKeyDown={event => {
        event.stopPropagation();
        if (event.nativeEvent.isComposing || event.keyCode === 229 || event.repeat) event.preventDefault();
      }}
      onKeyUp={event => event.stopPropagation()}>
      <h2 id={heading}>{title}</h2>
      {children}
      <div className="game-dialog-actions">
        <button type="button" autoFocus onClick={() => finish()}>{closeLabel}</button>
        {confirm ? <button type="button" onClick={() => finish(confirm.action)}>{confirm.label}</button> : null}
      </div>
    </dialog>, host,
  );
}
