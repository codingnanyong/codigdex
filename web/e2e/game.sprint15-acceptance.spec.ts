import { expect, test } from "@playwright/test";
import { gameQAPresets } from "@codigdex/game-content/domain/qaPresets";
import { secondaryRegionsFor } from "@codigdex/game-content/domain/secondaryExploration";
import { settleEvolutionPractice } from "@codigdex/game-content/domain/gameProgress";
import { SOURCE_CAREERS } from "@codigdex/game-content/domain/openSourceEncounters";
import { sourceEventStorageKey } from "@codigdex/game-content/domain/openSourceEncounterStorage";
import { loadMixedQuizPack } from "@codigdex/quiz-content";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { QUIZ_EXPOSURE_KEY } from "../lib/learning/quizExposure";
import { secondaryLesson } from "../lib/learning/secondaryLearning";
import { answerBattle, bootGame, clickGame, confirmResult, readSave, scene } from "../test-support/game";

test.use({ actionTimeout: 10_000 });

for (const locale of ["ko", "en"] as const) {
  test(`one adventure progresses through all five lighthouse levels (${locale})`, async ({ page }) => {
    test.setTimeout(120_000);
    let save = structuredClone(gameQAPresets(locale).find(p => p.id === "promotion:platform-engineer")!.save);
    const regions = secondaryRegionsFor("platform-engineer");
    const regionIds = new Set(regions.flatMap(r => r.chapter.stages.map(s => s.id)));
    save.progress.captures = save.progress.captures.filter(c => !regionIds.has(c.id));
    save.progress.projects = [];
    for (const monster of regions[0].chapter.stages) {
      save.progress.captures.push({ id: monster.id, capturedAt: "2026-12-18T00:00:00Z" });
      save = settleEvolutionPractice(save, monster.id);
    }
    const stages = regions[1].chapter.stages;
    save.ui.checkpointId = stages[0].id;
    const originalCaptures = structuredClone(save.progress.captures);
    // Every source career already offered a request; no random side quest can
    // interrupt this deliberately career-only acceptance journey.
    await page.addInitScript(({ key, careers }) => {
      if (key) localStorage.setItem(key, JSON.stringify({
        processed: [], discoveries: [], offeredCareers: careers, sinceOffer: 0,
      }));
    }, { key: sourceEventStorageKey(save), careers: SOURCE_CAREERS.map(c => c.id) });
    await bootGame(page, save);
    const firstPrompts = new Set<string>();
    for (const monster of stages) {
      await scene(page, "secondary-region");
      const stage = page.locator(`.stage-route-nav button[data-stage-id="${monster.id}"]`);
      await expect(stage).toBeEnabled();
      // The route is screen-reader/keyboard navigation and expands on focus.
      await stage.focus();
      await stage.press("Enter");
      await expect(stage).toHaveAttribute("aria-current", "step");
      await clickGame(page, 468, 511);
      const workshop = page.locator(".career-workshop");
      const lesson = secondaryLesson(monster.id);
      expect(lesson, `lesson for ${monster.id}`).toBeDefined();
      await expect(workshop.locator("h2")).toHaveText(lesson!.goal[locale]);
      await workshop.getByRole("button", { name: /^(BACK TO MISSION MAP|의뢰 지도로 돌아가기)$/ }).click();
      await scene(page, "secondary-region");
      await clickGame(page, 752, 511);
      await scene(page, "code-battle");
      const prompt = await page.locator(".battle-prompt").innerText();
      expect(firstPrompts.has(prompt)).toBe(false);
      firstPrompts.add(prompt);
      const pack = await loadMixedQuizPack(monster.quizPackId);
      const question = pack.questions.find(q => q.prompt[locale] === prompt);
      expect(question, `displayed question in ${monster.quizPackId}`).toBeDefined();
      expect(question!.tags).toContain(`task:${["recognize", "apply", "diagnose", "verify", "integrate"][monster.level - 1]}`);
      await answerBattle(page, monster.id);
      const current = await readSave(page);
      expect(current.progress.captures.filter(c => originalCaptures.some(old => old.id === c.id))
        .sort((a, b) => a.id.localeCompare(b.id))).toEqual(
        [...originalCaptures].sort((a, b) => a.id.localeCompare(b.id)),
      );
      expect(current.progress.captures.some(c => c.id === monster.id)).toBe(true);
      expect(current.player.secondaryJobId).toBe(save.player.secondaryJobId);
      await confirmResult(page);
    }
    expect(firstPrompts.size).toBe(5);
    const final = await readSave(page);
    expect(stages.every(stage => final.progress.captures.some(c => c.id === stage.id))).toBe(true);
  });

  for (const [kind, raw] of Object.entries({
    damaged: "{broken",
    future: JSON.stringify({ version: 99, rounds: [["unknown"]] }),
    obsolete: JSON.stringify({ version: 1, rounds: [["scenario:retired.v0:q1"]] }),
  })) {
    test(`${kind} exposure history keeps a real battle and save usable (${locale})`, async ({ page }) => {
      const save = createEmptySave(locale);
      save.ui.tutorialOnboardingSeen = true;
      await page.addInitScript(({ key, raw }) => localStorage.setItem(key, raw), { key: QUIZ_EXPOSURE_KEY, raw });
      await bootGame(page, save);
      await scene(page, "world-map");
      await clickGame(page, 480, 252);
      await clickGame(page, 872, 516);
      await scene(page, "code-battle");
      await expect(page.locator(".battle-prompt")).not.toBeEmpty();
      const current = await readSave(page);
      expect(current.progress.captures).toEqual(save.progress.captures);
      const stored = await page.evaluate(key => localStorage.getItem(key), QUIZ_EXPOSURE_KEY);
      // Unsupported/corrupt data is preserved for recovery; valid old IDs
      // remain safe to extend with the single question actually displayed.
      if (kind !== "obsolete") expect(stored).toBe(raw);
      else expect(JSON.parse(stored!).rounds.at(-1).length).toBe(1);
    });
  }
}
