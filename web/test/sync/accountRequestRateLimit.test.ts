import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));

const mocks = vi.hoisted(() => ({ consume: vi.fn() }));
vi.mock("@codigdex/game-cloud/rateLimit", () => ({ createDynamoRateLimiter: () => ({ consume: mocks.consume }) }));
vi.mock("@/lib/account/accountCredentials", () => ({ accountCredentials: async () => ({ secret: "fixture-only-secret" }) }));
vi.mock("@/lib/account/database", () => ({ accountDatabase: () => ({}), requiredServerConfig: () => "fixture" }));
import { limitAccountRequest } from "@/lib/account/rateLimit";

const allowed = { allowed: true, retryAfter: null, inactive: false };
const request = (ip: string) => new Request("https://codigdex.example.invalid", { headers: { "x-forwarded-for": ip } });
beforeEach(() => { vi.clearAllMocks(); vi.stubEnv("VERCEL", "1"); mocks.consume.mockResolvedValue(allowed); });
afterEach(() => vi.unstubAllEnvs());

describe("account request budget isolation", () => {
  it("rejects an exhausted client before it consumes the global ceiling", async () => {
    mocks.consume.mockResolvedValueOnce({ ...allowed, allowed: false, retryAfter: 20 });
    const response = await limitAccountRequest("auth", undefined, request("192.0.2.1"));
    expect(response?.status).toBe(429);
    expect(mocks.consume).toHaveBeenCalledTimes(1);
    expect(mocks.consume.mock.calls[0][0]).toBe("auth:client:192.0.2.1");
  });

  it("gives different Vercel client addresses separate counters before the common ceiling", async () => {
    await limitAccountRequest("auth", undefined, request("192.0.2.1"));
    await limitAccountRequest("auth", undefined, request("192.0.2.2"));
    expect(mocks.consume.mock.calls.map(call => call[0])).toEqual([
      "auth:client:192.0.2.1", "auth:global", "auth:client:192.0.2.2", "auth:global",
    ]);
  });

  it("does not trust client-chosen forwarding headers outside Vercel or malformed lists", async () => {
    vi.stubEnv("VERCEL", "");
    await limitAccountRequest("auth", undefined, request("192.0.2.1"));
    expect(mocks.consume.mock.calls[0][0]).toBe("auth:client:unknown-client");
    vi.stubEnv("VERCEL", "1");
    await limitAccountRequest("auth", undefined, request("192.0.2.1, 192.0.2.2"));
    expect(mocks.consume.mock.calls[2][0]).toBe("auth:client:unknown-client");
  });

  it("retains atomic owner-profile protection without an anonymous shared bucket", async () => {
    mocks.consume.mockResolvedValueOnce({ ...allowed, allowed: false, inactive: true });
    expect((await limitAccountRequest("reauth", "fixture-player"))?.status).toBe(410);
    expect(mocks.consume).toHaveBeenCalledExactlyOnceWith("reauth:fixture-player", { window: 60, max: 120 }, "fixture-player");
  });
});
