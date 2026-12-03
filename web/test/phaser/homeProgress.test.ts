import { expect, it } from "vitest";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { CHAPTERS } from "@codigdex/game-content/domain/chapters";
import { playableCheckpoints } from "@codigdex/game-content/domain/gameProgress";
import { gameQAPresets } from "@codigdex/game-content/domain/qaPresets";
import { homeProgress } from "@/lib/learning/homeProgress";
import { OPEN_SOURCE_EXPEDITIONS } from "@codigdex/game-content/domain/openSourceChapters";

it("derives unlocked checkpoints without changing any preset's progress", () => {
  for (const locale of ["ko", "en"] as const) for (const preset of gameQAPresets(locale)) {
    const before = JSON.stringify(preset.save);
    const summary = homeProgress(preset.save, locale);
    expect(playableCheckpoints(preset.save).find(item => item.monster.id === summary.checkpointId)?.status).not.toBe("locked");
    expect(summary.goal.length).toBeGreaterThan(0);
    expect(JSON.stringify(preset.save)).toBe(before);
  }
});
it("recovers deleted and locked bookmarks to the available tutorial", () => {
  for (const checkpointId of ["removed-content", CHAPTERS[2].stages.at(-1)!.id]) {
    const save = createEmptySave("ko"); save.ui.checkpointId = checkpointId;
    const summary = homeProgress(save, "ko");
    expect(summary.checkpointId).toBe(CHAPTERS[0].stages[0].id);
    expect(summary.recovery).toContain("열려 있는");
    expect(save.ui.checkpointId).toBe(checkpointId);
  }
});
it("keeps the mandatory first career selection and pending-request guidance", () => {
  const save = createEmptySave("en");
  save.progress.captures = CHAPTERS.flatMap(chapter => chapter.stages.map(({ id }) => ({ id, capturedAt: "2026-12-01T00:00:00Z" })));
  expect(homeProgress(save, "en").goal).toContain("choose your first career");
  expect(homeProgress(save, "ko", "React").goal).toContain("보류 중 의뢰 확인 · React");
  expect(save.player.primaryJobId).toBe("junior");
});
it("describes the same safe route used when retiring an old standalone expedition bookmark", () => {
  for (const primaryJobId of ["junior", "backend"]) {
    const save = createEmptySave("en");
    save.progress.captures = CHAPTERS.flatMap(chapter => chapter.stages.map(({ id }) => ({ id, capturedAt: "2026-12-01T00:00:00Z" })));
    save.player.primaryJobId = primaryJobId;
    save.ui.checkpointId = OPEN_SOURCE_EXPEDITIONS[1].chapter.stages[0].id;
    const before = JSON.stringify(save);
    const summary = homeProgress(save, "en");
    expect(summary.checkpointId).not.toMatch(/^open-source:/);
    expect(summary.recovery).toContain("unavailable");
    expect(JSON.stringify(save)).toBe(before);
  }
});
