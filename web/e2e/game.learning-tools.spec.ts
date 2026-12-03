import { test, expect } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { openGameMenu, readSave, scene, seedSave } from "../test-support/game";

for (const locale of ["ko", "en"] as const) {
  test(`home explains progress and safely recovers a removed checkpoint (${locale})`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const save = createEmptySave(locale); save.ui.tutorialOnboardingSeen = true; save.ui.checkpointId = "removed-checkpoint";
    await seedSave(page, save); await page.goto("/"); await scene(page, "intro");
    const summary = page.locator(".intro-progress");
    await expect(summary).toContainText(locale === "ko" ? "다음 목표" : "NEXT GOAL");
    await expect(summary).toContainText(locale === "ko" ? "이전 저장 지점을 사용할 수 없어" : "previous checkpoint is unavailable");
    const before = (await readSave(page)).progress;
    const start = page.getByRole("button", { name: locale === "ko" ? "이어하기" : "CONTINUE", exact: true });
    await start.focus(); await expect(start).toBeFocused(); await page.keyboard.press("Enter");
    await scene(page, "world-map"); await expect(page.locator(".intro-panel")).toHaveCount(0);
    expect((await readSave(page)).progress).toEqual(before);
    await openGameMenu(page); await page.getByRole("button", { name: locale === "ko" ? "홈으로" : "HOME", exact: true }).click();
    await scene(page, "intro"); await page.reload(); await scene(page, "intro");
    await expect(summary).toContainText(locale === "ko" ? "현재 직업" : "CAREER");
    await page.screenshot({ path: `../qa-results/weekly-learning/home-${locale}.png` });
    await page.getByRole("button", { name: locale === "ko" ? "이어하기" : "CONTINUE", exact: true }).dblclick();
    await scene(page, "world-map"); expect((await readSave(page)).progress).toEqual(before);
  });
}
