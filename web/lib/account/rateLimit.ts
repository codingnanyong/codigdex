import "server-only";
import { createDynamoRateLimiter } from "@codigdex/game-cloud/rateLimit";
import { accountCredentials } from "./accountCredentials";
import { accountDatabase, requiredServerConfig } from "./database";

export async function limitAccountRequest(scope: string, owner = "global") {
  const { secret } = await accountCredentials();
  const limiter = createDynamoRateLimiter(accountDatabase(), requiredServerConfig("CODIGDEX_SAVES_TABLE"), secret);
  const result = await limiter.consume(scope + ":" + owner, {
    window: 60, max: scope === "consent" ? 300 : owner === "global" ? 3000 : 120,
  }, owner === "global" ? undefined : owner);
  if (result.inactive) return Response.json({ error: "account_deleted" }, { status: 410,
    headers: { "cache-control": "no-store" } });
  return result.allowed ? null : Response.json({ error: "too_many_requests" }, { status: 429,
    headers: { "retry-after": String(result.retryAfter), "cache-control": "no-store" } });
}
