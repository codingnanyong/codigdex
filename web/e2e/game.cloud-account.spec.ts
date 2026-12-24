import { expect, test } from "@playwright/test";
import { continueGame } from "../test-support/game";

for (const viewport of [
  { width: 1440, height: 900 }, { width: 960, height: 540 },
  { width: 390, height: 844 }, { width: 844, height: 390 },
]) test(`account entry keeps the original archive background (${viewport.width}x${viewport.height})`, async ({ page }) => {
  await page.setViewportSize(viewport);
  await page.goto("/?lang=ko");
  const entry = page.locator(".cloud-entry");
  await expect(page.getByRole("button", { name: "저장 없이 체험하기", exact: true })).toBeVisible();
  await expect(entry).toHaveCSS("background-image", /codigdex-title-archive-v1\.png/);
  await page.evaluate(() => document.fonts.ready);
  const [brand, card] = await Promise.all([
    page.locator(".cloud-entry-brand").boundingBox(), page.locator(".cloud-entry-card").boundingBox(),
  ]);
  expect(brand && card).toBeTruthy();
  if (viewport.width > 760) expect(brand!.x + brand!.width).toBeLessThan(card!.x);
  else expect(brand!.y + brand!.height).toBeLessThan(card!.y);
  expect(await entry.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
  await page.screenshot({ path: `../qa-results/aws-account-sync/archive-entry-${viewport.width}x${viewport.height}.png` });
});

test("pending legal publication keeps accounts closed and guest trials off device storage", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("codigdex:save:v3", '{"legacy":"keep until explicit migration"}');
  });
  await page.goto("/?lang=en");
  await expect(page.getByText("Account saving will open", { exact: false })).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Create an account", exact: true })).toBeDisabled();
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

test("account entry stays scrollable on a compact screen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 480 });
  await page.goto("/?lang=en");
  const guestNotice = page.getByText("All ages can try the game.", { exact: false });
  await guestNotice.scrollIntoViewIfNeeded();
  await expect(guestNotice).toBeVisible();
  await expect(page.getByRole("link", { name: "Weekly development notes ↗" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Play without saving" })).toBeVisible();
  await page.screenshot({ path: "../qa-results/aws-account-sync/account-entry-mobile.png" });
  expect(await page.locator(".cloud-entry").evaluate(element => element.scrollHeight > element.clientHeight)).toBe(true);
});

test("unpublished terms and privacy routes show pending publication", async ({ page }) => {
  for (const path of ["/legal/terms", "/legal/privacy?lang=en"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("main")).toContainText(/publication|공개/);
  }
});

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test(`legal document paper grows with long content (${viewport.width})`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/legal/terms");
    const article = page.locator(".legal-document");
    // Layout fixture only: no legal draft is published or changed.
    await article.evaluate(element => {
      for (let index = 0; index < 60; index++) {
        const paragraph = document.createElement("p");
        paragraph.textContent = `Layout fixture ${index}: long document text remains on the readable paper surface.`;
        paragraph.className = "legal-layout-fixture";
        element.append(paragraph);
      }
    });
    const last = article.locator(".legal-layout-fixture").last();
    await last.scrollIntoViewIfNeeded();
    const [paper, text] = await Promise.all([article.boundingBox(), last.boundingBox()]);
    expect(paper && text).toBeTruthy();
    expect(paper!.width).toBeLessThanOrEqual(Math.min(viewport.width, 820));
    expect(text!.y + text!.height).toBeLessThan(paper!.y + paper!.height);
    expect(await article.evaluate(element => element.scrollHeight <= element.clientHeight + 1)).toBe(true);
  });
}
