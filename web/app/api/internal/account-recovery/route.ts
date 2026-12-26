import { timingSafeEqual } from "node:crypto";
import { recoverAccounts } from "@codigdex/game-cloud/recovery";
import { accountRecoveryQueue, gameAccountStore } from "@/lib/account/database";
import { serverAuth } from "@/lib/account/serverAuth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Neither the operator nor the scheduler can choose target ids from a request. */
async function run(request: Request, scheduled: boolean) {
  const secret = scheduled ? process.env.CRON_SECRET : process.env.CODIGDEX_ACCOUNT_RECOVERY_SECRET;
  if (!secret || secret.length < 32) {
    return Response.json({ error: "recovery_not_configured" }, { status: 503 });
  }
  const supplied = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from("Bearer " + secret);
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    const auth = await serverAuth();
    const context = await auth.$context;
    const store = gameAccountStore();
    const dependencies = {
      queue: accountRecoveryQueue(), profile: id => store.profile(id),
      signupReady: async id => !!await context.internalAdapter.findUserById(id) &&
        (await context.internalAdapter.findAccounts(id)).length > 0,
      deleteAuth: id => context.internalAdapter.deleteUser(id),
      deleteGame: id => store.deleteAccount(id, new Date().toISOString()),
      finalize: id => store.finalizeDeletion(id),
      onFailure: failure => console.warn("codigdex.account.recovery_job_failed", failure),
    } satisfies Parameters<typeof recoverAccounts>[0];
    const result = scheduled ? await recoverAccounts(dependencies, Date.now(), 20)
      : await recoverAccounts(dependencies, Date.now());
    if (result.failed) console.warn("codigdex.account.recovery_incomplete", { failed: result.failed });
    return Response.json(result, { status: result.failed ? 503 : 200,
      headers: { "cache-control": "no-store" } });
  } catch {
    console.warn("codigdex.account.recovery_unavailable");
    return Response.json({ error: "recovery_unavailable" }, { status: 503 });
  }
}

/** Vercel cron supplies its protected CRON_SECRET in the Authorization header. */
export async function GET(request: Request) { return run(request, true); }

/** Manual recovery uses a separate protected operator credential. */
export async function POST(request: Request) { return run(request, false); }
