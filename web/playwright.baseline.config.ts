import { defineConfig } from "@playwright/test";
import { fileURLToPath } from "node:url";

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
  projects: [
    { name: "chrome", use: { browserName: "chromium", channel: "chrome" } },
    { name: "firefox", use: { browserName: "firefox" } },
  ],
  webServer: {
    command: "node ../scripts/web-qa.mjs",
    url: "http://127.0.0.1:3002/qa",
    // A pre-existing server might not have QA diagnostics enabled.
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
