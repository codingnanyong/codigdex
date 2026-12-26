import { expect, test } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { bootGame, openGameMenu, readSave, scene } from "../test-support/game";

for (const locale of ["ko", "en"] as const) {
  test(`weekly archive is readable on a small screen (${locale})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/dev-notes?lang=${locale}`);
    await expect(page.getByRole("heading", {
      name: locale === "ko" ? "개발자 노트" : "Developer notes", exact: true,
    })).toBeVisible();
    await expect(page.locator(".development-notes-list > li").first()).toBeVisible();
    await expect(page.locator("details").first()).toHaveAttribute("open", "");
    await expect(page.locator("article").first()).toContainText(locale === "ko" ? "작성일" : "Written");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test(`settings notes preserve the current game and return keyboard focus (${locale})`, async ({ page }) => {
    await page.route("**/api/dev-notes?*", route => route.fulfill({ json: { notes: [{
      id: "release:42", source: "github-release", version: "v1.0.2",
      url: "https://github.com/codingnanyong/codigdex/releases/tag/v1.0.2",
      weekStart: "2026-12-21", publishedAt: "2026-12-24", title: "Codigdex v1.0.2",
      summary: "Release integration fixture", body: "## Changes\n\nSearchable Codigdex and battle review.",
    }] } }));
    const save = createEmptySave(locale);
    save.ui.tutorialOnboardingSeen = true;
    await bootGame(page, save);
    await scene(page, "world-map");
    const before = await readSave(page);
    await openGameMenu(page);
    await page.getByRole("button", { name: locale === "ko" ? "설정" : "SETTINGS", exact: true }).click();
    await scene(page, "settings");
    const entry = page.getByRole("button", {
      name: locale === "ko" ? "개발자 노트" : "Developer notes", exact: true,
    });
    await entry.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator(".development-notes-list > li").first()).toBeVisible();
    await expect(dialog).toContainText("Codigdex v1.0.2");
    await expect(dialog).toContainText("Searchable Codigdex and battle review.");
    await expect(dialog.getByRole("link", { name: locale === "ko" ? "GitHub Release 원문" : "Original GitHub Release" }))
      .toHaveAttribute("href", "https://github.com/codingnanyong/codigdex/releases/tag/v1.0.2");
    await page.screenshot({ path: `../qa-results/development-notes-release-feed/development-notes-${locale}.png` });
    expect(await readSave(page)).toEqual(before);
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await scene(page, "settings");
    await expect(entry).toBeFocused();
    await page.keyboard.press("Escape");
    await scene(page, "world-map");
    expect(await readSave(page)).toEqual(before);
  });
}
