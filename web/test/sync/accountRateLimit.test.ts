import { describe, expect, it, vi } from "vitest";
import { TransactWriteCommand, UpdateCommand, type DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import { createDynamoRateLimiter } from "@codigdex/game-cloud/rateLimit";

const secret = "fixture-only-rate-limiter-secret-over-32-characters";
const conditional = () => Object.assign(new Error("private-storage-detail"), {
  name: "ConditionalCheckFailedException",
});

describe("distributed account rate limiting", () => {
  it("retries definite owner transaction conflicts without bypassing the budget", async () => {
    vi.useFakeTimers();
    try {
      const send = vi.fn()
        .mockRejectedValueOnce(Object.assign(new Error("private-conflict"), {
          name: "TransactionCanceledException",
          CancellationReasons: [{ Code: "TransactionConflict" }, { Code: "TransactionConflict" }],
        }))
        .mockRejectedValueOnce(Object.assign(new Error("private-limit"), {
          name: "TransactionCanceledException",
          CancellationReasons: [{ Code: "None" }, { Code: "ConditionalCheckFailed" }],
        }));
      const limiter = createDynamoRateLimiter({ send } as unknown as DynamoDBDocumentClient,
        "fixture", secret, () => 12_000);
      const result = limiter.consume("cloud:owner", { window: 60, max: 3 }, "owner");
      await vi.runAllTimersAsync();
      expect(await result).toEqual({ allowed: false, inactive: false, retryAfter: 48 });
      expect(send).toHaveBeenCalledTimes(2);
      expect(send.mock.calls[0][0]).toBe(send.mock.calls[1][0]);
    } finally { vi.useRealTimers(); }
  });

  it("bounds conflict retries and fails closed on exhaustion", async () => {
    vi.useFakeTimers();
    try {
      const send = vi.fn().mockRejectedValue(Object.assign(new Error("private-conflict"), {
        name: "TransactionConflictException",
      }));
      const limiter = createDynamoRateLimiter({ send } as unknown as DynamoDBDocumentClient,
        "fixture", secret);
      const assertion = expect(limiter.consume("cloud:owner", { window: 60, max: 3 }, "owner"))
        .rejects.toThrow("Account rate limiter unavailable");
      await vi.runAllTimersAsync();
      await assertion;
      expect(send).toHaveBeenCalledTimes(5);
    } finally { vi.useRealTimers(); }
  });

  it("atomically admits only the limit across independent limiter instances", async () => {
    const counts = new Map<string, number>();
    const send = vi.fn(async (command: UpdateCommand) => {
      const key = String(command.input.Key!.pk);
      const count = counts.get(key) ?? 0;
      if (count >= command.input.ExpressionAttributeValues![":max"]) throw conditional();
      counts.set(key, count + 1);
      return {};
    });
    const db = { send } as unknown as DynamoDBDocumentClient;
    const a = createDynamoRateLimiter(db, "fixture", secret, () => 12_000);
    const b = createDynamoRateLimiter(db, "fixture", secret, () => 12_000);
    const results = await Promise.all(Array.from({ length: 40 }, (_, index) =>
      (index % 2 ? a : b).consume("private-ip-and-token", { window: 60, max: 10 })));
    expect(results.filter(result => result.allowed)).toHaveLength(10);
    expect(results.filter(result => !result.allowed).every(result => result.retryAfter === 48)).toBe(true);
    const command = send.mock.calls[0][0];
    expect(command).toBeInstanceOf(UpdateCommand);
    expect(command.input.ConditionExpression).toBe("attribute_not_exists(#count) OR #count < :max");
    expect(command.input.UpdateExpression).toContain("ADD #count :one");
    expect(command.input.ExpressionAttributeValues![":expiry"]).toBe(120);
    expect(JSON.stringify(send.mock.calls)).not.toContain("private-ip-and-token");
    expect(JSON.stringify(send.mock.calls)).not.toContain(secret);
  });

  it("isolates owners, rules and expired windows without relying on TTL deletion", async () => {
    const send = vi.fn().mockResolvedValue({});
    const db = { send } as unknown as DynamoDBDocumentClient;
    let now = 12_000;
    const limiter = createDynamoRateLimiter(db, "fixture", secret, () => now);
    await limiter.consume("owner-a", { window: 60, max: 10 });
    await limiter.consume("owner-b", { window: 60, max: 10 });
    await limiter.consume("owner-a", { window: 60, max: 20 });
    now = 60_000;
    await limiter.consume("owner-a", { window: 60, max: 10 });
    expect(new Set(send.mock.calls.map(([command]) => command.input.Key.pk)).size).toBe(4);
  });

  it("fails closed and redacts backend exceptions", async () => {
    const send = vi.fn().mockRejectedValue(new Error("private-backend-value"));
    const limiter = createDynamoRateLimiter({ send } as unknown as DynamoDBDocumentClient, "fixture", secret);
    await expect(limiter.consume("owner", { window: 60, max: 10 }))
      .rejects.toThrow("Account rate limiter unavailable");
    expect(send).toHaveBeenCalledOnce();
  });

  it("keeps owner counters in the account purge partition and fences writes against deletion", async () => {
    const send = vi.fn().mockResolvedValue({});
    const limiter = createDynamoRateLimiter({ send } as unknown as DynamoDBDocumentClient, "fixture", secret);
    expect((await limiter.consume("cloud:owner", { window: 60, max: 120 }, "owner")).allowed).toBe(true);
    const command = send.mock.calls[0][0] as TransactWriteCommand;
    expect(command).toBeInstanceOf(TransactWriteCommand);
    expect(command.input.TransactItems?.[0].ConditionCheck).toMatchObject({
      Key: { pk: "USER#owner", sk: "PROFILE" }, ConditionExpression: "#state = :active",
    });
    expect(command.input.TransactItems?.[1].Update?.Key).toMatchObject({ pk: "USER#owner" });
    send.mockRejectedValueOnce(Object.assign(new Error("fixture-deleted-profile"), {
      name: "TransactionCanceledException", CancellationReasons: [{ Code: "ConditionalCheckFailed" }],
    }));
    expect(await limiter.consume("cloud:owner", { window: 60, max: 120 }, "owner"))
      .toMatchObject({ allowed: false, inactive: true });
  });
});
