import { expect, test } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { bootGame, openGameMenu, readSave, scene } from "../test-support/game";

for (const locale of ["ko", "en"] as const) test(`settings takes keyboard focus from the native menu and Escape returns to play (${locale})`, async ({ page }) => {
  const save = createEmptySave(locale); save.ui.tutorialOnboardingSeen = true;
  await bootGame(page, save); await scene(page, "world-map");
  const before = await readSave(page), errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (let attempt = 0; attempt < 8; attempt++) {
    await openGameMenu(page);
    const settings = page.getByRole("button", { name: locale === "ko" ? "설정" : "SETTINGS", exact: true });
    if (attempt % 2) { await settings.focus(); await page.keyboard.press("Enter"); } else await settings.click();
    await scene(page, "settings");
    await expect(page.locator(".canvas-action").first()).toBeFocused();
    await page.keyboard.press("Escape"); await scene(page, "world-map");
    await expect(settings).toBeFocused();
    expect(await readSave(page)).toEqual(before);
  }
  expect(errors).toEqual([]);
});
