import { defineConfig, devices } from "@playwright/test";
import base from "./playwright.config";

/** Cycle 15 acceptance: both desktop engines, with retries disabled as evidence. */
export default defineConfig({
  ...base,
  testMatch: /game\.(save-tabs|result-keyboard|settings-focus|home-settings|save-backup|save-protection|boot-recovery|learning-tools|smoke)\.spec\.ts/,
  retries: 0,
  reporter: [
    ["list"],
    ["json", { outputFile: "../qa-results/cycle15/browser-acceptance.json" }],
  ],
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], viewport: { width: 960, height: 540 } } },
    { name: "firefox", use: { ...devices["Desktop Firefox"], viewport: { width: 960, height: 540 } } },
  ],
});
