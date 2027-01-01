import { expect, test } from "@playwright/test";
import { openGameMenu, scene } from "../test-support/game";

const viewports = [
  { width: 1440, height: 900 }, { width: 960, height: 540 },
  { width: 390, height: 844 }, { width: 844, height: 390 },
];

for (const locale of ["ko", "en"] as const) for (const viewport of viewports) {
  test(`settings rows align inside the centered panel (${locale}, ${viewport.width}x${viewport.height})`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(`/?lang=${locale}`);
    if (await page.locator(".cloud-entry").count()) {
      await page.getByRole("button", { name: locale === "ko" ? "저장 없이 체험하기" : "Play without saving", exact: true }).click();
    }
    await scene(page, "intro");
    await openGameMenu(page);
    await page.getByRole("button", { name: locale === "ko" ? "설정" : "SETTINGS", exact: true }).click();
    await scene(page, "settings");
    const notes = page.getByRole("button", { name: locale === "ko" ? "개발자 노트" : "Developer notes", exact: true });
    const help = page.getByRole("button", { name: locale === "ko" ? "조작 도움말" : "How to play", exact: true });
    const about = page.getByRole("button", { name: locale === "ko" ? "게임 정보" : "About the game", exact: true });
    const close = page.getByRole("button", { name: locale === "ko" ? "닫기" : "Close", exact: true });
    const account = page.getByRole("button", { name: locale === "ko" ? "계정 · 저장" : "Account and save", exact: true });
    await expect(notes).toBeVisible();
    const settledWidth = 400 * Math.min(viewport.width / 960, viewport.height / 540);
    await expect.poll(async () => {
      const first = await notes.boundingBox();
      await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
      const last = await notes.boundingBox();
      return first && last ? Math.max(Math.abs(first.width - settledWidth),
        Math.abs(last.width - settledWidth), Math.abs(first.width - last.width)) : 100;
    }).toBeLessThan(0.5);
    await expect.poll(async () => {
      const box = await notes.boundingBox();
      return box ? Math.abs(box.x + box.width / 2 - viewport.width / 2) : 100;
    }).toBeLessThan(2);
    const [n, h, a, c, accountBox] = await Promise.all([notes.boundingBox(), help.boundingBox(), about.boundingBox(), close.boundingBox(), account.boundingBox()]);
    expect(n && h && a && c && accountBox).toBeTruthy();
    expect(Math.abs(accountBox!.x - n!.x)).toBeLessThan(2);
    expect(Math.abs(accountBox!.width - n!.width)).toBeLessThan(2);
    expect(accountBox!.y + accountBox!.height).toBeLessThan(h!.y);
    expect(Math.abs(h!.x - n!.x)).toBeLessThan(2);
    expect(Math.abs(a!.x + a!.width - n!.x - n!.width)).toBeLessThan(2);
    expect(Math.abs(c!.width - n!.width)).toBeLessThan(2);
    expect(h!.y + h!.height).toBeLessThan(n!.y);
    expect(n!.y + n!.height).toBeLessThan(c!.y);
    const korean = await page.getByRole("button", { name: "한국어", exact: true }).boundingBox();
    const english = await page.getByRole("button", { name: "English", exact: true }).boundingBox();
    expect(korean && english).toBeTruthy();
    expect(Math.abs(korean!.x - h!.x)).toBeLessThan(2);
    expect(Math.abs(english!.x + english!.width - a!.x - a!.width)).toBeLessThan(2);
    expect(korean!.y + korean!.height).toBeLessThan(accountBox!.y);
    for (const box of [n!, h!, a!, c!, accountBox!]) {
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(viewport.width + 1);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.y + box.height).toBeLessThanOrEqual(viewport.height + 1);
    }
    await page.screenshot({ path: `../qa-results/aws-account-sync/settings-layout-${locale}-${viewport.width}x${viewport.height}.png` });
  });
}
