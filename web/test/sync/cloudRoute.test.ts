import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  session: vi.fn(), deleteUser: vi.fn(), legal: vi.fn(), api: vi.fn(), limit: vi.fn(),
}));
vi.mock("@/lib/account/serverAuth", () => ({
  serverAuth: () => ({ api: { getSession: mocks.session, deleteUser: mocks.deleteUser } }),
  serverDeletionAuth: () => ({ api: { deleteUser: mocks.deleteUser } }),
}));
vi.mock("@/lib/account/database", () => ({
  consentVersions: () => ({ terms: "2026-12-23", privacy: "2026-12-23" }),
  gameAccountStore: () => ({}),
  requiredServerConfig: () => "https://codigdex.vercel.app",
}));
vi.mock("@/lib/account/legalDocuments", () => ({ accountLegalReady: mocks.legal }));
vi.mock("@/lib/account/rateLimit", () => ({ limitAccountRequest: mocks.limit }));
vi.mock("@codigdex/game-cloud/api", () => ({ createAccountApi: () => mocks.api }));

import { GET, PUT, DELETE } from "@/app/api/cloud/v1/[...path]/route";
import { MAX_ACCOUNT_REQUEST_BYTES } from "@/lib/account/requestBody";

const context = (path = ["saves", "1"]) => ({ params: Promise.resolve({ path }) });
function request(method: string, headers: Record<string, string> = {}) {
  return new Request("https://codigdex.vercel.app/api/cloud/v1/saves/1", {
    method,
    headers: { "x-codigdex-owner": "player-a", ...headers },
    ...(method === "GET" ? {} : { body: "{}" }),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.session.mockResolvedValue({ user: { id: "player-a" } });
  mocks.legal.mockResolvedValue(true);
  mocks.limit.mockResolvedValue(null);
  mocks.api.mockResolvedValue({ statusCode: 200, body: "{}", headers: {} });
  mocks.deleteUser.mockResolvedValue(Response.json({ success: true }));
});

describe("verified cloud transport boundary", () => {
  it("rejects globally limited traffic before session or game access", async () => {
    mocks.limit.mockResolvedValueOnce(Response.json({ error: "too_many_requests" }, { status: 429 }));
    expect((await GET(request("GET"), context())).status).toBe(429);
    expect(mocks.session).not.toHaveBeenCalled();
    expect(mocks.api).not.toHaveBeenCalled();
  });

  it("limits the verified owner independently of the caller's owner header", async () => {
    mocks.limit.mockResolvedValueOnce(null).mockResolvedValueOnce(new Response(null, { status: 429 }));
    expect((await PUT(request("PUT", { origin: "https://codigdex.vercel.app" }), context())).status).toBe(429);
    expect(mocks.limit).toHaveBeenLastCalledWith("cloud", "player-a");
    expect(mocks.api).not.toHaveBeenCalled();
  });

  it("rejects an unauthenticated request before any game access", async () => {
    mocks.session.mockResolvedValue(null);
    expect((await GET(request("GET"), context())).status).toBe(401);
    expect(mocks.api).not.toHaveBeenCalled();
  });

  it("rejects an old tab after its authentication cookie changes accounts", async () => {
    mocks.session.mockResolvedValue({ user: { id: "player-b" } });
    const result = await PUT(request("PUT", { origin: "https://codigdex.vercel.app" }), context());
    expect(result.status).toBe(409);
    expect(await result.json()).toEqual({ error: "account_changed" });
    expect(mocks.api).not.toHaveBeenCalled();
  });

  it.each([undefined, "https://other.example"])("rejects cookie mutations from origin %s", async origin => {
    expect((await PUT(request("PUT", origin ? { origin } : {}), context())).status).toBe(403);
    expect(mocks.api).not.toHaveBeenCalled();
  });

  it("uses the verified principal for same-origin browser saves", async () => {
    const result = await PUT(request("PUT", { origin: "https://codigdex.vercel.app" }), context());
    expect(result.status).toBe(200);
    expect(mocks.api).toHaveBeenCalledWith(expect.objectContaining({ rawPath: "/v1/saves/1" }), "player-a");
  });

  it("accepts a verified native bearer session without a browser origin", async () => {
    expect((await PUT(request("PUT", {
      authorization: "Bearer native-session", cookie: "codigdex.session_token=browser-cookie",
    }), context())).status).toBe(200);
    const headers = mocks.session.mock.calls[0][0].headers as Headers;
    expect(headers.get("cookie")).toBeNull();
    expect(headers.get("authorization")).toBe("Bearer native-session");
    expect(mocks.api).toHaveBeenCalledWith(expect.anything(), "player-a");
  });

  it("closes writes while legal publication is pending", async () => {
    mocks.legal.mockResolvedValue(false);
    expect((await PUT(request("PUT", { origin: "https://codigdex.vercel.app" }), context())).status).toBe(503);
    expect(mocks.api).not.toHaveBeenCalled();
  });

  it("delegates owner-checked deletion without requiring social reauthentication", async () => {
    const response = Response.json({ success: true });
    mocks.deleteUser.mockResolvedValue(response);
    const result = await DELETE(request("DELETE", { origin: "https://codigdex.vercel.app" }), context(["account"]));
    expect(result).toBe(response);
    expect(mocks.deleteUser).toHaveBeenCalledWith(expect.objectContaining({ body: {}, asResponse: true }));
    expect(mocks.api).not.toHaveBeenCalled();
    expect(mocks.limit).toHaveBeenCalledTimes(1);
    expect(mocks.limit).toHaveBeenCalledWith("cloud", undefined, expect.any(Request));
  });

  it.each([
    {},
    { origin: "https://other.example" },
    { origin: "https://codigdex.vercel.app", "sec-fetch-site": "cross-site" },
    { origin: "https://other.example", authorization: "Bearer native-session" },
  ] as Record<string, string>[])("rejects deletion from an untrusted browser request: %s", async headers => {
    expect((await DELETE(request("DELETE", headers), context(["account"]))).status).toBe(403);
    expect(mocks.deleteUser).not.toHaveBeenCalled();
  });

  it("rejects a mismatched owner before deletion", async () => {
    mocks.session.mockResolvedValue({ user: { id: "player-b" } });
    expect((await DELETE(request("DELETE", { origin: "https://codigdex.vercel.app" }), context(["account"]))).status).toBe(409);
    expect(mocks.deleteUser).not.toHaveBeenCalled();
  });

  it("rejects deletion after session expiration", async () => {
    mocks.session.mockResolvedValue(null);
    expect((await DELETE(request("DELETE", { origin: "https://codigdex.vercel.app" }), context(["account"]))).status).toBe(401);
    expect(mocks.deleteUser).not.toHaveBeenCalled();
  });

  it.each([undefined, "codigdex://"])("permits account deletion with a native bearer session and origin %s", async origin => {
    const result = await DELETE(request("DELETE", { authorization: "Bearer native-session", cookie: "wrong-browser-session", ...(origin ? { origin } : {}) }), context(["account"]));
    expect(result.status).toBe(200);
    const headers = mocks.deleteUser.mock.calls[0][0].headers as Headers;
    expect(headers.get("cookie")).toBeNull();
    expect(headers.get("authorization")).toBe("Bearer native-session");
  });

  it("fails closed without exposing backend details", async () => {
    const logger = vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.session.mockRejectedValue(new Error("private backend details"));
    const result = await GET(request("GET"), context());
    expect(result.status).toBe(503);
    expect(await result.text()).not.toContain("private");
    expect(logger).toHaveBeenCalledWith("codigdex.account.request_failed", { method: "GET" });
    logger.mockRestore();
  });

  it("rejects oversized streamed requests before passing the body to the game API", async () => {
    const oversized = new Request("https://codigdex.vercel.app/api/cloud/v1/saves/1", {
      method: "PUT",
      headers: { "x-codigdex-owner": "player-a", origin: "https://codigdex.vercel.app" },
      body: "a".repeat(MAX_ACCOUNT_REQUEST_BYTES + 1),
    });
    const result = await PUT(oversized, context());
    expect(result.status).toBe(413);
    expect(await result.json()).toEqual({ error: "payload_too_large" });
    expect(mocks.api).not.toHaveBeenCalled();
  });
});
