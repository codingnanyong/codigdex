import { expect, test } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { CHAPTERS } from "@codigdex/game-content/domain/chapters";
import { OPEN_SOURCE_EXPEDITIONS } from "@codigdex/game-content/domain/openSourceChapters";
import { readSave, scene, seedSave } from "../test-support/game";

for (const locale of ["ko", "en"] as const) for (const job of ["junior", "backend"] as const) {
  test(`home retires standalone expedition guidance consistently with routing (${job}, ${locale})`, async ({ page }) => {
    const save = createEmptySave(locale), old = OPEN_SOURCE_EXPEDITIONS[1].chapter;
    save.progress.captures = [...CHAPTERS.flatMap(chapter => chapter.stages), OPEN_SOURCE_EXPEDITIONS[0].chapter.stages[0]]
      .map(({ id }) => ({ id, capturedAt: "2026-12-01T00:00:00Z" }));
    save.player.primaryJobId = job; save.ui.tutorialOnboardingSeen = true; save.ui.checkpointId = old.stages[0].id;
    await seedSave(page, save); await page.goto("/"); await scene(page, "intro");
    const summary = page.locator(".intro-progress");
    await expect(summary).toContainText(locale === "ko" ? "이전 저장 지점을 사용할 수 없어" : "previous checkpoint is unavailable");
    await expect(summary.locator("p").nth(1)).not.toContainText(old.name[locale]);
    await page.getByRole("button", { name: locale === "ko" ? "이어하기" : "CONTINUE", exact: true }).click();
    await scene(page, job === "junior" ? "job-select" : "world-map");
    const after = await readSave(page);
    expect(after.ui.checkpointId).toBeUndefined(); expect(after.progress.captures).toEqual(expect.arrayContaining(save.progress.captures));
  });
}
test("fresh native start preserves tutorial onboarding and reset cancellation preserves history", async ({ page }) => {
  await seedSave(page, createEmptySave("ko")); await page.goto("/"); await scene(page, "intro");
  await expect(page.locator(".intro-progress")).toHaveCount(0);
  await page.getByRole("button", { name: "모험 시작", exact: true }).focus(); await page.keyboard.press("Space");
  await scene(page, "world-map"); await page.waitForTimeout(700);
  const save = await readSave(page);
  expect(save.ui.tutorialOnboardingSeen).toBe(false); expect(save.progress.captures).toEqual([]);
});
