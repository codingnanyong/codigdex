import { expect, test } from "@playwright/test";
import { continueGame, openAccountSettings, scene } from "../test-support/game";

for (const locale of ["ko", "en"] as const) {
  test(`legal close returns from a separate tab and keeps the game open (${locale})`, async ({ page }) => {
    await page.goto(`/?lang=${locale}`);
    const popupEvent = page.waitForEvent("popup");
    await page.evaluate(lang => window.open(`/legal/terms?lang=${lang}`, "_blank"), locale);
    const popup = await popupEvent;
    const close = popup.getByRole("button", { name: locale === "ko" ? "닫기" : "Close", exact: true });
    await expect(close).toHaveCount(2);
    await expect(close.first()).toBeVisible();
    const closed = popup.waitForEvent("close");
    await close.first().click();
    await closed;
    expect(page.isClosed()).toBe(false);
    await expect(page.locator(".cloud-entry")).toBeVisible();
  });
  test(`legal close falls back to the game for direct navigation (${locale})`, async ({ page }) => {
    await page.goto(`/?lang=${locale}`);
    await page.goto(`/legal/privacy?lang=${locale}`);
    await page.getByRole("button", { name: locale === "ko" ? "닫기" : "Close", exact: true }).last().click();
    await expect(page).toHaveURL(new RegExp(`\\?lang=${locale}$`));
    await expect(page.locator(".cloud-entry")).toBeVisible();
  });
}

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test(`guest account management opens inside settings (${viewport.width})`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/?lang=en");
    await page.getByRole("button", { name: "Play without saving", exact: true }).click();
    await scene(page, "intro");
    const before = await page.evaluate(() => JSON.stringify(localStorage));
    const dialog = await openAccountSettings(page, "en");
    await expect(dialog).toContainText("Current guest-trial progress will not carry over");
    const bounds = (await dialog.boundingBox())!;
    expect(Math.abs(bounds.x + bounds.width / 2 - viewport.width / 2)).toBeLessThan(2);
    expect(bounds.y).toBeGreaterThanOrEqual(0);
    expect(bounds.y + bounds.height).toBeLessThanOrEqual(viewport.height);
    await page.screenshot({ path: test.info().outputPath(`account-settings-${viewport.width}.png`) });
    await page.keyboard.press("Escape");
    await scene(page, "settings");
    await expect(page.getByRole("button", { name: "Account and save", exact: true })).toBeFocused();
    await page.keyboard.press("Escape");
    await scene(page, "intro");
    expect(await page.evaluate(() => JSON.stringify(localStorage))).toBe(before);
  });
}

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
