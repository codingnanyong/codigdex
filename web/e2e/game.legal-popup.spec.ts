import { expect, test } from "@playwright/test";

for (const locale of ["ko", "en"] as const) for (const width of [390, 1440]) {
  test(`legal documents stay in the game and close back to consent (${locale}, ${width})`, async ({ page, context }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.route("**/api/auth/get-session**", route => route.fulfill({ json: null }));
    await page.goto(`/?lang=${locale}`);
    await page.getByRole("button", { name: locale === "ko" ? "처음이라면 회원가입" : "Create an account", exact: true }).click();
    const before = page.url();
    for (const kind of ["terms", "privacy"] as const) {
      const label = kind === "terms" ? (locale === "ko" ? "이용약관 읽기" : "Read the terms")
        : (locale === "ko" ? "개인정보 처리방침 읽기" : "Read the privacy policy");
      const link = page.getByRole("link", { name: label, exact: true });
      await link.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      await expect(dialog.locator("iframe")).toHaveAttribute("src", `/legal/${kind}?lang=${locale}&embedded=1`);
      await expect(page.frameLocator("iframe").getByRole("heading", { level: 1 }).first()).toBeVisible();
      await expect(page.frameLocator("iframe").locator("body")).not.toContainText(/operator-only QA|검증 안내|test privacy notice/);
      expect(context.pages()).toHaveLength(1);
      expect(page.url()).toBe(before);
      const closed = page.getByRole("button", { name: locale === "ko" ? "닫기" : "Close", exact: true });
      if (kind === "terms") {
        await expect(page.frameLocator("iframe").locator("html")).toHaveAttribute("data-legal-frame-ready", "true");
        await page.frameLocator("iframe").locator("body").click();
        await page.keyboard.press("Escape");
      } else await closed.click();
      await expect(dialog).toHaveCount(0);
      await expect(link).toBeFocused();
      expect(page.url()).toBe(before);
    }
  });
}
