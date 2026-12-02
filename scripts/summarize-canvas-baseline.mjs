import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../qa-results/canvas-baseline/", import.meta.url));
const runner = JSON.parse(await readFile(path.join(root, "playwright.json"), "utf8"));
const specs = suites => suites.flatMap(suite => [...(suite.specs ?? []), ...specs(suite.suites ?? [])]);
const allSpecs = specs(runner.suites);
const percentile = (values, fraction) => {
  const sorted = values.filter(Number.isFinite).toSorted((a, b) => a - b);
  return sorted.length ? Number(sorted[Math.max(0, Math.ceil(sorted.length * fraction) - 1)].toFixed(3)) : null;
};

const combinations = [];
for (const browser of ["chrome", "firefox"]) for (const size of ["1440x900", "1920x1080"]) for (const locale of ["ko", "en"]) {
  const id = `${browser}-${size}-${locale}`;
  const result = allSpecs.filter(spec => spec.title === `Canvas cadence and caches ${size} (${locale})`)
    .flatMap(spec => spec.tests).find(test => test.projectName === browser);
  let report;
  try { report = JSON.parse(await readFile(path.join(root, id, "raw.json"), "utf8")); }
  catch (error) {
    combinations.push({ id, passed: false, unavailable: error.code ?? error.message });
    continue;
  }
  const screens = ["map", "battle", "dex"].map(screen => {
    const observations = report.observations.filter(item => item.screen === screen);
    const warmed = observations.filter(item => item.round >= 1);
    const first = warmed[0]?.sample, last = warmed.at(-1)?.sample;
    const frames = warmed.flatMap(item => item.sample.frameIntervalsMs);
    return {
      screen, samples: observations.length, frameIntervals: frames.length,
      frameMs: { p50: percentile(frames, 0.5), p95: percentile(frames, 0.95), max: frames.length ? Math.max(...frames) : null },
      firstWarmedP95: percentile(first?.frameIntervalsMs ?? [], 0.95), finalP95: percentile(last?.frameIntervalsMs ?? [], 0.95),
      heapBytes: first?.jsHeap && last?.jsHeap ? { firstWarmed: first.jsHeap.used, final: last.jsHeap.used, delta: last.jsHeap.used - first.jsHeap.used } : null,
      textures: [first?.runtime.textureKeys.length ?? null, last?.runtime.textureKeys.length ?? null],
      canvasPool: [first?.runtime.canvasPool ?? null, last?.runtime.canvasPool ?? null],
      gameListeners: [first?.runtime.gameListeners ?? null, last?.runtime.gameListeners ?? null],
    };
  });
  combinations.push({
    id, passed: result?.expectedStatus === "passed" && result?.results.at(-1)?.status === "passed"
      && Date.parse(report.startedAt) >= Date.parse(runner.stats.startTime)
      && Date.parse(report.endedAt) <= Date.parse(runner.stats.startTime) + runner.stats.duration + 1000
      && screens.every(screen => screen.samples === 11),
    browserVersion: report.browserVersion, sourceCommit: report.sourceCommit, node: report.node,
    startedAt: report.startedAt, endedAt: report.endedAt, host: report.host, method: report.method, limits: report.limits,
    screens,
  });
}
const summary = { allPassed: combinations.every(item => item.passed) && !runner.errors?.length && runner.stats.expected === 8, combinations };
await writeFile(path.join(root, "summary.json"), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
if (!summary.allPassed) process.exitCode = 1;
