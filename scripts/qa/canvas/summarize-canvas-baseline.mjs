import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { baselineMatrix, BASELINE_SCREENS, BASELINE_SAMPLE_COUNT, BASELINE_WARMUP_ROUNDS,
  BASELINE_MEASURED_ROUNDS, BASELINE_FRAMES_PER_SAMPLE } from "./canvas-baseline-plan.mjs";

const specs = suites => (Array.isArray(suites) ? suites : []).flatMap(suite => [...(suite.specs ?? []), ...specs(suite.suites)]);
const percentile = (values, fraction) => {
  const sorted = values.filter(Number.isFinite).toSorted((a, b) => a - b);
  return sorted.length ? Number(sorted[Math.max(0, Math.ceil(sorted.length * fraction) - 1)].toFixed(3)) : null;
};

/** Partial/stale reports remain explicit failures, including runner startup failures. */
export async function summarizeCanvasBaseline(root) {
  const matrix = baselineMatrix(), errors = [], combinations = [];
  let runner;
  try { runner = JSON.parse(await readFile(path.join(root, "playwright.json"), "utf8")); }
  catch (error) {
    const reason = error.code === "ENOENT" ? "No playwright.json was produced. Check the Playwright startup/server error above."
      : `Cannot read playwright.json: ${error.message}`;
    return { allPassed: false, errors: [reason], combinations: matrix.map(({ id }) => ({ id, passed: false, unavailable: reason })) };
  }
  const allSpecs = specs(runner?.suites), stats = runner?.stats ?? {};
  if (runner?.errors?.length) errors.push(`Playwright reported ${runner.errors.length} runner error(s).`);
  if (stats.expected !== matrix.length || stats.unexpected || stats.skipped || stats.flaky) {
    errors.push(`Expected ${matrix.length} passing cases with no skips/retries/failures; received ${JSON.stringify(stats)}.`);
  }
  for (const { id, browser, title } of matrix) {
    const reasons = [];
    const result = allSpecs.filter(spec => spec.title === title)
      .flatMap(spec => spec.tests ?? []).find(test => test.projectName === browser);
    if (!result) reasons.push(`Expected Playwright case not found: ${browser} / ${title}`);
    else if (result.expectedStatus !== "passed" || result.results?.at(-1)?.status !== "passed") reasons.push("Playwright case did not pass.");
    let report;
    try {
      report = JSON.parse(await readFile(path.join(root, id, "raw.json"), "utf8"));
      if (!report || typeof report !== "object" || Array.isArray(report)) throw new Error("Raw report must be an object.");
    }
    catch (error) {
      combinations.push({ id, passed: false, unavailable: error.code ?? error.message });
      continue;
    }
    const screens = BASELINE_SCREENS.map(screen => {
      const observations = (Array.isArray(report.observations) ? report.observations : []).filter(item => item.screen === screen);
      if (observations.length !== BASELINE_SAMPLE_COUNT || !observations.every((item, round) => item.round === round)) {
        reasons.push(`${screen}: expected rounds 0..${BASELINE_SAMPLE_COUNT - 1} exactly once; received ${observations.map(item => item.round).join(",")}.`);
      }
      if (observations.some(item => !Array.isArray(item.sample?.frameIntervalsMs) || item.sample.frameIntervalsMs.length !== BASELINE_FRAMES_PER_SAMPLE
        || !item.sample.frameIntervalsMs.every(frame => Number.isFinite(frame) && frame > 0))) reasons.push(`${screen}: each sample must contain ${BASELINE_FRAMES_PER_SAMPLE} finite positive rAF intervals.`);
      const warmed = observations.filter(item => item.round >= BASELINE_WARMUP_ROUNDS);
      const first = warmed[0]?.sample, last = warmed.at(-1)?.sample;
      const frames = warmed.flatMap(item => Array.isArray(item.sample?.frameIntervalsMs) ? item.sample.frameIntervalsMs : []);
      if (frames.length !== BASELINE_MEASURED_ROUNDS * BASELINE_FRAMES_PER_SAMPLE) reasons.push(`${screen}: incomplete measured frame set.`);
      return {
        screen, samples: observations.length, frameIntervals: frames.length,
        frameMs: { p50: percentile(frames, 0.5), p95: percentile(frames, 0.95), max: frames.length ? Math.max(...frames) : null },
        firstWarmedP95: percentile(first?.frameIntervalsMs ?? [], 0.95), finalP95: percentile(last?.frameIntervalsMs ?? [], 0.95),
        heapBytes: first?.jsHeap && last?.jsHeap ? { firstWarmed: first.jsHeap.used, final: last.jsHeap.used, delta: last.jsHeap.used - first.jsHeap.used } : null,
        textures: [first?.runtime?.textureKeys?.length ?? null, last?.runtime?.textureKeys?.length ?? null],
        canvasPool: [first?.runtime?.canvasPool ?? null, last?.runtime?.canvasPool ?? null],
        gameListeners: [first?.runtime?.gameListeners ?? null, last?.runtime?.gameListeners ?? null],
      };
    });
    if (!(Date.parse(report.startedAt) >= Date.parse(stats.startTime) && Date.parse(report.endedAt) >= Date.parse(report.startedAt)
      && Date.parse(report.endedAt) <= Date.parse(stats.startTime) + stats.duration + 1000)) reasons.push("Raw report is stale or outside this Playwright run.");
    combinations.push({
      id, passed: reasons.length === 0, reasons,
      browserVersion: report.browserVersion, sourceCommit: report.sourceCommit, node: report.node,
      startedAt: report.startedAt, endedAt: report.endedAt, host: report.host, method: report.method, limits: report.limits,
      screens,
    });
  }
  return { allPassed: combinations.every(item => item.passed) && errors.length === 0, errors, combinations };
}

export async function writeCanvasBaselineSummary(root) {
  const summary = await summarizeCanvasBaseline(root);
  await mkdir(root, { recursive: true });
  await writeFile(path.join(root, "summary.json"), JSON.stringify(summary, null, 2));
  return summary;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL("../../../qa-results/canvas-baseline/", import.meta.url));
  try {
    const summary = await writeCanvasBaselineSummary(root);
    console.log(`Canvas baseline: ${summary.combinations.filter(item => item.passed).length}/${summary.combinations.length} combinations passed. Report: ${path.join(root, "summary.json")}`);
    for (const error of summary.errors) console.error(error);
    for (const item of summary.combinations.filter(item => !item.passed)) console.error(`${item.id}: ${item.unavailable ?? item.reasons.join("; ")}`);
    if (!summary.allPassed) process.exitCode = 1;
  } catch (error) { console.error(`Cannot write Canvas baseline summary: ${error.message}`); process.exitCode = 1; }
}
