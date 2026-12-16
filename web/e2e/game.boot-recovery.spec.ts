import { expect, test } from "@playwright/test";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { scene, seedSave } from "../test-support/game";

const titleAsset = "**/assets/wallpapers/codigdex-title-archive-v1.png";

for (const locale of ["ko", "en"] as const) {
  test.describe(`boot recovery ${locale}`, () => {
    test.use({ locale: locale === "ko" ? "ko-KR" : "en-US" });
    for (const damaged of [false, true]) {
      test(`startup asset failure can retry without replacing saved bytes (${locale}, damaged=${damaged})`, async ({ page }) => {
        const save = createEmptySave(locale);
        save.ui.tutorialOnboardingSeen = true;
        save.progress.captures.push({ id: "infinite-loop-slime", capturedAt: "2026-12-09T00:00:00Z" });
        const raw = damaged ? "{broken-original" : JSON.stringify(save);
        await page.addInitScript(({ raw }) => {
          if (!sessionStorage.getItem("boot-seeded")) {
            localStorage.setItem("codigdex:save:v3", raw);
            localStorage.setItem("codigdex:save:v2", "previous-original");
            sessionStorage.setItem("boot-seeded", "1");
          }
        }, { raw });
        let failedRequests = 0;
        await page.route(titleAsset, route => { failedRequests++; return route.abort(); });
        // Deliberately aborted images are not a document-load readiness signal.
        // Assert the recovery UI and the engine state below instead.
        await page.goto("/", { waitUntil: "domcontentloaded" });
        const retry = page.getByRole("button", { name: /^(다시 시도|Retry)$/ });
        await expect(retry).toBeVisible({ timeout: 10_000 });
        await expect(page.getByRole("heading", { name: locale === "ko" ? "게임을 불러오지 못했습니다." : "The game could not be loaded." })).toBeVisible();
        await expect(retry).toBeFocused();
        const reload = page.getByRole("button", { name: /^(페이지 새로고침|Reload page)$/ });
        await reload.focus();
        await page.evaluate(next => window.dispatchEvent(new CustomEvent("codigdex:locale-change", { detail: next })), locale === "ko" ? "en" : "ko");
        await expect(reload).toBeFocused();
        await page.evaluate(next => window.dispatchEvent(new CustomEvent("codigdex:locale-change", { detail: next })), locale);
        await expect(reload).toBeFocused();
        await expect(page.getByRole("application")).toHaveAttribute("aria-busy", "false");
        const beforeRetry = failedRequests;
        await retry.press("Enter");
        await expect.poll(() => failedRequests).toBeGreaterThan(beforeRetry);
        await expect(retry).toBeVisible();
        await page.unroute(titleAsset);
        await retry.press("Space");
        await scene(page, "intro");
        await expect(retry).toHaveCount(0);
        await expect(page.locator(".pixel-canvas canvas")).toHaveCount(1);
        await expect(page.locator(".intro-continue")).toBeFocused();
        expect(await page.evaluate(() => localStorage.getItem("codigdex:save:v3"))).toBe(raw);
        expect(await page.evaluate(() => localStorage.getItem("codigdex:save:v2"))).toBe("previous-original");
        await page.reload({ waitUntil: "domcontentloaded" });
        await scene(page, "intro");
        expect(await page.evaluate(() => localStorage.getItem("codigdex:save:v3"))).toBe(raw);
      });
    }
  });
}

test("a failed initialization is destroyed before rapid duplicate retry", async ({ page }) => {
  const save = createEmptySave("en");
  await seedSave(page, save);
  await page.addInitScript(() => {
    const NativeObserver = window.ResizeObserver;
    let observers = 0;
    window.ResizeObserver = class extends NativeObserver {
      constructor(callback: ResizeObserverCallback) {
        // The title panel owns the first observer; fail the shell's initialization.
        if (++observers === 2) throw new Error("Injected initialization failure");
        super(callback);
      }
    };
  });
  await page.goto("/");
  const retry = page.getByRole("button", { name: "Retry", exact: true });
  await expect(retry).toBeVisible({ timeout: 15_000 });
  await expect(page.locator(".pixel-canvas canvas")).toHaveCount(0);
  await retry.evaluate(button => { (button as HTMLButtonElement).click(); (button as HTMLButtonElement).click(); });
  await scene(page, "intro");
  await expect(page.locator(".pixel-canvas canvas")).toHaveCount(1);
  await expect(page.locator(".intro-panel")).toHaveCount(1);
  await expect(page.locator(".intro-continue")).toBeFocused();
  expect(await page.evaluate(() => localStorage.getItem("codigdex:save:v3"))).toBe(JSON.stringify(save));
});

test("a stalled required image has a bounded failure and can recover", async ({ page }) => {
  await seedSave(page, createEmptySave("en"));
  await page.clock.install();
  await page.route(titleAsset, () => undefined);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  // The saved English label is published by boot(), after hydration starts its deadline.
  await expect(page.getByRole("application")).toHaveAttribute("aria-label", "Codigdex coding education game");
  await page.clock.runFor(31_000);
  const retry = page.getByRole("button", { name: "Retry", exact: true });
  await expect(retry).toBeVisible();
  await expect(page.getByRole("application")).toHaveAttribute("aria-busy", "false");
  await page.unroute(titleAsset);
  await retry.click();
  await scene(page, "intro");
  await expect(page.locator(".pixel-canvas canvas")).toHaveCount(1);
});

test("a failed Phaser module offers recovery through a fresh page load", async ({ page }) => {
  await seedSave(page, createEmptySave("en"));
  let block = true;
  let blocked = 0;
  // Production may use immutable/chunks; match script paths across both layouts.
  await page.route(url => url.pathname.startsWith("/_next/static/") && url.pathname.endsWith(".js"), async route => {
    const response = await route.fetch();
    if (block && (await response.text()).includes("phaser.io")) {
      blocked++;
      await route.abort();
    } else await route.fulfill({ response });
  });
  await page.goto("/");
  await expect.poll(() => blocked, { message: "The Phaser module must actually be blocked", timeout: 15_000 }).toBeGreaterThan(0);
  await expect(page.getByRole("button", { name: "Retry", exact: true })).toBeVisible({ timeout: 15_000 });
  block = false;
  await page.getByRole("button", { name: "Reload page", exact: true }).click();
  await scene(page, "intro");
  await expect(page.locator(".pixel-canvas canvas")).toHaveCount(1);
});

test("leaving during a pending boot cannot attach a stale game", async ({ page }) => {
  await seedSave(page, createEmptySave("en"));
  await page.route(titleAsset, async route => {
    await new Promise(resolve => setTimeout(resolve, 800));
    await route.continue().catch(() => undefined);
  });
  await page.goto("/");
  await page.goto("/credits");
  await page.unroute(titleAsset);
  await page.goto("/");
  await scene(page, "intro");
  await expect(page.locator(".pixel-canvas canvas")).toHaveCount(1);
});
