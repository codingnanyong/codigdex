import { execFileSync } from "node:child_process";
import os from "node:os";
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { expect, test, type Page } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { GIT_CHAPTER } from "@codigdex/game-content/domain/chapters/git";
import { gameViewport } from "../lib/phaser/gameViewport";
import { bootGame, clickGame, continueGame, openGameMenu, readSave, scene } from "../test-support/game";
import { BASELINE_FRAMES_PER_SAMPLE, BASELINE_MEASURED_ROUNDS, BASELINE_SAMPLE_COUNT, BASELINE_STABILIZE_MS,
  BASELINE_VIEWPORTS, BASELINE_LOCALES, BASELINE_SCREENS, BASELINE_WARMUP_ROUNDS, baselineSpecTitle } from "../../scripts/qa/canvas/canvas-baseline-plan.mjs";

async function sample(page: Page) {
  return page.evaluate(async (framesPerSample) => {
    // Observe consecutive foreground rAF intervals after scene stabilization.
    // This is browser frame cadence, not isolated GPU/CPU render duration.
    const frames: number[] = [];
    await new Promise<void>(resolve => {
      let previous: number | undefined;
      const next = (now: number) => {
        if (previous !== undefined) frames.push(now - previous);
        previous = now;
        if (frames.length === framesPerSample) resolve();
        else requestAnimationFrame(next);
      };
      requestAnimationFrame(next);
    });
    const canvas = document.querySelector<HTMLCanvasElement>(".pixel-canvas canvas")!;
    canvas.dispatchEvent(new Event("codigdex-qa-snapshot"));
    if (!canvas.dataset.qaSnapshot) throw new Error("Local QA diagnostics are required");
    const memory = (performance as Performance & { memory?: {
      usedJSHeapSize: number; totalJSHeapSize: number; jsHeapSizeLimit: number;
    } }).memory;
    return {
      at: new Date().toISOString(),
      visibility: document.visibilityState,
      frameIntervalsMs: frames,
      // Unsupported values remain null; Firefox exposes no performance.memory.
      jsHeap: memory ? { used: memory.usedJSHeapSize, total: memory.totalJSHeapSize, limit: memory.jsHeapSizeLimit } : null,
      domNodes: document.querySelectorAll("*").length,
      runtime: JSON.parse(canvas.dataset.qaSnapshot),
    };
  }, BASELINE_FRAMES_PER_SAMPLE);
}

async function stabilize(page: Page) {
  await page.waitForTimeout(BASELINE_STABILIZE_MS);
}

async function visiblePixel(page: Page, x: number, y: number, rgb: number[]) {
  const bounds = (await page.locator(".pixel-canvas canvas").boundingBox())!;
  const view = gameViewport(bounds.width, bounds.height);
  const pixel = await sharp(await page.screenshot()).extract({
    left: Math.round(bounds.x + view.x + x * view.zoom),
    top: Math.round(bounds.y + view.y + y * view.zoom), width: 1, height: 1,
  }).removeAlpha().raw().toBuffer();
  expect([...pixel], `Composited pixel at authored (${x}, ${y})`).toEqual(rgb);
}

