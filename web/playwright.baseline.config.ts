import { defineConfig } from "@playwright/test";
import { fileURLToPath } from "node:url";
import { BASELINE_BROWSERS } from "../scripts/qa/canvas/canvas-baseline-plan.mjs";

// Opt-in measurement suite: keep timing work out of the ordinary smoke gate.
export default defineConfig({
  testDir: "./e2e",
  testMatch: "game.canvas-baseline.spec.ts",
  workers: 1,
  retries: 0,
  timeout: 180_000,
  outputDir: "../qa-results/canvas-baseline/artifacts",
  reporter: [["list"], ["json", { outputFile: fileURLToPath(new URL("../qa-results/canvas-baseline/playwright.json", import.meta.url)) }]],
  use: {
    baseURL: "http://127.0.0.1:3002",
    headless: true,
    trace: "retain-on-failure",
  },
  projects: BASELINE_BROWSERS.map(name => ({ name, use: name === "chrome"
    ? { browserName: "chromium" as const, channel: "chrome" } : { browserName: "firefox" as const } })),
  webServer: {
    command: "node ../scripts/qa/web-qa.mjs",
    url: "http://127.0.0.1:3002/qa",
    // A pre-existing server might not have QA diagnostics enabled.
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
