import type { Locale } from "@codigdex/game-core/i18n/locale";
import type { StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import { homeProgress } from "../learning/homeProgress";
import { isProtectedSave, readBootSave } from "./bootSave";
import { SAVE_SLOT_IDS, slotStorage, type SaveSlotId } from "./saveSlots";

export interface SlotSummary {
  id: SaveSlotId;
  title: string;
  detail: string;
  captures?: number;
  checkpoint?: string;
  goal?: string;
  recovery?: string;
  hasProgress: boolean;
  occupied: boolean;
  protected: boolean;
}

function hasProgress(save: StoredGameStateV3): boolean {
  return save.ui.tutorialOnboardingSeen || save.progress.captures.length > 0 ||
    save.progress.careers.length > 0 || save.player.primaryJobId !== "junior" ||
    (save.progress.projects?.length ?? 0) > 0 || !!save.ui.checkpointId;
}

export function saveSlotSummaries(locale: Locale, storage?: Storage): SlotSummary[] {
  const ko = locale === "ko";
  return SAVE_SLOT_IDS.map(id => {
    const boot = readBootSave(storage ? slotStorage(storage, id) : undefined);
    const progress = boot.save && hasProgress(boot.save);
    const summary = boot.save ? homeProgress(boot.save, locale) : undefined;
    return {
      id,
      title: summary?.job.split(" / ").at(-1) ?? (isProtectedSave(boot)
        ? (ko ? "보관된 기록" : "STORED RECORDS") : (ko ? "새 모험" : "NEW ADVENTURE")),
      detail: isProtectedSave(boot) ? (ko ? "원본 확인·복구 필요" : "Original save needs recovery")
        : summary?.region ?? (ko ? "비어 있는 저장 공간" : "Empty save slot"),
      captures: boot.save?.progress.captures.length,
      checkpoint: summary?.stage,
      goal: summary?.goal,
      recovery: summary?.recovery,
      hasProgress: !!progress,
      occupied: boot.status !== "empty" && boot.status !== "unavailable",
      protected: isProtectedSave(boot),
    };
  });
}
