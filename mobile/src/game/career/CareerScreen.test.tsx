/// <reference types="node" />
import React, { type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { gameQAPresets } from "@codigdex/game-content/domain/qaPresets";
import { CHAPTERS } from "@codigdex/game-content/domain/chapters";
import { createEmptySave, type StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import { normalizeGameSave, selectGameCareer, selectSecondaryCareer } from "@codigdex/game-content/domain/gameProgress";
import { CAREER_PATHS } from "@codigdex/game-content/domain/careerPaths";
import { monstersForCareerRegion } from "@codigdex/game-content/domain/careerRegionMonsters";
import { PROMOTION_MISSIONS } from "@codigdex/game-content/domain/promotionChapters";
import { SECONDARY_JOB_OPTIONS, type SecondaryJobId } from "@codigdex/game-content/domain/player/jobs";
import { CareerScreen } from "./CareerScreen";
import { secondaryRegionsFor } from "@codigdex/game-content/domain/secondaryExploration";

interface Props { children?: ReactNode; disabled?: boolean; onPress?(): void; style?: unknown; testID?: string }
const music = vi.hoisted(() => vi.fn());
vi.mock("../../audio/MusicContext", () => ({ useRegionMusic: music }));
const state = vi.hoisted(() => ({ save: undefined as unknown as StoredGameStateV3, controls: [] as Props[], selected: [] as string[] }));
vi.mock("../../state/SaveProvider", () => ({ useSave: () => ({ save: state.save, locale: state.save.ui.locale ?? "en", selectJob: (id: string) => state.selected.push(id) }) }));
vi.mock("../../ui/Screen", () => ({ Screen: ({ children }: Props) => <main>{children}</main> }));
vi.mock("../../ui/PixelScene", () => ({ PixelScene: () => <div /> }));
vi.mock("../../assets", () => ({ mobileAssetSource: (key: string) => key }));
vi.mock("react-native", () => ({
  Image: () => <span />,
  StyleSheet: { create: (styles: unknown) => styles },
  View: ({ children }: Props) => <div>{children}</div>,
  Text: ({ children }: Props) => <p>{children}</p>,
  Pressable: (props: Props) => { state.controls.push(props); return <button disabled={props.disabled}>{props.children}</button>; },
}));
beforeEach(() => { state.save = createEmptySave("en"); state.controls = []; state.selected = []; music.mockClear(); });
const render = () => renderToStaticMarkup(<CareerScreen onBack={() => {}} onBattle={() => {}} />);

describe("native career route", () => {
  it("keeps an earned secondary atlas from overriding the selected primary region's music", () => {
    state.save = selectSecondaryCareer(platformSave("platform-engineer"), "platform-engineer");
    renderToStaticMarkup(<CareerScreen selectedRegionId="sql" onBack={() => {}} onBattle={() => {}} />);
    expect(music).toHaveBeenCalledWith("career:backend:sql", 10);
    expect(music).toHaveBeenCalledWith(undefined, 15);
    expect(music).not.toHaveBeenCalledWith("hub:career", 15);
  });
  it("keeps primary careers locked until common-path completion", () => {
    expect(render()).toContain("Complete Tutorial");
    expect(state.controls.filter(({ testID, disabled }) => testID?.startsWith("career-select-") && disabled)).toHaveLength(5);
    expect(state.controls.filter(({ testID, disabled }) => testID?.startsWith("promotion-select-") && disabled)).toHaveLength(10);
  });
  it("renders all checkpoints in the selected released region and preserves path binding", () => {
    state.save.progress.captures = CHAPTERS.flatMap(({ stages }) => stages.map(({ id }) => ({ id, capturedAt: "2026-10-23T00:00:00.000Z" })));
    state.save = selectGameCareer(state.save, "frontend");
    const html = render();
    expect(html).toContain("HTML/CSS");
    expect(html).toContain("Lv.1");
    expect(html).toContain("Lv.5");
    expect(html).toContain("Finish the current path");
    expect(html).not.toContain("Fullstack Engineer");
  });

  it("restores the region chosen before opening notes and passes only its relevant tools", () => {
    state.save = platformSave("platform-engineer");
    state.save.progress.captures.push({ id: "open-source:postgresql", capturedAt: "2026-10-28T00:00:00.000Z" });
    const opened: string[][] = [];
    renderToStaticMarkup(<CareerScreen selectedRegionId="sql" onOpenSources={(ids = []) => opened.push([...ids])} onBack={() => {}} onBattle={() => {}} />);
    expect(state.controls.some(({ testID }) => testID === "career-checkpoint-query-mole")).toBe(true);
    state.controls.find(({ testID }) => testID === "career-region-open-source")!.onPress!();
    expect(opened[0]).toContain("postgresql");
    expect(opened[0]).not.toContain("airflow");
  });

  it("locks unfinished primary studies until the equipped secondary is complete", () => {
    state.save = selectSecondaryCareer(platformSave("fullstack-engineer"), "fullstack-engineer");
    const selected = state.save;
    expect(selectGameCareer(selected, "devops")).toBe(selected);
    const html = render();
    expect(html).toContain("Fullstack Engineer");
    expect(html).toContain("CURRENT CAREER");
    expect(state.controls.find(({ testID }) => testID === "career-select-devops")?.disabled).toBe(true);
    expect(state.controls.find(({ testID }) => testID === "career-select-backend")?.disabled).toBe(false);
    expect(state.controls.some(({ testID }) => testID?.startsWith("career-checkpoint-"))).toBe(true);
    expect(state.controls.some(({ testID }) => testID?.startsWith("secondary-region-"))).toBe(true);
    expect(html).toContain("Finish the current tier-two path");
    state.save.progress.captures.push(...PROMOTION_MISSIONS["fullstack-engineer"].chapter.stages.map(({ id }) => ({ id, capturedAt: "2026-10-28T00:00:00.000Z" })));
    const guardiansOnly = normalizeGameSave(state.save);
    expect(selectGameCareer(guardiansOnly, "devops")).toBe(guardiansOnly);
    state.save = gameQAPresets("en").find(({ id }) => id === "promotion:fullstack-engineer")!.save;
    state.save.progress.captures.push(...PROMOTION_MISSIONS["fullstack-engineer"].chapter.stages.map(({ id }) => ({ id, capturedAt: "2026-11-02T00:00:00.000Z" })));
    state.save = selectGameCareer(normalizeGameSave(state.save), "devops");
    state.controls = [];
    render();
    expect(state.save.player.secondaryJobId).toBe("fullstack-engineer");
    expect(state.controls.find(({ testID }) => testID === "career-select-devops")?.disabled).toBe(false);
  });

  it.each(SECONDARY_JOB_OPTIONS)("keeps alternate unfinished secondaries locked while $id is in progress", (job) => {
    const seed = platformSave(job.id);
    seed.progress.captures = [...new Set([...seed.progress.captures.map(({ id }) => id), ...Object.values(CAREER_PATHS).flatMap(path => path.completionCaptureIds)])].map(id => ({ id, capturedAt: "2026-11-02T00:00:00.000Z" }));
    state.save = selectSecondaryCareer(seed, job.id);
    render();
    for (const other of SECONDARY_JOB_OPTIONS) {
      expect(state.controls.find(({ testID }) => testID === `promotion-select-${other.id}`)?.disabled).toBe(other.id !== job.id);
    }
  });

  it.each(SECONDARY_JOB_OPTIONS)("offers $id after both required primary paths are mastered", (job) => {
    state.save = platformSave(job.id);
    expect(render()).toContain("VIEW PROMOTION MISSION");
    expect(state.controls.some(({ testID }) => testID === `promotion-select-${job.id}`)).toBe(true);
  });

  it.each(SECONDARY_JOB_OPTIONS)("shows $id atlas, one species per region and mastery ending", (job) => {
    state.save = selectSecondaryCareer(platformSave(job.id), job.id);
    const mission = PROMOTION_MISSIONS[job.id];
    const html = render();
    expect(html).toContain(mission.chapter.name.en);
    expect(html).toContain(mission.chapter.npcName.en);
    expect(state.controls.filter(({ testID }) => testID?.startsWith("secondary-region-")).map(({ disabled }) => disabled)).toEqual([false, true, true, true, true]);
    state.controls = [];
    const region = secondaryRegionsFor(job.id)[0];
    const regionHtml = renderToStaticMarkup(<CareerScreen selectedRegionId={region.id} onBack={() => {}} onBattle={() => {}} />);
    expect(regionHtml).toContain("No." + region.chapter.stages[0].dexNumber);
    expect(state.controls.filter(({ testID }) => testID?.startsWith("promotion-checkpoint-")).map(({ disabled }) => disabled)).toEqual([false, true, true, true, true]);
    state.save.progress.captures.push(...secondaryRegionsFor(job.id).flatMap(({ chapter }) => chapter.stages.map(({ id }) => ({ id, capturedAt: "2026-10-27T00:00:00.000Z" }))));
    state.save = normalizeGameSave(state.save);
    expect(render()).toContain("PATH MASTER");
    expect(render()).toContain(mission.story.ending.en.split(".")[0]);
  });
});

function platformSave(jobId: SecondaryJobId) {
  const save = createEmptySave("en");
  const job = SECONDARY_JOB_OPTIONS.find(({ id }) => id === jobId)!;
  const stages = [...CHAPTERS.flatMap(({ stages }) => stages), ...job.requires.map((id) => CAREER_PATHS[id]).flatMap(({ regions }) => regions.flatMap(({ id }) => monstersForCareerRegion(id)))];
  save.progress.captures = [...new Set(stages.map(({ id }) => id))].map((id) => ({ id, capturedAt: "2026-10-27T00:00:00.000Z" }));
  save.player.primaryJobId = job.requires[0];
  return normalizeGameSave(save);
}

it("exports the native career component for inspection when requested", () => {
  const directory = process.env.CODIGDEX_CAREER_PREVIEW_DIR;
  if (!directory) return;
  mkdirSync(directory, { recursive: true });
  for (const locale of ["ko", "en"] as const) {
    state.save = createEmptySave(locale);
    state.save.progress.captures = CHAPTERS.flatMap(({ stages }) => stages.map(({ id }) => ({ id, capturedAt: "2026-10-23T00:00:00.000Z" })));
    state.save = selectGameCareer(state.save, "frontend");
    writeFileSync(join(directory, `career-${locale}.html`), `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;padding:16px;background:#f1e4cb;color:#2a1d14;font:16px/1.5 monospace}main{max-width:700px;margin:auto}button{font:inherit;background:#49301c;color:#f1e4cb;border:2px solid #c9a876;min-height:48px;padding:8px;display:block;width:100%;margin:8px 0}button:disabled{opacity:.5}</style>${render()}`);
  }
});
