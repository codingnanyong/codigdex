import { createHmac, randomInt } from "node:crypto";
import { TransactWriteCommand, UpdateCommand, type DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

function transactionConflict(error: unknown) {
  if (!error || typeof error !== "object" || !("name" in error)) return false;
  if (error.name === "TransactionConflictException") return true;
  return error.name === "TransactionCanceledException" && "CancellationReasons" in error &&
    Array.isArray(error.CancellationReasons) &&
    error.CancellationReasons.some(reason => reason?.Code === "TransactionConflict") &&
    error.CancellationReasons.every(reason => ["None", "TransactionConflict"].includes(reason?.Code));
}

async function consumeOwnerBudget(db: DynamoDBDocumentClient, command: TransactWriteCommand) {
  for (let attempt = 0; ; attempt++) {
    try { return await db.send(command); }
    catch (error) {
      // Only definite transaction cancellation is safe to retry. Never retry
      // an ambiguous network acknowledgement or a failed profile/budget check.
      if (attempt >= 4 || !transactionConflict(error)) throw error;
      await new Promise(resolve => setTimeout(resolve, 25 * 2 ** attempt + randomInt(25)));
    }
  }
}

/** Shared, atomic fixed windows. Keys contain neither raw IPs nor session tokens. */
export function createDynamoRateLimiter(
  db: DynamoDBDocumentClient, table: string, secret: string, now = Date.now,
) {
  return {
    async consume(key: string, rule: { window: number; max: number }, owner?: string) {
      if (!Number.isSafeInteger(rule.window) || rule.window < 1 ||
          !Number.isSafeInteger(rule.max) || rule.max < 1) throw new Error("Invalid rate limit");
      if (owner !== undefined && !/^[a-zA-Z0-9_-]{1,128}$/.test(owner)) throw new Error("Invalid rate limit owner");
      const seconds = Math.floor(now() / 1000);
      const bucket = Math.floor(seconds / rule.window);
      const end = (bucket + 1) * rule.window;
      const digest = createHmac("sha256", secret)
        .update(JSON.stringify([key, rule.window, rule.max, bucket])).digest("hex");
      try {
        const update = {
          TableName: table, Key: owner ? { pk: "USER#" + owner, sk: "RATE#" + digest }
            : { pk: "RATE#" + digest, sk: "COUNTER" },
          UpdateExpression: "SET expiresAt = :expiry ADD #count :one",
          ConditionExpression: "attribute_not_exists(#count) OR #count < :max",
          ExpressionAttributeNames: { "#count": "count" },
          ExpressionAttributeValues: { ":expiry": end + 60, ":one": 1, ":max": rule.max },
        };
        if (owner) {
          // Account deletion queries this partition. No late request can
          // recreate a counter after the profile is marked deleted or purged.
          await consumeOwnerBudget(db, new TransactWriteCommand({ TransactItems: [
            { ConditionCheck: { TableName: table, Key: { pk: "USER#" + owner, sk: "PROFILE" },
              ConditionExpression: "#state = :active", ExpressionAttributeNames: { "#state": "state" },
              ExpressionAttributeValues: { ":active": "active" } } },
            { Update: update },
          ] }));
        } else await db.send(new UpdateCommand(update));
        return { allowed: true, retryAfter: null, inactive: false };
      } catch (error) {
        if (owner && error && typeof error === "object" && "name" in error &&
            error.name === "TransactionCanceledException" && "CancellationReasons" in error &&
            Array.isArray(error.CancellationReasons) &&
            error.CancellationReasons[0]?.Code === "ConditionalCheckFailed") {
          return { allowed: false, retryAfter: null, inactive: true };
        }
        if (error && typeof error === "object" && "name" in error &&
            (error.name === "ConditionalCheckFailedException" ||
             (error.name === "TransactionCanceledException" && "CancellationReasons" in error &&
              Array.isArray(error.CancellationReasons) &&
              error.CancellationReasons.some(reason => reason?.Code === "ConditionalCheckFailed")))) {
          return { allowed: false, retryAfter: Math.max(1, end - seconds), inactive: false };
        }
        // Storage outages must never silently remove the limit.
        throw new Error("Account rate limiter unavailable");
      }
    },
  };
}
