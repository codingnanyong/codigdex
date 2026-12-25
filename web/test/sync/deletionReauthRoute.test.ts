import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createDeletionIntent, completeDeletionReauth, deletionCookie } from "@/lib/account/deletionProof";

const mocks = vi.hoisted(() => ({ session: vi.fn(), accounts: vi.fn(), set: vi.fn() }));
vi.mock("@/lib/account/serverAuth", () => ({ serverAuth: async () => ({
  api: { getSession: mocks.session }, $context: Promise.resolve({ internalAdapter: { findAccounts: mocks.accounts } }),
}) }));
vi.mock("@/lib/account/database", () => ({ requiredServerConfig: () => "https://example.invalid" }));
vi.mock("@/lib/account/accountCredentials", () => ({ accountCredentials: async () => ({ secret: "fixture-secret-for-deletion-proof-at-least-32-characters" }) }));
vi.mock("@/lib/account/rateLimit", () => ({ limitAccountRequest: async () => null }));
vi.mock("next/headers", () => ({ cookies: async () => ({ set: mocks.set }) }));
import { GET, POST } from "@/app/api/cloud/reauth/route";

const secret = "fixture-secret-for-deletion-proof-at-least-32-characters";
function request(method = "POST", body = '{"provider":"google"}', headers: Record<string, string> = {}) {
  return new Request("https://example.invalid/api/cloud/reauth", { method,
    headers: { origin: "https://example.invalid", "content-type": "application/json", "x-codigdex-owner": "owner", ...headers },
    ...(method === "POST" ? { body } : {}),
  });
}
beforeEach(() => {
  vi.clearAllMocks();
  mocks.session.mockResolvedValue({ user: { id: "owner", email: "fixture@example.invalid" }, session: { id: "new" } });
  mocks.accounts.mockResolvedValue([{ providerId: "google" }]);
});
afterEach(() => vi.restoreAllMocks());
describe("owner-bound social reauthentication preparation", () => {
  it("prepares only a linked provider for the verified current owner", async () => {
    expect((await POST(request())).status).toBe(200);
    expect(mocks.accounts).toHaveBeenCalledWith("owner");
    expect(mocks.set).toHaveBeenCalledWith(deletionCookie("intent"), expect.any(String), expect.objectContaining({
      httpOnly: true, secure: true, sameSite: "lax", maxAge: 600,
    }));
    expect(mocks.set).toHaveBeenCalledWith(deletionCookie("proof"), "", expect.objectContaining({ maxAge: 0 }));
  });
  it("rejects cross-origin, switched-owner and unlinked-provider requests", async () => {
    expect((await POST(request("POST", undefined, { origin: "https://other.invalid" }))).status).toBe(403);
    expect((await POST(request("POST", undefined, { "x-codigdex-owner": "other" }))).status).toBe(409);
    expect((await POST(request("POST", '{"provider":"github"}'))).status).toBe(403);
    expect(mocks.set).not.toHaveBeenCalled();
  });
  it("rejects oversized and malformed bodies", async () => {
    expect((await POST(request("POST", "x".repeat(1025)))).status).toBe(413);
    expect((await POST(request("POST", "{"))).status).toBe(400);
    expect(mocks.set).not.toHaveBeenCalled();
  });
  it("reports successful identity confirmation only with a proof for this exact session", async () => {
    expect((await GET(request("GET"))).status).toBe(403);
    const intent = await createDeletionIntent("owner", "old", "google", secret);
    const proof = await completeDeletionReauth(new Headers({ cookie: deletionCookie("intent") + "=" + intent }),
      "google", { id: "new", userId: "owner", createdAt: new Date() }, secret);
    const response = await GET(request("GET", undefined, { cookie: deletionCookie("proof") + "=" + proof }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ id: "owner", email: "fixture@example.invalid" });
    mocks.session.mockResolvedValueOnce({ user: { id: "other" }, session: { id: "new" } });
    expect((await GET(request("GET", undefined, { cookie: deletionCookie("proof") + "=" + proof }))).status).toBe(403);
  });
});
