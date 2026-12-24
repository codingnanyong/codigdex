import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { symmetricEncrypt } from "better-auth/crypto";

const game = vi.hoisted(() => ({
  profile: vi.fn(), consent: vi.fn(), deleteAccount: vi.fn(), finalizeDeletion: vi.fn(),
}));
const fixtures = vi.hoisted(() => ({
  user: [] as Record<string, unknown>[],
  session: [] as Record<string, unknown>[],
  account: [] as Record<string, unknown>[],
  verification: [] as Record<string, unknown>[],
}));
const policy = vi.hoisted(() => ({ consent: true, legal: true }));
vi.mock("server-only", () => ({}));
vi.mock("@datar-platform/better-auth-dynamodb", async () => {
  const { memoryAdapter } = await import("better-auth/adapters/memory");
  return { dynamoAdapter: () => memoryAdapter(fixtures) };
});
vi.mock("@/lib/account/database", () => ({
  accountDatabase: () => ({}),
  gameAccountStore: () => game,
  consentVersions: () => ({ terms: "2026-12-23", privacy: "2026-12-23" }),
  requiredServerConfig: (key: string) => ({
    BETTER_AUTH_URL: "https://codigdex.example.invalid",
    BETTER_AUTH_SECRET: "fixture-only-secret-with-at-least-32-characters",
    CODIGDEX_AUTH_TABLE: "fixture-auth",
  } as Record<string, string>)[key],
}));
vi.mock("@/lib/account/consentIntent", () => ({ hasConsentIntent: async () => policy.consent }));
vi.mock("@/lib/account/legalDocuments", () => ({ accountLegalReady: async () => policy.legal }));

import { serverAuth } from "@/lib/account/serverAuth";
import * as credentialSource from "@/lib/account/accountCredentials";

