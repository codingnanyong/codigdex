import { cookies } from "next/headers";
import { createConsentIntent, intentCookieName } from "@/lib/account/consentIntent";
import { consentVersions, requiredServerConfig } from "@/lib/account/database";
import { accountLegalReady } from "@/lib/account/legalDocuments";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const origin = new URL(requiredServerConfig("BETTER_AUTH_URL")).origin;
    if (request.headers.get("origin") !== origin ||
        !request.headers.get("content-type")?.startsWith("application/json")) {
      return Response.json({ error: "invalid_origin" }, { status: 403 });
    }
    if (!await accountLegalReady()) return Response.json({ error: "legal_not_published" }, { status: 503 });
    const body = await request.json();
    const versions = consentVersions();
    if (body.minimumAgeConfirmed !== true || body.terms !== versions.terms || body.privacy !== versions.privacy) {
      return Response.json({ error: "invalid_consent" }, { status: 400 });
    }
    (await cookies()).set(intentCookieName(), await createConsentIntent(), {
      httpOnly: true, secure: new URL(origin).protocol === "https:",
      sameSite: "lax", path: "/", maxAge: 600,
    });
    return Response.json({ prepared: true }, { headers: { "cache-control": "no-store" } });
  } catch { return Response.json({ error: "account_service_unavailable" }, { status: 503 }); }
}
