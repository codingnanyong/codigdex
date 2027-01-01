import { webBattleQuizPack } from "../lib/learning/releaseHarbor";
import { expect, type Page } from "@playwright/test";
import { findStage } from "@codigdex/game-content/domain/chapters";
import type { StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import { loadMixedQuizPack } from "@codigdex/quiz-content";

export const SAVE_KEY = "codigdex:save:v3";
const SEED_KEY = "codigdex-test-seeded";
import { gameViewport } from "../lib/phaser/gameViewport";

export const game = (page: Page) => page.getByRole("application");

export async function scene(page: Page, name: string) {
  await expect(game(page)).toHaveAttribute("data-scene", name, { timeout: 30000 });
}

/** Account management lives inside settings and returns there on dismissal. */
export async function openAccountSettings(page: Page, locale: "ko" | "en" = "ko") {
  await openGameMenu(page);
  await page.getByRole("button", { name: locale === "ko" ? "설정" : "SETTINGS", exact: true }).click();
  await scene(page, "settings");
  await page.getByRole("button", { name: locale === "ko" ? "계정 · 저장" : "Account and save", exact: true }).focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: locale === "ko" ? "계정 · 저장" : "Account and save", exact: true });
  await expect(dialog).toBeVisible();
  return dialog;
}

export async function frames(page: Page) {
  // Phaser consumes pointer events on its next frame after the browser click returns.
  await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
}

export async function clickGame(page: Page, x: number, y: number) {
  const canvas = page.locator(".pixel-canvas canvas");
  // Scene labels can update before Phaser has installed that scene's inputs.
  // Let its create/update cycle complete before sending the next pointer event.
  await frames(page);
  const box = await canvas.boundingBox();
  if (!box) throw new Error("Game canvas is not visible");
  const viewport = gameViewport(box.width, box.height);
  await canvas.click({ position: { x: viewport.x + x * viewport.zoom, y: viewport.y + y * viewport.zoom } });
  await frames(page);
}

export function readSave(page: Page): Promise<StoredGameStateV3> {
  return page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? "null"), SAVE_KEY);
}

/** Seed once per isolated test context, preserving game writes and language changes on reload. */
export async function seedSave(page: Page, save: StoredGameStateV3) {
  await page.addInitScript(({ key, seedKey, save }) => {
    if (sessionStorage.getItem(seedKey)) return;
    localStorage.setItem(key, JSON.stringify(save));
    sessionStorage.setItem(seedKey, "1");
  }, { key: SAVE_KEY, seedKey: SEED_KEY, save });
}

export async function bootGame(page: Page, save: StoredGameStateV3) {
  await seedSave(page, save);
  await page.goto("/");
  await continueGame(page);
}

export async function continueGame(page: Page) {
  await scene(page, "intro");
  await expect(game(page)).toHaveAttribute("aria-busy", "false", { timeout: 30000 });
  await frames(page);
  await page.keyboard.press("Enter");
  await page.getByRole("dialog").getByRole("button", {
    name: /^(선택한 모험 이어하기|새 모험 시작|원본 확인·복구|Continue selected adventure|Start a new adventure|Review \/ recover save)$/,
  }).click();
}

export async function reloadGame(page: Page) {
  await page.reload();
  await continueGame(page);
}

/** Career-only checks explicitly postpone a retained request after a reload. */
export async function reloadCareerGame(page: Page) {
  await reloadGame(page);
  await expect(game(page)).not.toHaveAttribute("data-scene", "intro");
  if (await game(page).getAttribute("data-scene") === "open-source-event") {
    await clickGame(page, 242, 501);
    await expect(game(page)).not.toHaveAttribute("data-scene", "open-source-event");
  }
}

/** Match complete choice text; alternatives may contain the same word. */
export async function chooseBattleChoice(page: Page, answer: string) {
  const choices = page.locator(".battle-controls .battle-choices button");
  const matches = await choices.evaluateAll((buttons, text) => buttons
    .map((button, index) => ({ index, text: button.textContent?.slice(3) }))
    .filter(button => button.text === text).map(button => button.index), answer);
  expect(matches, `Exactly one displayed choice must equal ${JSON.stringify(answer)}`).toHaveLength(1);
  await choices.nth(matches[0]).click();
}

/** Answer the actual localized question, supporting randomized decks and both input types. */
export async function answerBattle(page: Page, monsterId: string, pass = true, stopBeforeCapture = false) {
  // Notes/help leave the utility menu open. Close it before answering, as a
  // player must do when the compact rail overlaps the battle controls.
  await closeGameMenu(page);
  const pack = webBattleQuizPack(await loadMixedQuizPack(findStage(monsterId).monster.quizPackId));
  const controls = page.locator(".battle-controls");
  await expect(controls).toBeVisible();
  for (let i = 0; i < pack.questions.length && await game(page).getAttribute("data-scene") === "code-battle"; i++) {
    const prompt = await controls.locator(".battle-prompt").innerText();
    const normalized = (text: string) => text.normalize("NFC").replace(/\s+/gu, " ").trim();
    const question = pack.questions.find(({ prompt: copy }) =>
      normalized(copy.en) === normalized(prompt) || normalized(copy.ko) === normalized(prompt));
    if (!question) throw new Error(`Unexpected prompt: ${prompt}`);
    if (question.type === "freeText") {
      await controls.getByRole("textbox").fill(pass ? question.acceptedAnswers[0] : "definitely-wrong-answer");
      await controls.getByRole("button", { name: /^(SUBMIT|제출)$/ }).click();
    } else {
      const answer = question.choices[pass ? question.answerIndex : (question.answerIndex + 1) % question.choices.length];
      const text = normalized(question.prompt.en) === normalized(prompt) ? answer.en : answer.ko;
      await chooseBattleChoice(page, text);
    }
    if (stopBeforeCapture) {
      await expect(controls.locator(".battle-feedback")).toBeVisible();
      if (await controls.getAttribute("data-battle-status") !== "active") return;
    }
    await controls.getByRole("button", { name: /^(NEXT QUESTION|SHOW RESULT|다음 문제|결과 확인)$/ }).click();
    await frames(page);
  }
  await scene(page, "capture-quiz");
}

export async function confirmResult(page: Page) {
  for (let y = 505; y >= 280; y -= 10) {
    if (await game(page).getAttribute("data-scene") !== "capture-quiz") return;
    await clickGame(page, 480, y);
  }
  await expect(game(page)).not.toHaveAttribute("data-scene", "capture-quiz");
}

export async function openGameMenu(page: Page) {
  if (await page.locator(".game-menu-toggle").getAttribute("aria-expanded") !== "true") await page.locator(".game-menu-toggle").click();
}

export async function closeGameMenu(page: Page) {
  if (await page.locator(".game-menu-toggle").getAttribute("aria-expanded") === "true") await page.locator(".game-menu-toggle").click();
}