beforeEach(() => {
  for (const rows of Object.values(fixtures)) rows.splice(0);
  vi.clearAllMocks();
  policy.consent = true;
  policy.legal = true;
  vi.stubEnv("NEXT_PUBLIC_CLOUD_SAVE_MODE", "aws");
  vi.stubEnv("BETTER_AUTH_SECRET", "fixture-only-secret-with-at-least-32-characters");
  for (const provider of ["GOOGLE", "NAVER", "KAKAO", "GITHUB"]) {
    vi.stubEnv(provider + "_CLIENT_ID", "fixture-client");
    vi.stubEnv(provider + "_CLIENT_SECRET", "fixture-secret");
  }
  game.profile.mockResolvedValue({ state: "active" });
  game.consent.mockResolvedValue(true);
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

async function player(email = "player@example.invalid", old = false) {
  const auth = await serverAuth();
  const context = await auth.$context;
  const user = await context.internalAdapter.createUser(
    { name: "Fixture", email, emailVerified: true },
    { method: "oauth", oauth: { providerId: "google", profile: {} } },
  );
  const session = await context.internalAdapter.createSession(user.id);
  if (!session) throw new Error("Fixture session missing");
  if (old) {
    await context.internalAdapter.updateSession(session.token, {
      createdAt: new Date(Date.now() - 16 * 60 * 1000),
    });
  }
  const headers = new Headers({ authorization: "Bearer " + session.token });
  return { auth, context, user, headers };
}

async function link(owner: Awaited<ReturnType<typeof player>>, providerId: string) {
  const token = await symmetricEncrypt({ key: owner.context.secretConfig, data: "fixture-provider-token" });
  return owner.context.internalAdapter.createAccount({
    userId: owner.user.id, providerId, accountId: providerId + "-" + owner.user.id,
    accessToken: token, accessTokenExpiresAt: new Date(Date.now() + 3600_000),
    ...(providerId === "google" ? { refreshToken: token } : {}),
  });
}

describe("real Better Auth account lifecycle with isolated memory persistence", () => {
  it.each([false, true])("links NAVER only through an explicit fresh-session connection (%s)", async explicit => {
    const owner = await player();
    await link(owner, "google");
    game.consent.mockClear();
    const origin = "https://codigdex.example.invalid";
    const begin = await owner.auth.handler(new Request(origin + "/api/auth/" +
      (explicit ? "link-social" : "sign-in/social"), {
      method: "POST",
      headers: {
        origin, "content-type": "application/json",
        ...(explicit ? { authorization: owner.headers.get("authorization")! } : {}),
      },
      body: JSON.stringify({
        provider: "naver", requestSignUp: !explicit,
        callbackURL: origin + "/auth/callback", errorCallbackURL: origin + "/auth/callback",
      }),
    }));
    expect(begin.status).toBe(200);
    const { url } = await begin.json() as { url: string };
    const cookie = begin.headers.getSetCookie().map(value => value.split(";")[0]).join("; ");
    vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockImplementation(async input => {
      const target = String(input instanceof Request ? input.url : input);
      if (target.includes("nid.naver.com/oauth2.0/token")) {
        return Response.json({ access_token: "fixture-naver-token", token_type: "bearer" });
      }
      if (target.includes("openapi.naver.com/v1/nid/me")) {
        return Response.json({ resultcode: "00", response: { id: "fixture-naver", email: owner.user.email } });
      }
      throw new Error("Unexpected fixture request");
    }));
    const state = new URL(url).searchParams.get("state")!;
    const finish = await owner.auth.handler(new Request(
      origin + "/api/auth/callback/naver?code=fixture-code&state=" + encodeURIComponent(state),
      { headers: { cookie } },
    ));
    expect(finish.status).toBe(302);
    const accounts = await owner.context.internalAdapter.findAccounts(owner.user.id);
    expect(accounts.some(account => account.providerId === "naver")).toBe(explicit);
    expect(fixtures.user).toHaveLength(1);
    expect(game.consent).not.toHaveBeenCalled();
    expect(finish.headers.get("location")?.includes("error=")).toBe(!explicit);
  });

  it("permits existing-account login without fresh signup consent and guards explicit signup", async () => {
    const auth = await serverAuth();
    const context = await auth.$context;
    expect(context.socialProviders.every(provider => provider.disableImplicitSignUp)).toBe(true);
    policy.consent = false;
    const login = await auth.api.signInSocial({
      body: { provider: "github", callbackURL: "https://codigdex.example.invalid/auth/callback" },
    });
    expect(new URL(login.url!).origin).toBe("https://github.com");
    await expect(auth.api.signInSocial({ body: { provider: "github", requestSignUp: true } }))
      .rejects.toThrow("Account consent is required");
    policy.legal = false;
    await expect(auth.api.signInSocial({ body: { provider: "github" } }))
      .rejects.toThrow("Account consent is required");
    expect(fixtures.user).toHaveLength(0);
  });

  it.each([false, true])("creates an OAuth account only after explicit confirmed signup (%s)", async signUp => {
    const auth = await serverAuth();
    const origin = "https://codigdex.example.invalid";
    const begin = await auth.handler(new Request(origin + "/api/auth/sign-in/social", {
      method: "POST",
      headers: { origin, "content-type": "application/json" },
      body: JSON.stringify({
        provider: "github", requestSignUp: signUp,
        callbackURL: origin + "/auth/callback", errorCallbackURL: origin + "/auth/callback",
      }),
    }));
    expect(begin.status).toBe(200);
    const { url } = await begin.json() as { url: string };
    const cookie = begin.headers.getSetCookie().map(value => value.split(";")[0]).join("; ");
    vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockImplementation(async input => {
      const target = String(input instanceof Request ? input.url : input);
      if (target.includes("/login/oauth/access_token")) {
        return Response.json({ access_token: "fixture-github-token", token_type: "bearer", scope: "user:email" });
      }
      if (target.endsWith("/user/emails")) {
        return Response.json([{ email: "new-player@example.invalid", primary: true, verified: true }]);
      }
      if (target.endsWith("/user")) {
        return Response.json({ id: 123, login: "fixture-player", email: "new-player@example.invalid" });
      }
      throw new Error("Unexpected fixture request");
    }));
    const state = new URL(url).searchParams.get("state")!;
    const finish = await auth.handler(new Request(
      origin + "/api/auth/callback/github?code=fixture-code&state=" + encodeURIComponent(state),
      { headers: { cookie } },
    ));
    expect(finish.status).toBe(302);
    expect(fixtures.user).toHaveLength(signUp ? 1 : 0);
    if (signUp) {
      expect(game.consent).toHaveBeenCalledTimes(1);
      expect(fixtures.user[0]).toMatchObject({ name: "Codigdex Player", image: null });
      expect(finish.headers.get("location")).not.toContain("error=");
    } else {
      expect(game.consent).not.toHaveBeenCalled();
      expect(finish.headers.get("location")).toContain("error=");
    }
  });

  it("unlinks an owned identity while keeping the last method and other players protected", async () => {
    const a = await player();
    const google = await link(a, "google");
    const github = await link(a, "github");
    const b = await player("other@example.invalid");
    const other = await link(b, "google");
    await expect(a.auth.api.unlinkAccount({ headers: a.headers, body: { accountId: other.id } })).rejects.toThrow();
    await a.auth.api.unlinkAccount({ headers: a.headers, body: { accountId: github.id } });
    expect((await a.context.internalAdapter.findAccounts(a.user.id)).map(row => row.id)).toEqual([google.id]);
    await expect(a.auth.api.unlinkAccount({ headers: a.headers, body: { accountId: google.id } })).rejects.toThrow();
    expect(await b.context.internalAdapter.findAccounts(b.user.id)).toHaveLength(1);
    expect(game.deleteAccount).not.toHaveBeenCalled();
  });

  it("requires a fresh session for unlink and deletion before provider calls or game deletion", async () => {
    const a = await player("old@example.invalid", true);
    const google = await link(a, "google");
    await link(a, "github");
    const fetcher = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", fetcher);
    await expect(a.auth.api.unlinkAccount({ headers: a.headers, body: { accountId: google.id } })).rejects.toThrow();
    await expect(a.auth.api.deleteUser({ headers: a.headers, body: {} })).rejects.toThrow();
    await expect(a.auth.api.linkSocialAccount({
      headers: a.headers, body: { provider: "naver" },
    })).rejects.toThrow("Sign in again before linking");
    expect(fetcher).not.toHaveBeenCalled();
    expect(game.deleteAccount).not.toHaveBeenCalled();
  });

  it("decrypts stored Google tokens, revokes the grant, purges auth rows and invalidates bearer sessions", async () => {
    const a = await player();
    await link(a, "google");
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetcher);
    await a.auth.api.deleteUser({ headers: a.headers, body: {} });
    expect(fetcher).toHaveBeenCalledWith("https://oauth2.googleapis.com/revoke", expect.objectContaining({
      body: new URLSearchParams({ token: "fixture-provider-token" }),
    }));
    expect(game.deleteAccount).toHaveBeenCalledWith(a.user.id, expect.any(String));
    expect(game.finalizeDeletion).toHaveBeenCalledWith(a.user.id, expect.any(String));
    expect(await a.context.internalAdapter.findAccounts(a.user.id)).toEqual([]);
    expect(await a.context.internalAdapter.findUserById(a.user.id)).toBeNull();
    expect(await a.auth.api.getSession({ headers: a.headers })).toBeNull();
  });

  it("continues local deletion when a provider is unavailable and logs no tokens or upstream errors", async () => {
    const a = await player();
    await link(a, "github");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("private-provider-response")));
    await a.auth.api.deleteUser({ headers: a.headers, body: {} });
    expect(game.deleteAccount).toHaveBeenCalledOnce();
    expect(await a.auth.api.getSession({ headers: a.headers })).toBeNull();
    expect(console.warn).toHaveBeenCalledWith("codigdex.account.provider_revocation_incomplete", { provider: "github" });
    expect(JSON.stringify(vi.mocked(console.warn).mock.calls)).not.toContain("private");
    expect(JSON.stringify(vi.mocked(console.warn).mock.calls)).not.toContain("fixture-provider-token");
  });

  it("keeps an active deletion on its original auth instance during a secret refresh outage", async () => {
    const a = await player();
    await link(a, "google");
    const loader = vi.spyOn(credentialSource, "accountCredentials")
      .mockRejectedValue(new Error("fixture-refresh-outage"));
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 200 })));
    await a.auth.api.deleteUser({ headers: a.headers, body: {} });
    expect(loader).not.toHaveBeenCalled();
    expect(game.deleteAccount).toHaveBeenCalledWith(a.user.id, expect.any(String));
    expect(await a.context.internalAdapter.findAccounts(a.user.id)).toEqual([]);
    // A later request must still fail closed instead of reusing expired auth.
    await expect(serverAuth()).rejects.toThrow("Account authentication is unavailable");
  });

  it("refreshes an expired NAVER access token before requesting grant deletion", async () => {
    const a = await player();
    const account = await link(a, "naver");
    const refreshToken = await symmetricEncrypt({ key: a.context.secretConfig, data: "fixture-refresh-token" });
    await a.context.internalAdapter.updateAccount(account.id, {
      accessTokenExpiresAt: new Date(Date.now() - 1000), refreshToken,
    });
    const requests: URLSearchParams[] = [];
    const fetcher = vi.fn<typeof fetch>().mockImplementation(async (url, options) => {
      expect(String(url)).toBe("https://nid.naver.com/oauth2.0/token");
      const body = new URLSearchParams(String(options?.body));
      requests.push(body);
      if (body.get("grant_type") === "refresh_token") {
        expect(body.get("refresh_token")).toBe("fixture-refresh-token");
        return Response.json({ access_token: "fresh-access-token", expires_in: 3600, token_type: "bearer" });
      }
      expect(body.get("access_token")).toBe("fresh-access-token");
      return Response.json({ result: "success" });
    });
    vi.stubGlobal("fetch", fetcher);
    const tokens = vi.spyOn(a.auth.api, "getAccessToken");
    await a.auth.api.deleteUser({ headers: a.headers, body: {} });
    await expect(tokens.mock.results[0]?.value).resolves.toMatchObject({ accessToken: "fresh-access-token" });
    expect(requests.map(body => body.get("grant_type"))).toEqual(["refresh_token", "delete"]);
    expect(console.warn).not.toHaveBeenCalled();
    expect(await a.auth.api.getSession({ headers: a.headers })).toBeNull();
  });
});
