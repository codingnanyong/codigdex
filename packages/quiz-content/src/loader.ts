import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { quizPackDescriptor } from "./manifest";
import { createQuizPack } from "./pack";
import type { QuizPack, QuizPackDescriptor } from "./types";
import { evolutionIdentity } from "@codigdex/game-content/domain/secondaryEvolutionIds";
import { PackCache } from "./packCache";

const cache = new PackCache();

async function loadSource(descriptor: QuizPackDescriptor): Promise<readonly QuizQuestion[]> {
  if (descriptor.chapterId.startsWith("mastery:")) {
    const { masterQuizSource } = await import("./sources/master");
    return masterQuizSource(descriptor.stageId);
  }
  if (descriptor.chapterId === "tutorial") {
    const { tutorialQuizSource } = await import("./packs/tutorial");
    return tutorialQuizSource(descriptor.stageId);
  }
  if (descriptor.chapterId === "git") {
    const { gitQuizSource } = await import("./packs/git");
    return gitQuizSource(descriptor.stageId);
  }
  if (descriptor.chapterId === "linux") {
    const { linuxQuizSource } = await import("./packs/linux");
    return linuxQuizSource(descriptor.stageId);
  }
  if (descriptor.chapterId.startsWith("career:")) {
    const { careerQuizSource } = await import("./packs/career");
    return careerQuizSource(descriptor.stageId);
  }
  throw new Error(`No quiz-pack loader for chapter: ${descriptor.chapterId}`);
}

export function loadQuizPack(id: string): Promise<QuizPack> {
  let descriptor: QuizPackDescriptor;
  try { descriptor = quizPackDescriptor(id); }
  catch (error) { return Promise.reject(error); }
  return cache.load(descriptor.id, async () => {
    const careerKey = descriptor.chapterId.startsWith("career:")
      ? `primary-${descriptor.chapterId.slice("career:".length)}` : undefined;
    const regional = descriptor.chapterId.startsWith("open-source:") || evolutionIdentity(descriptor.stageId);
    if (regional || careerKey) {
      const { loadProgressionLesson, hasProgressionTopic } = await import("./sources/progression");
      if (regional || (careerKey && hasProgressionTopic(careerKey))) {
        const lesson = await loadProgressionLesson(descriptor.stageId);
        return {
          ...createQuizPack(descriptor, lesson.questions),
          lesson: { goal: lesson.goal, example: lesson.example, source: lesson.source },
        };
      }
    }
    return createQuizPack(descriptor, await loadSource(descriptor));
  });
}
