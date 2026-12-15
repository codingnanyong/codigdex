"use client";

import { useEffect, useRef, useState } from "react";
import type Phaser from "phaser";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import { hasSaveConflict, SAVE_CONFLICT_EVENT } from "@/lib/save/saveConflict";
import { pauseForOpenSourceNotes } from "@/lib/phaser/openSourceNotes";

/** Freeze the current adventure until the player explicitly loads disk state. */
export function SaveConflictDialog({ game, locale }: { game: Phaser.Game; locale: Locale }) {
  const [conflict, setConflict] = useState(() => hasSaveConflict(game.registry));
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const update = () => setConflict(hasSaveConflict(game.registry));
    window.addEventListener(SAVE_CONFLICT_EVENT, update);
    return () => window.removeEventListener(SAVE_CONFLICT_EVENT, update);
  }, [game]);
  useEffect(() => {
    if (!conflict) return;
    const resume = pauseForOpenSourceNotes(game);
    dialog.current?.showModal();
    return resume;
  }, [conflict, game]);
  if (!conflict) return null;
  const ko = locale === "ko";
  return <dialog ref={dialog} className="save-conflict-dialog" aria-labelledby="save-conflict-title"
    onCancel={event => event.preventDefault()} onKeyDown={event => event.stopPropagation()}>
    <h2 id="save-conflict-title">{ko ? "저장 기록이 변경되었습니다" : "The saved records changed"}</h2>
    <p>{ko ? "게임을 멈췄습니다. 이 탭의 진행을 다른 기록에 덮어쓰지 않습니다. 최신 기록을 불러오면 이 탭에서 저장하지 못한 진행은 사라집니다."
      : "The game is paused. This tab will not overwrite other records. Loading the latest save discards progress this tab could not save."}</p>
    <button autoFocus onClick={() => window.location.reload()}>{ko ? "최신 기록 불러오기" : "Load latest save"}</button>
  </dialog>;
}
