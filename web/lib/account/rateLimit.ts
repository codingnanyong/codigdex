import "server-only";
import { isIP } from "node:net";
import { createDynamoRateLimiter } from "@codigdex/game-cloud/rateLimit";
import { accountCredentials } from "./accountCredentials";
import { accountDatabase, requiredServerConfig } from "./database";

export async function limitAccountRequest(scope: string, owner = "global", request?: Request) {
  const { secret } = await accountCredentials();
  const limiter = createDynamoRateLimiter(accountDatabase(), requiredServerConfig("CODIGDEX_SAVES_TABLE"), secret);
  if (owner === "global") {
    // Vercel overwrites this header. Never trust it on an arbitrary local origin.
    const forwarded = process.env.VERCEL === "1" ? request?.headers.get("x-forwarded-for")?.trim() : undefined;
    const client = forwarded && isIP(forwarded) ? forwarded : "unknown-client";
    // Raw addresses are transient inputs only; the store HMACs the entire key.
    const budget = await limiter.consume(scope + ":client:" + client, {
      window: 60, max: scope === "consent" ? 10 : scope === "cloud" ? 300 : 120,
    });
    if (!budget.allowed) return Response.json({ error: "too_many_requests" }, { status: 429,
      headers: { "retry-after": String(budget.retryAfter), "cache-control": "no-store" } });
  }
  const result = await limiter.consume(scope + ":" + owner, {
    window: 60, max: scope === "consent" ? 300 : owner === "global" ? 3000 : 120,
  }, owner === "global" ? undefined : owner);
  if (result.inactive) return Response.json({ error: "account_deleted" }, { status: 410,
    headers: { "cache-control": "no-store" } });
  return result.allowed ? null : Response.json({ error: "too_many_requests" }, { status: 429,
    headers: { "retry-after": String(result.retryAfter), "cache-control": "no-store" } });
}
