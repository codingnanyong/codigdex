import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { symmetricEncrypt } from "better-auth/crypto";

const game = vi.hoisted(() => ({
  profile: vi.fn(), createProfile: vi.fn(), deleteAccount: vi.fn(), finalizeDeletion: vi.fn(),
}));
const fixtures = vi.hoisted(() => ({
  user: [] as Record<string, unknown>[],
  session: [] as Record<string, unknown>[],
  account: [] as Record<string, unknown>[],
  verification: [] as Record<string, unknown>[],
}));
const policy = vi.hoisted(() => ({ consent: true, legal: true, deletion: true }));
const recovery = vi.hoisted(() => ({ begin: vi.fn(), provision: vi.fn(), complete: vi.fn(), abortSignup: vi.fn() }));
const rateTransport = vi.hoisted(() => ({ send: vi.fn() }));
vi.mock("server-only", () => ({}));
vi.mock("@datar-platform/better-auth-dynamodb", async importOriginal => {
  const { memoryAdapter } = await import("better-auth/adapters/memory");
  return { ...await importOriginal<typeof import("@datar-platform/better-auth-dynamodb")>(),
    dynamoAdapter: () => memoryAdapter(fixtures) };
});
vi.mock("@/lib/account/database", () => ({
  accountDatabase: () => rateTransport,
  gameAccountStore: () => game,
  accountRecoveryQueue: () => recovery,
  consentVersions: () => ({ terms: "2026-12-23", privacy: "2026-12-23" }),
  requiredServerConfig: (key: string) => ({
    BETTER_AUTH_URL: "https://codigdex.example.invalid",
    BETTER_AUTH_SECRET: "fixture-only-secret-with-at-least-32-characters",
    CODIGDEX_AUTH_TABLE: "fixture-auth",
    CODIGDEX_SAVES_TABLE: "fixture-saves",
  } as Record<string, string>)[key],
}));
vi.mock("@/lib/account/consentIntent", () => ({ hasConsentIntent: async () => policy.consent }));
vi.mock("@/lib/account/legalDocuments", () => ({ accountLegalReady: async () => policy.legal }));
vi.mock("@/lib/account/deletionProof", async importOriginal => ({
  ...await importOriginal<typeof import("@/lib/account/deletionProof")>(),
  hasDeletionProof: async () => policy.deletion,
}));

import { serverAuth } from "@/lib/account/serverAuth";
import * as credentialSource from "@/lib/account/accountCredentials";

