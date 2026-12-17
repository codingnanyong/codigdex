import { test, expect } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { TUTORIAL_MONSTER } from "@codigdex/game-content/domain/chapters/tutorial";
import { loadMixedQuizPack } from "@codigdex/quiz-content";
import { REVIEW_KEY, ReviewStore } from "../lib/learning/reviewStore";
import { bootGame, clickGame, openGameMenu, readSave, scene, seedSave } from "../test-support/game";

const tutorialPack = await loadMixedQuizPack(TUTORIAL_MONSTER.quizPackId);
const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
async function history(questionIndex: number) {
  let raw = "";
  new ReviewStore({ getItem: () => null, setItem: (_key, value) => { raw = value; } })
    .recordWrong(TUTORIAL_MONSTER.id, tutorialPack.descriptor, tutorialPack.questions[questionIndex]);
  return JSON.parse(raw);
}
for (const locale of ["ko", "en"] as const) {
  test(`home explains progress and safely recovers a removed checkpoint (${locale})`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const save = createEmptySave(locale); save.ui.tutorialOnboardingSeen = true; save.ui.checkpointId = "removed-checkpoint";
    await seedSave(page, save); await page.goto("/"); await scene(page, "intro");
    await page.locator(".intro-continue").click();
    const summary = page.getByRole("dialog");
    await expect(summary).toContainText(locale === "ko" ? "다음 목표" : "NEXT GOAL");
    await expect(summary).toContainText(locale === "ko" ? "이전 저장 지점을 사용할 수 없어" : "previous checkpoint is unavailable");
    const before = (await readSave(page)).progress;
    const start = summary.getByRole("button", { name: locale === "ko" ? "선택한 모험 이어하기" : "Continue selected adventure", exact: true });
    await start.focus(); await expect(start).toBeFocused(); await page.keyboard.press("Enter");
    await scene(page, "world-map"); await expect(page.locator(".intro-panel")).toHaveCount(0);
    expect((await readSave(page)).progress).toEqual(before);
    await openGameMenu(page); await page.getByRole("button", { name: locale === "ko" ? "홈으로" : "HOME", exact: true }).click();
    await scene(page, "intro"); await page.reload(); await scene(page, "intro");
    await page.locator(".intro-continue").click();
    await expect(summary.locator(".save-slot-card").first()).toContainText(locale === "ko" ? "저장된 모험" : "SAVED ADVENTURE");
    await page.screenshot({ path: `../qa-results/weekly-learning/home-${locale}.png` });
    await start.click();
    await scene(page, "world-map"); expect((await readSave(page)).progress).toEqual(before);
  });
  test(`records a real mistake, retries without rewards, restores and deletes it (${locale})`, async ({ page }) => {
    const save = createEmptySave(locale); save.ui.tutorialOnboardingSeen = true;
    await bootGame(page, save); await scene(page, "world-map");
    await clickGame(page, 480, 252); await clickGame(page, 872, 516); await scene(page, "code-battle");
    const controls = page.locator(".battle-controls");
    const prompt = await controls.locator(".battle-prompt").innerText();
    const question = tutorialPack.questions.find(question => question.prompt[locale] === prompt)!;
    if (!question || question.type === "freeText") throw Error("Expected first mixed choice question");
    await controls.getByRole("button", { name: new RegExp(escape(question.choices[(question.answerIndex + 1) % question.choices.length][locale]) + "$") }).click();
    await expect(controls.locator(".battle-feedback")).not.toBeEmpty();
    const before = (await readSave(page)).progress;
    await openGameMenu(page);
    const launcher = page.getByRole("button", { name: locale === "ko" ? "오답 복습" : "REVIEW MISTAKES", exact: true });
    await launcher.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.locator(".review-prompt")).toHaveText(prompt);
    await dialog.getByRole("button", { name: question.choices[question.answerIndex][locale], exact: true }).click();
    await expect(dialog.getByRole("status")).toContainText(locale === "ko" ? "복습 완료" : "review complete");
    expect((await readSave(page)).progress).toEqual(before);
    const records = await page.evaluate(key => JSON.parse(localStorage.getItem(key)!), REVIEW_KEY);
    expect(records.entries).toHaveLength(1); expect(records.entries[0].reviewedAt).toBeTruthy();
    await expect(dialog.locator(".review-explanation")).toContainText(question.explanation?.[locale] ?? (locale === "ko" ? "별도 해설이 없습니다" : "No explanation is available"));
    await dialog.locator(".review-explanation").scrollIntoViewIfNeeded();
    await page.screenshot({ path: `../qa-results/weekly-learning/review-${locale}.png` });
    await page.keyboard.press("Escape"); await expect(dialog).not.toBeVisible(); await expect(launcher).toBeFocused();
    await expect(controls.locator(".battle-prompt")).toHaveText(prompt);
    await page.reload(); await scene(page, "intro"); await openGameMenu(page); await launcher.click();
    await expect(dialog.locator(".review-prompt")).toHaveText(prompt);
    await dialog.getByRole("button", { name: locale === "ko" ? "이 기록 삭제" : "Delete this entry", exact: true }).click();
    await expect(dialog).toContainText(locale === "ko" ? "아직 오답 기록이 없습니다" : "No mistakes yet");
    expect((await readSave(page)).progress).toEqual(before);
  });
}

