import { expect, test } from "@playwright/test";
import { gameQAPresets } from "@codigdex/game-content/domain/qaPresets";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { secondaryRegionsFor } from "@codigdex/game-content/domain/secondaryExploration";
import { settleEvolutionPractice } from "@codigdex/game-content/domain/gameProgress";
import { loadMixedQuizPack } from "@codigdex/quiz-content";
import { webBattleQuizPack, secondaryLesson } from "../lib/learning/secondaryLearning";
import { exposureKey, QUIZ_EXPOSURE_KEY } from "../lib/learning/quizExposure";
import { bootGame, clickGame, continueGame, scene, chooseBattleChoice } from "../test-support/game";

for (const locale of ["ko", "en"] as const) for (const level of [1, 3, 5]) {
  test(`signal lighthouse uses level ${level} reasoning and only records displayed questions (${locale})`, async ({ page }) => {
    const ko = locale === "ko";
    if (level === 5) await page.setViewportSize(ko
      ? { width: 390, height: 844 } : { width: 844, height: 390 });
    let save = structuredClone(gameQAPresets(locale).find(p => p.id === "promotion:platform-engineer")!.save);
    const regions = secondaryRegionsFor("platform-engineer");
    const ids = new Set(regions.flatMap(r => r.chapter.stages.map(s => s.id)));
    save.progress.captures = save.progress.captures.filter(c => !ids.has(c.id));
    save.progress.projects = [];
    for (const stage of [...regions[0].chapter.stages, ...regions[1].chapter.stages.slice(0, level - 1)]) {
      save.progress.captures.push({ id: stage.id, capturedAt: "2026-12-18T00:00:00Z" });
      if (stage.level < 5) save = settleEvolutionPractice(save, stage.id);
    }
    const monster = regions[1].chapter.stages[level - 1];
    save.ui.checkpointId = monster.id;
    await bootGame(page, save); await scene(page, "secondary-region");
    const lesson = secondaryLesson(monster.id)!;
    await clickGame(page, 468, 511);
    const workshop = page.locator(".career-workshop");
    await expect(workshop.locator("h2")).toHaveText(lesson.goal[locale]);
    await expect(workshop.locator("pre")).toHaveText(lesson.example);
    await workshop.getByRole("button", { name: /^(BACK TO MISSION MAP|의뢰 지도로 돌아가기)$/ }).click();
    await scene(page, "secondary-region"); await clickGame(page, 752, 511);
    await scene(page, "code-battle");
    const controls = page.locator(".battle-controls");
    const prompt = await controls.locator(".battle-prompt").innerText();
    const pack = webBattleQuizPack(await loadMixedQuizPack(monster.quizPackId));
    const question = pack.questions.find(q => q.prompt[locale] === prompt)!;
    expect(question.tags).toContain(`task:${["recognize", "apply", "diagnose", "verify", "integrate"][level - 1]}`);
    const readHistory = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)!), QUIZ_EXPOSURE_KEY);
    expect((await readHistory()).rounds.at(-1)).toEqual([exposureKey(question)]);
    if (question.type === "freeText") throw Error("Expected a decision question");
    const wrong = question.choices[(question.answerIndex + 1) % question.choices.length][locale];
    await chooseBattleChoice(page, wrong);
    await expect(controls.locator(".battle-feedback")).toContainText(question.explanation![locale]);
    await expect(controls.locator(".battle-body")).toHaveAttribute("tabindex", "0");
    await expect(controls.getByRole("button", { name: /^(NEXT QUESTION|다음 문제)$/ })).toBeInViewport();
    await expect(controls.locator(".battle-reference")).toHaveAttribute("href",
      question.tags.find(t => t.startsWith("reference:"))!.slice("reference:".length));
    expect((await readHistory()).rounds.at(-1)).toHaveLength(1);
    await page.screenshot({ path: `../qa-results/quiz-progression/lv${level}-${locale}.png` });

    // An interrupted battle does not mark its unseen draws as learned or grant a card.
    await page.reload(); await continueGame(page); await scene(page, "secondary-region");
    await clickGame(page, 752, 511); await scene(page, "code-battle");
    await expect(controls.locator(".battle-prompt")).not.toHaveText(prompt);
    expect((await readHistory()).rounds.at(-2)).toEqual([exposureKey(question)]);
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("codigdex:save:v3")!));
    expect(stored.progress.captures.some((c: { id: string }) => c.id === monster.id)).toBe(false);
    await expect(page.getByRole("application")).toHaveAttribute("aria-label",
      ko ? "코딩덱스 코딩 교육 게임" : "Codigdex coding education game");
  });
}

test("exposure write failures keep a normal battle playable and progress readable", async ({ page }) => {
  const save = createEmptySave("en");
  save.ui.tutorialOnboardingSeen = true;
  await page.addInitScript(key => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (name === key) throw Error("Injected optional history quota failure");
      original.call(this, name, value);
    };
  }, QUIZ_EXPOSURE_KEY);
  await bootGame(page, save); await scene(page, "world-map");
  await clickGame(page, 480, 252); await clickGame(page, 872, 516);
  await scene(page, "code-battle");
  await expect(page.locator(".battle-controls .battle-prompt")).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem("codigdex:save:v3"))).not.toBeNull();
});
