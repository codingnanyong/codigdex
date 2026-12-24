import { serverAuth } from "@/lib/account/serverAuth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function handler(request: Request) {
  try { return await (await serverAuth()).handler(request); }
  catch { return Response.json({ error: "account_service_unavailable" }, { status: 503 }); }
}

export { handler as GET, handler as POST };
