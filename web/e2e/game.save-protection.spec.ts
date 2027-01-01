import { readFile } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { encodeBackup } from "@codigdex/game-core/save/backup";
import { SAVE_RECOVERY_PREFIX } from "../lib/save/bootSave";
import { TUTORIAL_MONSTER } from "@codigdex/game-content/domain/chapters/tutorial";
import { LOCALE_CHANGE_EVENT } from "../lib/phaser/i18nEvents";
import { clickGame, openGameMenu, openAccountSettings, scene } from "../test-support/game";

const key = "codigdex:save:v3";
async function seedRaw(page: Page, raw: string, locale = "en", fallback?: string) {
  await page.addInitScript(({ raw, locale, fallback }) => {
    Object.defineProperty(navigator, "languages", { value: [locale], configurable: true });
    if (sessionStorage.getItem("protection-seeded")) return;
    localStorage.setItem("codigdex:save:v3", raw);
    if (fallback) localStorage.setItem("codigdex:save:v2", fallback);
    sessionStorage.setItem("protection-seeded", "1");
  }, { raw, locale, fallback });
}

async function openRecovery(page: Page) {
  const locale = await page.getByRole("button", { name: "설정", exact: true }).count() ? "ko" : "en";
  await openAccountSettings(page, locale);
  await page.getByRole("button", { name: /^(게임 기록 백업·복원|BACK UP \/ RESTORE GAME)$/ }).click();
  const dialog = page.getByRole("dialog", { name: /^(게임 기록 백업·복원|GAME BACKUP \/ RESTORE)$/ });
  await expect(dialog).toBeVisible();
  return dialog;
}

for (const locale of ["ko", "en"] as const) for (const raw of ["{broken-save\n original bytes", '{"version":99,"future":"keep"}']) {
  test(`protects original bytes through boot, settings, adventure and reload (${locale}, ${raw.slice(0, 12)})`, async ({ page }) => {
    await seedRaw(page, raw, locale);
    await page.goto("/");
    await scene(page, "intro");
    await expect(page.locator(".game-save-protection")).toBeVisible();
    expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(raw);
    await openGameMenu(page);
    await page.getByRole("button", { name: locale === "ko" ? "설정" : "SETTINGS", exact: true }).click();
    await scene(page, "settings");
    await page.getByRole("button", { name: locale === "ko" ? "English" : "한국어", exact: true }).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("button", { name: locale === "ko" ? "English" : "한국어", exact: true, pressed: true })).toBeVisible();
    await page.keyboard.press("Escape");
    await scene(page, "intro");
    await page.locator(".intro-continue").click();
    await page.getByRole("dialog").getByRole("button", { name: /^(원본 확인·복구|Review \/ recover save)$/ }).click();
    await scene(page, "intro");
    await expect(page.getByRole("region", { name: /^(계정과 저장|Account and save)$/ })).toBeVisible();
    expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(raw);
    await page.reload();
    await scene(page, "intro");
    expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(raw);
    await page.screenshot({ path: test.info().outputPath(`protection-${locale}-${raw.includes("99") ? "version" : "damaged"}.png`) });
  });
}

for (const locale of ["ko", "en"] as const) {
  test(`downloads original, cancels reset and restores a backup with an archive (${locale})`, async ({ page }) => {
    const raw = "{broken\n\t original bytes";
    await seedRaw(page, raw, locale);
    await page.goto("/");
    await scene(page, "intro");
    const dialog = await openRecovery(page);
    const downloadEvent = page.waitForEvent("download");
    await dialog.getByRole("button", { name: /^(원본 보관 파일 내려받기|Download original records)$/ }).click();
    const download = await downloadEvent;
    const downloaded = JSON.parse(await readFile((await download.path())!, "utf8"));
    expect(downloaded.records[key]).toBe(raw);
    await dialog.getByRole("button", { name: /^(새 게임으로 초기화…|Reset to a new game…)$/ }).click();
    await dialog.getByRole("button", { name: /^(초기화 취소|Cancel reset)$/ }).click();
    expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(raw);
    const incoming = createEmptySave(locale);
    incoming.ui.tutorialOnboardingSeen = true;
    await dialog.locator('input[type="file"]').setInputFiles({
      name: "valid.json", mimeType: "application/json", buffer: Buffer.from(encodeBackup(JSON.stringify(incoming))),
    });
    await dialog.getByRole("button", { name: /^(현재 기록을 교체하고 복원|Replace current save and restore)$/ }).click();
    await expect(page.locator(".game-save-protection")).toBeHidden();
    const archive = await page.evaluate(prefix => Object.keys(localStorage)
      .filter(key => key.startsWith(prefix)).map(key => JSON.parse(localStorage.getItem(key)!)), SAVE_RECOVERY_PREFIX);
    expect(archive).toHaveLength(1);
    expect(archive[0].records[key]).toBe(raw);
    await page.keyboard.press("Escape");
    await page.reload();
    await scene(page, "intro");
    expect(JSON.parse((await page.evaluate(key => localStorage.getItem(key), key))!)).toEqual(incoming);
  });
}

