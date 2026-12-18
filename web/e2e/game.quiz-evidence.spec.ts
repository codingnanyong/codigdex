import { expect, test, type Page } from "@playwright/test";
import { gameQAPresets } from "@codigdex/game-content/domain/qaPresets";
import { secondaryRegionsFor } from "@codigdex/game-content/domain/secondaryExploration";
import { settleEvolutionPractice } from "@codigdex/game-content/domain/gameProgress";
import { openSourceEvolutionFor } from "@codigdex/game-content/domain/openSourceChapters";
import { encounterTools, SOURCE_CAREERS, type SourceEncounterHistory } from "@codigdex/game-content/domain/openSourceEncounters";
import { sourceEventStorageKey } from "@codigdex/game-content/domain/openSourceEncounterStorage";
import { loadQuizPack } from "@codigdex/quiz-content";
import { webQAPresets } from "../lib/qa/presets";
import { exposureKey, QUIZ_EXPOSURE_KEY } from "../lib/learning/quizExposure";
import { bootGame, chooseBattleChoice, clickGame, scene } from "../test-support/game";

const at = "2026-12-18T00:00:00.000Z";

async function preferEvidenceQuestion(page: Page, packId: string, prefix: string) {
  const pack = await loadQuizPack(packId);
  const seen = pack.questions.filter(question => !question.prompt.en.startsWith(prefix)).map(exposureKey);
  // A valid recent-history fixture prioritizes the remaining unseen question.
  await page.addInitScript(({ key, seen }) =>
    localStorage.setItem(key, JSON.stringify({ version: 1, rounds: [seen] })),
  { key: QUIZ_EXPOSURE_KEY, seen });
}

async function verifyEvidence(
  page: Page, packId: string, locale: "ko" | "en", prefix: string, evidence: readonly string[]
) {
  await scene(page, "code-battle");
  const pack = await loadQuizPack(packId);
  const question = pack.questions.find(question => question.prompt.en.startsWith(prefix))!;
  if (!question || question.type === "freeText") throw new Error("Expected evidence-based choices");
  const controls = page.locator(".battle-controls");
  await expect(controls.locator(".battle-prompt")).toHaveText(question.prompt[locale]);
  for (const row of evidence) await expect(controls.locator(".battle-prompt")).toContainText(row);
  await chooseBattleChoice(page, question.choices[question.answerIndex][locale]);
  await expect(controls.locator(".battle-feedback")).toContainText(question.explanation![locale]);
}

for (const locale of ["ko", "en"] as const) {
  test("registry alias table is shown with its battle question (" + locale + ")", async ({ page }) => {
    let save = structuredClone(gameQAPresets(locale).find(preset => preset.id === "promotion:mlops-engineer")!.save);
    const regions = secondaryRegionsFor("mlops-engineer");
    const region = regions.find(region => region.id.includes("mlops-registry-tortoise"))!;
    const ids = new Set(regions.flatMap(region => region.chapter.stages.map(stage => stage.id)));
    save.progress.captures = save.progress.captures.filter(capture => !ids.has(capture.id));
    save.progress.projects = [];
    for (const previous of regions.slice(0, region.index)) {
      for (const stage of previous.chapter.stages) {
        save.progress.captures.push({ id: stage.id, capturedAt: at });
        if (stage.level < 5) save = settleEvolutionPractice(save, stage.id);
      }
    }
    const monster = region.chapter.stages[0];
    save.ui.checkpointId = monster.id;
    await preferEvidenceQuestion(page, monster.quizPackId, "This team uses champion");
    await bootGame(page, save);
    await scene(page, "secondary-region");
    await clickGame(page, 752, 511);
    await verifyEvidence(page, monster.quizPackId, locale, "This team uses champion", [
      "v2  run=c34  aliases: champion", "v3  run=e56  aliases: challenger",
    ]);
  });

  test("Delta conflict log is shown with its battle question (" + locale + ")", async ({ page }) => {
    const career = SOURCE_CAREERS.find(career =>
      encounterTools(career.id).some(tool => tool.id === "delta-lake"))!;
    const save = structuredClone(webQAPresets(locale).find(preset => preset.id === "encounter:" + career.id)!.save);
    const triggerId = save.ui.checkpointId!;
    save.progress.captures = save.progress.captures.filter(capture => capture.id !== triggerId);
    save.progress.captures.push({ id: triggerId, capturedAt: at });
    const stages = openSourceEvolutionFor("delta-lake");
    const ids = new Set(stages.map(stage => stage.id));
    save.progress.captures = save.progress.captures.filter(capture => !ids.has(capture.id));
    save.progress.captures.push(...stages.slice(0, 2).map(stage => ({ id: stage.id, capturedAt: at })));
    const monster = stages[2];
    const id = career.id + ":" + triggerId + ":evidence";
    const history: SourceEncounterHistory = {
      processed: [id], discoveries: [{ toolId: "delta-lake", careerId: career.id }],
      offeredCareers: [career.id], sinceOffer: 0,
      pending: {
        id, careerId: career.id, toolId: "delta-lake", triggerId, triggerAt: at, victoryId: "evidence",
        state: "active", stageId: monster.id, returnTo: { scene: "world-map" },
      },
    };
    const key = sourceEventStorageKey(save)!;
    await page.addInitScript(({ key, history }) =>
      localStorage.setItem(key, JSON.stringify(history)), { key, history });
    await preferEvidenceQuestion(page, monster.quizPackId, "A DELETE on date=2024-05-01");
    await bootGame(page, save);
    await scene(page, "open-source-event");
    await clickGame(page, 718, 501);
    await verifyEvidence(page, monster.quizPackId, locale, "A DELETE on date=2024-05-01", [
      "ConcurrentAppendException", "Files were added to partition [date=2024-05-01]",
    ]);
  });
}
