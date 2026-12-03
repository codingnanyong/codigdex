import { expect, test } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { TUTORIAL_MONSTER } from "@codigdex/game-content/domain/chapters/tutorial";
import { clickGame, openGameMenu, readSave, scene, seedSave } from "../test-support/game";

for (const locale of ["ko", "en"] as const) for (const returning of [false, true]) {
  test(`home panel yields to settings and preserves reset visibility (${locale}, returning=${returning})`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const save = createEmptySave(locale); save.ui.tutorialOnboardingSeen = returning;
    if (returning) save.progress.captures.push({ id: TUTORIAL_MONSTER.id, capturedAt: "2026-12-03T00:00:00Z" });
    await seedSave(page, save); await page.goto("/"); await scene(page, "intro");
    const panel = page.locator(".intro-panel"), before = await readSave(page);
    const open = async (language: string) => {
      await openGameMenu(page);
      await page.getByRole("button", { name: language === "ko" ? "설정" : "SETTINGS", exact: true }).click();
      await scene(page, "settings"); await expect(panel).toBeHidden();
    };
    await open(locale);
    await clickGame(page, 480, 386); await scene(page, "intro");
    await expect(panel).toBeVisible(); expect(await readSave(page)).toEqual(before);
    if (returning) {
      await panel.getByRole("button", { name: locale === "ko" ? "새 게임" : "NEW GAME", exact: true }).click();
      await expect(panel).toBeHidden(); await open(locale);
      await clickGame(page, 480, 386); await scene(page, "intro");
      await expect(panel).toBeHidden(); // Resuming must not bypass the reset confirmation.
      await clickGame(page, 398, 325); await expect(panel).toBeVisible();
      expect(await readSave(page)).toEqual(before);
    }
    await open(locale);
    await clickGame(page, locale === "ko" ? 575 : 385, 264);
    const nextLocale = locale === "ko" ? "en" : "ko";
    await expect.poll(async () => (await readSave(page)).ui.locale).toBe(nextLocale);
    await clickGame(page, 480, 386); await scene(page, "intro");
    await expect(panel).toBeVisible();
    await expect(panel.getByRole("button", { name: nextLocale === "ko" ? (returning ? "이어하기" : "모험 시작") : (returning ? "CONTINUE" : "START ADVENTURE"), exact: true })).toBeVisible();
    expect((await readSave(page)).progress).toEqual(before.progress);
  });
}
