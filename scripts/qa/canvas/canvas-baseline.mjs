import { repoRoot } from "../../lib/repo-paths.mjs";
import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import path from "node:path";

const root = repoRoot;
for (const name of ["playwright.json", "summary.json"]) {
  rmSync(path.join(root, "qa-results/canvas-baseline", name), { force: true });
}
const options = {
  cwd: path.join(root, "web"),
  env: { ...process.env, PATH: `${path.dirname(process.execPath)}${path.delimiter}${process.env.PATH ?? ""}` },
  stdio: "inherit", windowsHide: true,
};
const tests = spawnSync(process.execPath, [path.join(root, "node_modules/@playwright/test/cli.js"),
  "test", "--config", "playwright.baseline.config.ts", ...process.argv.slice(2)], options);
if (tests.error) console.error(tests.error.message);
// Keep partial/failed combinations visible; never summarize only a passing subset.
const summary = spawnSync(process.execPath, [path.join(root, "scripts/qa/canvas/summarize-canvas-baseline.mjs")], options);
if (summary.error) console.error(summary.error.message);
process.exitCode = tests.status === 0 && summary.status === 0 ? 0 : 1;
