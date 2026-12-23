import { describe, expect, it } from "vitest";
import { buildDexEntries } from "@/lib/phaser/dex/entry";
import { EMPTY_DEX_FILTERS, dexBrowseOptions, filterDexEntries } from "@/lib/phaser/dex/browse";
import { encounterTools } from "@codigdex/game-content/domain/openSourceEncounters";

const all = buildDexEntries([]);
const first = all.find(entry => entry.monster)!;
const card = { ...first.monster!, capturedAt: "2026-12-23T00:00:00Z",
  name: { ko: "고유 검색 이름", en: "Unique searchable name" },
  trait: { ko: "고유개념검증", en: "uniqueconceptmarker" } };
const entries = buildDexEntries([card]);

describe("Codigdex browsing", () => {
  it("searches captured names and concepts in the selected locale without mutating the catalog", () => {
    expect(filterDexEntries(entries, { ...EMPTY_DEX_FILTERS, query: "고유 검색" }, "ko").map(entry => entry.card?.id)).toEqual([card.id]);
    expect(filterDexEntries(entries, { ...EMPTY_DEX_FILTERS, query: " UNIQUECONCEPTMARKER " }, "en").map(entry => entry.card?.id)).toEqual([card.id]);
    expect(filterDexEntries(entries, { ...EMPTY_DEX_FILTERS, query: "not-in-the-catalog" }, "en")).toEqual([]);
    expect(entries).toHaveLength(all.length);
  });

  it("never searches hidden monster names, descriptions or snippets", () => {
    const hidden = { ...first, monster: { ...first.monster!, name: { ko: "비공개고유이름", en: "secretname" },
      description: { ko: "비공개설명", en: "secretdescription" } } };
    expect(filterDexEntries([hidden], { ...EMPTY_DEX_FILTERS, query: "secretname" }, "en")).toEqual([]);
    expect(filterDexEntries([hidden], { ...EMPTY_DEX_FILTERS, query: hidden.dexNumber }, "en")).toEqual([hidden]);
  });

  it("combines collection, region and career filters and exposes empty/reset results", () => {
    expect(filterDexEntries(entries, { ...EMPTY_DEX_FILTERS, collection: "captured" }, "ko")).toHaveLength(1);
    expect(filterDexEntries(entries, { ...EMPTY_DEX_FILTERS, collection: "missing" }, "ko")).toHaveLength(entries.length - 1);
    const options = dexBrowseOptions(entries, "en");
    expect(options.careers.some(career => career.id === "frontend")).toBe(true);
    expect(options.careers.some(career => career.id === "fullstack-engineer")).toBe(true);
    expect(filterDexEntries(entries, { ...EMPTY_DEX_FILTERS, career: "junior", region: "tutorial", collection: "captured" }, "en")).toHaveLength(1);
    expect(filterDexEntries(entries, { ...EMPTY_DEX_FILTERS, career: "frontend", region: "tutorial" }, "en")).toEqual([]);
    expect(filterDexEntries(entries, EMPTY_DEX_FILTERS, "en")).toEqual(entries);
  });

  it("keeps career-related open-source entries discoverable by their public career metadata", () => {
    const tool = encounterTools("frontend")[0];
    const related = all.find(entry => entry.monster?.id.startsWith(`open-source:${tool.id}:`))!;
    expect(related).toBeDefined();
    expect(filterDexEntries([related], { ...EMPTY_DEX_FILTERS, career: "frontend" }, "ko")).toEqual([related]);
  });
});