test("previews a fallback and only resets after archiving succeeds", async ({ page }) => {
  const fallback = createEmptySave("en");
  fallback.ui.tutorialOnboardingSeen = true;
  await seedRaw(page, "{broken", "en", JSON.stringify(fallback));
  await page.goto("/");
  await scene(page, "intro");
  const dialog = await openRecovery(page);
  await dialog.getByRole("button", { name: "Preview previous valid save" }).click();
  await expect(dialog.getByRole("region", { name: "Restore preview" })).toBeVisible();
  expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe("{broken");
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await dialog.getByRole("button", { name: "Reset to a new game…" }).click();
  await page.evaluate(prefix => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key, value) {
      if (key.startsWith(prefix)) throw new DOMException("quota", "QuotaExceededError");
      return original.call(this, key, value);
    };
  }, SAVE_RECOVERY_PREFIX);
  await dialog.getByRole("button", { name: "Confirm archive and reset" }).click();
  await expect(dialog.getByRole("alert").last()).toContainText("Existing records");
  expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe("{broken");
  await page.reload();
  await scene(page, "intro");
  const retry = await openRecovery(page);
  await retry.getByRole("button", { name: "Reset to a new game…" }).click();
  await retry.getByRole("button", { name: "Confirm archive and reset" }).click();
  await expect(retry.getByRole("status")).toContainText("A new game was saved");
  expect(await page.evaluate(() => localStorage.getItem("codigdex:save:v2"))).toBeNull();
  await page.reload();
  await scene(page, "intro");
  expect(JSON.parse((await page.evaluate(key => localStorage.getItem(key), key))!)).toEqual(createEmptySave("en"));
  await expect(page.locator(".game-save-protection")).toBeHidden();
});

test("temporary read failure cannot overwrite an existing save, and explicit retry restores access", async ({ page }) => {
  const original = JSON.stringify(createEmptySave("en"));
  await seedRaw(page, original, "ko");
  await page.addInitScript(() => {
    const getItem = Storage.prototype.getItem;
    Storage.prototype.getItem = function(key) {
      if (key.startsWith("codigdex:save:") && !sessionStorage.getItem("read-allowed")) throw new DOMException("denied", "SecurityError");
      return getItem.call(this, key);
    };
  });
  await page.goto("/");
  await scene(page, "intro");
  await expect(page.locator(".game-save-protection")).toBeVisible();
  await page.evaluate(() => sessionStorage.setItem("read-allowed", "1"));
  expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(original);
  const dialog = await openRecovery(page);
  await dialog.getByRole("button", { name: "저장소 다시 확인" }).click();
  await expect(page.locator(".game-save-protection")).toBeHidden();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(dialog.getByRole("heading", { name: "GAME BACKUP / RESTORE" })).toBeVisible();
  expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(original);
});

test("legacy data career fallback can be previewed and recovered without changing its original bytes", async ({ page }) => {
  const legacy = JSON.stringify({ version: 1, captures: [], selectedJob: "data", tutorialOnboardingSeen: true });
  await seedRaw(page, "{broken");
  await page.addInitScript(raw => localStorage.setItem("codigdex:save:v1", raw), legacy);
  await page.goto("/");
  await scene(page, "intro");
  const dialog = await openRecovery(page);
  await dialog.getByRole("button", { name: "Preview previous valid save" }).click();
  await expect(dialog.getByRole("region", { name: "Restore preview" })).toBeVisible();
  await dialog.getByRole("button", { name: "Replace current save and restore" }).click();
  await expect(dialog.getByRole("status")).toContainText("Game restored");
  const stored = JSON.parse((await page.evaluate(key => localStorage.getItem(key), key))!);
  expect(stored.player.primaryJobId).toBe("data-analyst");
  expect(await page.evaluate(() => localStorage.getItem("codigdex:save:v1"))).toBe(legacy);
  const archived = await page.evaluate(prefix => Object.keys(localStorage).filter(key => key.startsWith(prefix))
    .map(key => JSON.parse(localStorage.getItem(key)!)), SAVE_RECOVERY_PREFIX);
  expect(archived[0].records["codigdex:save:v1"]).toBe(legacy);
});

test("ordinary new game preserves progress on storage failure and starts only after a successful write", async ({ page }) => {
  const save = createEmptySave("en");
  save.ui.tutorialOnboardingSeen = true;
  save.progress.captures = [{ id: TUTORIAL_MONSTER.id, capturedAt: "2026-12-09T00:00:00Z" }];
  const raw = JSON.stringify(save);
  await seedRaw(page, raw);
  await page.goto("/");
  await scene(page, "intro");
  const before = await page.evaluate(key => localStorage.getItem(key), key);
  await page.locator(".intro-panel").getByRole("button", { name: "NEW GAME", exact: true }).click();
  await page.evaluate(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key, value) {
      if (key === "codigdex:save:v3") throw new DOMException("quota", "QuotaExceededError");
      return original.call(this, key, value);
    };
  });
  await clickGame(page, 562, 325);
  await scene(page, "intro");
  expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(before);
  await page.reload();
  await scene(page, "intro");
  await page.locator(".intro-panel").getByRole("button", { name: "NEW GAME", exact: true }).click();
  await clickGame(page, 562, 325);
  await scene(page, "world-map");
  expect(JSON.parse((await page.evaluate(key => localStorage.getItem(key), key))!).progress.captures).toEqual([]);
});

