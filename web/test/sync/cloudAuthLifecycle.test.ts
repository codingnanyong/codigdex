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
vi.mock("@/lib/account/consentIntent", () => ({ hasConsentIntent: async () => true }));
vi.mock("@/lib/account/legalDocuments", () => ({ accountLegalReady: async () => true }));

import { serverAuth } from "@/lib/account/serverAuth";

beforeEach(() => {
  for (const rows of Object.values(fixtures)) rows.splice(0);
  vi.clearAllMocks();
  vi.stubEnv("NEXT_PUBLIC_CLOUD_SAVE_MODE", "aws");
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
  const auth = serverAuth();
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
