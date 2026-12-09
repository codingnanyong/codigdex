import { test, expect } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { CHAPTERS } from "@codigdex/game-content/domain/chapters";
import { CAREER_PATHS } from "@codigdex/game-content/domain/careerPaths";
import { monstersForCareerRegion } from "@codigdex/game-content/domain/careerRegionMonsters";
import { loadMixedQuizPack } from "@codigdex/quiz-content";
import { careerCheckpointLayout } from "../lib/phaser/worldMap/careerCheckpointLayout";
import { bootGame, clickGame, scene, answerBattle, chooseBattleChoice, confirmResult, readSave } from "../test-support/game";

for (const locale of ["ko", "en"] as const) for (const level of [1, 2, 3, 4, 5]) {
  test(`React level ${level} shows reviewed reasoning and preserves capture flow (${locale})`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const save = createEmptySave(locale), regions = CAREER_PATHS.frontend.regions;
    const monsters = monstersForCareerRegion("react"), monster = monsters[level - 1];
    const completesRegion = monsters.at(-1)?.id === monster.id;
    const screenshots = `../qa-results/react-learning/${test.info().project.name}`;
    const prerequisites = [...CHAPTERS.flatMap(chapter => chapter.stages), ...regions.slice(0, regions.findIndex(region => region.id === "react")).flatMap(region => monstersForCareerRegion(region.id)), ...monsters.slice(0, level - 1)];
    save.progress.captures = prerequisites.map(({ id }) => ({ id, capturedAt: "2026-12-01T00:00:00.000Z" }));
    save.player.primaryJobId = "frontend"; save.ui.tutorialOnboardingSeen = true; save.ui.checkpointId = monster.id;
    const errors: string[] = []; page.on("pageerror", error => errors.push(error.message));
    await bootGame(page, save); await scene(page, "world-map");
    const region = regions.find(region => region.id === "react")!;
    await clickGame(page, region.lift.x, region.lift.y); await scene(page, "career-region");
    const point = careerCheckpointLayout("frontend", "react")[level - 1];
    await clickGame(page, point.x, point.y); await scene(page, "code-battle");
    const controls = page.locator(".battle-controls");
    const prompt = await controls.locator(".battle-prompt").innerText();
    const pack = await loadMixedQuizPack(monster.quizPackId), question = pack.questions.find(question => question.prompt[locale] === prompt)!;
    if (!question || question.type === "freeText") throw Error("React pilot should use authored choices");
    const wrong = question.choices[(question.answerIndex + 1) % question.choices.length][locale];
    await chooseBattleChoice(page, wrong);
    await expect(controls.locator(".battle-feedback")).toContainText(question.explanation![locale]);
    await controls.locator(".battle-feedback").scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${screenshots}/react-lv${level}-${locale}-reasoning.png` });
    await controls.getByRole("button", { name: /^(NEXT QUESTION|다음 문제)$/ }).click();
    await answerBattle(page, monster.id);
    expect((await readSave(page)).progress.captures.some(entry => entry.id === monster.id)).toBe(true);
    await page.waitForTimeout(250); // Capture the settled card after its pop-in animation.
    await page.screenshot({ path: `${screenshots}/react-lv${level}-${locale}-capture.png` });
    await confirmResult(page);
    await expect(page.getByRole("application")).toHaveAttribute("data-scene",
      completesRegion ? /^(world-map|open-source-event)$/ : /^(career-region|open-source-event)$/);
    if (await page.getByRole("application").getAttribute("data-scene") === "open-source-event") await clickGame(page, 242, 501);
    await scene(page, completesRegion ? "world-map" : "career-region");
    if (!completesRegion) { await clickGame(page, 88, 512); await scene(page, "world-map"); }
    await clickGame(page, 480, 516); await scene(page, "codigdex");
    await page.screenshot({ path: `${screenshots}/react-lv${level}-${locale}-dex.png` });
    expect(errors).toEqual([]);
  });
}
