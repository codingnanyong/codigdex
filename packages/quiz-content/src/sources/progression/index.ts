import { evolutionIdentity } from "@codigdex/game-content/domain/secondaryEvolutionIds";
import { openSourceIdentity } from "@codigdex/game-content/domain/openSourceEvolutionIds";
import { findStage } from "@codigdex/game-content/domain/chapters";
import { adaptTopic } from "./adapt";
import { unpackTopic } from "./unpack";
import { TOPIC_LOADERS } from "./registry";
import { LEARNING_TASKS, type LearningLesson } from "./types";

export type { LearningLesson, LearningQuestion } from "./types";

const topics = new Map<string, Promise<readonly LearningLesson[]>>();

export async function loadProgressionLesson(stageId: string): Promise<LearningLesson> {
  const secondary = evolutionIdentity(stageId);
  const openSource = openSourceIdentity(stageId);
  const master = /^mastery:([a-z-]+):([1-5])$/.exec(stageId);
  const primary = !secondary && !openSource && !master ? findStage(stageId) : undefined;
  const primaryKey = primary?.chapter.id.startsWith("career:")
    ? `primary-${primary.chapter.id.slice("career:".length)}` : undefined;
  const key = secondary?.coreId ?? (openSource ? `oss-${openSource.toolId}`
    : master ? `master-${master[1]}` : primaryKey);
  const level = secondary?.level ?? openSource?.level
    ?? (master ? Number(master[2]) : primary ? primary.index + 1 : undefined);
  if (!key || !level) throw new Error(`Not a progressive learning stage: ${stageId}`);

  const lesson = (await loadTopicLessons(key))[level - 1];
  if (!lesson) throw new Error(`Missing progression level: ${stageId}`);
  return lesson;
}

export function hasProgressionTopic(key: string): boolean {
  return Object.prototype.hasOwnProperty.call(TOPIC_LOADERS, key);
}

export async function loadPrimaryCareerPools(technologyId: string) {
  const key = `primary-${technologyId}`;
  if (!hasProgressionTopic(key)) return undefined;
  return (await loadTopicLessons(key)).map(lesson => lesson.questions);
}

async function loadTopicLessons(key: string): Promise<readonly LearningLesson[]> {
  let pending = topics.get(key);
  if (!pending) {
    pending = (async () => {
      if (key === "platform-release-ferry") {
        const lessons = (await import("./releaseHarbor")).RELEASE_HARBOR_LESSONS;
        return lessons.map((lesson, level) => ({
          ...lesson,
          questions: lesson.questions.map((question, index) => {
            if (question.type === "freeText") return question;
            const shift = index % question.choices.length;
            return {
              ...question,
              choices: [...question.choices.slice(shift), ...question.choices.slice(0, shift)],
              answerIndex: (question.answerIndex - shift + question.choices.length) % question.choices.length,
              task: LEARNING_TASKS[level],
              reference: lesson.source,
            };
          }),
        }));
      }
      if (key === "platform-signal-owl") {
        return (await import("./signalLighthouse")).SIGNAL_LIGHTHOUSE_LESSONS;
      }
      const load = TOPIC_LOADERS[key];
      if (!load) throw new Error(`Missing progression topic: ${key}`);
      const lessons = adaptTopic(key, unpackTopic((await load()).default));
      return key.startsWith("master-") ? lessons.map(lesson => ({
        ...lesson,
        questions: lesson.questions.map(question => ({ ...question, task: "integrate" as const })),
      })) : lessons;
    })();
    topics.set(key, pending);
    while (topics.size > 12) topics.delete(topics.keys().next().value!);
    // Failed chunks must be retryable; never remove a newer request.
    void pending.catch(() => {
      if (topics.get(key) === pending) topics.delete(key);
    });
  }
  return pending;
}
