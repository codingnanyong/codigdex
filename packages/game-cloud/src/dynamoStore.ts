import {
  DeleteCommand,
  GetCommand,
  QueryCommand,
  TransactWriteCommand,
  UpdateCommand,
  type DynamoDBDocumentClient,
} from "@aws-sdk/lib-dynamodb";
import {
  parseCloudSnapshot,
  type CloudSlotSnapshot,
} from "@codigdex/game-core/save/cloud";
import type { AccountProfile, AccountStore } from "./store";

function isConditionalFailure(error: unknown): boolean {
  if (!error || typeof error !== "object" || !("name" in error)) return false;
  if (error.name === "ConditionalCheckFailedException") return true;
  if (error.name !== "TransactionCanceledException" || !("CancellationReasons" in error) ||
      !Array.isArray(error.CancellationReasons)) return false;
  return error.CancellationReasons.some(reason => reason?.Code === "ConditionalCheckFailed");
}

export function createDynamoStore(
  db: DynamoDBDocumentClient,
  table: string,
  versions: { terms: string; privacy: string },
): AccountStore {
  const key = (userId: string, sort: string) => ({ pk: "USER#" + userId, sk: sort });
  const profile = async (userId: string): Promise<AccountProfile | null> => {
    const result = await db.send(new GetCommand({
      TableName: table, Key: key(userId, "PROFILE"), ConsistentRead: true,
    }));
    return result.Item ? result.Item as unknown as AccountProfile : null;
  };
  const query = async (userId: string) => {
    const items: Record<string, unknown>[] = [];
    let cursor: Record<string, unknown> | undefined;
    do {
      const result = await db.send(new QueryCommand({
        TableName: table,
        KeyConditionExpression: "pk = :pk",
        ExpressionAttributeValues: { ":pk": "USER#" + userId },
        ConsistentRead: true,
        ExclusiveStartKey: cursor,
      }));
      items.push(...(result.Items ?? []));
      cursor = result.LastEvaluatedKey;
    } while (cursor);
    return items;
  };

  return {
    profile,
    async createProfile(userId, consent, now) {
      try {
        await db.send(new UpdateCommand({
          TableName: table, Key: key(userId, "PROFILE"),
          UpdateExpression: "SET #state = :active, consent = :consent, consentedAt = :now, minimumAge = :age",
          ConditionExpression: "attribute_not_exists(pk)",
          ExpressionAttributeNames: { "#state": "state" },
          ExpressionAttributeValues: { ":active": "active", ":consent": consent, ":now": now, ":age": 14 },
        }));
        return true;
      } catch (error) {
        if (isConditionalFailure(error)) return false;
        throw error;
      }
    },
    async consent(userId, consent, now) {
      try {
        await db.send(new UpdateCommand({
          TableName: table,
          Key: key(userId, "PROFILE"),
          UpdateExpression: "SET #state = :active, consent = :consent, consentedAt = :now, minimumAge = :age",
          ConditionExpression: "#state = :active",
          ExpressionAttributeNames: { "#state": "state" },
          ExpressionAttributeValues: { ":active": "active", ":consent": consent, ":now": now, ":age": 14 },
        }));
        return true;
      } catch (error) {
        if (isConditionalFailure(error)) return false;
        throw error;
      }
    },
    async saves(userId) {
      return (await query(userId)).flatMap(item => {
        if (!String(item.sk).startsWith("SLOT#")) return [];
        const snapshot = parseCloudSnapshot(item);
        if (!snapshot) throw new Error("Invalid stored save");
        return [snapshot];
      });
    },
    async write(userId, slot, expectedRevision, payload, now) {
      const saved: CloudSlotSnapshot = {
        slot, revision: (expectedRevision ?? 0) + 1, updatedAt: now, payload,
      };
      try {
        await db.send(new TransactWriteCommand({
          TransactItems: [
            { ConditionCheck: {
              TableName: table, Key: key(userId, "PROFILE"),
              ConditionExpression: "#state = :active AND consent.terms = :terms AND consent.privacy = :privacy",
              ExpressionAttributeNames: { "#state": "state" },
              ExpressionAttributeValues: {
                ":active": "active", ":terms": versions.terms, ":privacy": versions.privacy,
              },
            } },
            { Put: {
              TableName: table,
              Item: { ...key(userId, "SLOT#" + slot), ...saved },
              ConditionExpression: expectedRevision === null ? "attribute_not_exists(pk)" : "revision = :expected",
              ...(expectedRevision === null ? {} : { ExpressionAttributeValues: { ":expected": expectedRevision } }),
            } },
          ],
        }));
        return saved;
      } catch (error) {
        if (isConditionalFailure(error)) return null;
        throw error;
      }
    },
    async deleteAccount(userId, now) {
      // Block in-flight writes while auth identities and sessions are removed.
      // A second, delayed deletion must never recreate an already purged profile.
      try {
        await db.send(new UpdateCommand({
          TableName: table, Key: key(userId, "PROFILE"),
          UpdateExpression: "SET #state = :deleted, deletedAt = :now REMOVE consent, consentedAt, minimumAge",
          ConditionExpression: "attribute_exists(pk)",
          ExpressionAttributeNames: { "#state": "state" },
          ExpressionAttributeValues: { ":deleted": "deleted", ":now": now },
        }));
      } catch (error) {
        if (!isConditionalFailure(error)) throw error;
      }
      for (const item of await query(userId)) {
        if (item.sk !== "PROFILE") await db.send(new DeleteCommand({
          TableName: table, Key: key(userId, String(item.sk)),
        }));
      }
    },
    async finalizeDeletion(userId) {
      // Auth has deleted the user and every session before calling this hook.
      // Consent cannot create profiles, so deleting the marker cannot resurrect data.
      await db.send(new DeleteCommand({
        TableName: table, Key: key(userId, "PROFILE"),
        ConditionExpression: "attribute_not_exists(pk) OR #state = :deleted",
        ExpressionAttributeNames: { "#state": "state" },
        ExpressionAttributeValues: { ":deleted": "deleted" },
      }));
    },
  };
}
