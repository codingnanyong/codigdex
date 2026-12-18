import { QUIZ_PACK_MANIFEST, loadMixedQuizPack } from "@codigdex/quiz-content";
import { webBattleQuizPack } from "./secondaryLearning";
import { exposureKey } from "./quizExposure";
import { normalizedCopy, overlap, promptSet, quizScope, quizSeries } from "./quizAuditMetrics";
import { similarQuizCandidates } from "./quizSimilarity";
import type { PackagedQuizQuestion } from "@codigdex/quiz-content";

interface StageAudit {
  stage: string;
  lookupId: string;
  contentId: string;
  contentVersion: number;
  questionIds: string[];
  level: number;
  questions: number;
  baseQuestions: number;
  explained: number;
  freeText: number;
  tasks: string[];
  references: string[];
  duplicateExposureKeys: number;
  repeatedFromPreviousKo: number;
  repeatedFromPreviousEn: number;
  repeatedFromEarlierKo: number;
  repeatedFromEarlierEn: number;
  previousPoolFullyReused: boolean;
}

interface TopicAudit {
  topic: string;
  scope: ReturnType<typeof quizScope>;
  stages: StageAudit[];
  previous: { ko: Set<string>; en: Set<string> };
  earlier: { ko: Set<string>; en: Set<string> };
  questions: { level: number; question: PackagedQuizQuestion }[];
}

/** Prompt equality is a screening metric, never proof of difficulty or learning. */
export async function auditQuizProgression() {
  const topics = new Map<string, TopicAudit>();
  const allPrompts = new Map<string, { locale: string; prompt: string; questions: string[] }>();
  let secondaryPairs = 0;
  let secondaryFullyReused = 0;
  for (const descriptor of Object.values(QUIZ_PACK_MANIFEST)) {
    const base = await loadMixedQuizPack(descriptor.id);
    const pack = webBattleQuizPack(base);
    for (const question of pack.questions) {
      for (const locale of ["ko", "en"] as const) {
        const prompt = normalizedCopy(question.prompt[locale]);
        const key = JSON.stringify([locale, prompt]);
        const entry = allPrompts.get(key) ?? { locale, prompt, questions: [] };
        entry.questions.push(question.id);
        allPrompts.set(key, entry);
      }
    }
    const ko = promptSet(pack.questions, "ko");
    const en = promptSet(pack.questions, "en");
    const series = quizSeries(descriptor);
    const topic: TopicAudit = topics.get(series) ?? {
      topic: series, scope: quizScope(descriptor), stages: [],
      previous: { ko: new Set(), en: new Set() },
      earlier: { ko: new Set(), en: new Set() },
      questions: [],
    };
    const repeatedKo = overlap(topic.previous.ko, ko);
    const repeatedEn = overlap(topic.previous.en, en);
    const full = topic.previous.ko.size > 0 && repeatedKo === topic.previous.ko.size
      && repeatedEn === topic.previous.en.size;
    if (topic.scope === "secondary" && topic.stages.length) {
      secondaryPairs++;
      secondaryFullyReused += Number(full);
    }
    topic.stages.push({
      stage: descriptor.stageId, level: descriptor.difficulty,
      lookupId: descriptor.id, contentId: pack.descriptor.id,
      contentVersion: pack.descriptor.version,
      questionIds: pack.questions.map(question => question.id),
      questions: pack.questions.length, baseQuestions: base.questions.length,
      explained: pack.questions.filter(q => q.explanation?.ko && q.explanation.en).length,
      freeText: pack.questions.filter(q => q.type === "freeText").length,
      tasks: [...new Set(pack.questions.flatMap(q => q.tags.filter(t => t.startsWith("task:"))))],
      references: [...new Set(pack.questions.flatMap(q => q.tags.filter(t => t.startsWith("reference:"))))],
      duplicateExposureKeys: pack.questions.length - new Set(pack.questions.map(exposureKey)).size,
      repeatedFromPreviousKo: repeatedKo, repeatedFromPreviousEn: repeatedEn,
      repeatedFromEarlierKo: overlap(topic.earlier.ko, ko),
      repeatedFromEarlierEn: overlap(topic.earlier.en, en),
      previousPoolFullyReused: full,
    });
    topic.previous = { ko, en };
    topic.questions.push(...pack.questions.map(question => ({
      level: descriptor.difficulty, question,
    })));
    for (const prompt of ko) topic.earlier.ko.add(prompt);
    for (const prompt of en) topic.earlier.en.add(prompt);
    topics.set(series, topic);
  }
  return {
    measurement: "Bilingual exact repeats, metadata coverage, and lexical near-copy candidates. "
      + "Candidate scores do not establish semantic duplication or cognitive difficulty; pedagogical review is required.",
    topicCount: topics.size,
    chapterCount: new Set(Object.values(QUIZ_PACK_MANIFEST).map(pack => pack.chapterId)).size,
    stageCount: Object.keys(QUIZ_PACK_MANIFEST).length,
    exactRepeatedPrompts: [...allPrompts.values()].filter(entry => entry.questions.length > 1),
    secondary: { adjacentPairs: secondaryPairs, previousPoolFullyReused: secondaryFullyReused },
    coverage: Object.fromEntries(["primary", "secondary", "tertiary", "open-source", "common"].map(scope => {
      const series = [...topics.values()].filter(topic => topic.scope === scope);
      return [scope, { regions: series.length, stages: series.reduce((sum, topic) => sum + topic.stages.length, 0) }];
    })),
    topics: [...topics.values()].map(({ topic, scope, stages, questions }) => ({
      topic, scope,
      candidateNearRepeats: similarQuizCandidates(questions),
      priority: stages.some(s => s.questions === 0) ? "empty-pool"
        : stages.some(s => s.repeatedFromEarlierKo || s.repeatedFromEarlierEn) ? "repeated-pool"
        : stages.some(s => s.explained < s.questions) ? "explanation-review" : "pedagogical-review",
      stages,
    })),
  };
}
