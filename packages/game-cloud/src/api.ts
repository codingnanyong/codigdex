import {
  isCloudSlot,
  isRevision,
  MAX_CLOUD_SLOT_BYTES,
  parseCloudPayload,
  type ConsentVersions,
} from "@codigdex/game-core/save/cloud";
import type { AccountStore } from "./store";

export interface ApiEvent {
  rawPath: string;
  body?: string | null;
  isBase64Encoded?: boolean;
  requestContext: {
    http: { method: string };
  };
}

export interface ApiOptions {
  store: AccountStore;
  consent: ConsentVersions;
  now?: () => string;
}

class RequestError extends Error {
  constructor(readonly status: number, readonly code: string) { super(code); }
}

function reply(statusCode: number, value: unknown) {
  return {
    statusCode,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
    body: JSON.stringify(value),
  };
}

function readBody(event: ApiEvent): Record<string, unknown> {
  if (event.isBase64Encoded || !event.body) throw new RequestError(400, "invalid_request");
  if (Buffer.byteLength(event.body) > MAX_CLOUD_SLOT_BYTES + 1024) {
    throw new RequestError(413, "payload_too_large");
  }
  try {
    const value: unknown = JSON.parse(event.body);
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value as Record<string, unknown>;
    }
  } catch { /* Return a bounded public error, never the request body. */ }
  throw new RequestError(400, "invalid_request");
}

/** The server supplies the user id only after validating the web/mobile session. */
export function createAccountApi(options: ApiOptions) {
  return async (event: ApiEvent, authenticatedUserId: string | null) => {
    try {
      const userId = authenticatedUserId;
      if (typeof userId !== "string" || !/^[a-zA-Z0-9_-]{1,128}$/.test(userId)) {
        throw new RequestError(401, "authentication_required");
      }
      const method = event.requestContext.http.method;
      const now = options.now?.() ?? new Date().toISOString();
      const profile = await options.store.profile(userId);
      if (profile?.state === "deleted") {
        if (method === "DELETE" && event.rawPath === "/v1/account") {
          await options.store.deleteAccount(userId, now);
          return reply(200, { deleted: true });
        }
        throw new RequestError(410, "account_deleted");
      }
      if (method === "GET" && event.rawPath === "/v1/account") {
        return reply(200, { consent: profile?.consent ?? null, requiredConsent: options.consent });
      }
      if (method === "PUT" && event.rawPath === "/v1/account/consent") {
        const body = readBody(event);
        if (body.terms !== options.consent.terms || body.privacy !== options.consent.privacy ||
            body.minimumAgeConfirmed !== true) throw new RequestError(400, "invalid_consent");
        if (!await options.store.consent(userId, options.consent, now)) {
          throw new RequestError(410, "account_deleted");
        }
        return reply(200, { consent: options.consent, requiredConsent: options.consent });
      }
      if (method === "DELETE" && event.rawPath === "/v1/account") {
        await options.store.deleteAccount(userId, now);
        return reply(200, { deleted: true });
      }
      if (!profile || profile.consent.terms !== options.consent.terms ||
          profile.consent.privacy !== options.consent.privacy) {
        throw new RequestError(403, "consent_required");
      }
      if (method === "GET" && event.rawPath === "/v1/saves") {
        return reply(200, { slots: await options.store.saves(userId) });
      }
      const match = /^\/v1\/saves\/([123])$/.exec(event.rawPath);
      const slot = Number(match?.[1]);
      if (method === "PUT" && isCloudSlot(slot)) {
        const body = readBody(event);
        if (body.expectedRevision !== null && !isRevision(body.expectedRevision)) {
          throw new RequestError(400, "invalid_revision");
        }
        const payload = parseCloudPayload(body.payload);
        if (!payload) throw new RequestError(400, "invalid_save");
        const saved = await options.store.write(userId, slot, body.expectedRevision, payload, now);
        return saved ? reply(200, saved) : reply(409, { error: "revision_conflict" });
      }
      throw new RequestError(404, "not_found");
    } catch (error) {
      if (error instanceof RequestError) return reply(error.status, { error: error.code });
      return reply(503, { error: "temporarily_unavailable" });
    }
  };
}
