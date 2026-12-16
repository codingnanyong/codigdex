import { expect, test } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { TUTORIAL_MONSTER } from "@codigdex/game-content/domain/chapters/tutorial";
import { CHAPTERS } from "@codigdex/game-content/domain/chapters";
import { translate } from "@codigdex/game-i18n/messages";
import { answerBattle, bootGame, clickGame, openGameMenu, readSave, scene, seedSave } from "../test-support/game";

for (const locale of ["ko", "en"] as const) {
  const ko = locale === "ko";

  test(`introduction starts the existing game without changing stored progress (${locale})`, async ({ page }) => {
    const save = createEmptySave(locale);
    save.ui.tutorialOnboardingSeen = true;
    await seedSave(page, save);
    await page.goto(`/about?lang=${locale}`);
    await expect(page.locator("main")).toHaveAttribute("lang", locale);
    await expect(page.locator("canvas")).toHaveCount(0);
    expect(await readSave(page)).toEqual(save);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /icons\/codigdex-main-icon.png$/);
    const image = page.locator("main img");
    await expect(image).toBeVisible();
    expect(await image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await page.getByRole("link", { name: ko ? "웹에서 플레이" : "Play on the web", exact: true }).click();
    await scene(page, "intro");
    expect((await readSave(page)).progress).toEqual(save.progress);
  });

  test(`first-time introduction language reaches the game (${locale})`, async ({ page }) => {
    await page.goto(`/about?lang=${locale}`);
    await page.getByRole("link", { name: ko ? "웹에서 플레이" : "Play on the web", exact: true }).click();
    await scene(page, "intro");
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.getByRole("button", { name: ko ? "모험 시작" : "START ADVENTURE", exact: true })).toBeVisible();
    await page.screenshot({ path: `../qa-results/web-mvp/intro-${locale}.png` });
  });

  test(`help and battle exit preserve drafts, hints and feedback (${locale})`, async ({ page }) => {
    const save = createEmptySave(locale);
    save.ui.tutorialOnboardingSeen = true;
    await bootGame(page, save);
    await scene(page, "world-map");
    await clickGame(page, 480, 252);
    await clickGame(page, 872, 516);
    await scene(page, "code-battle");
    const controls = page.locator(".battle-controls");
    await expect(controls.locator(".battle-choices button")).toHaveCount(4);
    await controls.locator(".battle-choices button").first().click();
    await controls.getByRole("button", { name: /^(NEXT QUESTION|다음 문제)$/ }).click();
    const input = controls.getByRole("textbox");
    await input.fill("한글 draft");
    await controls.getByRole("button", { name: /^(HINT|힌트)/ }).click();
    const before = await readSave(page);
    const prompt = await controls.locator(".battle-prompt").innerText();
    const hints = await controls.locator(".battle-hint").allTextContents();
    await openGameMenu(page);
    const help = page.getByRole("button", { name: ko ? "조작 도움말" : "How to play", exact: true });
    for (let attempt = 0; attempt < 3; attempt++) {
      await help.focus();
      await page.keyboard.press("Enter");
      const dialog = page.getByRole("dialog");
      await expect(dialog).toContainText(ko ? "전투 · 문제 풀기" : "Battle · answer questions");
      await page.keyboard.press("Escape");
      await expect(dialog).toHaveCount(0);
      await expect(help).toBeFocused();
      await expect(input).toHaveValue("한글 draft");
      await expect(controls.locator(".battle-prompt")).toHaveText(prompt);
      expect(await controls.locator(".battle-hint").allTextContents()).toEqual(hints);
    }
    const home = page.getByRole("button", { name: ko ? "홈으로" : "HOME", exact: true });
    await home.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("button", { name: ko ? "계속 풀기" : "Keep playing", exact: true })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(dialog).toHaveCount(0);
    await expect(input).toHaveValue("한글 draft");
    await input.press("Enter");
    const feedback = await controls.locator(".battle-feedback").innerText();
    await home.click();
    await page.keyboard.press("Escape");
    await expect(controls.locator(".battle-feedback")).toHaveText(feedback);
    await home.click();
    await dialog.getByRole("button", { name: ko ? "전투를 끝내고 홈으로" : "End battle and go home", exact: true }).click();
    await scene(page, "intro");
    expect((await readSave(page)).progress).toEqual(before.progress);
  });

  test(`dex cards page, open and return keyboard focus (${locale})`, async ({ page }) => {
    const save = createEmptySave(locale);
    save.ui.tutorialOnboardingSeen = true;
    save.progress.captures.push({ id: TUTORIAL_MONSTER.id, capturedAt: "2026-12-16T00:00:00Z" });
    save.progress.careers.push({ id: "junior", unlockedAt: "2026-12-16T00:00:00Z", selectedAt: "2026-12-16T00:00:00Z" });
    await bootGame(page, save);
    await scene(page, "world-map");
    await clickGame(page, 890, 26);
    await scene(page, "codigdex");
    const card = page.getByRole("button", { name: new RegExp(`^No\\.${TUTORIAL_MONSTER.dexNumber} `) });
    await card.focus();
    await page.keyboard.press("Enter");
    await expect(card).toBeHidden();
    const close = page.locator('.canvas-action:not([hidden])').filter({ hasText: ko ? "닫기" : "CLOSE" });
    await expect(close).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(card).toBeFocused();
    const before = await readSave(page);
    const down = page.getByRole("button", { name: "▼", exact: true });
    await down.focus();
    await page.keyboard.press("Space");
    await expect(card).toHaveCount(0);
    const up = page.getByRole("button", { name: "▲", exact: true });
    await up.focus();
    await page.keyboard.press("Enter");
    await expect(card).toHaveCount(1);
    await card.focus();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name: /^No\./ }).nth(1)).toBeFocused();
    expect((await readSave(page)).progress).toEqual(before.progress);
    const careers = page.getByRole("button", { name: ko ? "직업" : "Careers", exact: true });
    await careers.focus();
    await page.keyboard.press("Enter");
    const careerCard = page.getByRole("button", { name: /^JOB\.000 / });
    await expect(careerCard).toBeVisible();
    await page.mouse.move(640, 220);
    await page.mouse.wheel(0, 100);
    const careerUp = page.getByRole("button", { name: "▲", exact: true });
    await expect(careerUp).toBeEnabled();
    await expect(page.getByRole("button", { name: /^No\./ })).toHaveCount(0);
    await careerUp.focus();
    await page.keyboard.press("Enter");
    await expect(careerCard).toBeVisible();
    await expect(page.getByRole("button", { name: ko ? "몬스터" : "Monsters", exact: true })).toBeVisible();
    await careerCard.focus();
    await page.keyboard.press("Space");
    await expect(careerCard).toBeHidden();
    await page.keyboard.press("Escape");
    await expect(careerCard).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(careers).toBeFocused();
    expect((await readSave(page)).progress).toEqual(before.progress);
  });

  test(`learning cards open a scoped stage picker and restore focus (${locale})`, async ({ page }) => {
    const save = createEmptySave(locale);
    save.ui.tutorialOnboardingSeen = true;
    save.progress.captures.push({ id: TUTORIAL_MONSTER.id, capturedAt: "2026-12-16T00:00:00Z" });
    await bootGame(page, save);
    await scene(page, "world-map");
    await clickGame(page, 480, 24);
    await scene(page, "path-map");
    const firstCard = page.getByRole("button", { name: "Git", exact: true });
    await expect(page.getByRole("button", { name: /^Lv\.1 / })).toBeVisible();
    await page.keyboard.press("Escape");
    await firstCard.focus();
    await page.keyboard.press("Space");
    await expect(page.getByRole("button", { name: /^Lv\.1 / })).toBeVisible();
    await expect(firstCard).toBeHidden();
    await page.keyboard.press("Escape");
    await expect(firstCard).toBeFocused();
    await expect(page.getByRole("button", { name: /^Lv\.1 / })).toHaveCount(0);
  });

  test(`career choice cards open and cancel a scoped confirmation (${locale})`, async ({ page }) => {
    const save = createEmptySave(locale);
    save.ui.tutorialOnboardingSeen = true;
    save.progress.captures = CHAPTERS.flatMap(chapter => chapter.stages)
      .map(({ id }) => ({ id, capturedAt: "2026-12-16T00:00:00Z" }));
    await bootGame(page, save);
    await scene(page, "job-select");
    const card = page.getByRole("button", { name: ko ? "웹 프론트엔드 개발자" : "Web Frontend Developer", exact: true });
    const before = await readSave(page);
    await card.focus();
    await page.keyboard.press("Shift+Tab");
    await expect(page.locator(".game-menu-toggle")).toBeFocused();
    await card.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("button", { name: translate(locale, "common.cancel"), exact: true })).toBeVisible();
    await expect(card).toBeHidden();
    await page.keyboard.press("Escape");
    await expect(card).toBeFocused();
    expect((await readSave(page)).player).toEqual(before.player);
  });

  test(`leaving after a passing final answer does not award a capture (${locale})`, async ({ page }) => {
    const save = createEmptySave(locale);
    save.ui.tutorialOnboardingSeen = true;
    await bootGame(page, save);
    await scene(page, "world-map");
    await clickGame(page, 480, 252);
    await clickGame(page, 872, 516);
    await answerBattle(page, TUTORIAL_MONSTER.id, true, true);
    await expect(page.locator(".battle-controls")).toHaveAttribute("data-battle-status", "passed");
    const before = await readSave(page);
    await openGameMenu(page);
    await page.getByRole("button", { name: ko ? "홈으로" : "HOME", exact: true }).click();
    await page.getByRole("dialog").getByRole("button", { name: ko ? "전투를 끝내고 홈으로" : "End battle and go home", exact: true }).click();
    await scene(page, "intro");
    expect((await readSave(page)).progress).toEqual(before.progress);
    expect((await readSave(page)).progress.captures).toHaveLength(0);
  });
}

test("phone menu exposes names and help stays inside the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await scene(page, "intro");
  await openGameMenu(page);
  const help = page.locator(".game-help-toggle");
  await expect(help.locator("span")).toBeVisible();
  expect(await help.locator("span").evaluate(node => getComputedStyle(node).clipPath)).toBe("none");
  await page.screenshot({ path: "../qa-results/web-mvp/menu-phone.png" });
  await help.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const box = await dialog.boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(390);
  await page.screenshot({ path: "../qa-results/web-mvp/help-phone.png" });
  await page.keyboard.press("Escape");
  await expect(help).toBeFocused();
});
