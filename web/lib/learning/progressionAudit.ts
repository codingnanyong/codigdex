import { QUIZ_PACK_MANIFEST, loadMixedQuizPack, type PackagedQuizQuestion } from "@codigdex/quiz-content";
import { evolutionIdentity } from "@codigdex/game-content/domain/secondaryEvolutionIds";
import { webBattleQuizPack } from "./secondaryLearning";
import { exposureKey } from "./quizExposure";

const prompts = (questions: readonly PackagedQuizQuestion[], locale: "ko" | "en") =>
  new Set(questions.map(q => q.prompt[locale].normalize("NFC").replace(/\s+/gu, " ").trim()));

/** Prompt equality is a screening metric, never proof of difficulty or learning. */
export async function auditQuizProgression() {
  const topics = new Map<string, {
    topic: string;
    stages: Array<{
      stage: string; level: number; questions: number; baseQuestions: number;
      explained: number; freeText: number; tasks: string[];
      duplicateExposureKeys: number;
      repeatedFromPreviousKo: number; repeatedFromPreviousEn: number;
      previousPoolFullyReused: boolean;
    }>;
    previous?: { ko: Set<string>; en: Set<string> };
  }>();
  let secondaryPairs = 0;
  let secondaryFullyReused = 0;
  for (const descriptor of Object.values(QUIZ_PACK_MANIFEST)) {
    const base = await loadMixedQuizPack(descriptor.id);
    const pack = webBattleQuizPack(base);
    const ko = prompts(pack.questions, "ko");
    const en = prompts(pack.questions, "en");
    const topic = topics.get(descriptor.chapterId) ?? { topic: descriptor.chapterId, stages: [] };
    const repeatedKo = [...(topic.previous?.ko ?? [])].filter(p => ko.has(p)).length;
    const repeatedEn = [...(topic.previous?.en ?? [])].filter(p => en.has(p)).length;
    const full = !!topic.previous && topic.previous.ko.size > 0 && repeatedKo === topic.previous.ko.size
      && repeatedEn === topic.previous.en.size;
    if (evolutionIdentity(descriptor.stageId) && topic.previous) {
      secondaryPairs++;
      secondaryFullyReused += Number(full);
    }
    topic.stages.push({
      stage: descriptor.stageId, level: descriptor.difficulty,
      questions: pack.questions.length, baseQuestions: base.questions.length,
      explained: pack.questions.filter(q => q.explanation?.ko && q.explanation.en).length,
      freeText: pack.questions.filter(q => q.type === "freeText").length,
      tasks: [...new Set(pack.questions.flatMap(q => q.tags.filter(t => t.startsWith("task:"))))],
      duplicateExposureKeys: pack.questions.length - new Set(pack.questions.map(exposureKey)).size,
      repeatedFromPreviousKo: repeatedKo, repeatedFromPreviousEn: repeatedEn,
      previousPoolFullyReused: full,
    });
    topic.previous = { ko, en };
    topics.set(descriptor.chapterId, topic);
  }
  return {
    measurement: "Exact normalized prompt equality and metadata coverage; human pedagogical review still required.",
    topicCount: topics.size,
    stageCount: Object.keys(QUIZ_PACK_MANIFEST).length,
    secondary: { adjacentPairs: secondaryPairs, previousPoolFullyReused: secondaryFullyReused },
    topics: [...topics.values()].map(({ topic, stages }) => ({
      topic,
      priority: stages.some(s => s.questions === 0) ? "empty-pool"
        : stages.some(s => s.previousPoolFullyReused) ? "repeated-pool"
        : stages.some(s => s.explained < s.questions) ? "explanation-review" : "pedagogical-review",
      stages,
    })),
  };
}
