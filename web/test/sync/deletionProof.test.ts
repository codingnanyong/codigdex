import { afterEach, describe, expect, it, vi } from "vitest";
import { SignJWT } from "jose";
import { hkdfSync } from "node:crypto";
import { createDeletionIntent, completeDeletionReauth, deletionCookie, hasDeletionProof } from "@/lib/account/deletionProof";

const secret = "fixture-only-deletion-proof-secret-over-32-characters";
const header = (kind: "intent" | "proof", token: string) => new Headers({ cookie: deletionCookie(kind) + "=" + token });
afterEach(() => { vi.useRealTimers(); vi.unstubAllEnvs(); });
describe("social reauthentication proof for account deletion", () => {
  it("rejects an auth-key or intent-key signature even with otherwise valid proof claims", async () => {
    for (const candidate of [new TextEncoder().encode(secret),
      new Uint8Array(hkdfSync("sha256", secret, "codigdex-account-deletion/v1", "intent", 32))]) {
      const token = await new SignJWT({ sub: "owner", sessionId: "new" }).setProtectedHeader({ alg: "HS256" })
        .setIssuer("codigdex-delete-proof").setAudience("codigdex-account-deletion")
        .setIssuedAt().setExpirationTime("5m").sign(candidate);
      expect(await hasDeletionProof(header("proof", token), "owner", "new", secret)).toBe(false);
    }
  });
  it("binds proof to the original owner and a newly authenticated session", async () => {
    const token = await createDeletionIntent("owner", "old-session", "google", secret);
    const session = { id: "new-session", userId: "owner", createdAt: new Date() };
    const proof = await completeDeletionReauth(header("intent", token), "google", session, secret);
    expect(proof).toEqual(expect.any(String));
    expect(await hasDeletionProof(header("proof", proof!), "owner", "new-session", secret)).toBe(true);
    expect(await hasDeletionProof(header("proof", proof!), "other-owner", "new-session", secret)).toBe(false);
    expect(await hasDeletionProof(header("proof", proof!), "owner", "other-session", secret)).toBe(false);
    expect(await hasDeletionProof(header("proof", token), "owner", "new-session", secret)).toBe(false);
  });
  it("rejects reused sessions, account switches, the wrong provider and forged intents", async () => {
    const token = await createDeletionIntent("owner", "old", "google", secret);
    const session = { id: "new", userId: "owner", createdAt: new Date() };
    for (const [headers, provider, candidate] of [
      [header("intent", token), "google", { ...session, id: "old" }],
      [header("intent", token), "google", { ...session, userId: "other" }],
      [header("intent", token), "github", session],
      [header("intent", token), "google", { ...session, createdAt: new Date(0) }],
      [header("intent", token + "forged"), "google", session],
      [new Headers(), "google", session],
    ] as const) expect(await completeDeletionReauth(headers, provider, candidate, secret)).toBeNull();
  });
  it("expires the intent after ten minutes and the proof after five minutes", async () => {
    vi.useFakeTimers();
    const token = await createDeletionIntent("owner", "old", "google", secret);
    const session = { id: "new", userId: "owner", createdAt: new Date() };
    const proof = await completeDeletionReauth(header("intent", token), "google", session, secret);
    vi.advanceTimersByTime(301_000);
    expect(await hasDeletionProof(header("proof", proof!), "owner", "new", secret)).toBe(false);
    vi.advanceTimersByTime(300_000);
    expect(await completeDeletionReauth(header("intent", token), "google", { ...session, createdAt: new Date() }, secret)).toBeNull();
  });
});
