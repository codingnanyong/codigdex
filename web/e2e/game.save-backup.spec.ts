import { readFile } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { encodeBackup } from "@codigdex/game-core/save/backup";
import { CHAPTERS } from "@codigdex/game-content/domain/chapters";
import { openAccountSettings, readSave, scene, seedSave } from "../test-support/game";

async function openBackup(page: Page) {
  const locale = await page.getByRole("button", { name: "설정", exact: true }).count() ? "ko" : "en";
  await openAccountSettings(page, locale);
  await page.getByRole("button", { name: /^(게임 기록 백업·복원|BACK UP \/ RESTORE GAME)$/ }).click();
  const dialog = page.getByRole("dialog", { name: /^(게임 기록 백업·복원|GAME BACKUP \/ RESTORE)$/ });
  await expect(dialog).toBeVisible();
  return dialog;
}

for (const locale of ["ko", "en"] as const) for (const returning of [false, true]) {
  test(`backup download, preview, cancel, restore and reload preserve separate records (${locale}, returning=${returning})`, async ({ page }) => {
    const original = createEmptySave(locale);
    original.ui.tutorialOnboardingSeen = returning;
    await seedSave(page, original);
    await page.goto("/");
    await scene(page, "intro");
    const before = await readSave(page);
    const separate = {
      "codigdex:review:v1": JSON.stringify({ version: 1, entries: [] }),
      "codigdex:learning-feedback:v1": JSON.stringify({
        version: 1, region: "platform-release-ferry", contentVersion: 1,
        response: { difficulty: "right", understanding: "clear" },
      }),
    };
    await page.evaluate(values => {
      for (const [key, value] of Object.entries(values)) localStorage.setItem(key, value);
    }, separate);
    const dialog = await openBackup(page);
    const downloadEvent = page.waitForEvent("download");
    await dialog.getByRole("button", { name: /^(백업 파일 내려받기|Download backup)$/ }).click();
    const downloaded = await downloadEvent;
    const path = await downloaded.path();
    expect(path).toBeTruthy();
    const backup = JSON.parse(await readFile(path!, "utf8"));
    expect(backup.save).toEqual(before);
    expect(Object.keys(backup)).toEqual(["format", "formatVersion", "exportedAt", "save"]);

    const incoming = createEmptySave(locale);
    incoming.ui.tutorialOnboardingSeen = true;
    incoming.progress.captures = CHAPTERS[0].stages.slice(0, 2).map(({ id }) => ({
      id, capturedAt: "2026-12-08T00:00:00.000Z",
    }));
    const file = { name: "backup.json", mimeType: "application/json", buffer: Buffer.from(encodeBackup(JSON.stringify(incoming))) };
    await dialog.locator('input[type="file"]').setInputFiles(file);
    const preview = dialog.getByRole("region", { name: /^(복원 미리보기|Restore preview)$/ });
    await expect(preview).toBeVisible();
    expect(await readSave(page)).toEqual(before);
    await preview.getByRole("button", { name: /^(취소|Cancel)$/ }).click();
    await expect(preview).toBeHidden();
    expect(await readSave(page)).toEqual(before);
    await dialog.locator('input[type="file"]').setInputFiles(file);
    await preview.getByRole("button", { name: /^(현재 기록을 교체하고 복원|Replace current save and restore)$/ }).click();
    await expect(dialog.getByRole("status")).toContainText(locale === "ko" ? "복원했습니다" : "Game restored");
    expect(await readSave(page)).toEqual(incoming);
    for (const [key, value] of Object.entries(separate)) {
      expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(value);
      expect(JSON.stringify(backup)).not.toContain(key);
    }
    await dialog.getByRole("button", { name: /^(백업 닫기|Close backup)$/ }).click();
    await page.reload();
    await scene(page, "intro");
    expect(await readSave(page)).toEqual(incoming);
    await expect(page.locator(".intro-panel").getByRole("button", { name: /^(이어하기|CONTINUE)$/ })).toBeVisible();
    await page.screenshot({ path: `../qa-results/cycle14-implementation/backup-${locale}-${returning}.png` });
  });

  test(`bad files and failed storage never replace the current game (${locale}, returning=${returning})`, async ({ page }) => {
    const save = createEmptySave(locale);
    save.ui.tutorialOnboardingSeen = returning;
    await seedSave(page, save);
    await page.goto("/");
    await scene(page, "intro");
    const before = await readSave(page), dialog = await openBackup(page);
    const input = dialog.locator('input[type="file"]');
    for (const text of ["{", '{"format":"codigdex-save-backup","formatVersion":99}']) {
      await input.setInputFiles({ name: "broken.json", mimeType: "application/json", buffer: Buffer.from(text) });
      await expect(dialog.getByRole("alert")).toBeVisible();
      expect(await readSave(page)).toEqual(before);
    }
    const incoming = createEmptySave(locale);
    incoming.ui.tutorialOnboardingSeen = !returning;
    await input.setInputFiles({ name: "ok.json", mimeType: "application/json", buffer: Buffer.from(encodeBackup(JSON.stringify(incoming))) });
    await expect(dialog.getByRole("region", { name: /^(복원 미리보기|Restore preview)$/ })).toBeVisible();
    await page.evaluate(() => {
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function(key, value) {
        if (key === "codigdex:save:v3") throw new DOMException("quota", "QuotaExceededError");
        return original.call(this, key, value);
      };
    });
    await dialog.getByRole("button", { name: /^(현재 기록을 교체하고 복원|Replace current save and restore)$/ }).click();
    await expect(dialog.getByRole("alert")).toContainText(locale === "ko" ? "기존 기록" : "Existing records");
    expect(await readSave(page)).toEqual(before);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("button", { name: /^(게임 기록 백업·복원|BACK UP \/ RESTORE GAME)$/ })).toBeFocused();
  });
}

for (const width of [390, 1440]) {
  test(`backup dialog supports keyboard confirmation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await seedSave(page, createEmptySave("en"));
    await page.goto("/");
    await scene(page, "intro");
    await openAccountSettings(page, "en");
    const launcher = page.getByRole("button", { name: "BACK UP / RESTORE GAME", exact: true });
    await launcher.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "GAME BACKUP / RESTORE", exact: true });
    const input = dialog.locator('input[type="file"]');
    await input.focus();
    const incoming = createEmptySave("en");
    incoming.ui.tutorialOnboardingSeen = true;
    await input.setInputFiles({
      name: "keyboard.json", mimeType: "application/json",
      buffer: Buffer.from(encodeBackup(JSON.stringify(incoming))),
    });
    await expect(dialog.getByRole("region", { name: "Restore preview" })).toBeVisible();
    await page.keyboard.press("Tab");
    const confirm = dialog.getByRole("button", { name: "Replace current save and restore", exact: true });
    await expect(confirm).toBeFocused();
    await page.screenshot({ path: `../qa-results/cycle14-implementation/backup-dialog-${width}.png` });
    await page.keyboard.press("Enter");
    await expect(dialog.getByRole("status")).toContainText("Game restored");
    expect(await readSave(page)).toEqual(incoming);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(launcher).toBeFocused();
  });
}
