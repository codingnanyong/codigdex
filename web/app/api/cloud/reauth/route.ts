import { cookies } from "next/headers";
import { serverAuth } from "@/lib/account/serverAuth";
import { accountCredentials } from "@/lib/account/accountCredentials";
import { requiredServerConfig } from "@/lib/account/database";
import { createDeletionIntent, deletionCookie, hasDeletionProof } from "@/lib/account/deletionProof";
import { AccountBodyTooLarge, readAccountBody } from "@/lib/account/requestBody";
import { limitAccountRequest } from "@/lib/account/rateLimit";
import { isSocialProvider } from "@codigdex/game-account/cloud/identity";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function handle(request: Request) {
  try {
    const clientLimit = await limitAccountRequest("reauth", undefined, request);
    if (clientLimit) return clientLimit;
    const origin = new URL(requiredServerConfig("BETTER_AUTH_URL")).origin;
    if (request.method === "POST" && (request.headers.get("origin") !== origin ||
        !request.headers.get("content-type")?.startsWith("application/json"))) {
      return Response.json({ error: "invalid_origin" }, { status: 403 });
    }
    const auth = await serverAuth();
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session) return Response.json({ error: "authentication_required" }, { status: 401 });
    const limited = await limitAccountRequest("reauth", session.user.id);
    if (limited) return limited;
    const { secret } = await accountCredentials();
    if (request.method === "GET") {
      if (!await hasDeletionProof(request.headers, session.user.id, session.session.id, secret)) {
        return Response.json({ error: "reauthentication_required" }, { status: 403 });
      }
      return Response.json({ id: session.user.id, email: session.user.email }, {
        headers: { "cache-control": "no-store" },
      });
    }
    if (request.headers.get("x-codigdex-owner") !== session.user.id) {
      return Response.json({ error: "account_changed" }, { status: 409 });
    }
    let body;
    try { body = JSON.parse(await readAccountBody(request, 1024)); }
    catch (error) {
      if (error instanceof AccountBodyTooLarge) throw error;
      return Response.json({ error: "invalid_request" }, { status: 400 });
    }
    if (!isSocialProvider(body?.provider)) return Response.json({ error: "invalid_provider" }, { status: 400 });
    const accounts = await (await auth.$context).internalAdapter.findAccounts(session.user.id);
    if (!accounts.some(account => account.providerId === body.provider)) {
      return Response.json({ error: "account_not_linked" }, { status: 403 });
    }
    const jar = await cookies();
    const attributes = { httpOnly: true, secure: new URL(origin).protocol === "https:", sameSite: "lax" as const, path: "/" };
    jar.set(deletionCookie("intent"), await createDeletionIntent(
      session.user.id, session.session.id, body.provider, secret,
    ), { ...attributes, maxAge: 600 });
    jar.set(deletionCookie("proof"), "", { ...attributes, maxAge: 0 });
    return Response.json({ prepared: true }, { headers: { "cache-control": "no-store" } });
  } catch (error) {
    if (error instanceof AccountBodyTooLarge) return Response.json({ error: "payload_too_large" }, { status: 413 });
    return Response.json({ error: "reauthentication_unavailable" }, { status: 503 });
  }
}
export { handle as GET, handle as POST };
