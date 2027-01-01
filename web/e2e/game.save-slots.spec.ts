import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { TUTORIAL_MONSTER } from "@codigdex/game-content/domain/chapters/tutorial";
import { openAccountSettings, openGameMenu, scene, seedSave } from "../test-support/game";

for (const locale of ["ko", "en"] as const) {
  const ko = locale === "ko";
  const primary = /^(선택한 모험 이어하기|새 모험 시작|Continue selected adventure|Start a new adventure)$/;

  test(`continue selects independent slots and retains legacy data (${locale})`, async ({ page }) => {
    const save = createEmptySave(locale);
    save.ui.tutorialOnboardingSeen = true;
    save.progress.captures.push({ id: TUTORIAL_MONSTER.id, capturedAt: "2026-12-17T00:00:00Z" });
    await seedSave(page, save);
    await page.goto("/"); await scene(page, "intro");
    const original = await page.evaluate(() => localStorage.getItem("codigdex:save:v3"));
    await expect(page.locator(".intro-progress")).toHaveCount(0);
    await page.locator(".intro-continue").click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.locator(".save-slot-card")).toHaveCount(3);
    await expect(dialog.locator(".save-slot-card").first()).toContainText(ko ? "포획한 몬스터 1마리" : "1 monsters captured");
    await page.screenshot({ path: `../qa-results/save-slots/slots-${locale}.png` });
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(page.locator(".intro-continue")).toBeFocused();
    expect(await page.evaluate(() => localStorage.getItem("codigdex:save:v3"))).toBe(original);
    await page.locator(".intro-continue").click();
    await dialog.locator(".save-slot-card").nth(1).click();
    await dialog.getByRole("button", { name: primary }).click();
    await scene(page, "world-map");
    await expect.poll(() => page.evaluate(() => localStorage.getItem("codigdex:slot:2:codigdex:save:v3"))).not.toBeNull();
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem("codigdex:slot:2:codigdex:save:v3")!).ui.locale)).toBe(locale);
    expect(await page.evaluate(() => localStorage.getItem("codigdex:save:v3"))).toBe(original);
    // A new slot's onboarding/settings write must never reach slot 1.
    await openGameMenu(page);
    await page.getByRole("button", { name: ko ? "홈으로" : "HOME", exact: true }).click();
    await scene(page, "intro");
    await page.reload(); await scene(page, "intro");
    expect(await page.evaluate(() => JSON.parse(sessionStorage.getItem("codigdex:active-slot:v1")!).slot)).toBe(2);
    const accountDialog = await openAccountSettings(page, locale);
    const account = page.getByRole("region", { name: ko ? "계정과 저장" : "Account and save", exact: true });
    await expect(account).toContainText(ko ? "저장 2의 모험" : "This save stays in this browser");
    await account.getByRole("button", { name: /^(게임 기록 백업·복원|BACK UP \/ RESTORE GAME)$/ }).click();
    const backupDialog = page.getByRole("dialog", { name: /^(게임 기록 백업·복원|GAME BACKUP \/ RESTORE)$/ });
    const downloading = page.waitForEvent("download");
    await backupDialog.getByRole("button", { name: /^(백업 파일 내려받기|Download backup)$/ }).click();
    const file = await (await downloading).path();
    expect(JSON.parse(await readFile(file!, "utf8")).save.progress.captures).toEqual([]);
    expect(await page.evaluate(() => localStorage.getItem("codigdex:save:v3"))).toBe(original);
    await backupDialog.getByRole("button", { name: /^(백업 닫기|Close backup)$/ }).click();
    await accountDialog.getByRole("button", { name: ko ? "설정으로 돌아가기" : "Back to settings", exact: true }).click();
    await scene(page, "settings");
    await page.keyboard.press("Escape");
    await scene(page, "intro");
    await page.locator(".intro-continue").click();
    await dialog.locator(".save-slot-card").first().click();
    await dialog.getByRole("button", { name: primary }).click();
    await scene(page, "world-map");
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem("codigdex:save:v3")!).progress.captures)).toEqual(save.progress.captures);
  });

  test(`slot selection failure keeps the chooser usable and records unchanged (${locale})`, async ({ page }) => {
    await seedSave(page, createEmptySave(locale));
    await page.addInitScript(() => {
      const native = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (this === sessionStorage && key === "codigdex:active-slot:v1") throw Error("Injected selection storage failure");
        native.call(this, key, value);
      };
    });
    await page.goto("/"); await scene(page, "intro");
    const before = await page.evaluate(() => localStorage.getItem("codigdex:save:v3"));
    await page.locator(".intro-continue").click();
    const dialog = page.getByRole("dialog");
    await dialog.locator(".save-slot-card").nth(2).click();
    await dialog.getByRole("button", { name: primary }).click();
    await expect(dialog.getByRole("alert")).toBeVisible();
    await expect(dialog).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem("codigdex:save:v3"))).toBe(before);
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(page.locator(".intro-continue")).toBeFocused();
    await page.locator(".intro-continue").click();
    await dialog.locator(".save-slot-card").first().click();
    await dialog.getByRole("button", { name: primary }).click();
    await scene(page, "world-map");
  });

  test(`a damaged non-active slot opens recovery without altering its original (${locale})`, async ({ page }) => {
    await seedSave(page, createEmptySave(locale));
    await page.addInitScript(() => {
      localStorage.setItem("codigdex:slot:3:codigdex:save:v3", "{slot-three-original");
    });
    await page.goto("/"); await scene(page, "intro");
    // Other slots do not expose a reset action for the currently empty slot.
    await expect(page.locator(".intro-new-game")).toHaveCount(0);
    await page.locator(".intro-continue").click();
    const dialog = page.getByRole("dialog");
    await dialog.locator(".save-slot-card").nth(2).click();
    await dialog.getByRole("button", { name: /^(원본 확인·복구|Review \/ recover save)$/ }).click();
    await scene(page, "intro");
    await expect(page.locator(".game-save-protection")).toBeVisible();
    expect(await page.evaluate(() => JSON.parse(sessionStorage.getItem("codigdex:active-slot:v1")!).slot)).toBe(3);
    expect(await page.evaluate(() => localStorage.getItem("codigdex:slot:3:codigdex:save:v3"))).toBe("{slot-three-original");
  });

  test(`information is an internally scrolling popup with focus return (${locale})`, async ({ page, context }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await seedSave(page, createEmptySave(locale));
    await page.goto("/"); await scene(page, "intro");
    await openGameMenu(page);
    await page.getByRole("button", { name: ko ? "설정" : "SETTINGS", exact: true }).click();
    await scene(page, "settings");
    const about = page.getByRole("button", { name: ko ? "게임 정보" : "About the game", exact: true });
    const before = page.url();
    await about.focus(); await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog.locator(".about-journal")).toBeVisible();
    expect(context.pages()).toHaveLength(1);
    expect(page.url()).toBe(before);
    await page.screenshot({ path: `../qa-results/save-slots/info-phone-top-${locale}.png` });
    const body = dialog.locator(".game-dialog-body");
    expect(await body.evaluate(node => node.scrollHeight > node.clientHeight)).toBe(true);
    await body.evaluate(node => { node.scrollTop = node.scrollHeight; });
    await expect(dialog.getByRole("heading", { name: ko ? "모험을 위한 작은 안내" : "A few notes for your journey" })).toBeInViewport();
    await expect(dialog.getByRole("button", { name: ko ? "설정으로 돌아가기" : "Back to settings", exact: true })).toBeInViewport();
    await page.screenshot({ path: `../qa-results/save-slots/info-phone-${locale}.png` });
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(about).toBeFocused();
    await scene(page, "settings");
    await page.keyboard.press("Escape"); await scene(page, "intro");
  });
}
