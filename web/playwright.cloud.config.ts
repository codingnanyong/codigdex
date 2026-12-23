import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  testMatch: "game.cloud-account.spec.ts",
  workers: 1,
  retries: 0,
  use: { baseURL: "http://127.0.0.1:3005", ...devices["Desktop Chrome"] },
  webServer: {
    command: "npm run dev -- --port 3005",
    url: "http://127.0.0.1:3005",
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      NEXT_PUBLIC_CLOUD_SAVE_MODE: "aws",
      NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED: "false",
    },
  },
});
