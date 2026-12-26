import { serverAuth } from "@/lib/account/serverAuth";
import { AccountBodyTooLarge, readAccountBody } from "@/lib/account/requestBody";
import { limitAccountRequest } from "@/lib/account/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function handler(request: Request) {
  try {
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
