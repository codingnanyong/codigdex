import { describe, expect, it } from "vitest";
import { DEX_MONSTERS } from "@codigdex/game-content/domain/chapters";
import { quizCountForLevel } from "@codigdex/game-core/domain/dex/quiz";
import { loadQuizPack, QUIZ_PACK_MANIFEST, validateQuizPack } from "@codigdex/quiz-content";
import { auditQuizProgression } from "@/lib/learning/progressionAudit";
import { monstersForCareerRegion } from "@codigdex/game-content/domain/careerRegionMonsters";

describe("complete regional quiz curriculum", () => {
  it("includes the capture filter when predicting Debezium events", async () => {
    const descriptor = Object.values(QUIZ_PACK_MANIFEST)
      .find(pack => pack.stageId === "open-source:debezium:lv2")!;
    const pack = await loadQuizPack(descriptor.id);
    const question = pack.questions.find(question => question.prompt.en.startsWith("With the config above"))!;
    for (const locale of ["ko", "en"] as const) {
      expect(question.prompt[locale]).toContain("table.include.list=public.orders");
      expect(question.prompt[locale]).toContain("snapshot.mode=initial");
    }
  });

  it("includes the data needed to solve BI, token-expiry and cookie questions on the battle screen", async () => {
    const cases = [
      {
        technology: "bi-tools", level: 2, prefix: "Summing the example by region",
        evidence: "facts: (East,A,10), (East,B,20), (West,A,5)", answer: "30",
      },
      {
        technology: "http-api", level: 5, prefix: "The example token was issued",
        evidence: '"expires_in":900',
        answer: "Fetch a new token before 10:15; on a 401 invalid_token, re-acquire once and retry",
      },
      {
        technology: "security-auth", level: 2, prefix: "With the example cookie set",
        evidence: "Set-Cookie: sid=9f2c; Secure; HttpOnly; SameSite=Lax; Path=/",
        answer: "sid is absent from the string",
      },
    ];
    for (const example of cases) {
      const stage = monstersForCareerRegion(example.technology)[example.level - 1];
      const pack = await loadQuizPack(stage.quizPackId);
      const question = pack.questions.find(question => question.prompt.en.startsWith(example.prefix))!;
      expect(question.prompt.en).toContain(example.evidence);
      expect(question.prompt.ko).toContain(example.evidence);
      if (question.type === "freeText") throw new Error("Expected scenario choices");
      expect(question.choices[question.answerIndex].en).toBe(example.answer);
    }
  });

  it("covers every primary, secondary, tertiary and open-source stage separately", async () => {
    const report = await auditQuizProgression();
    expect(report.stageCount).toBe(451);
    expect(report.chapterCount).toBe(62);
    expect(report.topicCount).toBe(91);
    expect(report.exactRepeatedPrompts).toEqual([]);
    expect(report.coverage).toEqual({
      primary: { regions: 20, stages: 100 },
      secondary: { regions: 25, stages: 125 },
      tertiary: { regions: 5, stages: 25 },
      "open-source": { regions: 38, stages: 190 },
      common: { regions: 3, stages: 11 },
    });
    expect(report.secondary).toEqual({ adjacentPairs: 100, previousPoolFullyReused: 0 });
    for (const topic of report.topics.filter(topic => topic.scope !== "common")) {
      expect(topic.stages, topic.topic).toHaveLength(5);
      for (const stage of topic.stages) {
        expect(stage.duplicateExposureKeys, stage.stage).toBe(0);
        expect(stage.repeatedFromEarlierKo, stage.stage).toBe(0);
        expect(stage.repeatedFromEarlierEn, stage.stage).toBe(0);
        expect(stage.explained, stage.stage).toBe(stage.questions);
        expect(stage.questions, stage.stage).toBeGreaterThanOrEqual(quizCountForLevel(stage.level) + 3);
      }
    }
  }, 60000);

  it("resolves unchanged monster lookup ids to the new content revision", async () => {
    const monster = DEX_MONSTERS.find(monster => monster.id === "open-source:hadoop:lv3")!;
    const descriptor = QUIZ_PACK_MANIFEST[monster.quizPackId];
    expect(monster.quizPackId).toMatch(/\.v1$/);
    expect(descriptor.id).toMatch(/\.progression\.v2$/);
    const [byLookup, byContent] = await Promise.all([
      loadQuizPack(monster.quizPackId), loadQuizPack(descriptor.id),
    ]);
    expect(byLookup).toBe(byContent);
    expect(byContent.descriptor.version).toBe(2);
    expect(validateQuizPack(byContent)).toEqual([]);
  });

  it("revisions common intermediate stages without shrinking their twenty-question pools", async () => {
    const common = Object.entries(QUIZ_PACK_MANIFEST).filter(([, pack]) =>
      (pack.chapterId === "git" || pack.chapterId === "linux") && pack.difficulty >= 2);
    expect(common).toHaveLength(8);
    for (const [lookup, descriptor] of common) {
      expect(descriptor.version).toBe(2);
      expect(descriptor.questionCount).toBe(20);
      const [pack, byContent] = await Promise.all([loadQuizPack(lookup), loadQuizPack(descriptor.id)]);
      expect(pack).toBe(byContent);
      expect(pack.questions).toHaveLength(20);
      expect(pack.questions.every(question => question.explanation?.ko && question.explanation.en)).toBe(true);
    }
  });

  it("keeps all three mandatory design criteria and replaces borrowed foundation cases", async () => {
    const projects = Object.values(QUIZ_PACK_MANIFEST).filter(pack => pack.chapterId.startsWith("mastery:"));
    expect(projects).toHaveLength(25);
    for (const descriptor of projects) {
      const pack = await loadQuizPack(descriptor.id);
      expect(validateQuizPack(pack)).toEqual([]);
      expect(pack.questions).toHaveLength(13);
      expect(pack.questions.filter(question => question.required)).toHaveLength(3);
      expect(pack.questions.filter(question => question.tags.some(tag => tag.startsWith("scenario:progression.v2:master-"))))
        .toHaveLength(10);
    }
  }, 60000);
});
