import { describe, expect, it } from "vitest";
import { createAccountApi, type ApiEvent } from "@codigdex/game-cloud/api";
import type { AccountProfile, AccountStore } from "@codigdex/game-cloud/store";
import {
  MAX_CLOUD_SLOT_BYTES,
  parseCloudPayload,
  type CloudSlotId,
  type CloudSlotPayload,
  type CloudSlotSnapshot,
} from "@codigdex/game-core/save/cloud";
import { createEmptySave } from "@codigdex/game-core/save/schema";

const versions = { terms: "2026-12-23", privacy: "2026-12-23" };
const now = "2026-12-23T03:00:00Z";
const payload = (): CloudSlotPayload => ({
  version: 1,
  save: { ...createEmptySave("ko"), ui: { tutorialOnboardingSeen: true, checkpointId: "git" } },
  records: { "codigdex:review:v1": JSON.stringify({ version: 1, entries: [] }) },
});

class MemoryAccounts implements AccountStore {
  profiles = new Map<string, AccountProfile>();
  rows = new Map<string, CloudSlotSnapshot>();
  async profile(user: string) { return this.profiles.get(user) ?? null; }
  async createProfile(user: string) {
    if (this.profiles.has(user)) return false;
    this.profiles.set(user, { state: "active", consent: versions, consentedAt: now, minimumAge: 14 });
    return true;
  }
  async consent(user: string) {
    if (this.profiles.get(user)?.state !== "active") return false;
    this.profiles.set(user, { state: "active", consent: versions, consentedAt: now, minimumAge: 14 });
    return true;
  }
  async saves(user: string) {
    return [...this.rows.entries()].filter(([key]) => key.startsWith(user + ":")).map(([, value]) => value);
  }
  async write(user: string, slot: CloudSlotId, expected: number | null, data: CloudSlotPayload) {
    const key = user + ":" + slot;
    if ((this.rows.get(key)?.revision ?? null) !== expected || this.profiles.get(user)?.state !== "active") return null;
    const row = { slot, revision: (expected ?? 0) + 1, updatedAt: now, payload: data };
    this.rows.set(key, row);
    return row;
  }
  async deleteAccount(user: string) {
    if (this.profiles.has(user)) this.profiles.set(user, { state: "deleted", consent: versions, consentedAt: now, minimumAge: 14 });
    for (const key of this.rows.keys()) if (key.startsWith(user + ":")) this.rows.delete(key);
  }
  async finalizeDeletion(user: string) {
    if (this.profiles.get(user)?.state === "active") throw new Error("Account still active");
    this.profiles.delete(user);
  }
}

type TestEvent = ApiEvent & { authenticatedUser: string | null; platform: string };
function event(method: string, rawPath: string, body?: unknown, user = "player-a", client = "web"): TestEvent {
  return {
    rawPath,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    requestContext: { http: { method } },
    authenticatedUser: user,
    platform: client,
  };
}

function fixture() {
  const store = new MemoryAccounts();
  for (const user of ["player-a", "player-b"]) store.profiles.set(user, {
    state: "active", consent: { terms: "old", privacy: "old" }, consentedAt: now, minimumAge: 14,
  });
  const handler = createAccountApi({ store, consent: versions, now: () => now });
  const api = (input: TestEvent) => handler(input, input.authenticatedUser);
  return { store, api };
}

