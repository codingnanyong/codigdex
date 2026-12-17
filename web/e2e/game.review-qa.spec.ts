import { expect, test } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { CHAPTERS } from "@codigdex/game-content/domain/chapters";
import { OPEN_SOURCE_EXPEDITIONS } from "@codigdex/game-content/domain/openSourceChapters";
import { TUTORIAL_MONSTER } from "@codigdex/game-content/domain/chapters/tutorial";
import { loadMixedQuizPack } from "@codigdex/quiz-content";
import { REVIEW_KEY, ReviewStore } from "../lib/learning/reviewStore";
import { bootGame, clickGame, openGameMenu, readSave, scene, seedSave } from "../test-support/game";

const pack = await loadMixedQuizPack(TUTORIAL_MONSTER.quizPackId);
function makeHistory(index: number) {
  let raw = "";
  new ReviewStore({ getItem: () => null, setItem: (_key, value) => { raw = value; } })
    .recordWrong(TUTORIAL_MONSTER.id, pack.descriptor, pack.questions[index]);
  return raw;
}
for (const locale of ["ko", "en"] as const) for (const job of ["junior", "backend"] as const) {
  test(`home retires standalone expedition guidance consistently with routing (${job}, ${locale})`, async ({ page }) => {
    const save = createEmptySave(locale), old = OPEN_SOURCE_EXPEDITIONS[1].chapter;
    save.progress.captures = [...CHAPTERS.flatMap(chapter => chapter.stages), OPEN_SOURCE_EXPEDITIONS[0].chapter.stages[0]]
      .map(({ id }) => ({ id, capturedAt: "2026-12-01T00:00:00Z" }));
    save.player.primaryJobId = job; save.ui.tutorialOnboardingSeen = true; save.ui.checkpointId = old.stages[0].id;
    await seedSave(page, save); await page.goto("/"); await scene(page, "intro");
    await page.locator(".intro-continue").click();
    const summary = page.getByRole("dialog");
    await expect(summary).toContainText(locale === "ko" ? "이전 저장 지점을 사용할 수 없어" : "previous checkpoint is unavailable");
    await expect(summary.locator(".save-slot-card").first()).not.toContainText(old.name[locale]);
    await summary.getByRole("button", { name: locale === "ko" ? "선택한 모험 이어하기" : "Continue selected adventure", exact: true }).click();
    await scene(page, job === "junior" ? "job-select" : "world-map");
    const after = await readSave(page);
    expect(after.ui.checkpointId).toBeUndefined(); expect(after.progress.captures).toEqual(expect.arrayContaining(save.progress.captures));
  });
}
test("fresh native start preserves tutorial onboarding and reset cancellation preserves history", async ({ page }) => {
  await seedSave(page, createEmptySave("ko")); await page.goto("/"); await scene(page, "intro");
  await expect(page.locator(".intro-progress")).toHaveCount(0);
  await page.getByRole("button", { name: "모험 시작", exact: true }).focus(); await page.keyboard.press("Space");
  await page.getByRole("dialog").getByRole("button", { name: /^(새 모험 시작|선택한 모험 이어하기)$/ }).click();
  await scene(page, "world-map"); await page.waitForTimeout(700);
  const save = await readSave(page);
  expect(save.ui.tutorialOnboardingSeen).toBe(false); expect(save.progress.captures).toEqual([]);
});
test("reset confirmation blocks accidental start; cancel and new game retain the separate review history", async ({ page }) => {
  const save = createEmptySave("ko"); save.ui.tutorialOnboardingSeen = true;
  save.progress.captures.push({ id: TUTORIAL_MONSTER.id, capturedAt: "2026-12-01T00:00:00Z" });
  const raw = makeHistory(0);
  await page.addInitScript(({ key, raw }) => localStorage.setItem(key, raw), { key: REVIEW_KEY, raw });
  await seedSave(page, save); await page.goto("/"); await scene(page, "intro");
  const before = await readSave(page);
  await page.getByRole("button", { name: "새 게임", exact: true }).click();
  await expect(page.locator(".intro-panel")).not.toBeVisible(); await page.keyboard.press("Enter"); await scene(page, "intro");
  expect(await readSave(page)).toEqual(before);
  await clickGame(page, 398, 325); await expect(page.getByRole("button", { name: "이어하기", exact: true })).toBeFocused();
  expect(await page.evaluate(key => localStorage.getItem(key), REVIEW_KEY)).toBe(raw);
  await page.getByRole("button", { name: "새 게임", exact: true }).click(); await clickGame(page, 562, 325);
  await scene(page, "world-map"); expect((await readSave(page)).progress.captures).toEqual([]);
  expect(await page.evaluate(key => localStorage.getItem(key), REVIEW_KEY)).toBe(raw);
});
test("IME Enter never submits a partially composed review answer", async ({ page }) => {
  const index = pack.questions.findIndex(question => question.type === "freeText" && /[a-z]/i.test(question.acceptedAnswers[0]));
  const question = pack.questions[index]; if (question.type !== "freeText") throw Error("Expected a text prompt");
  const raw = makeHistory(index);
  await page.addInitScript(({ key, raw }) => localStorage.setItem(key, raw), { key: REVIEW_KEY, raw });
  await page.goto("/"); await scene(page, "intro"); const before = await readSave(page);
  await openGameMenu(page); await page.getByRole("button", { name: "오답 복습", exact: true }).click();
  const dialog = page.getByRole("dialog"), input = dialog.getByRole("textbox", { name: "복습 답안" });
  // Firefox's Playwright fill itself emits a complete composition sequence.
  // Start the pending composition after filling so it remains active for Enter.
  await input.fill(` ${question.acceptedAnswers[0].toUpperCase()} `); await input.dispatchEvent("compositionstart");
  await expect(dialog.getByRole("button", { name: "정답 확인", exact: true })).toBeDisabled(); await input.press("Enter");
  await expect(dialog.locator(".review-explanation")).toHaveCount(0);
  await input.dispatchEvent("compositionend"); await input.press("Enter");
  await expect(dialog.getByRole("status")).toContainText("정답 · 복습 완료"); expect(await readSave(page)).toEqual(before);
});
test("read-blocked history is not overwritten by a real battle mistake when writes still work", async ({ page }) => {
  const raw = makeHistory(0), save = createEmptySave("ko"); save.ui.tutorialOnboardingSeen = true;
  await page.addInitScript(({ key, raw }) => {
    localStorage.setItem(key, raw); const get = Storage.prototype.getItem;
    Storage.prototype.getItem = function (name) { if (name === key) throw Error("Blocked read"); return get.call(this, name); };
    window.addEventListener("qa-restore-review-read", () => { Storage.prototype.getItem = get; });
  }, { key: REVIEW_KEY, raw });
  await bootGame(page, save); await scene(page, "world-map"); await clickGame(page, 480, 252); await clickGame(page, 872, 516);
  const controls = page.locator(".battle-controls"), prompt = await controls.locator(".battle-prompt").innerText();
  const question = pack.questions.find(question => question.prompt.ko === prompt)!;
  if (question.type === "freeText") throw Error("Expected first choice prompt");
  const wrong = question.choices[(question.answerIndex + 1) % question.choices.length].ko;
  const index = await controls.locator(".battle-choices button").evaluateAll((buttons, answer) => buttons.findIndex(button => button.textContent?.slice(3) === answer), wrong);
  expect(index).toBeGreaterThanOrEqual(0); await controls.locator(".battle-choices button").nth(index).click();
  const before = (await readSave(page)).progress;
  await openGameMenu(page); await page.getByRole("button", { name: "오답 복습", exact: true }).click();
  await expect(page.getByRole("dialog").getByRole("status").filter({ hasText: "일부 복습 기록을 읽지 못했습니다" })).toBeVisible();
  await page.evaluate(() => window.dispatchEvent(new Event("qa-restore-review-read")));
  expect(await page.evaluate(key => localStorage.getItem(key), REVIEW_KEY)).toBe(raw);
  expect((await readSave(page)).progress).toEqual(before);
});
