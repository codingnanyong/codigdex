import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { TUTORIAL_MONSTER } from "@codigdex/game-content/domain/chapters/tutorial";
import { answerBattle, bootGame, clickGame, readSave, scene, seedSave } from "../test-support/game";

for (const locale of ["ko", "en"] as const) {
  test(`another tab cannot overwrite a capture and explicitly reloads after the writer closes (${locale})`, async ({ page, context }) => {
    const save = createEmptySave(locale);
    save.ui.tutorialOnboardingSeen = true;
    await bootGame(page, save);
    await scene(page, "world-map");
    const other = await context.newPage();
    await other.goto("/");
    await expect(other.getByRole("heading", { name: locale === "ko" ? "다른 탭에서 플레이 중입니다" : "Another tab is playing" })).toBeVisible();
    await clickGame(page, 480, 252);
    await clickGame(page, 872, 516);
    await scene(page, "code-battle");
    await answerBattle(page, TUTORIAL_MONSTER.id);
    const captured = await readSave(page);
    expect(captured.progress.captures.length).toBe(1);
    await expect(other.locator("canvas")).toHaveCount(0);
    expect(await readSave(other)).toEqual(captured);
    await page.close();
    await other.getByRole("button", { name: locale === "ko" ? "최신 기록 불러오기" : "Load latest save" }).click();
    await scene(other, "intro");
    expect(await readSave(other)).toEqual(captured);
  });

  test(`foreign storage writes pause a battle until an explicit reload (${locale})`, async ({ page, context }) => {
    const save = createEmptySave(locale); save.ui.tutorialOnboardingSeen = true;
    await bootGame(page, save); await scene(page, "world-map");
    await clickGame(page, 480, 252); await clickGame(page, 872, 516); await scene(page, "code-battle");
    const other = await context.newPage(); await other.goto("/");
    await expect(other.locator("#save-writer-title")).toBeVisible();
    const latest = createEmptySave(locale);
    await other.evaluate(save => localStorage.setItem("codigdex:save:v3", JSON.stringify(save)), latest);
    const dialog = page.getByRole("dialog", { name: locale === "ko" ? "저장 기록이 변경되었습니다" : "The saved records changed" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape"); await expect(dialog).toBeVisible();
    expect(await readSave(page)).toEqual(latest);
    await dialog.getByRole("button").click(); await scene(page, "intro");
    expect(await readSave(page)).toEqual(latest);
  });

  test(`missing writer-lock support keeps saves untouched (${locale})`, async ({ page }) => {
    const save = createEmptySave(locale); await seedSave(page, save);
    await page.addInitScript(() => Object.defineProperty(navigator, "locks", { value: undefined }));
    await page.goto("/");
    await expect(page.locator("#save-writer-title")).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    expect(await readSave(page)).toEqual(save);
  });

  test(`protected originals must be kept before reloading after a foreign write (${locale})`, async ({ page, context }) => {
    const original = "{damaged original bytes}";
    await page.addInitScript(({ original, locale }) => {
      if (!sessionStorage.getItem("seeded-original")) {
        localStorage.setItem("codigdex:save:v3", original);
        localStorage.setItem("codigdex:save:v2", JSON.stringify({ version: 2, progress: { captures: [] },
          player: { primaryJobId: "junior" }, ui: { tutorialOnboardingSeen: true, locale } }));
        sessionStorage.setItem("seeded-original", "1");
      }
    }, { original, locale });
    await page.goto("/"); await scene(page, "intro");
    const other = await context.newPage(); await other.goto("/");
    const latest = createEmptySave(locale);
    await other.evaluate(save => localStorage.setItem("codigdex:save:v3", JSON.stringify(save)), latest);
    const dialog = page.locator(".save-conflict-dialog"); await expect(dialog).toBeVisible();
    const reload = dialog.getByRole("button", { name: /^(최신 기록 불러오기|Load latest save)$/ });
    await expect(reload).toBeDisabled();
    const downloaded = page.waitForEvent("download");
    await dialog.getByRole("button", { name: /^(원본 보관 파일 내려받기|Download original records)$/ }).click();
    const file = await downloaded;
    expect(JSON.parse(await readFile((await file.path())!, "utf8")).records["codigdex:save:v3"]).toBe(original);
    await dialog.getByRole("checkbox").check(); await expect(reload).toBeEnabled();
    await reload.click(); await scene(page, "intro");
    expect(await readSave(page)).toEqual(latest);
  });
}

test("simultaneous startup grants exactly one writer", async ({ page, context }) => {
  const other = await context.newPage();
  await Promise.all([page.goto("/"), other.goto("/")]);
  await expect.poll(async () => (await page.locator("canvas").count()) + (await other.locator("canvas").count())).toBe(1);
  const blocked = await page.locator("canvas").count() ? other : page;
  await expect(blocked.locator("#save-writer-title")).toBeVisible();
  const locks = await page.evaluate(() => navigator.locks.query());
  expect(locks.held?.filter(lock => lock.name === "codigdex:local-save-writer")).toHaveLength(1);
});

test("pagehide revokes the old writer before another tab can continue", async ({ page, context }) => {
  const save = createEmptySave("en"); save.ui.tutorialOnboardingSeen = true;
  await bootGame(page, save); await scene(page, "world-map");
  const before = await readSave(page);
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true })));
  await expect(page.getByRole("dialog", { name: "The saved records changed" })).toBeVisible();
  const other = await context.newPage(); await other.goto("/"); await scene(other, "intro");
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true })));
  await expect(page.getByRole("dialog", { name: "The saved records changed" })).toBeVisible();
  expect(await readSave(other)).toEqual(before);
});