describe("AWS account ownership and cross-platform saves", () => {
  it("requires current terms and age confirmation before any save", async () => {
    const { store, api } = fixture();
    expect((await api(event("GET", "/v1/saves"))).statusCode).toBe(403);
    expect((await api(event("PUT", "/v1/account/consent", { ...versions, minimumAgeConfirmed: false }))).statusCode).toBe(400);
    expect((await api(event("PUT", "/v1/account/consent", { ...versions, terms: "old", minimumAgeConfirmed: true }))).statusCode).toBe(400);
    expect(store.profiles.get("player-a")?.consent).toEqual({ terms: "old", privacy: "old" });
    expect((await api(event("PUT", "/v1/account/consent", { ...versions, minimumAgeConfirmed: true }))).statusCode).toBe(200);
    expect(store.profiles.get("player-a")?.consentedAt).toBe(now);
  });

  it("loads the same three account slots through web and mobile app clients", async () => {
    const { api } = fixture();
    await api(event("PUT", "/v1/account/consent", { ...versions, minimumAgeConfirmed: true }));
    for (const slot of [1, 2, 3]) {
      const saved = await api(event("PUT", "/v1/saves/" + slot, { expectedRevision: null, payload: payload() }));
      expect(saved.statusCode).toBe(200);
    }
    const mobile = await api(event("GET", "/v1/saves", undefined, "player-a", "mobile"));
    expect(JSON.parse(mobile.body).slots.map((row: CloudSlotSnapshot) => row.slot)).toEqual([1, 2, 3]);
    expect(JSON.parse(mobile.body).slots[0].payload.save.ui.checkpointId).toBe("git");
  });

  it("ignores caller-supplied user ids and isolates another account", async () => {
    const { api } = fixture();
    for (const user of ["player-a", "player-b"]) {
      await api(event("PUT", "/v1/account/consent", { ...versions, minimumAgeConfirmed: true }, user));
    }
    await api(event("PUT", "/v1/saves/1", { userId: "player-b", expectedRevision: null, payload: payload() }));
    const result = await api(event("GET", "/v1/saves", undefined, "player-b"));
    expect(JSON.parse(result.body).slots).toEqual([]);
  });

  it("allows only one of two concurrent writes with the same revision", async () => {
    const { api } = fixture();
    await api(event("PUT", "/v1/account/consent", { ...versions, minimumAgeConfirmed: true }));
    const results = await Promise.all([1, 2].map(() => api(event("PUT", "/v1/saves/1", {
      expectedRevision: null, payload: payload(),
    }))));
    expect(results.map(result => result.statusCode).sort()).toEqual([200, 409]);
    expect((await api(event("PUT", "/v1/saves/1", { expectedRevision: null, payload: payload() }))).statusCode).toBe(409);
  });

  it.each([null, "", "../another-user", "x".repeat(129)])("rejects invalid authenticated identity %s", async user => {
    const { api } = fixture();
    const input = event("GET", "/v1/account");
    input.authenticatedUser = user;
    expect((await api(input)).statusCode).toBe(401);
  });

  it("does not accept device tokens, storage metadata or an oversized payload", async () => {
    const data = payload();
    data.records["CognitoIdentityServiceProvider.token"] = "secret";
    expect(parseCloudPayload(data)).toBeUndefined();
    const { api } = fixture();
    await api(event("PUT", "/v1/account/consent", { ...versions, minimumAgeConfirmed: true }));
    expect((await api(event("PUT", "/v1/saves/1", { expectedRevision: null, payload: "x".repeat(MAX_CLOUD_SLOT_BYTES + 2048) }))).statusCode).toBe(413);
  });

  it("deletes all slots and blocks old access tokens from recreating the account", async () => {
    const { api, store } = fixture();
    await api(event("PUT", "/v1/account/consent", { ...versions, minimumAgeConfirmed: true }));
    await api(event("PUT", "/v1/saves/1", { expectedRevision: null, payload: payload() }));
    expect((await api(event("DELETE", "/v1/account"))).statusCode).toBe(200);
    expect((await api(event("PUT", "/v1/account/consent", { ...versions, minimumAgeConfirmed: true }))).statusCode).toBe(410);
    expect((await api(event("GET", "/v1/saves"))).statusCode).toBe(410);
    expect((await api(event("DELETE", "/v1/account"))).statusCode).toBe(200);
    await store.finalizeDeletion("player-a");
    expect((await api(event("PUT", "/v1/account/consent", { ...versions, minimumAgeConfirmed: true }))).statusCode).toBe(410);
    expect((await api(event("DELETE", "/v1/account"))).statusCode).toBe(200);
    expect(await store.profile("player-a")).toBeNull();
  });
});
