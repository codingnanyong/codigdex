"use client";

import { useEffect, useState } from "react";
import type Phaser from "phaser";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import { GameDialog } from "../shared/GameDialog";
import { getActiveSlot, OPEN_SAVE_SLOTS, requestSlotLaunch, type SaveSlotId } from "@/lib/save/saveSlots";
import { saveSlotSummaries, type SlotSummary } from "@/lib/save/slotSummary";
import { cloudStorageIsSaved, flushCloudStorage, gameRootStorage } from "@/lib/account/cloudStorage";

interface SlotRequest { game: Phaser.Game; start(): void }

/** Slot switches reload the engine so cached review/encounter state cannot cross saves. */
export function SaveSlotsDialog({ game, locale, onRecover }: {
  game: Phaser.Game; locale: Locale; onRecover(): void;
}) {
  const [request, setRequest] = useState<SlotRequest>();
  const [slots, setSlots] = useState<SlotSummary[]>([]);
  const [selected, setSelected] = useState<SaveSlotId>(getActiveSlot);
  const [error, setError] = useState(false);
  const ko = locale === "ko";
  useEffect(() => {
    const read = () => {
      let storage: Storage | undefined;
      try { storage = gameRootStorage(); } catch { /* Show protected, never empty. */ }
      setSlots(saveSlotSummaries(locale, storage));
    };
    const open = (event: Event) => {
      const next = (event as CustomEvent<SlotRequest>).detail;
      if (next?.game !== game || typeof next.start !== "function") return;
      read(); setSelected(getActiveSlot()); setError(false); setRequest(next);
    };
    window.addEventListener(OPEN_SAVE_SLOTS, open);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener(OPEN_SAVE_SLOTS, open);
      window.removeEventListener("storage", read);
    };
  }, [game, locale]);

  if (!request) return null;
  const slot = slots.find(slot => slot.id === selected);
  const prepare = () => {
    if (!slot) return false;
    if (selected === getActiveSlot()) return true;
    try {
      if (!cloudStorageIsSaved()) {
        void flushCloudStorage();
        setError(true);
        return false;
      }
      requestSlotLaunch(selected, window.sessionStorage, locale);
      return true;
    } catch { setError(true); return false; }
  };
  const launch = () => {
    if (!slot) return;
    if (selected === getActiveSlot()) {
      if (slot.protected) onRecover();
      else request.start();
      return;
    }
    window.location.reload();
  };
  return <GameDialog game={game} title={ko ? "어떤 모험을 이어갈까요?" : "Which adventure will you continue?"}
    className="save-slots-dialog" closeLabel={ko ? "홈으로 돌아가기" : "Back to home"}
    onClose={() => setRequest(undefined)} confirm={slot ? {
      label: slot.protected ? (ko ? "원본 확인·복구" : "Review / recover save")
        : slot.occupied ? (ko ? "선택한 모험 이어하기" : "Continue selected adventure")
        : (ko ? "새 모험 시작" : "Start a new adventure"), prepare, action: launch,
    } : undefined}>
    <div className="save-slots-intro"><p className="journal-eyebrow">YOUR ADVENTURE ARCHIVE</p>
      <p>{ko ? "세 개의 저장 공간에서 원하는 여정을 골라주세요." : "Choose your journey from three independent saves."}</p>
      <p className="journal-small">{ko ? "선택한 저장 공간에 자동으로 저장됩니다. 기존 기록은 저장 1에 있어요."
        : "Progress saves automatically to the selected slot. Existing records stay in save 1."}</p></div>
    <div className="save-slot-list" role="group" aria-label={ko ? "저장 공간" : "Save slots"}>
      {slots.map(item => <button type="button" key={item.id} className="save-slot-card"
        aria-pressed={selected === item.id} onClick={() => { setSelected(item.id); setError(false); }}>
        <span className="save-slot-number" aria-hidden="true">0{item.id}</span>
        <span className="save-slot-content">
          <span className="save-slot-label">{ko ? `저장 ${item.id}` : `SAVE ${item.id}`}
            <span className={`save-slot-status${item.protected ? " is-protected" : ""}`}>
              {item.protected ? (ko ? "확인 필요" : "NEEDS REVIEW")
                : item.occupied ? (ko ? "저장된 모험" : "SAVED ADVENTURE") : (ko ? "빈 슬롯" : "EMPTY")}</span>
          </span>
          <strong>{item.title}</strong><span>{item.detail}</span>
          {item.checkpoint ? <span className="save-slot-checkpoint">{item.checkpoint}</span> : null}
          {item.occupied && !item.protected ? <span className="save-slot-captures">{ko ? `포획한 몬스터 ${item.captures ?? 0}마리` : `${item.captures ?? 0} monsters captured`}</span>
            : !item.protected ? <span className="save-slot-checkpoint">{ko ? "다른 모험을 덮어쓰지 않고 새로 시작해요." : "Start fresh without replacing another adventure."}</span> : null}
        </span><span className="save-slot-selected" aria-hidden="true">{selected === item.id ? "◆" : "◇"}</span>
      </button>)}
    </div>
    {slot?.goal ? <aside className="journal-note save-slot-goal"><strong>{ko ? "다음 목표" : "NEXT GOAL"}</strong><p>{slot.goal}</p></aside> : null}
    {slot?.recovery ? <p className="journal-small" role="status">{slot.recovery}</p> : null}
    {error ? <p role="alert">{ko ? "저장 공간을 열지 못했습니다. 브라우저 저장소 접근을 확인한 뒤 다시 선택해 주세요. 기록은 변경하지 않았습니다."
      : "This save could not be opened. Check browser storage access and select it again. No records were changed."}</p> : null}
  </GameDialog>;
}
