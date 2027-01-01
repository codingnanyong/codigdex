import { createAccountApi } from "@codigdex/game-cloud/api";
import { serverAuth, serverDeletionAuth } from "@/lib/account/serverAuth";
import { consentVersions, gameAccountStore, requiredServerConfig } from "@/lib/account/database";
import { accountLegalReady } from "@/lib/account/legalDocuments";
import { AccountBodyTooLarge, readAccountBody } from "@/lib/account/requestBody";
import { limitAccountRequest } from "@/lib/account/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function handler(request: Request, context: { params: Promise<{ path: string[] }> }) {
  try {
    const globalLimit = await limitAccountRequest("cloud", undefined, request);
    if (globalLimit) return globalLimit;
    const auth = await serverAuth();
    const bearer = request.headers.get("authorization")?.startsWith("Bearer ");
    const authHeaders = new Headers(request.headers);
    // A bearer request must authenticate its token without falling back to a cookie.
    if (bearer) authHeaders.delete("cookie");
    const session = await auth.api.getSession({ headers: authHeaders });
    if (!session) return Response.json({ error: "authentication_required" }, { status: 401 });
    if (request.headers.get("x-codigdex-owner") !== session.user.id) {
      return Response.json({ error: "account_changed" }, { status: 409 });
    }
    const origin = new URL(requiredServerConfig("BETTER_AUTH_URL")).origin;
    const suppliedOrigin = request.headers.get("origin");
    const trustedOrigin = suppliedOrigin === origin || (bearer && suppliedOrigin === "codigdex://");
    if (request.method !== "GET" && (request.headers.get("sec-fetch-site") === "cross-site" ||
        (suppliedOrigin !== null && !trustedOrigin) || (!bearer && !trustedOrigin))) {
      return Response.json({ error: "invalid_origin" }, { status: 403 });
    }
    const segments = (await context.params).path;
    const rawPath = "/v1/" + segments.join("/");
    // A previous delete may already have tombstoned the profile. Keep the
    // authenticated, fresh-session retry path open under the global budget.
    if (!(rawPath === "/v1/account" && request.method === "DELETE")) {
      const ownerLimit = await limitAccountRequest("cloud", session.user.id);
      if (ownerLimit) return ownerLimit;
    }
    if (request.method === "PUT" && !await accountLegalReady()) {
      return Response.json({ error: "legal_not_published" }, { status: 503 });
    }
    if (rawPath === "/v1/account" && request.method === "DELETE") {
      // The valid owner session and origin above replace the old social reauth.
      // A separate server-only instance leaves linking/unlinking freshness intact.
      return (await serverDeletionAuth()).api.deleteUser({ headers: authHeaders, body: {}, asResponse: true });
    }
    const api = createAccountApi({ store: gameAccountStore(), consent: consentVersions() });
    const result = await api({
      rawPath,
      body: request.method === "GET" ? undefined : await readAccountBody(request),
      requestContext: { http: { method: request.method } },
    }, session.user.id);
    return new Response(result.body, { status: result.statusCode, headers: result.headers });
  } catch (error) {
    if (error instanceof AccountBodyTooLarge) {
      return Response.json({ error: "payload_too_large" }, { status: 413 });
    }
    console.error("codigdex.account.request_failed", { method: request.method });
    return Response.json({ error: "temporarily_unavailable" }, { status: 503 });
  }
}

export { handler as GET, handler as PUT, handler as DELETE };
