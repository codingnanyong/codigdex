import { describe, expect, it, vi } from "vitest";
import { DeleteCommand, GetCommand, QueryCommand, TransactWriteCommand, UpdateCommand,
  type DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import { createDynamoStore } from "@codigdex/game-cloud/dynamoStore";
import { createEmptySave } from "@codigdex/game-core/save/schema";

const versions = { terms: "2026-12-23", privacy: "2026-12-23" };
const now = "2026-12-25T03:00:00Z";
const conditional = () => Object.assign(new Error("fixture-condition"), { name: "ConditionalCheckFailedException" });
function fixture() {
  const send = vi.fn().mockResolvedValue({});
  const store = createDynamoStore({ send } as unknown as DynamoDBDocumentClient, "fixture-game", versions);
  return { store, send };
}

describe("DynamoDB privacy commands (isolated SDK transport)", () => {
  it("separates one-time trusted profile creation from consent renewal on existing active profiles", async () => {
    const { store, send } = fixture();
    expect(await store.createProfile("player", versions, now)).toBe(true);
    const create = send.mock.calls[0][0] as UpdateCommand;
    expect(create).toBeInstanceOf(UpdateCommand);
    expect(create.input.ConditionExpression).toBe("attribute_not_exists(pk)");
    expect(await store.consent("player", versions, now)).toBe(true);
    const renew = send.mock.calls[1][0] as UpdateCommand;
    expect(renew.input.ConditionExpression).toBe("#state = :active");
    send.mockRejectedValueOnce(conditional());
    expect(await store.consent("player", versions, now)).toBe(false);
    send.mockRejectedValueOnce(conditional());
    expect(await store.createProfile("player", versions, now)).toBe(false);
  });

  it("purges every paginated save before physically deleting the marker, without a TTL", async () => {
    const { store, send } = fixture();
    send.mockResolvedValueOnce({})
      .mockResolvedValueOnce({ Items: [{ sk: "PROFILE" }, { sk: "SLOT#1" }],
        LastEvaluatedKey: { pk: "USER#player", sk: "SLOT#1" } })
      .mockResolvedValueOnce({ Items: [{ sk: "SLOT#2" }, { sk: "SLOT#3" }] });
    await store.deleteAccount("player", now);
    expect(send.mock.calls[0][0].input).toMatchObject({
      ConditionExpression: "attribute_exists(pk)",
      UpdateExpression: "SET #state = :deleted, deletedAt = :now REMOVE consent, consentedAt, minimumAge",
    });
    const queries = send.mock.calls.map(([command]) => command).filter(command => command instanceof QueryCommand);
    expect(queries).toHaveLength(2);
    expect(queries[1].input).toMatchObject({ ConsistentRead: true,
      ExclusiveStartKey: { pk: "USER#player", sk: "SLOT#1" } });
    await store.finalizeDeletion("player");
    const deletes = send.mock.calls.map(([command]) => command).filter(command => command instanceof DeleteCommand);
    expect(deletes.map(command => command.input.Key)).toEqual([1, 2, 3].map(slot => ({
      pk: "USER#player", sk: "SLOT#" + slot,
    })).concat([{ pk: "USER#player", sk: "PROFILE" }]));
    expect(deletes[3].input.ConditionExpression).toBe("attribute_not_exists(pk) OR #state = :deleted");
    expect(JSON.stringify(send.mock.calls)).not.toContain("expiresAt");
  });

  it("does not recreate a removed profile during a delayed second delete", async () => {
    const { store, send } = fixture();
    send.mockRejectedValueOnce(conditional()).mockResolvedValueOnce({ Items: [] });
    await store.deleteAccount("player", now);
    expect(send.mock.calls).toHaveLength(2);
    expect(send.mock.calls[0][0].input.ConditionExpression).toBe("attribute_exists(pk)");
    expect(send.mock.calls[1][0]).toBeInstanceOf(QueryCommand);
  });

  it("requires a current active profile atomically with a save write", async () => {
    const { store, send } = fixture();
    send.mockRejectedValueOnce(Object.assign(new Error("fixture-transaction"), {
      name: "TransactionCanceledException", CancellationReasons: [{ Code: "ConditionalCheckFailed" }],
    }));
    expect(await store.write("player", 1, null, {
      version: 1, save: createEmptySave("ko"), records: {},
    }, now)).toBeNull();
    const command = send.mock.calls[0][0] as TransactWriteCommand;
    expect(command).toBeInstanceOf(TransactWriteCommand);
    expect(command.input.TransactItems?.[0]?.ConditionCheck).toMatchObject({
      Key: { pk: "USER#player", sk: "PROFILE" },
      ConditionExpression: "#state = :active AND consent.terms = :terms AND consent.privacy = :privacy",
    });
  });

  it("propagates purge failures rather than pretending deletion succeeded", async () => {
    const { store, send } = fixture();
    send.mockResolvedValueOnce({}).mockResolvedValueOnce({ Items: [{ sk: "SLOT#1" }] })
      .mockRejectedValueOnce(new Error("fixture-unavailable"));
    await expect(store.deleteAccount("player", now)).rejects.toThrow("fixture-unavailable");
    send.mockRejectedValueOnce(conditional());
    await expect(store.finalizeDeletion("player")).rejects.toThrow();
  });

  it("reads only the specified profile with strong consistency", async () => {
    const { store, send } = fixture();
    expect(await store.profile("player")).toBeNull();
    expect(send.mock.calls[0][0]).toBeInstanceOf(GetCommand);
    expect(send.mock.calls[0][0].input).toMatchObject({
      Key: { pk: "USER#player", sk: "PROFILE" }, ConsistentRead: true,
    });
  });
});
