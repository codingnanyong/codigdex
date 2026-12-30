import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ limit: vi.fn(), handler: vi.fn(), auth: vi.fn() }));
vi.mock("@/lib/account/rateLimit", () => ({ limitAccountRequest: mocks.limit }));
vi.mock("@/lib/account/serverAuth", () => ({ serverAuth: mocks.auth }));
vi.mock("@/lib/account/awsRuntime", () => ({
  requiredServerConfig: () => "https://codigdex.example.invalid",
}));
import { GET, POST } from "@/app/api/auth/[...all]/route";
beforeEach(() => {
  vi.clearAllMocks();
  mocks.limit.mockResolvedValue(null);
  mocks.auth.mockResolvedValue({ handler: mocks.handler });
  mocks.handler.mockImplementation(async (request: Request) => Response.json({ body: await request.text() }));
});

describe("auth HTTP boundary", () => {
  it.each(["delete-user", "delete-user/callback"])("blocks the alternate deletion endpoint %s", async path => {
    expect((await POST(new Request("https://codigdex.example.invalid/api/auth/" + path, { method: "POST" }))).status).toBe(403);
    expect(mocks.handler).not.toHaveBeenCalled();
    expect(mocks.auth).not.toHaveBeenCalled();
  });
  it.each([undefined, "fixture-only-cookie"])("rejects a foreign origin with cookie %s before auth or database access", async cookie => {
    const response = await POST(new Request("https://codigdex.example.invalid/api/auth/sign-in/social", {
      method: "POST", headers: { origin: "https://foreign.example.invalid", ...(cookie ? { cookie } : {}) },
      body: '{"provider":"google"}',
    }));
    expect(response.status).toBe(403);
    expect(mocks.limit).not.toHaveBeenCalled();
    expect(mocks.auth).not.toHaveBeenCalled();
    expect(mocks.handler).not.toHaveBeenCalled();
  });

  it.each(["https://codigdex.example.invalid", "codigdex://"])("preserves the trusted web/native origin %s", async origin => {
    const response = await POST(new Request("https://codigdex.example.invalid/api/auth/sign-in/social", {
      method: "POST", headers: { origin }, body: '{"provider":"google"}',
    }));
    expect(response.status).toBe(200);
    expect(mocks.handler).toHaveBeenCalledOnce();
  });

  it.each([undefined, "https://codigdex.example.invalid"])("rejects cross-site browser metadata with origin %s", async origin => {
    const response = await POST(new Request("https://codigdex.example.invalid/api/auth/sign-in/social", {
      method: "POST", headers: { "sec-fetch-site": "cross-site", ...(origin ? { origin } : {}) },
      body: '{"provider":"google"}',
    }));
    expect(response.status).toBe(403);
    expect(mocks.handler).not.toHaveBeenCalled();
  });

  it("preserves the external GET OAuth callback", async () => {
    const response = await GET(new Request("https://codigdex.example.invalid/api/auth/callback/google", {
      headers: { origin: "https://accounts.google.com", "sec-fetch-site": "cross-site" },
    }));
    expect(response.status).toBe(200);
    expect(mocks.handler).toHaveBeenCalledOnce();
  });

  it("bounds streamed POST bodies before Better Auth parses them", async () => {
    const response = await POST(new Request("https://codigdex.example.invalid/api/auth/sign-in/social", {
      method: "POST", body: "x".repeat(16 * 1024 + 1),
    }));
    expect(response.status).toBe(413);
    expect(mocks.handler).not.toHaveBeenCalled();
  });

  it("preserves a bounded body from a native client without Origin", async () => {
    const response = await POST(new Request("https://codigdex.example.invalid/api/auth/sign-in/social", {
      method: "POST", body: '{"provider":"google"}',
    }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ body: '{"provider":"google"}' });
  });

  it("applies the shared global budget before entering authentication", async () => {
    mocks.limit.mockResolvedValueOnce(new Response(null, { status: 429 }));
    expect((await GET(new Request("https://codigdex.example.invalid/api/auth/get-session"))).status).toBe(429);
    expect(mocks.auth).not.toHaveBeenCalled();
  });

  it("turns an upstream limiter failure into a bounded 503 response", async () => {
    mocks.handler.mockRejectedValueOnce(new Error("private-limiter-storage-error"));
    const response = await GET(new Request("https://codigdex.example.invalid/api/auth/get-session"));
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: "account_service_unavailable" });
  });
});
