import { describe, expect, it, vi } from "vitest";
import { betterAuth } from "better-auth";
import { getAuthTables } from "better-auth/db";
import { assignSlots, deriveIndexMap, dynamoAdapter, planQuery } from "@datar-platform/better-auth-dynamodb";
import { accountIndexMap } from "@/lib/account/authSchema";
import { accountIndexMap as infrastructureIndexMap } from "../../../scripts/deploy/account-table-definitions.mjs";

describe("social identity index", () => {
  it("preserves existing slots and fits the deployed two lookup indexes", () => {
    const previous = deriveIndexMap(getAuthTables({ emailAndPassword: { enabled: false } }));
    const indexes = accountIndexMap();
    expect(indexes).toEqual(infrastructureIndexMap());
    expect(indexes.account.slice(0, -1)).toEqual(previous.account);
    expect(assignSlots(indexes).slots.account).toEqual({ by_userId: 1, by_provider_identity: 2 });
    expect(assignSlots(indexes).maxSlots).toBe(2);
    expect(indexes.account.at(-1)?.unique).toBe(true);
    expect(planQuery("account", [
      { field: "providerId", value: "google", operator: "eq", connector: "AND", mode: "sensitive" },
      { field: "accountId", value: "test-only", operator: "eq", connector: "AND", mode: "sensitive" },
    ], indexes)).toMatchObject({ kind: "index", index: "by_provider_identity" });
  });

  it("runs Better Auth's callback identity lookup as a scoped index query", async () => {
    const send = vi.fn().mockResolvedValue({ Items: [] });
    const auth = betterAuth({
      baseURL: "https://codigdex.example.invalid",
      secret: "test-only-secret-with-at-least-thirty-two-characters",
      emailAndPassword: { enabled: false },
      database: dynamoAdapter({ tableName: "test-auth", documentClient: { send } as never,
        indexMap: accountIndexMap(), atomicUniqueness: true, unsafeAllowScan: false }),
    });
    const context = await auth.$context;
    expect(await context.internalAdapter.findAccountOwnerByKey({ providerId: "google", accountId: "test-only" })).toBeNull();
    expect(send).toHaveBeenCalledTimes(1);
    expect(send.mock.calls[0][0].input).toMatchObject({ TableName: "test-auth", IndexName: "lookup2" });
  });
});
