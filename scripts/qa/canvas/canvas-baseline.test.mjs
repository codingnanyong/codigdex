import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { baselineMatrix, BASELINE_SCREENS, BASELINE_SAMPLE_COUNT, BASELINE_FRAMES_PER_SAMPLE } from "./canvas-baseline-plan.mjs";
import { writeCanvasBaselineSummary } from "./summarize-canvas-baseline.mjs";

async function fixture(t, populate = true) {
  const root = await mkdtemp(path.join(os.tmpdir(), "codigdex-canvas-summary-"));
  t.after(async () => {
    assert(root.startsWith(path.resolve(os.tmpdir()) + path.sep));
    assert(path.basename(root).startsWith("codigdex-canvas-summary-"));
    await rm(root, { recursive: true, force: true });
  });
  const matrix = baselineMatrix();
  const runner = { errors: [], stats: { startTime: "2026-12-03T00:00:00Z", duration: 100_000, expected: matrix.length, unexpected: 0, skipped: 0, flaky: 0 },
    suites: [{ specs: matrix.map(item => ({ title: item.title, tests: [{ projectName: item.browser, expectedStatus: "passed", results: [{ status: "passed" }] }] })) }] };
  const raw = { startedAt: "2026-12-03T00:00:01Z", endedAt: "2026-12-03T00:01:30Z", observations: Array.from({ length: BASELINE_SAMPLE_COUNT }, (_, round) =>
    BASELINE_SCREENS.map(screen => ({ round, screen, sample: { frameIntervalsMs: Array(BASELINE_FRAMES_PER_SAMPLE).fill(16.7), jsHeap: null,
      runtime: { textureKeys: ["fixture"], canvasPool: { used: 1, free: 1 }, gameListeners: 1 } } }))).flat() };
  const put = async (name, value) => writeFile(path.join(root, name), JSON.stringify(value));
  if (populate) {
    await put("playwright.json", runner);
    for (const { id } of matrix) { await mkdir(path.join(root, id)); await put(`${id}/raw.json`, raw); }
  }
  return { root, matrix, runner, raw, put };
}

test("a missing runner report produces an actionable failed summary for the whole matrix", async t => {
  const f = await fixture(t, false), summary = await writeCanvasBaselineSummary(f.root);
  assert.equal(summary.allPassed, false); assert.match(summary.errors[0], /No playwright.json was produced/);
  assert.equal(summary.combinations.length, f.matrix.length); assert(summary.combinations.every(item => !item.passed));
  assert.deepEqual(JSON.parse(await readFile(path.join(f.root, "summary.json"), "utf8")), summary);
});
test("an unreadable runner JSON remains a clear failure rather than an uncaught parse error", async t => {
  const f = await fixture(t, false); await writeFile(path.join(f.root, "playwright.json"), "invalid JSON");
  const summary = await writeCanvasBaselineSummary(f.root);
  assert.equal(summary.allPassed, false); assert.match(summary.errors[0], /Cannot read playwright.json/);
});
test("a complete current matrix passes and unsupported heap readings stay null", async t => {
  const f = await fixture(t), summary = await writeCanvasBaselineSummary(f.root);
  assert.equal(summary.allPassed, true); assert.equal(summary.combinations.length, f.matrix.length);
  assert(summary.combinations.every(item => item.screens.every(screen => screen.heapBytes === null && screen.frameMs.p95 === 16.7)));
});
test("one missing raw file cannot turn the passing subset into a successful matrix", async t => {
  const f = await fixture(t); await rm(path.join(f.root, f.matrix[0].id, "raw.json"));
  const summary = await writeCanvasBaselineSummary(f.root);
  assert.equal(summary.allPassed, false); assert.equal(summary.combinations.length, f.matrix.length);
  assert.equal(summary.combinations[0].unavailable, "ENOENT");
});
test("a malformed raw object is reported for its combination without aborting the summary", async t => {
  const f = await fixture(t); await f.put(`${f.matrix[0].id}/raw.json`, null);
  const summary = await writeCanvasBaselineSummary(f.root);
  assert.equal(summary.allPassed, false); assert.equal(summary.combinations.length, f.matrix.length);
  assert.match(summary.combinations[0].unavailable, /Raw report must be an object/);
});
test("stale raw reports cannot satisfy a newer Playwright run", async t => {
  const f = await fixture(t); f.raw.startedAt = "2026-12-02T00:00:00Z"; await f.put(`${f.matrix[0].id}/raw.json`, f.raw);
  const summary = await writeCanvasBaselineSummary(f.root);
  assert.equal(summary.allPassed, false); assert.match(summary.combinations[0].reasons.join(" "), /stale/);
});
test("duplicate rounds and truncated frame samples cannot masquerade as complete observations", async t => {
  const f = await fixture(t); f.raw.observations[0].round = 1;
  f.raw.observations[1].sample.frameIntervalsMs.pop(); await f.put(`${f.matrix[0].id}/raw.json`, f.raw);
  const summary = await writeCanvasBaselineSummary(f.root);
  assert.equal(summary.allPassed, false);
  assert.match(summary.combinations[0].reasons.join(" "), /exactly once/);
  assert.match(summary.combinations[0].reasons.join(" "), /rAF intervals/);
});
test("a missing test result fails even when raw reports and aggregate pass counts are present", async t => {
  const f = await fixture(t); f.runner.suites[0].specs.shift(); await f.put("playwright.json", f.runner);
  const summary = await writeCanvasBaselineSummary(f.root);
  assert.equal(summary.allPassed, false); assert.match(summary.combinations[0].reasons.join(" "), /case not found/);
});
test("failed and skipped cases remain visible as failures", async t => {
  const f = await fixture(t); f.runner.stats.expected--; f.runner.stats.skipped = 1;
  f.runner.suites[0].specs[0].tests[0].results[0].status = "skipped"; await f.put("playwright.json", f.runner);
  const summary = await writeCanvasBaselineSummary(f.root);
  assert.equal(summary.allPassed, false); assert.match(summary.errors.join(" "), /no skips/);
  assert.match(summary.combinations[0].reasons.join(" "), /did not pass/);
});