test("full archive storage permits recovery after the user verifies keeping the downloaded original", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  const raw = "{protected original";
  await seedRaw(page, raw);
  await page.addInitScript(prefix => {
    for (let index = 0; index < 3; index++) localStorage.setItem(`${prefix}${index}`, `original-${index}`);
  }, SAVE_RECOVERY_PREFIX);
  await page.goto("/");
  await scene(page, "intro");
  const dialog = await openRecovery(page);
  const external = dialog.getByRole("checkbox", { name: /I verified the original file/ });
  await expect(external).toBeDisabled();
  await dialog.getByRole("button", { name: "Reset to a new game…" }).click();
  await dialog.getByRole("button", { name: "Confirm archive and reset" }).click();
  expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(raw);
  const downloadEvent = page.waitForEvent("download");
  await dialog.getByRole("button", { name: "Download original records" }).click();
  const download = await downloadEvent;
  expect(JSON.parse(await readFile((await download.path())!, "utf8")).records[key]).toBe(raw);
  await external.focus();
  await page.keyboard.press("Space");
  await expect(external).toBeChecked();
  await dialog.getByRole("button", { name: "Confirm archive and reset" }).click();
  await expect(dialog.getByRole("status")).toContainText("A new game was saved");
  await expect(page.locator(".game-save-protection")).toBeHidden();
  const archives = await page.evaluate(prefix => Object.keys(localStorage)
    .filter(key => key.startsWith(prefix)).map(key => localStorage.getItem(key)), SAVE_RECOVERY_PREFIX);
  expect(archives.sort()).toEqual(["original-0", "original-1", "original-2"]);
  await page.screenshot({ path: test.info().outputPath("recovery-390.png") });
});

test("a failed rollback retains the original through retry and can explicitly recover from its downloaded file", async ({ page }) => {
  const original = createEmptySave("ko");
  original.ui.tutorialOnboardingSeen = true;
  original.progress.captures = [{ id: TUTORIAL_MONSTER.id, capturedAt: "2026-12-09T00:00:00Z" }];
  await seedRaw(page, JSON.stringify(original), "ko");
  await page.goto("/");
  await scene(page, "intro");
  const before = (await page.evaluate(key => localStorage.getItem(key), key))!;
  const dialog = await openRecovery(page);
  await dialog.locator('input[type="file"]').setInputFiles({
    name: "replacement.json", mimeType: "application/json",
    buffer: Buffer.from(encodeBackup(JSON.stringify(createEmptySave("en")))),
  });
  await expect(dialog.getByRole("region", { name: "복원 미리보기" })).toBeVisible();
  await page.evaluate(localeEvent => {
    const dispatch = window.dispatchEvent.bind(window);
    let failApply = true;
    window.dispatchEvent = event => {
      if (event.type === localeEvent && failApply) { failApply = false; throw Error("apply boundary failed"); }
      return dispatch(event);
    };
    const write = Storage.prototype.setItem;
    let writes = 0;
    Storage.prototype.setItem = function(key, raw) {
      if (key === "codigdex:save:v3" && ++writes === 2) throw new DOMException("rollback failed", "QuotaExceededError");
      return write.call(this, key, raw);
    };
  }, LOCALE_CHANGE_EVENT);
  await dialog.getByRole("button", { name: "현재 기록을 교체하고 복원" }).click();
  await expect(page.locator(".game-save-protection")).toBeVisible();
  await expect(dialog.getByText(/이전 기록을 저장소에 되돌리지 못했습니다/)).toBeVisible();
  const failedDisk = await page.evaluate(key => localStorage.getItem(key), key);
  expect(failedDisk).not.toBe(before);
  await dialog.getByRole("button", { name: "저장소 다시 확인" }).click();
  await expect(page.locator(".game-save-protection")).toBeVisible();
  expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(failedDisk);
  const downloaded = page.waitForEvent("download");
  await dialog.getByRole("button", { name: "이전 게임 기록 복구 파일 내려받기" }).click();
  const file = await downloaded, path = (await file.path())!;
  expect(JSON.parse(await readFile(path, "utf8")).save).toEqual(JSON.parse(before));
  await dialog.locator('input[type="file"]').setInputFiles(path);
  await dialog.getByRole("button", { name: "현재 기록을 교체하고 복원" }).click();
  await expect(page.locator(".game-save-protection")).toBeHidden();
  expect(JSON.parse((await page.evaluate(key => localStorage.getItem(key), key))!)).toEqual(JSON.parse(before));
  const archives = await page.evaluate(prefix => Object.keys(localStorage).filter(key => key.startsWith(prefix))
    .map(key => JSON.parse(localStorage.getItem(key)!)), SAVE_RECOVERY_PREFIX);
  expect(archives[0].records[key]).toBe(before);
});
