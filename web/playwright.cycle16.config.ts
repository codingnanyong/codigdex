import { defineConfig, devices } from "@playwright/test";
import base from "./playwright.config";

export default defineConfig({
  ...base,
  testMatch: /game\.(cycle16|learning-tools|review-qa|mvp|result-keyboard|save-backup|save-tabs|save-protection)\.spec\.ts/,
  retries: 0,
  reporter: [["list"], ["json", { outputFile: "../qa-results/cycle16/browser-acceptance.json" }]],
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], viewport: { width: 960, height: 540 } } },
    { name: "firefox", use: { ...devices["Desktop Firefox"], viewport: { width: 960, height: 540 } } },
  ],
});
