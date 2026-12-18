import { expect, test } from "@playwright/test";
import { CHAPTERS } from "@codigdex/game-content/domain/chapters";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { loadMixedQuizPack } from "@codigdex/quiz-content";
import { bootGame, chooseBattleChoice, clickGame, readSave, scene } from "../test-support/game";

const points = {
  git: [[810, 420], [805, 275], [155, 270], [480, 310]],
  linux: [[815, 420], [820, 245], [140, 245], [480, 315]],
};
const normalize = (copy: string) => copy.normalize("NFC").replace(/\s+/gu, " ").trim();

for (const chapterId of ["git", "linux"] as const) {
  for (const level of [2, 3, 4, 5]) {
    const locale = level % 2 ? "ko" : "en";
    test("common scenario progression: " + chapterId + " lv" + level, async ({ page }) => {
      await page.setViewportSize({ width: 844, height: 390 });
      const chapter = CHAPTERS.find(chapter => chapter.id === chapterId)!;
      const monster = chapter.stages[level - 1];
      const save = createEmptySave(locale);
      save.ui.tutorialOnboardingSeen = true;
      const beforeTarget = CHAPTERS.flatMap(chapter => chapter.stages);
      save.progress.captures = beforeTarget.slice(0, beforeTarget.findIndex(stage => stage.id === monster.id))
        .map(stage => ({ id: stage.id, capturedAt: "2026-12-18T00:00:00.000Z" }));
      save.ui.checkpointId = monster.id;
      await bootGame(page, save);
      await scene(page, "world-map");
      const [x, y] = points[chapterId][level - 2];
      await clickGame(page, x, y);
      await clickGame(page, 872, 516);
      await scene(page, "code-battle");
      const controls = page.locator(".battle-controls");
      const pack = await loadMixedQuizPack(monster.quizPackId);
      const prompt = normalize(await controls.locator(".battle-prompt").innerText());
      const question = pack.questions.find(question => normalize(question.prompt[locale]) === prompt);
      if (!question || question.type === "freeText") throw new Error("Expected a revised common scenario");
      expect(pack.descriptor.version).toBe(2);
      await chooseBattleChoice(page, question.choices[(question.answerIndex + 1) % 4][locale]);
      await expect(controls.locator(".battle-feedback")).toContainText(question.explanation![locale]);
      const next = controls.getByRole("button", { name: /^(NEXT QUESTION|다음 문제)$/ });
      await next.scrollIntoViewIfNeeded();
      await expect(next).toBeInViewport();
      await next.click();
      await expect(controls.locator(".battle-prompt")).not.toHaveText(question.prompt[locale]);
      expect((await readSave(page)).progress.captures.some(capture => capture.id === monster.id)).toBe(false);
    });
  }
}
