import { expect, test, type Page } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { CHAPTERS } from "@codigdex/game-content/domain/chapters";
import { TUTORIAL_MONSTER } from "@codigdex/game-content/domain/chapters/tutorial";
import { GIT_CHAPTER } from "@codigdex/game-content/domain/chapters/git";
import { loadMixedQuizPack } from "@codigdex/quiz-content";
import { REVIEW_KEY, ReviewStore } from "../lib/learning/reviewStore";
import { answerBattle, bootGame, clickGame, openGameMenu, readSave, scene } from "../test-support/game";

const tutorial = await loadMixedQuizPack(TUTORIAL_MONSTER.quizPackId);
const git = await loadMixedQuizPack(GIT_CHAPTER.stages[0].quizPackId);

async function seedHistory(page: Page, includeTutorial: boolean, deleted = false) {
  let raw = "";
  const store = new ReviewStore({ getItem: () => null, setItem: (_key, value) => { raw = value; } });
  store.recordWrong(GIT_CHAPTER.stages[0].id, git.descriptor, git.questions[0]);
  if (includeTutorial) for (const question of tutorial.questions.slice(0, 2)) {
    store.recordWrong(TUTORIAL_MONSTER.id, tutorial.descriptor, question);
  }
  if (deleted) {
    const data = JSON.parse(raw);
    data.entries = [{ ...data.entries[0], questionId: "deleted.q99" }];
    raw = JSON.stringify(data);
  }
  await page.addInitScript(({ key, raw }) => {
    if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
  }, { key: REVIEW_KEY, raw });
}

async function history(page: Page) {
  return page.evaluate(key => JSON.parse(localStorage.getItem(key)!).entries, REVIEW_KEY);
}

async function answerReview(page: Page, locale: "ko" | "en") {
  const section = page.locator(".review-question");
  const prompt = await section.locator(".review-prompt").innerText();
  const question = [...tutorial.questions, ...git.questions].find(item => item.prompt[locale] === prompt)!;
  if (question.type === "freeText") {
    await section.getByRole("textbox").fill(question.acceptedAnswers[0]);
    await section.getByRole("button", { name: locale === "ko" ? "정답 확인" : "Check answer", exact: true }).click();
  } else {
    await section.getByRole("button", { name: question.choices[question.answerIndex][locale], exact: true }).click();
  }
}

