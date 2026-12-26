import { cookies } from "next/headers";
import { createConsentIntent, intentCookieName } from "@/lib/account/consentIntent";
import { consentVersions, requiredServerConfig } from "@/lib/account/database";
import { accountLegalReady } from "@/lib/account/legalDocuments";
import { AccountBodyTooLarge, readAccountBody } from "@/lib/account/requestBody";
import { limitAccountRequest } from "@/lib/account/rateLimit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const origin = new URL(requiredServerConfig("BETTER_AUTH_URL")).origin;
    if (request.headers.get("origin") !== origin ||
        !request.headers.get("content-type")?.startsWith("application/json")) {
      return Response.json({ error: "invalid_origin" }, { status: 403 });
    }
    if (!await accountLegalReady()) return Response.json({ error: "legal_not_published" }, { status: 503 });
    const limited = await limitAccountRequest("consent", undefined, request);
    if (limited) return limited;
    let body;
    try { body = JSON.parse(await readAccountBody(request, 4096)); }
    catch (error) {
      if (error instanceof AccountBodyTooLarge) throw error;
      return Response.json({ error: "invalid_consent" }, { status: 400 });
    }
    const versions = consentVersions();
    if (!body || body.minimumAgeConfirmed !== true || body.terms !== versions.terms || body.privacy !== versions.privacy) {
      return Response.json({ error: "invalid_consent" }, { status: 400 });
    }
    (await cookies()).set(intentCookieName(), await createConsentIntent(), {
      httpOnly: true, secure: new URL(origin).protocol === "https:",
      sameSite: "lax", path: "/", maxAge: 600,
    });
    return Response.json({ prepared: true }, { headers: { "cache-control": "no-store" } });
  } catch (error) {
    if (error instanceof AccountBodyTooLarge) return Response.json({ error: "payload_too_large" }, { status: 413 });
    return Response.json({ error: "account_service_unavailable" }, { status: 503 });
  }
}
