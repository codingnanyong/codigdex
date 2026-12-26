import {
  isCloudSlot,
  parseCloudSnapshot,
  type CloudAccount,
  type CloudSlotId,
  type CloudSlotPayload,
  type CloudSlotSnapshot,
  type ConsentVersions,
} from "@codigdex/game-core/save/cloud";

export class CloudRequestError extends Error {
  constructor(readonly status: number, readonly code: string) { super(code); }
}

export interface CloudRemote {
  account(): Promise<CloudAccount>;
  consent(versions: ConsentVersions, minimumAgeConfirmed: boolean): Promise<CloudAccount>;
  slots(): Promise<CloudSlotSnapshot[]>;
  write(slot: CloudSlotId, revision: number | null, payload: CloudSlotPayload): Promise<CloudSlotSnapshot>;
  deleteAccount(): Promise<void>;
}

export function createCloudRemote(
  baseUrl: string,
  options: { ownerId: string; accessToken?: () => Promise<string>; fetch?: typeof fetch },
): CloudRemote {
  const url = new URL(baseUrl);
  if (url.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(url.hostname)) {
    throw new Error("Cloud API requires HTTPS");
  }
  if (url.username || url.password || url.search || url.hash) throw new Error("Invalid cloud API URL");
  const base = baseUrl.replace(/\/$/, "");
  const transport = options.fetch ?? fetch;
  async function request(path: string, method = "GET", body?: unknown): Promise<unknown> {
    const token = await options.accessToken?.();
    if (options.accessToken && !token) throw new CloudRequestError(401, "authentication_required");
    const response = await transport(base + "/v1" + path, {
      method,
      headers: {
        ...(token ? { authorization: "Bearer " + token } : {}),
        "content-type": "application/json",
        "x-codigdex-owner": options.ownerId,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      credentials: options.accessToken ? "omit" : "same-origin",
      redirect: "error",
      signal: AbortSignal.timeout(15_000),
    });
    const data: unknown = await response.json();
    if (!response.ok) {
      const code = data && typeof data === "object" && "error" in data && typeof data.error === "string"
        ? data.error : "request_failed";
      throw new CloudRequestError(response.status, code);
    }
    return data;
  }
  function account(value: unknown): CloudAccount {
    const data = value as CloudAccount;
    const valid = (versions: ConsentVersions) =>
      versions && typeof versions.terms === "string" && typeof versions.privacy === "string";
    if (!data || !valid(data.requiredConsent) || (data.consent !== null && !valid(data.consent))) {
      throw new Error("Invalid cloud account response");
    }
    return data;
  }
  return {
    async account() { return account(await request("/account")); },
    async consent(versions, minimumAgeConfirmed) {
      return account(await request("/account/consent", "PUT", { ...versions, minimumAgeConfirmed }));
    },
    async slots() {
      const result = await request("/saves") as { slots?: unknown[] };
      if (!Array.isArray(result.slots) || result.slots.length > 3) throw new Error("Invalid cloud saves");
      const slots = result.slots.map(parseCloudSnapshot);
      if (slots.some(slot => !slot) || new Set(slots.map(slot => slot?.slot)).size !== slots.length) {
        throw new Error("Invalid cloud saves");
      }
      return slots as CloudSlotSnapshot[];
    },
    async write(slot, revision, payload) {
      if (!isCloudSlot(slot)) throw new Error("Unknown save slot");
      const saved = parseCloudSnapshot(await request("/saves/" + slot, "PUT", {
        expectedRevision: revision, payload,
      }));
      if (!saved || saved.slot !== slot || saved.revision !== (revision ?? 0) + 1) {
        throw new Error("Invalid cloud write response");
      }
      return saved;
    },
    async deleteAccount() { await request("/account", "DELETE"); },
  };
}
