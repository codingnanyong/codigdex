import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ load: vi.fn(), cookie: vi.fn() }));
vi.mock("@/lib/account/accountCredentials", () => ({ accountCredentials: state.load }));
vi.mock("@/lib/account/database", () => ({
  consentVersions: () => ({ terms: "2026-12-23", privacy: "2026-12-23" }),
  requiredServerConfig: () => "https://codigdex.vercel.app",
}));
vi.mock("@/lib/account/legalDocuments", () => ({ accountLegalReady: async () => true }));
vi.mock("next/headers", () => ({ cookies: async () => ({ set: state.cookie }) }));
vi.mock("@/lib/account/rateLimit", () => ({ limitAccountRequest: async () => null }));

import { createConsentIntent, hasConsentIntent, intentCookieName } from "@/lib/account/consentIntent";
import { POST } from "@/app/api/cloud/intent/route";

const secret = "fixture-only-key-from-secrets-manager-over-32-characters";
beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("BETTER_AUTH_SECRET", undefined);
  state.load.mockResolvedValue({ secret, providers: {} });
});
afterEach(() => { vi.unstubAllEnvs(); });

describe("consent signing uses the same managed account secret", () => {
  it("bounds streamed consent bodies and rejects malformed JSON without setting a cookie", async () => {
    for (const [body, status] of [[" ".repeat(4097), 413], ["{", 400], ["null", 400]] as const) {
      const response = await POST(new Request("https://codigdex.vercel.app/api/cloud/intent", {
        method: "POST", headers: { origin: "https://codigdex.vercel.app", "content-type": "application/json" }, body,
      }));
      expect(response.status).toBe(status);
    }
    expect(state.cookie).not.toHaveBeenCalled();
  });

  it("signs and verifies intent with no auth secret environment variable", async () => {
    const token = await createConsentIntent();
    const headers = new Headers({ cookie: intentCookieName() + "=" + token });
    expect(await hasConsentIntent(headers)).toBe(true);
    state.load.mockResolvedValue({ secret: secret + "-different", providers: {} });
    expect(await hasConsentIntent(headers)).toBe(false);
  });

  it("returns 503 with no cookie and no upstream details when the managed key is unavailable", async () => {
    state.load.mockRejectedValue(new Error("private-secret-response"));
    const request = new Request("https://codigdex.vercel.app/api/cloud/intent", {
      method: "POST",
      headers: { origin: "https://codigdex.vercel.app", "content-type": "application/json" },
      body: JSON.stringify({ terms: "2026-12-23", privacy: "2026-12-23", minimumAgeConfirmed: true }),
    });
    const result = await POST(request);
    expect(result.status).toBe(503);
    expect(await result.json()).toEqual({ error: "account_service_unavailable" });
    expect(state.cookie).not.toHaveBeenCalled();
    expect(await hasConsentIntent(new Headers({ cookie: intentCookieName() + "=existing-token" })))
      .toBe(false);
  });
});
