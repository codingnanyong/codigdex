import { ALL_CHAPTERS } from "@codigdex/game-content/domain/chapters";
import { CAREER_POOL_SIZE, hasCareerQuizSource } from "./sources/career";
import type { QuizDifficulty, QuizPackDescriptor } from "./types";
import { evolutionIdentity } from "@codigdex/game-content/domain/secondaryEvolutionIds";

/** Pools that predate the package split all carry twenty questions. */
const LEGACY_POOL_SIZE = 20;

function questionCountFor(chapterId: string, inlinePoolSize: number | undefined): number {
  if (chapterId.startsWith("mastery:")) return 13;
  if (chapterId.startsWith("open-source:")) return 10;
  if (inlinePoolSize !== undefined) return inlinePoolSize;
  if (chapterId.startsWith("career:")) {
    // Hand-authored career pools are level-specific and smaller than the legacy
    // ones; the generated fallback still produces twenty.
    return hasCareerQuizSource(chapterId.slice("career:".length))
      ? CAREER_POOL_SIZE
      : LEGACY_POOL_SIZE;
  }
  return LEGACY_POOL_SIZE;
}

const entries = ALL_CHAPTERS.flatMap((chapter) =>
  chapter.stages.map(
    (monster): readonly [string, QuizPackDescriptor] => {
      const identity = evolutionIdentity(monster.id);
      const progression = !!identity || chapter.id.startsWith("open-source:")
        || chapter.id.startsWith("mastery:") || chapter.id.startsWith("career:");
      const revised = progression
        || ((chapter.id === "git" || chapter.id === "linux") && monster.level >= 2);
      return [monster.quizPackId, {
        id: revised ? monster.quizPackId.replace(/\.v1$/, ".progression.v2") : monster.quizPackId,
        version: revised ? 2 : 1,
        chapterId: chapter.id,
        stageId: monster.id,
        difficulty: Math.min(5, Math.max(1, monster.level)) as QuizDifficulty,
        // Menus inspect counts without loading a single question.
        questionCount: identity?.coreId === "platform-release-ferry"
          ? [8, 8, 8, 9, 10][identity.level - 1]
          : chapter.id.startsWith("mastery:") ? 13
          : progression ? 10 : questionCountFor(chapter.id, monster.quizPool?.length),
      }];
    }
  )
);

export const QUIZ_PACK_MANIFEST: Readonly<Record<string, QuizPackDescriptor>> =
  Object.freeze(Object.fromEntries(entries));

// Old monster/save lookup IDs stay valid while review records see the new revision.
const byContentId = new Map(entries.map(([, descriptor]) => [descriptor.id, descriptor]));

export function quizPackDescriptor(id: string): QuizPackDescriptor {
  const descriptor = QUIZ_PACK_MANIFEST[id] ?? byContentId.get(id);
  if (!descriptor) throw new Error(`Unknown quiz pack: ${id}`);
  return descriptor;
}