for (const locale of BASELINE_LOCALES) for (const viewport of BASELINE_VIEWPORTS) {
  test(baselineSpecTitle(viewport, locale), async ({ page, browser }, testInfo) => {
    await page.setViewportSize(viewport);
    const errors: string[] = [], failedAssets: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("response", response => {
      if (new URL(response.url()).pathname.startsWith("/assets/") && response.status() >= 400) failedAssets.push(response.url());
    });
    const save = createEmptySave(locale);
    save.ui.tutorialOnboardingSeen = true;
    save.progress.captures.push({ id: "infinite-loop-slime", capturedAt: "2026-11-30T00:00:00.000Z" });
    save.ui.checkpointId = GIT_CHAPTER.stages[0].id;
    const folder = path.join(fileURLToPath(new URL("../../qa-results/canvas-baseline/", import.meta.url)), `${testInfo.project.name}-${viewport.width}x${viewport.height}-${locale}`);
    await mkdir(folder, { recursive: true });
    const observations: { round: number; screen: string; sample: Awaited<ReturnType<typeof sample>> }[] = [];
    const report = {
      issue: "COD-496", sourceCommit: execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim(),
      startedAt: new Date().toISOString(), browser: testInfo.project.name, browserVersion: browser.version(),
      mode: "headless", viewport, locale, node: process.version,
      host: { os: os.type(), release: os.release(), arch: os.arch(), cpu: os.cpus()[0]?.model, logicalCpus: os.cpus().length, memoryBytes: os.totalmem() },
      method: `${BASELINE_WARMUP_ROUNDS} warm-up map/battle/dex bundle(s), then ${BASELINE_MEASURED_ROUNDS} identical measured bundles. Each sample follows ${BASELINE_STABILIZE_MS}ms stabilization and contains ${BASELINE_FRAMES_PER_SAMPLE} raw requestAnimationFrame intervals. Same page/context; no forced GC; dev QA server; one worker. Screenshots follow samples in rounds 0 and ${BASELINE_SAMPLE_COUNT - 1}.`,
      limits: "One host/sample per combination; no general performance guarantee. rAF cadence includes scheduling and browser work, not isolated render time. performance.memory is Chromium-only, approximate and not process/RSS memory; unavailable values are null. No forced GC. Runtime counters cover Phaser textures, base caches, canvas pool and listeners, not browser image/audio decoder memory. Measurement instrumentation and dev server add overhead.",
      observations, errors, failedAssets,
    };
    try {
      await bootGame(page, save);
      await scene(page, "world-map");
      const initialProgress = (await readSave(page)).progress;
      const record = async (round: number, screen: string) => {
        await stabilize(page);
        const measured = await sample(page);
        expect(measured.visibility).toBe("visible");
        expect(measured.runtime.renderer).toBe(1); // Phaser.CANVAS
        observations.push({ round, screen, sample: measured });
        if (round === 0 || round === BASELINE_SAMPLE_COUNT - 1) await page.screenshot({ path: path.join(folder, `${round}-${screen}.png`) });
      };
      for (let round = 0; round < BASELINE_SAMPLE_COUNT; round++) {
        await scene(page, "world-map");
        await record(round, "map");
        await clickGame(page, 145, 332);
        await clickGame(page, 872, 516);
        await scene(page, "code-battle");
        const controls = page.locator(".battle-controls");
        await expect(controls).toHaveAttribute("data-battle-status", "active");
        await expect(controls.locator(".battle-prompt")).not.toBeEmpty();
        await record(round, "battle");
        await visiblePixel(page, 330, 85, [241, 228, 203]);
        // Exercise the HTML answer input while the Canvas HUD remains visible.
        const text = controls.getByRole("textbox");
        if (await text.count()) {
          await text.fill("baseline-wrong-answer");
          await controls.getByRole("button", { name: /^(SUBMIT|제출)$/ }).click();
        } else await controls.locator(".battle-choices button").first().click();
        await expect(controls.locator(".battle-feedback")).not.toBeEmpty();
        await visiblePixel(page, 330, 85, [241, 228, 203]);
        await openGameMenu(page);
        await page.getByRole("button", { name: locale === "ko" ? "홈으로" : "HOME", exact: true }).click();
        await continueGame(page);
        await scene(page, "world-map");
        await clickGame(page, 890, 26);
        await scene(page, "codigdex");
        await record(round, "dex");
        await visiblePixel(page, 100, 270, [163, 52, 34]);
        await clickGame(page, 546, 458);
        await scene(page, "world-map");
      }
      expect((await readSave(page)).progress).toEqual(initialProgress);
      // Compare each screen after warm-up to the same screen after all ten bundles.
      // Retain every intermediate sample so step changes can be distinguished from growth.
      for (const screen of BASELINE_SCREENS) {
        const samples = observations.filter(item => item.screen === screen);
        const baseline = samples[BASELINE_WARMUP_ROUNDS].sample.runtime, final = samples.at(-1)!.sample.runtime;
        expect(final.stableTextureKeys, `${screen}: named textures after warm-up`).toEqual(baseline.stableTextureKeys);
        expect(final.dynamicTextures, `${screen}: generated textures after warm-up`).toBe(baseline.dynamicTextures);
        expect(final.caches, `${screen}: base caches after warm-up`).toEqual(baseline.caches);
        expect(final.canvasPool.used, `${screen}: used canvas pool`).toBe(baseline.canvasPool.used);
        expect(final.gameListeners, `${screen}: game listeners`).toBe(baseline.gameListeners);
        expect(final.scenes, `${screen}: scene objects and listeners`).toEqual(baseline.scenes);
      }
      expect(failedAssets).toEqual([]);
      expect(errors).toEqual([]);
    } finally {
      await writeFile(path.join(folder, "raw.json"), JSON.stringify({ ...report, endedAt: new Date().toISOString() }, null, 2));
      await testInfo.attach("raw-baseline", { path: path.join(folder, "raw.json"), contentType: "application/json" });
    }
  });
}
