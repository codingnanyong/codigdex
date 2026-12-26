// @vitest-environment happy-dom
import { afterEach, beforeEach, expect, it, vi } from "vitest";

const client = vi.hoisted(() => ({ social: vi.fn(), link: vi.fn() }));
vi.mock("better-auth/react", () => ({
  createAuthClient: () => ({ signIn: { social: client.social }, linkSocial: client.link }),
}));
vi.mock("@/lib/account/legalConfig", () => ({
  cloudLegal: { published: true, terms: "2026-12-23", privacy: "2026-12-23" },
}));
beforeEach(() => {
  vi.resetModules(); vi.clearAllMocks();
  client.social.mockResolvedValue({ error: null });
  client.link.mockResolvedValue({ error: null });
});
afterEach(() => { vi.unstubAllGlobals(); });

it("keeps ordinary login separate from consent preparation and explicit account creation", async () => {
  const fetcher = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ prepared: true }));
  vi.stubGlobal("fetch", fetcher);
  const { browserCloudIdentity } = await import("@/lib/account/identity");
  const identity = await browserCloudIdentity();
  await identity.signIn("google", "en");
  expect(fetcher).not.toHaveBeenCalled();
  expect(client.social).toHaveBeenLastCalledWith({
    provider: "google", callbackURL: "/auth/callback?lang=en", errorCallbackURL: "/auth/callback?lang=en",
  });
  await identity.signUp("kakao", "en");
  expect(fetcher).toHaveBeenCalledTimes(1);
  expect(JSON.parse(fetcher.mock.calls[0][1]!.body as string)).toMatchObject({
    minimumAgeConfirmed: true, terms: "2026-12-23", privacy: "2026-12-23",
  });
  expect(client.social).toHaveBeenLastCalledWith({
    provider: "kakao", requestSignUp: true,
    callbackURL: "/auth/callback?lang=en", errorCallbackURL: "/auth/callback?lang=en",
  });
});

it("never starts provider signup if consent preparation fails", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 503 })));
  const { browserCloudIdentity } = await import("@/lib/account/identity");
  await expect((await browserCloudIdentity()).signUp("github")).rejects.toThrow("Consent could not be prepared");
  expect(client.social).not.toHaveBeenCalled();
});

it("preserves the language and linking error context for explicit connections", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ prepared: true })));
  const { browserCloudIdentity } = await import("@/lib/account/identity");
  await (await browserCloudIdentity()).link("naver", "en");
  expect(client.link).toHaveBeenCalledExactlyOnceWith({
    provider: "naver", callbackURL: "/auth/callback?lang=en&flow=link",
    errorCallbackURL: "/auth/callback?lang=en&flow=link",
  });
});

it("prepares an owner-bound deletion intent before a new social sign-in without requesting signup", async () => {
  const fetcher = vi.fn().mockResolvedValue(Response.json({ prepared: true }));
  vi.stubGlobal("fetch", fetcher);
  const { browserCloudIdentity } = await import("@/lib/account/identity");
  await (await browserCloudIdentity()).reauthenticate("google", "owner", "en");
  expect(fetcher).toHaveBeenCalledWith("/api/cloud/reauth", expect.objectContaining({
    headers: { "content-type": "application/json", "x-codigdex-owner": "owner" },
    body: JSON.stringify({ provider: "google" }),
  }));
  expect(client.social).toHaveBeenCalledWith({ provider: "google",
    callbackURL: "/auth/callback?lang=en&flow=delete", errorCallbackURL: "/auth/callback?lang=en&flow=delete" });
});