for (const locale of ["ko", "en"] as const) {
  const ko = locale === "ko";
  test(`result opens only this battle's mistakes and returns without changing rewards (${locale})`, async ({ page }) => {
    await seedHistory(page, false);
    const save = createEmptySave(locale);
    save.ui.tutorialOnboardingSeen = true;
    await bootGame(page, save);
    await scene(page, "world-map");
    await clickGame(page, 480, 252);
    await clickGame(page, 872, 516);
    await answerBattle(page, TUTORIAL_MONSTER.id, false);
    const before = await readSave(page);
    const review = page.getByRole("button", { name: ko ? "이번 전투 오답 복습" : "REVIEW THIS BATTLE", exact: true });
    await review.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toContainText(ko ? "이번 전투의 오답" : "Mistakes from this battle");
    await expect(dialog.locator(".review-list")).not.toContainText(GIT_CHAPTER.stages[0].name[locale]);
    await dialog.getByRole("button", { name: ko ? "정답·해설 보기" : "Show answer and explanation", exact: true }).click();
    expect((await history(page)).filter((entry: { stageId: string; reviewedAt?: string }) => entry.stageId === TUTORIAL_MONSTER.id)
      .every((entry: { reviewedAt?: string }) => !entry.reviewedAt)).toBe(true);
    await answerReview(page, locale);
    await expect(dialog.locator(".review-question [role=status]")).toContainText(ko ? "정답 · 복습 완료" : "Correct · review complete");
    await page.screenshot({ path: `../qa-results/cycle16/review-${locale}.png` });
    expect(await readSave(page)).toEqual(before);
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await scene(page, "capture-quiz");
    await expect(review).toBeFocused();
    expect(await readSave(page)).toEqual(before);
  });

  test(`filtered session keeps its queue and records reading separately from answering (${locale})`, async ({ page }) => {
    await seedHistory(page, true);
    await page.goto("/");
    await scene(page, "intro");
    if (!ko) {
      // Seed game locale before the first boot for the native review UI.
      const save = createEmptySave(locale);
      await page.evaluate(save => localStorage.setItem("codigdex:save:v3", JSON.stringify(save)), save);
      await page.reload();
      await scene(page, "intro");
    }
    const before = await readSave(page);
    await openGameMenu(page);
    await page.getByRole("button", { name: ko ? "오답 복습" : "REVIEW MISTAKES", exact: true }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("combobox", { name: ko ? "지역" : "Region", exact: true }).selectOption(TUTORIAL_MONSTER.id);
    await dialog.getByRole("combobox", { name: ko ? "복습 상태" : "Review status", exact: true }).selectOption("pending");
    await expect(dialog.locator(".review-list button")).toHaveCount(2);
    await answerReview(page, locale);
    await expect(dialog.locator(".review-list button")).toHaveCount(2);
    await dialog.getByRole("button", { name: ko ? "다음 문제" : "Next question", exact: true }).click();
    await expect(dialog.locator(".review-session-progress")).toContainText("2/2");
    await dialog.getByRole("button", { name: ko ? "정답·해설 보기" : "Show answer and explanation", exact: true }).click();
    const records = (await history(page)).filter((entry: { stageId: string }) => entry.stageId === TUTORIAL_MONSTER.id);
    expect(records.filter((entry: { reviewedAt?: string }) => entry.reviewedAt)).toHaveLength(1);
    expect(records.filter((entry: { explanationViewedAt?: string }) => entry.explanationViewedAt)).toHaveLength(2);
    await dialog.getByRole("button", { name: ko ? "건너뛰고 다음" : "Skip to next", exact: true }).click();
    await expect(dialog.getByRole("region", { name: ko ? "복습 세션 결과" : "Review session results" })).toBeVisible();
    await dialog.getByRole("button", { name: ko ? "새 세션 시작" : "Start a new session", exact: true }).click();
    await expect(dialog.locator(".review-list button")).toHaveCount(1);
    await answerReview(page, locale);
    await dialog.getByRole("button", { name: ko ? "건너뛰고 다음" : "Skip to next", exact: true }).click();
    await expect(dialog.getByRole("region", { name: ko ? "복습 세션 결과" : "Review session results" }))
      .toContainText(ko ? "건너뜀 0" : "Skipped 0");
    expect(await readSave(page)).toEqual(before);
  });

  test(`restarting filters clears the current answer and explanation (${locale})`, async ({ page }) => {
    await seedHistory(page, false);
    const save = createEmptySave(locale);
    save.ui.tutorialOnboardingSeen = true;
    await bootGame(page, save);
    await scene(page, "world-map");
    await openGameMenu(page);
    await page.getByRole("button", { name: ko ? "오답 복습" : "REVIEW MISTAKES", exact: true }).click();
    const dialog = page.getByRole("dialog");
    const question = dialog.locator(".review-question");
    const progress = dialog.locator(".review-session-progress");
    const before = await readSave(page);

    for (const restart of ["filter", "reset"] as const) {
      await answerReview(page, locale);
      await expect(question.locator(".review-explanation")).toBeVisible();
      await expect(progress).toContainText(ko ? "답안 제출 1" : "Answered 1");
      if (restart === "filter") {
        await dialog.getByRole("combobox", { name: ko ? "복습 상태" : "Review status", exact: true })
          .selectOption("reviewed");
      } else {
        await dialog.getByRole("button", { name: ko ? "필터 초기화" : "Reset filters", exact: true }).click();
      }
      await expect(question.locator(".review-prompt")).toBeVisible();
      await expect(question.locator(".review-explanation")).toHaveCount(0);
      await expect(question.getByRole("button", { name: ko ? "다시 풀기" : "Try again", exact: true }))
        .toHaveCount(0);
      await expect(question.locator(".review-choices button:disabled, input:disabled")).toHaveCount(0);
      await expect(progress).toContainText(ko ? "답안 제출 0" : "Answered 0");
      await expect(progress).toContainText(ko ? "해설 열람 0" : "Explanations viewed 0");
    }

    await answerReview(page, locale);
    await dialog.getByRole("button", { name: ko ? "복습 마치기" : "Finish review", exact: true }).click();
    await expect(dialog.getByRole("region", { name: ko ? "복습 세션 결과" : "Review session results" }))
      .toContainText(ko ? "정답 1 · 제출 1" : "Correct 1 · Submitted 1");
    expect(await readSave(page)).toEqual(before);
  });

  test(`dex combines filters, restores a scrolled card and keeps hidden names concealed (${locale})`, async ({ page }) => {
    const save = createEmptySave(locale);
    save.ui.tutorialOnboardingSeen = true;
    save.progress.captures = CHAPTERS.flatMap(chapter => chapter.stages).slice(0, -1)
      .map(monster => ({ id: monster.id, capturedAt: "2026-12-23T00:00:00Z" }));
    await bootGame(page, save);
    await scene(page, "world-map");
    await clickGame(page, 890, 26);
    await scene(page, "codigdex");
    const filters = page.locator(".dex-filters");
    await expect(filters).toBeVisible();
    await filters.getByRole("combobox", { name: ko ? "수집 필터" : "Collection filter" }).selectOption("captured");
    await page.screenshot({ path: `../qa-results/cycle16/dex-${locale}.png` });
    const down = page.getByRole("button", { name: "▼", exact: true });
    await down.focus();
    await page.keyboard.press("Space");
    await clickGame(page, 820, 422);
    const rows = page.getByRole("button", { name: /^No\./ });
    const visible = await rows.allTextContents();
    const selected = rows.nth(3);
    await selected.focus();
    await page.keyboard.press("Enter");
    await expect(filters).not.toBeVisible();
    await page.keyboard.press("Escape");
    await expect(filters).toBeVisible();
    await expect(selected).toBeFocused();
    expect(await rows.allTextContents()).toEqual(visible);
    const search = filters.getByRole("searchbox");
    await search.fill(TUTORIAL_MONSTER.name[locale]);
    await expect(rows).toHaveCount(1);
    await search.dispatchEvent("compositionstart");
    // Firefox fill emits its own complete composition sequence. Keep this
    // deliberately pending composition pending until the explicit end below.
    await search.evaluate((element, value) => {
      (element as HTMLInputElement).value = value;
      element.dispatchEvent(new InputEvent("input", {
        bubbles: true, inputType: "insertCompositionText", isComposing: true, data: value,
      }));
    }, "not-a-real-codigdex-name");
    await expect(rows).toHaveCount(1);
    await search.dispatchEvent("compositionend");
    await expect(filters.getByRole("status")).toContainText(ko ? "결과 없음" : "No results");
    await expect(rows).toHaveCount(0);
    await filters.getByRole("button", { name: ko ? "초기화" : "Reset", exact: true }).click();
    await expect(search).toHaveValue("");
    await search.fill("Git");
    await search.press("Space");
    await expect(search).toHaveValue("Git ");
    await filters.getByRole("button", { name: ko ? "초기화" : "Reset", exact: true }).click();
    await filters.getByRole("combobox", { name: ko ? "직업 필터" : "Career filter" }).selectOption("frontend");
    await filters.getByRole("combobox", { name: ko ? "지역 필터" : "Region filter" }).selectOption("tutorial");
    await expect(rows).toHaveCount(0);
    await filters.getByRole("button", { name: ko ? "초기화" : "Reset", exact: true }).click();
    await filters.getByRole("combobox", { name: ko ? "수집 필터" : "Collection filter" }).selectOption("missing");
    await expect(rows).toHaveCount(5);
    for (const label of await rows.allTextContents()) expect(label).toContain("???");
    expect((await readSave(page)).progress).toEqual(save.progress);
  });
}

test("a deleted final question can be skipped, and the narrow review dialog stays usable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await seedHistory(page, false, true);
  await page.goto("/");
  await scene(page, "intro");
  await openGameMenu(page);
  await page.getByRole("button", { name: "오답 복습", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("현재 콘텐츠에 이 문항이 없어");
  await dialog.getByRole("button", { name: "건너뛰고 다음", exact: true }).click();
  await expect(dialog.getByRole("region", { name: "복습 세션 결과" })).toBeVisible();
  const box = await dialog.boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(390);
});
