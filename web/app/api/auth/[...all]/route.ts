import { serverAuth } from "@/lib/account/serverAuth";
import { AccountBodyTooLarge, readAccountBody } from "@/lib/account/requestBody";
import { limitAccountRequest } from "@/lib/account/rateLimit";
import { requiredServerConfig } from "@/lib/account/awsRuntime";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function handler(request: Request) {
  try {
    // Deletion has one entry point: the owner-bound, origin-checked cloud API.
    if (/\/delete-user(?:\/|$)/.test(new URL(request.url).pathname)) {
      return Response.json({ error: "use_account_deletion" }, { status: 403 });
    }
    if (request.method === "POST") {
      const origin = request.headers.get("origin");
      const expected = new URL(requiredServerConfig("BETTER_AUTH_URL")).origin;
      // Better Auth checks cookie-bearing requests itself. Also reject explicit
      // foreign browser origins before the first login has set any cookie.
      // Native clients may omit Origin or use the existing trusted app scheme.
      if (request.headers.get("sec-fetch-site") === "cross-site" ||
          (origin !== null && origin !== expected && origin !== "codigdex://")) {
        return Response.json({ error: "invalid_origin" }, { status: 403 });
      }
    }
    const limited = await limitAccountRequest("auth", undefined, request);
    if (limited) return limited;
    if (request.method === "POST") {
      const body = await readAccountBody(request, 16 * 1024);
      request = new Request(request, { body });
    }
    return await (await serverAuth()).handler(request);
  } catch (error) {
    if (error instanceof AccountBodyTooLarge) return Response.json({ error: "payload_too_large" }, { status: 413 });
    return Response.json({ error: "account_service_unavailable" }, { status: 503 });
  }
}

export { handler as GET, handler as POST };
