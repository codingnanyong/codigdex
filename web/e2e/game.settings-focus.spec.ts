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
    // A confirmed Continue must not leave a one-second focus restoration
    // timeout that later steals focus from this new settings screen.
    if (attempt === 0) await page.waitForTimeout(1100);
    await expect(page.locator(".canvas-action").first()).toBeFocused();
    await page.keyboard.press("Escape"); await scene(page, "world-map");
    await expect(settings).toBeFocused();
    expect(await readSave(page)).toEqual(before);
  }
  expect(errors).toEqual([]);
});

for (const locale of ["ko", "en"] as const) test(`settings contains help and information and returns to its original scene (${locale})`, async ({ page }) => {
  const ko = locale === "ko";
  const save = createEmptySave(locale); save.ui.tutorialOnboardingSeen = true;
  await bootGame(page, save); await scene(page, "world-map");
  const before = await readSave(page);
  await openGameMenu(page);
  const menu = page.getByRole("navigation", { name: ko ? "게임 메뉴" : "Game menu", exact: true });
  await expect(menu.getByRole("button", { name: /^(조작 도움말|How to play|게임 정보|About the game)$/ })).toHaveCount(0);
  const settings = page.getByRole("button", { name: ko ? "설정" : "SETTINGS", exact: true });
  await settings.click(); await scene(page, "settings");
  await page.waitForTimeout(260); // Capture the completed entrance animation.
  await page.screenshot({ path: `../qa-results/save-slots/settings-${locale}.png` });
  for (const section of ["help", "about"] as const) {
    const entry = page.getByRole("button", { name: section === "help"
      ? (ko ? "조작 도움말" : "How to play") : (ko ? "게임 정보" : "About the game"), exact: true });
    await entry.focus(); await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    if (section === "help") await expect(dialog).toContainText(ko ? "학습과 탐험" : "Learning and exploration");
    else await expect(dialog.locator(".about-journal")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await scene(page, "settings");
    await expect(entry).toBeFocused();
    expect(await readSave(page)).toEqual(before);
  }
  await page.keyboard.press("Escape"); await scene(page, "world-map");
  await expect(settings).toBeFocused();
  expect(await readSave(page)).toEqual(before);
});
