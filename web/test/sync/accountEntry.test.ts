// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const identity = vi.hoisted(() => {
  vi.stubEnv("NEXT_PUBLIC_CLOUD_SAVE_MODE", "aws");
  return { session: vi.fn(), signIn: vi.fn(), signUp: vi.fn() };
});
const remote = vi.hoisted(() => ({ account: vi.fn(), consent: vi.fn() }));
vi.mock("@/lib/account/identity", () => ({ browserCloudIdentity: async () => identity }));
vi.mock("@codigdex/game-account/cloud/remote", () => ({ createCloudRemote: () => remote }));
vi.mock("@/lib/account/legalConfig", () => ({
  cloudLegal: { published: true, terms: "2026-12-23", privacy: "2026-12-23" },
}));
import { CloudGame } from "@/components/account/CloudGame";

let root: Root;
let host: HTMLDivElement;
beforeEach(() => {
  vi.clearAllMocks();
  identity.session.mockResolvedValue(null);
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
});
afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
});
async function render(locale: "ko" | "en" = "en") {
  await act(async () => root.render(createElement(CloudGame, {
    legalReady: true, providers: ["google", "naver", "kakao", "github"], locale,
  }, "Game")));
}
function button(name: string) {
  const result = [...host.querySelectorAll("button")].find(node =>
    (node.getAttribute("aria-label") ?? node.textContent?.trim()) === name);
  if (!result) throw new Error("Missing button: " + name);
  return result;
}

describe("separate sign-in and user-confirmed signup", () => {
  it("explains Korean consent and lets a player decline into guest play", async () => {
    await render("ko");
    await act(async () => button("처음이라면 회원가입").click());
    const summary = host.querySelector('[role="note"]');
    expect(summary?.getAttribute("aria-label")).toBe("개인정보 수집·이용 요약");
    expect(summary?.textContent).toContain("수집 항목:");
    expect(summary?.textContent).toContain("이용 목적:");
    expect(summary?.textContent).toContain("보관 기간:");
    expect(summary?.textContent).toContain("동의 거부:");
    await act(async () => button("저장 없이 체험하기").click());
    expect(host.textContent).toBe("Game");
    expect(identity.signUp).not.toHaveBeenCalled();
  });

  it("offers both entry paths and signs in without claiming new signup consent", async () => {
    await render();
    expect(host.querySelectorAll('input[type="checkbox"]')).toHaveLength(0);
    expect(button("Create an account")).toBeDefined();
    expect(host.querySelector('a[href^="/dev-notes"]')).toBeNull();
    await act(async () => button("Sign in").click());
    expect(document.activeElement).toBe(host.querySelector("h2"));
    expect(host.querySelectorAll('input[type="checkbox"]')).toHaveLength(0);
    expect(host.querySelector('a[href^="/dev-notes"]')).toBeNull();
    await act(async () => button("Sign in with Google").click());
    expect(identity.signIn).toHaveBeenCalledExactlyOnceWith("google", "en");
    expect(identity.signUp).not.toHaveBeenCalled();
    expect(button("Sign in with NAVER").disabled).toBe(true);
  });

  it("requires each confirmation, prevents duplicate signup and retries failures", async () => {
    identity.signUp.mockRejectedValueOnce(new Error("fixture-provider-unavailable"));
    await render();
    await act(async () => button("Create an account").click());
    const submit = () => button("Agree and sign up with GitHub");
    const summary = host.querySelector('[role="note"]');
    expect(summary?.textContent).toContain("Social account identifiers");
    expect(summary?.textContent).toContain("Purposes:");
    expect(summary?.textContent).toContain("30 days");
    expect(summary?.textContent).toContain("You may decline");
    expect(button("Play without saving").disabled).toBe(false);
    expect(submit().disabled).toBe(true);
    const checks = [...host.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
    expect(checks.every(check => !check.checked)).toBe(true);
    await act(async () => { checks[0].click(); checks[1].click(); });
    expect(submit().disabled).toBe(true);
    await act(async () => checks[2].click());
    expect(submit().disabled).toBe(false);
    await act(async () => { submit().click(); submit().click(); });
    expect(identity.signUp).toHaveBeenCalledTimes(1);
    expect(host.querySelector('[role="alert"]')?.textContent).toContain("Could not complete");
    identity.signUp.mockResolvedValue(undefined);
    await act(async () => submit().click());
    expect(identity.signUp).toHaveBeenCalledTimes(2);
    expect(identity.signIn).not.toHaveBeenCalled();
  });

  it("clears all confirmations when leaving and reopening signup", async () => {
    await render();
    await act(async () => button("Create an account").click());
    await act(async () => {
      host.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach(check => check.click());
    });
    await act(async () => button("← Back").click());
    await act(async () => button("Create an account").click());
    expect([...host.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')]
      .every(check => !check.checked)).toBe(true);
    expect(button("Agree and sign up with Google").disabled).toBe(true);
    expect(host.querySelector('a[href="/dev-notes?lang=en"]')).toBeNull();
  });

  it("restores a usable entry view after browser Back cancels a provider redirect", async () => {
    identity.signIn.mockResolvedValue(undefined);
    await render();
    await act(async () => button("Sign in").click());
    await act(async () => button("Sign in with Google").click());
    expect(button("Sign in with Google").disabled).toBe(true);
    const restored = new Event("pageshow");
    Object.defineProperty(restored, "persisted", { value: true });
    await act(async () => window.dispatchEvent(restored));
    expect(button("Sign in with Google").disabled).toBe(false);
    expect(button("Play without saving").disabled).toBe(false);
  });

  it("does not replace a newly started guest game with a delayed session check", async () => {
    await render();
    let finish!: (value: null) => void;
    identity.session.mockImplementationOnce(() => new Promise<null>(resolve => { finish = resolve; }));
    await render();
    await act(async () => button("Play without saving").click());
    expect(host.textContent).toBe("Game");
    await act(async () => finish(null));
    expect(host.textContent).toBe("Game");
  });

  it("keeps an English returning player's updated consent and legal links in English", async () => {
    identity.session.mockResolvedValue({ id: "fixture-user", email: "player@example.invalid" });
    remote.account.mockResolvedValue({
      requiredConsent: { terms: "2026-12-23", privacy: "2026-12-23" },
      consent: { terms: "old", privacy: "old" },
    });
    remote.consent.mockRejectedValue(new Error("fixture-offline"));
    await render();
    expect(host.querySelector("h2")?.textContent).toBe("Review the updated terms");
    expect(host.querySelector('[role="note"]')?.textContent).toContain("Retention:");
    expect(host.querySelector('a[href="/legal/privacy?lang=en"]')).not.toBeNull();
    expect(host.querySelector('nav a[href="/?lang=ko"]')).not.toBeNull();
    expect(button("Agree and load adventures").disabled).toBe(true);
    await act(async () => {
      host.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach(check => check.click());
    });
    await act(async () => button("Agree and load adventures").click());
    expect(remote.consent).toHaveBeenCalledExactlyOnceWith({ terms: "2026-12-23", privacy: "2026-12-23" }, true);
    expect(identity.signUp).not.toHaveBeenCalled();
  });
});
