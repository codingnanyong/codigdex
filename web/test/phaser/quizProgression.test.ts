import { describe, expect, it, vi } from "vitest";
import { findStage } from "@codigdex/game-content/domain/chapters";
import { evolutionStageId } from "@codigdex/game-content/domain/secondaryEvolutionIds";
import type { MultipleChoiceQuestion, QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { drawMixedQuizQuestions } from "@codigdex/game-core/domain/dex/quiz";
import { drawRecentQuizQuestions, quizExposureKey } from "@codigdex/game-core/domain/dex/recentQuiz";
import { loadMixedQuizPack, validateQuizPack } from "@codigdex/quiz-content";
import { webBattleQuizPack, webLearningCard, webLearningMonster } from "@/lib/learning/secondaryLearning";
import { SIGNAL_LIGHTHOUSE_LESSONS } from "@/lib/learning/signalLighthouse";
import { QuizExposureHistory, QUIZ_EXPOSURE_KEY, exposureKey } from "@/lib/learning/quizExposure";
import { slotStorage } from "@/lib/save/saveSlots";
import { auditQuizProgression } from "@/lib/learning/progressionAudit";

function memory(): Storage {
  const data = new Map<string, string>();
  return {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => { data.set(key, value); },
    removeItem: key => { data.delete(key); }, clear: () => data.clear(),
    key: i => [...data.keys()][i] ?? null,
    get length() { return data.size; },
  };
}

const choice = (id: number): MultipleChoiceQuestion => ({
  prompt: { ko: `원본 문제 ${id}`, en: `Original question ${id}` },
  choices: [0, 1, 2, 3].map(i => ({ ko: `선택 ${i}`, en: `Choice ${i}` })), answerIndex: 0,
});

describe("level-specific Signal Lighthouse content", () => {
  it("delivers 50 distinct bilingual questions with five cognitive tasks and versioned review ids", async () => {
    const ko = new Set<string>(), en = new Set<string>(), keys = new Set<string>();
    const tasks = ["recognize", "apply", "diagnose", "verify", "integrate"];
    for (let level = 1; level <= 5; level++) {
      const monster = findStage(evolutionStageId("platform-signal-owl", level)).monster;
      const base = await loadMixedQuizPack(monster.quizPackId);
      const before = structuredClone(base);
      const pack = webBattleQuizPack(base);
      expect(validateQuizPack(pack)).toEqual([]);
      expect(pack.descriptor.version).toBe(2);
      expect(pack.descriptor.id).toContain(".web-learning.v2");
      expect(pack.questions).toHaveLength(10);
      for (const question of pack.questions) {
        expect(question.tags).toContain(`task:${tasks[level - 1]}`);
        expect(question.tags.some(t => t.startsWith("reference:https://"))).toBe(true);
        expect(question.explanation?.ko.length).toBeGreaterThan(15);
        expect(question.explanation?.en.length).toBeGreaterThan(15);
        ko.add(question.prompt.ko); en.add(question.prompt.en); keys.add(exposureKey(question));
        expect(base.questions.some(q => q.id === question.id)).toBe(false);
      }
      expect(base).toEqual(before);
      const display = webLearningMonster(monster);
      expect(display.briefing).toEqual(SIGNAL_LIGHTHOUSE_LESSONS[level - 1].goal);
      expect(display.id).toBe(monster.id);
      expect(display.quizPackId).toBe(monster.quizPackId);
      const card = { ...monster, capturedAt: "2026-12-18T00:00:00Z" };
      const bytes = JSON.stringify(card);
      expect(webLearningCard(card).description).toEqual(display.description);
      expect(JSON.stringify(card)).toBe(bytes);
    }
    expect([ko.size, en.size, keys.size]).toEqual([50, 50, 50]);
    expect(new Set(SIGNAL_LIGHTHOUSE_LESSONS.map(l => l.goal.en)).size).toBe(5);
  });

  it("audits every topic and identifies remaining nested pools without declaring semantic quality", async () => {
    const report = await auditQuizProgression();
    expect(report.stageCount).toBe(451);
    expect(report.topicCount).toBeGreaterThan(25);
    expect(report.topics.every(t => t.stages.every(s => s.duplicateExposureKeys === 0))).toBe(true);
    expect(report.secondary).toEqual({ adjacentPairs: 100, previousPoolFullyReused: 92 });
    const topic = report.topics.find(t => t.topic === "promotion:platform-engineer:platform-signal-owl")!;
    expect(topic.stages.every(s => s.questions === 10 && s.explained === 10)).toBe(true);
    expect(topic.stages.slice(1).every(s => s.repeatedFromPreviousEn === 0 && s.repeatedFromPreviousKo === 0)).toBe(true);
  });

  it("links signal, correlation and unit questions to the relevant official reference", async () => {
    const monster = findStage(evolutionStageId("platform-signal-owl", 1)).monster;
    const pack = webBattleQuizPack(await loadMixedQuizPack(monster.quizPackId));
    const reference = (scenario: string) => pack.questions.find(q => q.tags.includes(
      `scenario:signal-lighthouse.v1:${scenario}`))!.tags.find(t => t.startsWith("reference:"));
    for (const scenario of ["l1.rate", "l1.event", "l1.complement"]) {
      expect(reference(scenario)).toBe("reference:https://opentelemetry.io/docs/concepts/signals/");
    }
    expect(reference("l1.correlation")).toBe("reference:https://opentelemetry.io/docs/concepts/signals/traces/");
    expect(reference("l1.units")).toBe("reference:https://prometheus.io/docs/practices/naming/");
  });
});

describe("recent-question selection", () => {
  const pool = Array.from({ length: 12 }, (_, i) => choice(i));
  it("preserves the legacy first draw and leaves input content immutable", () => {
    const before = structuredClone(pool);
    expect(drawRecentQuizQuestions(pool, 3, [], () => 0.4))
      .toEqual(drawMixedQuizQuestions(pool, 3, () => 0.4));
    expect(drawRecentQuizQuestions(pool, 3, [["a-different-topic"]], () => 0.4))
      .toEqual(drawMixedQuizQuestions(pool, 3, () => 0.4));
    expect(pool).toEqual(before);
  });

  it("avoids two recent rounds when enough eligible questions exist", () => {
    const first = drawRecentQuizQuestions(pool, 3, [], () => 0.4).map(quizExposureKey);
    const second = drawRecentQuizQuestions(pool, 3, [first], () => 0.4).map(quizExposureKey);
    const third = drawRecentQuizQuestions(pool, 3, [first, second], () => 0.4).map(quizExposureKey);
    expect(second.every(key => !first.includes(key))).toBe(true);
    expect(third.every(key => ![...first, ...second].includes(key))).toBe(true);
  });

  it("falls back to older exposures finitely and keeps a small round unique", () => {
    const small = pool.slice(0, 3);
    const keys = small.map(quizExposureKey);
    const draw = drawRecentQuizQuestions(small, 3, [[keys[0]], [keys[1], keys[2]]], () => 0.4);
    expect(draw.map(quizExposureKey)[0]).toBe(keys[0]);
    expect(new Set(draw.map(quizExposureKey)).size).toBe(3);
    expect(drawRecentQuizQuestions([], 10, [keys])).toEqual([]);
    expect(drawRecentQuizQuestions(small, 0, [keys])).toEqual([]);
  });

  it("retains mandatory checks even if recently shown, without relaxing their grading", () => {
    const required = { ...choice(20), required: true };
    const draw = drawRecentQuizQuestions([required, ...pool], 3, [[quizExposureKey(required)]], () => 0.4);
    expect(draw.some(q => q.required)).toBe(true);
    expect(draw.filter(q => q.required)).toHaveLength(1);
  });

  it("keeps short-answer coverage early while avoiding recent choice and text prompts", () => {
    const texts: QuizQuestion[] = [0, 1, 2].map(i => ({
      type: "freeText", prompt: { ko: `단답 ${i}`, en: `Text ${i}` }, acceptedAnswers: ["ok"],
      normalization: "trim-collapse-case", hints: [], explanation: { ko: "설명", en: "Explanation" },
    }));
    const mixed = [...pool, ...texts];
    const first = drawRecentQuizQuestions(mixed, 3, [], () => 0.4).map(quizExposureKey);
    const draw = drawRecentQuizQuestions(mixed, 3, [first], () => 0.4);
    expect(draw[1].type).toBe("freeText");
    expect(draw.every(q => !first.includes(quizExposureKey(q)))).toBe(true);
  });

  it("does not treat a duplicate prompt or a shuffled answer order as new content", () => {
    const duplicate = { ...choice(0), choices: [...choice(0).choices!].reverse(), answerIndex: 3 };
    expect(quizExposureKey(duplicate)).toBe(quizExposureKey(pool[0]));
    expect(drawRecentQuizQuestions([pool[0], duplicate], 2, []).length).toBe(1);
  });
});

describe("optional per-slot exposure persistence", () => {
  it("records only shown questions, deduplicates hints and retains just two prior rounds", () => {
    const disk = memory(), history = new QuizExposureHistory(disk);
    history.beginRound();
    expect(disk.getItem(QUIZ_EXPOSURE_KEY)).toBeNull();
    history.shown("shown"); history.shown("shown");
    expect(history.recent()).toEqual([["shown"]]);
    for (const key of ["two", "three", "four"]) { history.beginRound(); history.shown(key); }
    expect(new QuizExposureHistory(disk).recent()).toEqual([["three"], ["four"]]);
    expect(JSON.parse(disk.getItem(QUIZ_EXPOSURE_KEY)!).rounds).toHaveLength(3);
  });

  it.each(["{broken", '{"version":99,"rounds":[]}', '{"version":1,"rounds":[[5]]}'])(
    "preserves damaged or future data while keeping session learning usable: %s", raw => {
      const disk = memory(); disk.setItem(QUIZ_EXPOSURE_KEY, raw);
      const history = new QuizExposureHistory(disk);
      history.beginRound(); history.shown("new");
      expect(history.recent()).toEqual([["new"]]);
      expect(disk.getItem(QUIZ_EXPOSURE_KEY)).toBe(raw);
    },
  );

  it("handles unreadable storage and failed writes without blocking session history", () => {
    const disk = memory();
    vi.spyOn(disk, "getItem").mockImplementation(() => { throw Error("denied"); });
    const write = vi.spyOn(disk, "setItem");
    const unreadable = new QuizExposureHistory(disk);
    unreadable.beginRound(); unreadable.shown("a");
    expect(write).not.toHaveBeenCalled();
    const failed = new QuizExposureHistory({ getItem: () => null, setItem: () => { throw Error("quota"); } });
    failed.beginRound(); failed.shown("b");
    expect(failed.recent()).toEqual([["b"]]);
  });

  it("keeps three adventures' histories and original save bytes independent", () => {
    const disk = memory(); disk.setItem("codigdex:save:v3", "original");
    for (const id of [1, 2, 3] as const) {
      const history = new QuizExposureHistory(slotStorage(disk, id));
      history.beginRound(); history.shown(`slot-${id}`);
    }
    for (const id of [1, 2, 3] as const) {
      expect(new QuizExposureHistory(slotStorage(disk, id)).recent()).toEqual([[`slot-${id}`]]);
    }
    expect(disk.getItem("codigdex:save:v3")).toBe("original");
  });
});
