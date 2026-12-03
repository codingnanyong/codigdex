import { expect, test, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { gameQAPresets } from "@codigdex/game-content/domain/qaPresets";
import { secondaryRegionsFor } from "@codigdex/game-content/domain/secondaryExploration";
import { settleEvolutionPractice } from "@codigdex/game-content/domain/gameProgress";
import { FEEDBACK_KEY, FEEDBACK_REGION, FeedbackStore } from "../lib/learning/feedback";
import { bootGame, clickGame, scene, readSave, reloadCareerGame, answerBattle, confirmResult } from "../test-support/game";

const region = secondaryRegionsFor("platform-engineer")[0];
const runtimeErrors = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => { const errors: string[] = []; runtimeErrors.set(page, errors); page.on("pageerror", error => errors.push(error.message)); });
test.afterEach(({ page }) => { expect(runtimeErrors.get(page)).toEqual([]); });
function seed(locale: "ko" | "en", captures = 5) {
  let save = structuredClone(gameQAPresets(locale).find(p => p.id === "promotion:platform-engineer")!.save);
  const ids = new Set(region.chapter.stages.map(stage => stage.id));
  save.progress.captures = save.progress.captures.filter(c => !ids.has(c.id));
  for (const { id } of region.chapter.stages.slice(0, captures)) {
    save.progress.captures.push({ id, capturedAt: "2026-12-02T00:00:00Z" }); save = settleEvolutionPractice(save, id);
  }
  save.ui.checkpointId = region.chapter.stages[Math.min(captures, 4)].id; return save;
}
async function lesson(page: Page) { await scene(page, "secondary-region"); await clickGame(page, 468, 511); await scene(page, "career-workshop"); }
const launcher = (page: Page) => page.getByRole("button", { name: /^(선택형 학습 피드백|OPTIONAL LEARNING FEEDBACK)$/ });
const close = (page: Page) => page.getByRole("button", { name: /^(피드백 닫기|Close feedback)$/ });
for (const locale of ["ko", "en"] as const) {
  test(`completed pilot feedback is voluntary, editable, exportable and deletable (${locale})`, async ({ page }) => {
    if (locale === "en") await page.setViewportSize({ width: 390, height: 844 });
    await bootGame(page, seed(locale)); await lesson(page);
    const before = await readSave(page);
    const sent: string[] = []; page.on("request", request => { if (request.method() !== "GET") sent.push(request.url()); });
    await expect(page.getByRole("dialog")).toHaveCount(0); await launcher(page).click();
    let dialog = page.getByRole("dialog"); await expect(close(page)).toBeFocused();
    expect(await page.evaluate(key => localStorage.getItem(key), FEEDBACK_KEY)).toBeNull();
    await page.keyboard.press("Escape"); await expect(dialog).toHaveCount(0); await expect(launcher(page)).toBeFocused();
    await launcher(page).click(); dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("button", { name: /^(응답 저장|Save response)$/ })).toBeDisabled();
    await dialog.locator('input[value="right"]').check(); await dialog.locator('input[value="partly"]').check();
    await dialog.getByRole("button", { name: /^(응답 저장|Save response)$/ }).click();
    await expect(dialog.getByRole("status")).toContainText(locale === "ko" ? "저장했습니다" : "saved");
    const response = await page.evaluate(key => JSON.parse(localStorage.getItem(key)!), FEEDBACK_KEY);
    expect(response).toEqual({ version: 1, region: FEEDBACK_REGION, contentVersion: 1, response: { difficulty: "right", understanding: "partly" } });
    await close(page).click(); await reloadCareerGame(page); await lesson(page);
    await expect(page.getByRole("dialog")).toHaveCount(0); await launcher(page).click(); dialog = page.getByRole("dialog");
    await expect(dialog.locator('input[value="right"]')).toBeChecked();
    await dialog.locator('input[value="hard"]').check(); await dialog.locator('input[value="clear"]').check();
    await dialog.getByRole("button", { name: /^(응답 저장|Save response)$/ }).click();
    const downloadPromise = page.waitForEvent("download");
    await dialog.getByRole("button", { name: /^(내 응답 파일로 내보내기|Export my response)$/ }).click();
    const download = await downloadPromise; expect(download.suggestedFilename()).toBe("codigdex-release-harbor-feedback.json");
    expect(JSON.parse(await readFile((await download.path())!, "utf8"))).toEqual({ ...response, response: { difficulty: "hard", understanding: "clear" } });
    await page.screenshot({ path: `../qa-results/feedback/${locale}-saved.png` });
    await dialog.getByRole("button", { name: /^(내 응답 삭제|Delete my response)$/ }).click();
    await dialog.getByRole("button", { name: /^(취소|Cancel)$/, exact: true }).click(); await expect(dialog.locator('input[value="hard"]')).toBeChecked();
    await dialog.getByRole("button", { name: /^(내 응답 삭제|Delete my response)$/ }).click();
    await dialog.getByRole("button", { name: /^(삭제 확인|Confirm deletion)$/ }).click();
    await expect(dialog.getByRole("button", { name: /^(내 응답 파일로 내보내기|Export my response)$/ })).toBeDisabled();
    await close(page).click(); expect(await readSave(page)).toEqual(before);
    await reloadCareerGame(page); await lesson(page); await launcher(page).click();
    await expect(page.getByRole("dialog").locator("input:checked")).toHaveCount(0);
    await close(page).click(); await expect(page.getByRole("dialog")).toHaveCount(0);
    expect(sent).toEqual([]);
  });
  test(`incomplete pilot never requests feedback and final capture offers it without forcing (${locale})`, async ({ page }) => {
    await page.setViewportSize({ width: 844, height: 390 });
    await bootGame(page, seed(locale, 4)); await lesson(page);
    await expect(launcher(page)).toHaveCount(0); await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.getByRole("button", { name: /^(의뢰 지도로 돌아가기|BACK TO MISSION MAP)$/ }).click();
    await scene(page, "secondary-region"); await clickGame(page, 752, 511);
    await answerBattle(page, region.chapter.stages[4].id);
    await expect(page.getByRole("dialog")).toHaveCount(0); const before = await readSave(page);
    await page.waitForTimeout(350); await page.screenshot({ path: `../qa-results/feedback/${locale}-result.png` });
    await clickGame(page, 480, 334); const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: /^(건너뛰기 \/ 닫기|Skip \/ close)$/ }).click();
    expect(await readSave(page)).toEqual(before); expect(await page.evaluate(key => localStorage.getItem(key), FEEDBACK_KEY)).toBeNull();
    await confirmResult(page); await expect(page.getByRole("application")).not.toHaveAttribute("data-scene", "capture-quiz");
  });
}
test("quota failures retain the response and pending deletion, and never block mission navigation", async ({ page }) => {
  let raw = ""; new FeedbackStore({ getItem: () => null, setItem: (_key, value) => { raw = value; } }).save({ difficulty: "easy", understanding: "clear" });
  await page.addInitScript(({ key, raw }) => {
    localStorage.setItem(key, raw); const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function(name, value) { if (name === key) throw Error("quota"); return set.call(this, name, value); };
    window.addEventListener("qa-feedback-writable", () => { Storage.prototype.setItem = set; });
  }, { key: FEEDBACK_KEY, raw });
  await bootGame(page, seed("en")); await lesson(page); const before = await readSave(page);
  await launcher(page).click(); const dialog = page.getByRole("dialog");
  await dialog.locator('input[value="hard"]').check(); await dialog.getByRole("button", { name: "Save response", exact: true }).click();
  await expect(dialog.getByRole("status")).toContainText("Could not save");
  await dialog.getByRole("button", { name: "Delete my response", exact: true }).click();
  await dialog.getByRole("button", { name: "Confirm deletion", exact: true }).click();
  expect(await page.evaluate(key => localStorage.getItem(key), FEEDBACK_KEY)).toBe(raw);
  await page.evaluate(() => window.dispatchEvent(new Event("qa-feedback-writable")));
  await dialog.getByRole("button", { name: "Retry saving", exact: true }).click();
  await expect(dialog.getByRole("status")).not.toContainText("Could not save");
  expect(await page.evaluate(key => JSON.parse(localStorage.getItem(key)!).response, FEEDBACK_KEY)).toBeNull();
  await close(page).click(); expect(await readSave(page)).toEqual(before);
  await page.getByRole("button", { name: "BACK TO MISSION MAP", exact: true }).click(); await scene(page, "secondary-region");
});
test("unknown feedback schema stays intact until explicitly deleted", async ({ page }) => {
  const raw = JSON.stringify({ version: 99, region: FEEDBACK_REGION, response: "future" });
  await page.addInitScript(({ key, raw }) => localStorage.setItem(key, raw), { key: FEEDBACK_KEY, raw });
  await bootGame(page, seed("en")); await lesson(page); await launcher(page).click(); const dialog = page.getByRole("dialog");
  await dialog.locator('input[value="hard"]').check(); await dialog.locator('input[value="unclear"]').check();
  await expect(dialog.getByRole("button", { name: "Save response", exact: true })).toBeDisabled();
  expect(await page.evaluate(key => localStorage.getItem(key), FEEDBACK_KEY)).toBe(raw);
  await dialog.getByRole("button", { name: "Delete my response", exact: true }).click();
  await dialog.getByRole("button", { name: "Confirm deletion", exact: true }).click();
  await dialog.locator('input[value="right"]').check(); await dialog.locator('input[value="clear"]').check();
  await dialog.getByRole("button", { name: "Save response", exact: true }).click(); await expect(dialog.getByRole("status")).toContainText("saved");
});
