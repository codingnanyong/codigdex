import type { StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import { isCommonPathComplete } from "@codigdex/game-content/domain/chapters";
import { resumeCheckpoint, nextPlayableCheckpoint } from "@codigdex/game-content/domain/gameProgress";
import { findJob, findSecondaryJob, findTertiaryJob } from "@codigdex/game-content/domain/player/jobs";
import { webLearningMonster } from "./releaseHarbor";

/** A view of the existing save/progression contract; never a second progress store. */
export function homeProgress(save: StoredGameStateV3, locale: Locale, pendingRequest?: string) {
  // WorldMap retires old standalone-expedition bookmarks on entry. Derive the
  // title's view from that same effective bookmark without mutating the save.
  const resumeSave = save.ui.checkpointId?.startsWith("open-source:")
    ? { ...save, ui: { ...save.ui, checkpointId: undefined } } : save;
  const captured = new Set(save.progress.captures.map(({ id }) => id));
  const commonComplete = isCommonPathComplete(captured);
  const current = resumeCheckpoint(resumeSave), next = nextPlayableCheckpoint(resumeSave);
  const jobs = [findJob(commonComplete ? save.player.primaryJobId : "junior"),
    ...(commonComplete ? [findSecondaryJob(save.player.secondaryJobId), findTertiaryJob(save.player.tertiaryJobId)] : [])];
  const ko = locale === "ko";
  const chooseCareer = commonComplete && save.player.primaryJobId === "junior";
  const completed = current.chapter.stages.filter(({ id }) => captured.has(id)).length;
  return {
    checkpointId: current.monster.id,
    job: jobs.filter(job => !!job).map(job => job.name[locale]).join(" / "),
    region: `${current.chapter.name[locale]} · ${completed}/${current.chapter.stages.length}`,
    stage: `Lv.${current.monster.level} · ${current.monster.name[locale]}${current.status === "cleared" ? (ko ? " · 포획 완료" : " · CAPTURED") : ""}`,
    goal: pendingRequest ? `${ko ? "보류 중 의뢰 확인" : "Review your pending request"} · ${pendingRequest}`
      : chooseCareer ? (ko ? "공통 과정 완료 · 첫 직업을 선택하세요." : "Common path complete · choose your first career.")
      : next.status === "cleared" ? (ko ? "선택한 경로 완료 · 도감과 전직 계보에서 다음 모험을 찾아보세요." : "Selected path complete · explore your dex and career lineage.")
      : webLearningMonster(next.monster).briefing[locale],
    recovery: save.ui.checkpointId && current.monster.id !== save.ui.checkpointId
      ? (ko ? "이전 저장 지점을 사용할 수 없어, 열려 있는 학습 지점으로 이어갑니다." : "The previous checkpoint is unavailable. Continue at an unlocked learning point.") : undefined,
  };
}
