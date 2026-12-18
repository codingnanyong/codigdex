import { expect, test, type Page } from "@playwright/test";
import { gameQAPresets } from "@codigdex/game-content/domain/qaPresets";
import { secondaryRegionsFor } from "@codigdex/game-content/domain/secondaryExploration";
import { SECONDARY_CAREER_ORDER } from "@codigdex/game-content/domain/secondaryEvolutionIds";
import { settleEvolutionPractice } from "@codigdex/game-content/domain/gameProgress";
import { OPEN_SOURCE_CATALOG } from "@codigdex/game-content/domain/openSourceCatalog";
import { openSourceEvolutionFor } from "@codigdex/game-content/domain/openSourceChapters";
import { encounterTools, SOURCE_CAREERS, type SourceEncounterHistory } from "@codigdex/game-content/domain/openSourceEncounters";
import { sourceEventStorageKey } from "@codigdex/game-content/domain/openSourceEncounterStorage";
import { loadQuizPack } from "@codigdex/quiz-content";
import { loadProgressionLesson } from "@codigdex/quiz-content/progression";
import { webQAPresets } from "../lib/qa/presets";
import { bootGame, chooseBattleChoice, clickGame, readSave, scene } from "../test-support/game";

const at = "2026-12-18T00:00:00.000Z";
const normalized = (copy: string) => copy.normalize("NFC").replace(/\s+/gu, " ").trim();

async function inspectQuestion(page: Page, packId: string, locale: "ko" | "en") {
  await scene(page, "code-battle");
  const controls = page.locator(".battle-controls");
  const pack = await loadQuizPack(packId);
  const prompt = normalized(await controls.locator(".battle-prompt").innerText());
  const question = pack.questions.find(question => normalized(question.prompt[locale]) === prompt);
  expect(question, packId).toBeTruthy();
  if (!question || question.type === "freeText") throw new Error("Expected authored choice case");
  expect(question.tags).toContain("task:integrate");
  const wrong = question.choices[(question.answerIndex + 1) % 4][locale];
  await chooseBattleChoice(page, wrong);
  await expect(controls.locator(".battle-feedback")).toContainText(question.explanation![locale]);
  await expect(controls.getByRole("button", { name: /^(NEXT QUESTION|다음 문제)$/ })).toBeInViewport();
  const reference = question.tags.find(tag => tag.startsWith("reference:"))!.slice("reference:".length);
  await expect(controls.locator(".battle-reference")).toHaveAttribute("href", reference);
  await controls.getByRole("button", { name: /^(NEXT QUESTION|다음 문제)$/ }).click();
  await expect(controls.locator(".battle-prompt")).not.toHaveText(question.prompt[locale]);
}

for (const [jobIndex, job] of SECONDARY_CAREER_ORDER.entries()) {
  for (const region of secondaryRegionsFor(job)) {
    const locale = (jobIndex + region.index) % 2 ? "ko" : "en";
    test(`all secondary regions: ${region.id} level5 (${locale})`, async ({ page }) => {
      let save = structuredClone(gameQAPresets(locale).find(preset => preset.id === `promotion:${job}`)!.save);
      const regions = secondaryRegionsFor(job);
      const ids = new Set(regions.flatMap(region => region.chapter.stages.map(stage => stage.id)));
      save.progress.captures = save.progress.captures.filter(capture => !ids.has(capture.id));
      save.progress.projects = [];
      for (const previous of regions.slice(0, region.index + 1)) {
        const stages = previous.index === region.index ? previous.chapter.stages.slice(0, 4) : previous.chapter.stages;
        for (const stage of stages) {
          save.progress.captures.push({ id: stage.id, capturedAt: at });
          if (stage.level < 5) save = settleEvolutionPractice(save, stage.id);
        }
      }
      const monster = region.chapter.stages[4];
      save.ui.checkpointId = monster.id;
      await bootGame(page, save);
      await scene(page, "secondary-region");
      await clickGame(page, 468, 511);
      const lesson = await loadProgressionLesson(monster.id);
      const workshop = page.locator(".career-workshop");
      await expect(workshop.locator("pre")).toHaveText(lesson.example);
      await workshop.getByRole("button", { name: /^(START EVOLUTION BATTLE|진화 배틀 시작)$/ }).click();
      await inspectQuestion(page, monster.quizPackId, locale);
      expect((await readSave(page)).progress.captures.some(capture => capture.id === monster.id)).toBe(false);
    });
  }
}

for (const [index, entry] of OPEN_SOURCE_CATALOG.entries()) {
  const locale = index % 2 ? "ko" : "en";
  test(`all open-source topics: ${entry.id} level5 (${locale})`, async ({ page }) => {
    const career = SOURCE_CAREERS.find(career => encounterTools(career.id).some(tool => tool.id === entry.id))!;
    const save = structuredClone(webQAPresets(locale).find(preset => preset.id === `encounter:${career.id}`)!.save);
    const triggerId = save.ui.checkpointId!;
    save.progress.captures = save.progress.captures.filter(capture => capture.id !== triggerId);
    save.progress.captures.push({ id: triggerId, capturedAt: at });
    const stages = openSourceEvolutionFor(entry.id);
    const ids = new Set(stages.map(stage => stage.id));
    save.progress.captures = save.progress.captures.filter(capture => !ids.has(capture.id));
    save.progress.captures.push(...stages.slice(0, 4).map(stage => ({ id: stage.id, capturedAt: at })));
    const monster = stages[4];
    const victoryId = `regional-quiz-${entry.id}`;
    const id = `${career.id}:${triggerId}:${victoryId}`;
    const history: SourceEncounterHistory = {
      processed: [id], discoveries: [{ toolId: entry.id, careerId: career.id }],
      offeredCareers: [career.id], sinceOffer: 0,
      pending: {
        id, careerId: career.id, toolId: entry.id, triggerId, triggerAt: at, victoryId,
        state: "active", stageId: monster.id, returnTo: { scene: "world-map" },
      },
    };
    const key = sourceEventStorageKey(save)!;
    await page.addInitScript(({ key, history }) => localStorage.setItem(key, JSON.stringify(history)), { key, history });
    await bootGame(page, save);
    await scene(page, "open-source-event");
    await clickGame(page, 718, 501);
    await inspectQuestion(page, monster.quizPackId, locale);
    expect((await readSave(page)).progress.captures.some(capture => capture.id === monster.id)).toBe(false);
  });
}
