import { ALL_CHAPTERS } from "@codigdex/game-content/domain/chapters";
import { CAREER_CATALOG } from "@codigdex/game-content/domain/careerDex";
import { CAREER_PATHS } from "@codigdex/game-content/domain/careerPaths";
import { SOURCE_CAREERS, encounterTools } from "@codigdex/game-content/domain/openSourceEncounters";
import { openSourceIdentity } from "@codigdex/game-content/domain/openSourceEvolutionIds";
import { localize, type Locale } from "@codigdex/game-core/i18n/locale";
import type { DexEntry } from "./entry";

export interface DexFilters {
  query: string;
  career: string;
  region: string;
  collection: "all" | "captured" | "missing";
}

export const EMPTY_DEX_FILTERS: DexFilters = { query: "", career: "", region: "", collection: "all" };
const chapters = new Map(ALL_CHAPTERS.flatMap(chapter => chapter.stages.map(monster => [monster.id, chapter] as const)));
const normalized = (value: string) => value.normalize("NFC").toLocaleLowerCase().replace(/\s+/gu, " ").trim();
const toolCareers = new Map<string, string[]>();
for (const career of SOURCE_CAREERS) {
  for (const tool of encounterTools(career.id)) {
    toolCareers.set(tool.id, [...(toolCareers.get(tool.id) ?? []), career.id]);
  }
}

function careers(entry: DexEntry) {
  if (!entry.monster) return [];
  const source = openSourceIdentity(entry.monster.id);
  if (source) return toolCareers.get(source.toolId) ?? [];
  const chapter = chapters.get(entry.monster.id);
  if (!chapter) return [];
  if (["tutorial", "git", "linux"].includes(chapter.id)) return ["junior"];
  const primary = Object.values(CAREER_PATHS).filter(path => path.completionCaptureIds.includes(entry.monster!.id))
    .map(path => path.jobId as string);
  const advanced = CAREER_CATALOG.filter(career =>
    chapter.id.startsWith(`promotion:${career.id}:`) || chapter.id === `mastery:${career.id}`
  ).map(career => career.id);
  return [...primary, ...advanced];
}

export function dexBrowseOptions(entries: readonly DexEntry[], locale: Locale) {
  const ids = new Set(entries.flatMap(careers));
  const regions = new Map(entries.flatMap(entry => {
    const chapter = entry.monster && chapters.get(entry.monster.id);
    return chapter ? [[chapter.id, localize(chapter.name, locale)] as const] : [];
  }));
  return {
    careers: CAREER_CATALOG.filter(career => ids.has(career.id)).map(career => ({ id: career.id, label: localize(career.name, locale) })),
    regions: [...regions].map(([id, label]) => ({ id, label })),
  };
}

/** Hidden names, concepts, snippets and art never participate in discovery search. */
export function filterDexEntries(entries: readonly DexEntry[], filters: DexFilters, locale: Locale) {
  const tokens = normalized(filters.query).split(" ").filter(Boolean);
  return entries.filter(entry => {
    const chapter = entry.monster && chapters.get(entry.monster.id);
    const roles = careers(entry);
    if (filters.career && !roles.includes(filters.career)) return false;
    if (filters.region && chapter?.id !== filters.region) return false;
    if (filters.collection === "captured" && !entry.card) return false;
    if (filters.collection === "missing" && entry.card) return false;
    const publicText = [entry.dexNumber, chapter ? localize(chapter.name, locale) : "",
      ...CAREER_CATALOG.filter(career => roles.includes(career.id)).map(career => localize(career.name, locale))];
    if (entry.card) publicText.push(...[entry.card.name, entry.card.classification, entry.card.trait,
      entry.card.description, entry.card.snippet].map(copy => localize(copy, locale)));
    const haystack = normalized(publicText.join(" "));
    return tokens.every(token => haystack.includes(token));
  });
}
