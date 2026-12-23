import { expect, test } from "@playwright/test";
import { continueGame } from "../test-support/game";

test("pending legal publication keeps accounts closed and guest trials off device storage", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("codigdex:save:v3", '{"legacy":"keep until explicit migration"}');
  });
  await page.goto("/");
  await expect(page.getByText("Account saving will open", { exact: false })).toBeVisible();
  await expect(page.getByRole("button", { name: /Sign in with/ })).toHaveCount(0);
  await page.getByRole("button", { name: /Play without saving/ }).click();
  await expect(page.locator(".pixel-canvas canvas")).toBeVisible({ timeout: 30_000 });
  await expect(page.getByRole("application")).toHaveAttribute("aria-busy", "false", { timeout: 30_000 });
  await continueGame(page);
  await expect(page.getByRole("application")).not.toHaveAttribute("data-scene", "intro");
  expect(await page.evaluate(() => localStorage.getItem("codigdex:save:v3")))
    .toBe('{"legacy":"keep until explicit migration"}');
  expect(await page.evaluate(() => Object.keys(localStorage).filter(key => key.startsWith("codigdex:"))))
    .toEqual(["codigdex:save:v3"]);
  await page.reload();
  await expect(page.getByRole("button", { name: /Play without saving/ })).toBeVisible();
  await expect(page.locator(".pixel-canvas canvas")).toHaveCount(0);
});

test("unpublished terms and privacy routes show pending publication", async ({ page }) => {
  for (const path of ["/legal/terms", "/legal/privacy?lang=en"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("main")).toContainText(/publication|공개/);
  }
});