test("short-answer review reuses normalization and never changes the save", async ({ page }) => {
  const index = tutorialPack.questions.findIndex(question => question.type === "freeText");
  const question = tutorialPack.questions[index]; if (question.type !== "freeText") throw Error("Missing text fixture");
  const data = await history(index);
  await page.addInitScript(({ key, data }) => localStorage.setItem(key, JSON.stringify(data)), { key: REVIEW_KEY, data });
  await page.goto("/"); await scene(page, "intro"); const before = await readSave(page);
  await openGameMenu(page); await page.getByRole("button", { name: "오답 복습", exact: true }).click();
  const dialog = page.getByRole("dialog"), input = dialog.getByRole("textbox", { name: "복습 답안" });
  await expect(dialog.getByRole("button", { name: "정답 확인", exact: true })).toBeDisabled();
  await input.fill(`  ${question.acceptedAnswers[0].toUpperCase()}  `); await input.press("Enter");
  await expect(dialog.getByRole("status")).toContainText("정답 · 복습 완료");
  expect(await readSave(page)).toEqual(before);
});

test("changed or removed questions are gated independently of other records", async ({ page }) => {
  const data = await history(tutorialPack.questions.findIndex(question => question.type !== "freeText"));
  data.entries[0].signature = "outdated-answer";
  data.entries.push({ ...data.entries[0], questionId: "deleted.q99", lastWrongAt: "2020-01-01T00:00:00Z" });
  await page.addInitScript(({ key, data }) => localStorage.setItem(key, JSON.stringify(data)), { key: REVIEW_KEY, data });
  await page.goto("/"); await scene(page, "intro");
  await openGameMenu(page); await page.getByRole("button", { name: "오답 복습", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("문항이 변경되었습니다");
  await expect(dialog.locator(".review-choices")).toHaveCount(0);
  await dialog.getByRole("button", { name: "최신 문항으로 복습", exact: true }).click();
  await expect(dialog.locator(".review-choices button")).toHaveCount(4);
  await dialog.locator(".review-list button").filter({ hasText: "문항 99" }).click();
  await expect(dialog).toContainText("현재 콘텐츠에 이 문항이 없어");
  await dialog.getByRole("button", { name: "이 기록 삭제", exact: true }).click();
  await expect(dialog.locator(".review-list button")).toHaveCount(1);
  await expect(dialog.locator(".review-choices button")).toHaveCount(4);
});

test("damaged history can be explicitly reset without resetting game progress", async ({ page }) => {
  await page.addInitScript(key => localStorage.setItem(key, "broken-json"), REVIEW_KEY);
  await page.goto("/"); await scene(page, "intro"); const before = await readSave(page);
  await openGameMenu(page); await page.getByRole("button", { name: "오답 복습", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("status")).toContainText("일부 복습 기록을 읽지 못했습니다");
  await dialog.getByRole("button", { name: "기록 전체 삭제", exact: true }).click();
  await dialog.getByRole("button", { name: "전체 삭제 확인", exact: true }).click();
  await expect(dialog.getByRole("status")).toHaveCount(0);
  expect(await readSave(page)).toEqual(before);
});

test("a quota failure keeps practice usable and can retry a pending deletion", async ({ page }) => {
  const index = tutorialPack.questions.findIndex(question => question.type !== "freeText");
  const question = tutorialPack.questions[index]; if (question.type === "freeText") throw Error("Expected choice");
  const data = await history(index);
  await page.addInitScript(({ key, data }) => {
    localStorage.setItem(key, JSON.stringify(data));
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (name === key) throw new DOMException("Quota", "QuotaExceededError");
      original.call(this, name, value);
    };
    window.addEventListener("qa-restore-review-storage", () => { Storage.prototype.setItem = original; });
  }, { key: REVIEW_KEY, data });
  await page.goto("/"); await scene(page, "intro"); const before = await readSave(page);
  await openGameMenu(page); await page.getByRole("button", { name: "오답 복습", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: question.choices[question.answerIndex].ko, exact: true }).click();
  await expect(dialog.getByRole("status").filter({ hasText: "복습 기록을 저장하지 못했습니다" })).toBeVisible();
  await dialog.getByRole("button", { name: "이 기록 삭제", exact: true }).click();
  await expect(dialog).toContainText("아직 오답 기록이 없습니다");
  expect((await page.evaluate(key => JSON.parse(localStorage.getItem(key)!), REVIEW_KEY)).entries).toHaveLength(1);
  await page.evaluate(() => window.dispatchEvent(new Event("qa-restore-review-storage")));
  await dialog.getByRole("button", { name: "저장 다시 시도", exact: true }).click();
  expect((await page.evaluate(key => JSON.parse(localStorage.getItem(key)!), REVIEW_KEY)).entries).toEqual([]);
  expect(await readSave(page)).toEqual(before);
});
