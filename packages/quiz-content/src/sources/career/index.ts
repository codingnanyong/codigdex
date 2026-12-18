import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";

/** One career technology's pools, indexed by stage level (LV.1 first). */
export type CareerLevelPools = readonly (readonly QuizQuestion[])[];

/**
 * Every career pool is hand-authored, so each file is loaded on its own rather
 * than pulled in as one bundle. Keys match the technology ids in
 * CAREER_REGION_MONSTERS; CAREER_POOL_SIZE below is what each level holds.
 */
const LEGACY_LOADERS: Readonly<Record<string, () => Promise<{ default: CareerLevelPools }>>> = {
  network: () => import("./network"),
  react: () => import("./react"),
};

/** Questions authored per career stage. Every level pool holds exactly this many. */
export const CAREER_POOL_SIZE = 10;

export const CAREER_TECHNOLOGY_IDS: readonly string[] = [
  "html-css", "javascript", "http-api", "python", "sql", "network", "testing",
  "security-auth", "docker", "cicd", "kubernetes", "cloud-iac", "monitoring", "react",
  "server-framework", "data-pipeline", "orchestration", "statistics", "visualization", "bi-tools",
];

export function hasCareerQuizSource(technologyId: string): boolean {
  return CAREER_TECHNOLOGY_IDS.includes(technologyId);
}

export async function loadCareerLevelPools(technologyId: string): Promise<CareerLevelPools> {
  const { loadPrimaryCareerPools } = await import("../progression");
  const progressive = await loadPrimaryCareerPools(technologyId);
  if (progressive) return progressive;
  const load = LEGACY_LOADERS[technologyId];
  if (!load) throw new Error(`No career quiz source for technology: ${technologyId}`);
  return (await load()).default;
}