beforeEach(() => {
  for (const rows of Object.values(fixtures)) rows.splice(0);
  vi.clearAllMocks();
  policy.consent = true;
  policy.legal = true;
  policy.deletion = true;
  vi.stubEnv("NEXT_PUBLIC_CLOUD_SAVE_MODE", "aws");
  vi.stubEnv("BETTER_AUTH_SECRET", "fixture-only-secret-with-at-least-32-characters");
  for (const provider of ["GOOGLE", "NAVER", "KAKAO", "GITHUB"]) {
    vi.stubEnv(provider + "_CLIENT_ID", "fixture-client");
    vi.stubEnv(provider + "_CLIENT_SECRET", "fixture-secret");
  }
  game.profile.mockResolvedValue({ state: "active" });
  game.createProfile.mockResolvedValue(true);
  recovery.begin.mockResolvedValue(undefined);
  recovery.complete.mockResolvedValue(undefined);
  recovery.abortSignup.mockResolvedValue(undefined);
  rateTransport.send.mockResolvedValue({});
  recovery.provision.mockImplementation(async (...args: unknown[]) => {
    if (!await game.createProfile(...args)) throw new Error("fixture-profile-rejected");
  });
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
  it("keeps early OAuth state failures on the application's visible error callback", async () => {
    const auth = await serverAuth();
    const response = await auth.handler(new Request(
      "https://codigdex.example.invalid/api/auth/callback/google?code=fixture-invalid-code",
    ));
    expect(response.status).toBe(302);
    const target = new URL(response.headers.get("location")!);
    expect(target.origin).toBe("https://codigdex.example.invalid");
    expect(target.pathname).toBe("/auth/callback");
    expect(target.searchParams.get("error")).toBe("state_not_found");
    expect(fixtures.user).toHaveLength(0);
  });

  it("issues a deletion proof only after a real OAuth callback creates a new session for the intended owner", async () => {
    const a = await player();
    await a.context.internalAdapter.createAccount({ userId: a.user.id, providerId: "github", accountId: "123" });
    const original = await a.auth.api.getSession({ headers: a.headers });
    const proofModule = await vi.importActual<typeof import("@/lib/account/deletionProof")>("@/lib/account/deletionProof");
    const secret = (await credentialSource.accountCredentials()).secret;
    const intent = await proofModule.createDeletionIntent(a.user.id, original!.session.id, "github", secret);
    const origin = "https://codigdex.example.invalid";
    const begin = await a.auth.handler(new Request(origin + "/api/auth/sign-in/social", {
      method: "POST", headers: { origin, "content-type": "application/json" },
      body: JSON.stringify({ provider: "github", callbackURL: origin + "/auth/callback?flow=delete" }),
    }));
    const { url } = await begin.json() as { url: string };
    const cookies = begin.headers.getSetCookie().map(value => value.split(";")[0]);
    cookies.push(proofModule.deletionCookie("intent") + "=" + intent);
    vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockImplementation(async input => {
      const target = String(input instanceof Request ? input.url : input);
      if (target.includes("/login/oauth/access_token")) return Response.json({ access_token: "fixture-token", token_type: "bearer", scope: "user:email" });
      if (target.endsWith("/user/emails")) return Response.json([{ email: a.user.email, primary: true, verified: true }]);
      if (target.endsWith("/user")) return Response.json({ id: 123, login: "fixture", email: a.user.email });
      throw new Error("Unexpected fixture request");
    }));
    const finish = await a.auth.handler(new Request(origin + "/api/auth/callback/github?code=fixture&state=" +
      encodeURIComponent(new URL(url).searchParams.get("state")!), { headers: { cookie: cookies.join("; ") } }));
    expect(finish.status).toBe(302);
    const returned = finish.headers.getSetCookie().map(value => value.split(";")[0]).join("; ");
    expect(returned).toContain(proofModule.deletionCookie("proof") + "=");
    const authenticated = await a.auth.api.getSession({ headers: new Headers({ cookie: returned }) });
    expect(authenticated!.user.id).toBe(a.user.id);
    expect(authenticated!.session.id).not.toBe(original!.session.id);
    expect(await proofModule.hasDeletionProof(new Headers({ cookie: returned }), a.user.id, authenticated!.session.id, secret)).toBe(true);
  });

  it("rejects deletion without social reauthentication before recording any deletion intent", async () => {
    const a = await player();
    policy.deletion = false;
    await expect(a.auth.api.deleteUser({ headers: a.headers, body: {} }))
      .rejects.toThrow("Social reauthentication is required");
    expect(recovery.begin).not.toHaveBeenCalledWith("delete", a.user.id, expect.any(Number));
    expect(game.deleteAccount).not.toHaveBeenCalled();
  });

  it("rejects the unused email-token deletion callback instead of exposing another deletion path", async () => {
    const a = await player();
    const response = await a.auth.handler(new Request("https://codigdex.example.invalid/api/auth/delete-user/callback?token=fixture-token"));
    expect(response.status).toBe(403);
    await expect(a.auth.api.deleteUser({ headers: a.headers, body: { token: "fixture-token" } }))
      .rejects.toThrow("Email-token deletion is not supported");
    expect(game.deleteAccount).not.toHaveBeenCalled();
  });

  it("keeps owner-bound deletion reauthentication available while new legal publication is closed", async () => {
    const a = await player();
    const session = await a.auth.api.getSession({ headers: a.headers });
    const proofModule = await vi.importActual<typeof import("@/lib/account/deletionProof")>("@/lib/account/deletionProof");
    const intent = await proofModule.createDeletionIntent(a.user.id, session!.session.id, "google",
      (await credentialSource.accountCredentials()).secret);
    policy.legal = false;
    const origin = "https://codigdex.example.invalid";
    const request = (signup = false, token = intent) => new Request(origin + "/api/auth/sign-in/social", {
      method: "POST", headers: { origin, "content-type": "application/json",
        authorization: a.headers.get("authorization")!, cookie: proofModule.deletionCookie("intent") + "=" + token },
      body: JSON.stringify({ provider: "google", requestSignUp: signup, callbackURL: origin + "/auth/callback?flow=delete" }),
    });
    expect((await a.auth.handler(request())).status).toBe(200);
    expect((await a.auth.handler(request(true))).status).toBe(403);
    expect((await a.auth.handler(request(false, intent + "forged"))).status).toBe(403);
  });

  it("uses the distributed storage for HTTP auth limits and fails closed on storage outages", async () => {
    const auth = await serverAuth();
    const context = await auth.$context;
    context.rateLimit.enabled = true;
    const request = () => new Request("https://codigdex.example.invalid/api/auth/get-session");
    try {
      rateTransport.send.mockRejectedValueOnce(Object.assign(new Error("private-rate-error"), {
        name: "ConditionalCheckFailedException",
      }));
      expect((await auth.handler(request())).status).toBe(429);
      expect(rateTransport.send).toHaveBeenCalledOnce();
      rateTransport.send.mockRejectedValueOnce(new Error("private-backend-secret"));
      await expect(auth.handler(request())).rejects.toThrow("Account rate limiter unavailable");
    } finally { context.rateLimit.enabled = false; }
  });

  it("uses the same generated id for durable signup recovery and the actual auth row", async () => {
    const a = await player();
    expect(recovery.begin).toHaveBeenCalledWith("signup", a.user.id, expect.any(Number));
    expect(recovery.provision).toHaveBeenCalledWith(a.user.id, expect.any(Object), expect.any(String));
    expect(recovery.complete).not.toHaveBeenCalledWith("signup", a.user.id);
    await link(a, "google");
    expect(recovery.complete).toHaveBeenCalledWith("signup", a.user.id);
  });

  it("fails signup before inserting an auth user if durable recovery cannot be recorded", async () => {
    recovery.begin.mockRejectedValueOnce(new Error("private-queue-error"));
    await expect(player()).rejects.toThrow();
    expect(fixtures.user).toEqual([]);
    expect(game.createProfile).not.toHaveBeenCalled();
  });

  it("retains deletion recovery when the final purge fails after session invalidation", async () => {
    const a = await player();
    recovery.complete.mockClear();
    game.finalizeDeletion.mockRejectedValueOnce(new Error("fixture-purge-outage"));
    await expect(a.auth.api.deleteUser({ headers: a.headers, body: {} })).rejects.toThrow();
    expect(recovery.begin).toHaveBeenCalledWith("delete", a.user.id, expect.any(Number));
    expect(recovery.complete).not.toHaveBeenCalledWith("delete", a.user.id);
    expect(await a.auth.api.getSession({ headers: a.headers })).toBeNull();
  });

  it("requests only identity/email scopes from Google and email access from GitHub", async () => {
    const auth = await serverAuth();
    for (const [provider, scopes] of [["google", ["openid", "email"]], ["github", ["user:email"]]] as const) {
      const result = await auth.api.signInSocial({ body: { provider } });
      const params = new URL(result.url!).searchParams;
      expect(params.get("scope")?.split(/[ ,]+/).sort()).toEqual([...scopes].sort());
      expect(params.has("include_granted_scopes")).toBe(false);
    }
    const naver = await auth.api.signInSocial({ body: { provider: "naver" } });
    expect(new URL(naver.url!).searchParams.has("scope")).toBe(false);
  });

  it("discards profile, session tracking fields and stored identity tokens on creation and update", async () => {
    const a = await player();
    await a.context.internalAdapter.updateUser(a.user.id, {
      name: "Private Name", image: "https://example.invalid/private-avatar",
    });
    expect(await a.context.internalAdapter.findUserById(a.user.id))
      .toMatchObject({ name: "Codigdex Player", image: null });
    const session = await a.context.internalAdapter.createSession(a.user.id, false, {
      ipAddress: "192.0.2.10", userAgent: "private-browser",
    });
    expect(session).toMatchObject({ ipAddress: null, userAgent: null });
    await a.context.internalAdapter.updateSession(session!.token, {
      ipAddress: "192.0.2.11", userAgent: "private-browser-updated",
    });
    expect(fixtures.session.find(row => row.token === session!.token))
      .toMatchObject({ ipAddress: null, userAgent: null });
    const account = await a.context.internalAdapter.createAccount({
      userId: a.user.id, providerId: "google", accountId: "fixture-subject", idToken: "private-claims",
    });
    expect(account).toMatchObject({ idToken: null });
    await a.context.internalAdapter.updateAccount(account.id, { idToken: "updated-private-claims" });
    expect(fixtures.account.find(row => row.id === account.id)).toMatchObject({ idToken: null });
  });

  it("does not report deletion success if the final game profile purge fails", async () => {
    const a = await player();
    game.finalizeDeletion.mockRejectedValueOnce(new Error("fixture-database-outage"));
    await expect(a.auth.api.deleteUser({ headers: a.headers, body: {} })).rejects.toThrow();
    expect(game.deleteAccount).toHaveBeenCalledWith(a.user.id, expect.any(String));
    expect(await a.context.internalAdapter.findUserById(a.user.id)).toBeNull();
    expect(await a.auth.api.getSession({ headers: a.headers })).toBeNull();
  });

  it.each(["rejected", "unavailable"])("rolls back the auth user when profile creation is %s", async failure => {
    if (failure === "rejected") game.createProfile.mockResolvedValueOnce(false);
    else game.createProfile.mockRejectedValueOnce(new Error("fixture-write-outage"));
    await expect(player()).rejects.toThrow("Account signup could not be completed");
    expect(fixtures.user).toEqual([]);
    expect(fixtures.account).toEqual([]);
    expect(fixtures.session).toEqual([]);
    const retry = await player();
    expect(retry.user.email).toBe("player@example.invalid");
  });

  it("rejects missing profiles and removes a session inserted during deletion", async () => {
    const a = await player();
    game.profile.mockResolvedValueOnce(null);
    expect(await a.context.internalAdapter.createSession(a.user.id)).toBeNull();
    const count = fixtures.session.length;
    game.profile.mockResolvedValueOnce({ state: "active" }).mockResolvedValueOnce(null);
    await expect(a.context.internalAdapter.createSession(a.user.id)).rejects.toThrow("Account is no longer active");
    expect(fixtures.session).toHaveLength(count);
  });

  it("keeps abandoned provider-link state out of database verification rows", async () => {
    const a = await player();
    await link(a, "google");
    const response = await a.auth.handler(new Request("https://codigdex.example.invalid/api/auth/link-social", {
      method: "POST", headers: { authorization: a.headers.get("authorization")!,
        origin: "https://codigdex.example.invalid", "content-type": "application/json" },
      body: JSON.stringify({ provider: "naver" }),
    }));
    expect(response.status).toBe(200);
    expect(response.headers.getSetCookie().some(cookie => cookie.includes("oauth_state="))).toBe(true);
    expect(fixtures.verification).toEqual([]);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 200 })));
    await a.auth.api.deleteUser({ headers: a.headers, body: {} });
    expect(fixtures.verification).toEqual([]);
  });

  it.each([false, true])("links NAVER only through an explicit fresh-session connection (%s)", async explicit => {
    const owner = await player();
    await link(owner, "google");
    game.createProfile.mockClear();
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
    expect(game.createProfile).not.toHaveBeenCalled();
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
        return Response.json({ id: 123, login: "fixture-player", name: "Private Name", avatar_url: "https://example.invalid/private-avatar", email: "new-player@example.invalid" });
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
      expect(game.createProfile).toHaveBeenCalledTimes(1);
      expect(fixtures.user[0]).toMatchObject({ name: "Codigdex Player", image: null });
      expect(finish.headers.get("location")).not.toContain("error=");
    } else {
      expect(game.createProfile).not.toHaveBeenCalled();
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
    expect(game.finalizeDeletion).toHaveBeenCalledWith(a.user.id);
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

  it("one account deletion revokes all four linked providers and removes all their identities and sessions", async () => {
    const a = await player();
    for (const provider of ["google", "naver", "kakao", "github"]) await link(a, provider);
    const secondSession = await a.context.internalAdapter.createSession(a.user.id);
    expect(secondSession).toBeTruthy();
    const fetcher = vi.fn<typeof fetch>().mockImplementation(async input => {
      const target = String(input instanceof Request ? input.url : input);
      if (target === "https://oauth2.googleapis.com/revoke" || target === "https://nid.naver.com/oauth2.0/revoke") {
        return new Response(null, { status: 200 });
      }
      if (target === "https://kapi.kakao.com/v1/user/unlink") return Response.json({ id: 123 });
      if (target === "https://api.github.com/applications/fixture-client/grant") return new Response(null, { status: 204 });
      throw new Error("Unexpected fixture request");
    });
    vi.stubGlobal("fetch", fetcher);
    await a.auth.api.deleteUser({ headers: a.headers, body: {} });
    expect(fetcher.mock.calls.map(([input]) => String(input instanceof Request ? input.url : input)).sort()).toEqual([
      "https://api.github.com/applications/fixture-client/grant",
      "https://kapi.kakao.com/v1/user/unlink",
      "https://nid.naver.com/oauth2.0/revoke",
      "https://oauth2.googleapis.com/revoke",
    ]);
    expect(game.deleteAccount).toHaveBeenCalledExactlyOnceWith(a.user.id, expect.any(String));
    expect(game.finalizeDeletion).toHaveBeenCalledExactlyOnceWith(a.user.id);
    expect(await a.context.internalAdapter.findAccounts(a.user.id)).toEqual([]);
    expect(await a.context.internalAdapter.findUserById(a.user.id)).toBeNull();
    expect(await a.auth.api.getSession({ headers: a.headers })).toBeNull();
    expect(await a.auth.api.getSession({ headers: new Headers({ authorization: "Bearer " + secondSession!.token }) })).toBeNull();
    expect(console.warn).not.toHaveBeenCalledWith("codigdex.account.provider_revocation_incomplete", expect.anything());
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

  it("refreshes an expired NAVER access token before current-contract revocation", async () => {
    const a = await player();
    const account = await link(a, "naver");
    const refreshToken = await symmetricEncrypt({ key: a.context.secretConfig, data: "fixture-refresh-token" });
    await a.context.internalAdapter.updateAccount(account.id, {
      accessTokenExpiresAt: new Date(Date.now() - 1000), refreshToken,
    });
    const requests: URLSearchParams[] = [];
    const fetcher = vi.fn<typeof fetch>().mockImplementation(async (url, options) => {
      const body = new URLSearchParams(String(options?.body));
      requests.push(body);
      if (body.get("grant_type") === "refresh_token") {
        expect(String(url)).toBe("https://nid.naver.com/oauth2.0/token");
        expect(body.get("refresh_token")).toBe("fixture-refresh-token");
        return Response.json({ access_token: "fresh-access-token", expires_in: 3600, token_type: "bearer" });
      }
      expect(String(url)).toBe("https://nid.naver.com/oauth2.0/revoke");
      expect(body.get("token")).toBe("fresh-access-token");
      expect(body.get("token_type_hint")).toBe("access_token");
      return new Response(null, { status: 200 });
    });
    vi.stubGlobal("fetch", fetcher);
    const tokens = vi.spyOn(a.auth.api, "getAccessToken");
    await a.auth.api.deleteUser({ headers: a.headers, body: {} });
    await expect(tokens.mock.results[0]?.value).resolves.toMatchObject({ accessToken: "fresh-access-token" });
    expect(requests.map(body => body.get("grant_type"))).toEqual(["refresh_token", null]);
    expect(console.warn).not.toHaveBeenCalled();
    expect(await a.auth.api.getSession({ headers: a.headers })).toBeNull();
  });
});
