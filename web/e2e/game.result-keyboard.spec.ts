import { expect, test } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { TUTORIAL_MONSTER } from "@codigdex/game-content/domain/chapters/tutorial";
import { webQAPresets } from "../lib/qa/presets";
import { CAREER_PATHS } from "@codigdex/game-content/domain/careerPaths";
import { careerCheckpointLayout } from "../lib/phaser/worldMap/careerCheckpointLayout";
import { answerBattle, bootGame, clickGame, game, openGameMenu, readSave, scene } from "../test-support/game";

for (const locale of ["ko", "en"] as const) {
  test(`settings uses Tab, Space, Enter and Escape without losing progress (${locale})`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", message => {
      if (["error", "warning"].includes(message.type()) && /hydrat/i.test(message.text())) errors.push(message.text());
    });
    page.on("pageerror", error => errors.push(error.message));
    const save = createEmptySave(locale); save.ui.tutorialOnboardingSeen = true;
    await bootGame(page, save); await scene(page, "world-map");
    const before = (await readSave(page)).progress;
    await openGameMenu(page);
    await page.getByRole("button", { name: locale === "ko" ? "설정" : "SETTINGS", exact: true }).focus();
    await page.keyboard.press("Enter"); await scene(page, "settings");
    const buttons = page.locator(".canvas-action");
    await expect(buttons.nth(0)).toBeFocused();
    await page.keyboard.press("Shift+Tab"); await expect(buttons.nth(4)).toBeFocused();
    await page.keyboard.press("Tab"); await expect(buttons.nth(0)).toBeFocused();
    if (locale === "ko") await page.keyboard.press("Tab");
    const language = locale === "ko" ? buttons.nth(1) : buttons.nth(0);
    await language.dispatchEvent("compositionstart");
    await page.keyboard.press("Enter");
    expect((await readSave(page)).ui.locale).toBe(locale);
    await language.dispatchEvent("compositionend");
    await page.keyboard.press("Space");
    await expect.poll(async () => (await readSave(page)).ui.locale).toBe(locale === "ko" ? "en" : "ko");
    await expect(buttons.nth(0)).toBeFocused();
    await page.keyboard.press("Shift+Tab"); await page.keyboard.press("Enter");
    await scene(page, "world-map");
    expect((await readSave(page)).progress).toEqual(before);
    await page.reload(); await scene(page, "intro");
    expect((await readSave(page)).ui.locale).toBe(locale === "ko" ? "en" : "ko");
    expect(errors).toEqual([]);
  });

  for (const pass of [true, false]) test(`capture ${pass ? "success" : "failure"} supports keyboard without duplicate rewards (${locale})`, async ({ page }) => {
    const save = createEmptySave(locale); save.ui.tutorialOnboardingSeen = true;
    await bootGame(page, save); await scene(page, "world-map");
    await clickGame(page, 480, 252); await clickGame(page, 872, 516);
    await scene(page, "code-battle"); await answerBattle(page, TUTORIAL_MONSTER.id, pass);
    const before = (await readSave(page)).progress;
    const buttons = page.locator(".canvas-action");
    const initial = pass ? buttons.nth(1) : buttons.first();
    await expect(initial).toBeFocused();
    await expect(initial).toHaveCSS("outline-style", "solid");
    if (pass) {
      await page.keyboard.press("Shift+Tab");
      await page.keyboard.press("Enter");
      await expect(page.locator(".canvas-action").first()).toHaveText(locale === "ko" ? "설명 접기" : "HIDE DETAILS");
      await expect(page.locator(".canvas-action").first()).toBeFocused();
      await page.keyboard.press("Tab");
      await page.keyboard.press("Space");
      await expect(game(page)).not.toHaveAttribute("data-scene", "capture-quiz");
    } else {
      expect(await buttons.first().evaluate(button => {
        const event = new KeyboardEvent("keydown", { key: "Enter", repeat: true, bubbles: true, cancelable: true });
        button.dispatchEvent(event); return event.defaultPrevented;
      })).toBe(true);
      await scene(page, "capture-quiz");
      await page.keyboard.press("Enter"); await scene(page, "world-map");
      await clickGame(page, 480, 252); await clickGame(page, 872, 516); await scene(page, "code-battle");
      await answerBattle(page, TUTORIAL_MONSTER.id, false);
      await expect(buttons.first()).toBeFocused();
      await page.keyboard.press("Escape"); await scene(page, "intro");
    }
    expect((await readSave(page)).progress.captures).toEqual(before.captures);
    await expect(page.locator(".canvas-action")).toHaveCount(0);
  });

  for (const pass of [true, false]) test(`request result keeps pause last and details focus stable (${locale}, pass=${pass})`, async ({ page }) => {
    test.setTimeout(60000);
    const seed = webQAPresets(locale).find(({ id }) => id === "encounter:frontend")!.save;
    await bootGame(page, seed); await scene(page, "world-map");
    const region = CAREER_PATHS.frontend.regions[0];
    await clickGame(page, region.lift.x, region.lift.y); await scene(page, "career-region");
    const point = careerCheckpointLayout("frontend", region.id)[0];
    await clickGame(page, point.x, point.y); await scene(page, "code-battle");
    await answerBattle(page, seed.ui.checkpointId!);
    await expect(page.locator(".canvas-action").last()).toBeFocused();
    await page.keyboard.press("Enter"); await scene(page, "open-source-event");
    await clickGame(page, 718, 501); await scene(page, "code-battle");
    await answerBattle(page, "open-source:tanstack-query:lv1", pass);
    const pause = page.locator(".canvas-action").last();
    await expect(pause).toHaveText(locale === "ko" ? "잠시 멈춤" : "PAUSE");
    await expect(pause).not.toBeFocused();
    if (pass) {
      await page.keyboard.press("Shift+Tab"); await page.keyboard.press("Enter");
      await expect(page.locator(".canvas-action").first()).toHaveText(locale === "ko" ? "설명 접기" : "HIDE DETAILS");
      await expect(page.locator(".canvas-action").first()).toBeFocused();
      await page.keyboard.press("Tab");
    }
    const before = (await readSave(page)).progress.captures;
    await page.keyboard.press("Enter"); await scene(page, pass ? "code-battle" : "open-source-event");
    expect((await readSave(page)).progress.captures).toEqual(before);
    await expect(page.locator(".canvas-action")).toHaveCount(0);
  });
}
