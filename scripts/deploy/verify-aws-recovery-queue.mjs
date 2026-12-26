import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { fromRepo } from "../lib/repo-paths.mjs";
import { verificationAwsConfig } from "./aws-verification-identity.mjs";

if (!process.argv.includes("--allow-test-writes")) throw new Error("Pass --allow-test-writes for isolated QA queue records.");
const require = createRequire(fromRepo("web/package.json"));
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand, QueryCommand, UpdateCommand, DeleteCommand } = require("@aws-sdk/lib-dynamodb");
const { createDynamoRecovery } = await import(pathToFileURL(fromRepo("packages/game-cloud/src/recovery.ts")).href);
const runId = randomUUID();
const partition = "ACCOUNT#RECOVERY#QA#" + runId;
const cursor = { pk: "ACCOUNT#MAINTENANCE#QA#" + runId, sk: "RECOVERY_CURSOR" };
const table = "codigdex-saves";
const db = DynamoDBDocumentClient.from(new DynamoDBClient(await verificationAwsConfig()), {
  marshallOptions: { removeUndefinedValues: true },
});
const send = db.send.bind(db);
db.send = async command => {
  assert.equal(command.input.TableName, table);
  const pk = command.input.Key?.pk ?? command.input.Item?.pk ?? command.input.ExpressionAttributeValues?.[":pk"];
  assert.ok([partition, cursor.pk].includes(pk), "Never access shared recovery or real user partitions");
  return send(command);
};
const queue = createDynamoRecovery(db, table, runId);
const key = userId => ({ pk: partition, sk: "delete#" + userId });
const read = async userId => (await db.send(new GetCommand({ TableName: table, Key: key(userId), ConsistentRead: true }))).Item;
const checks = [];
const now = Date.now();
try {
  const prefix = "qa-queue-" + runId;
  const future = Array.from({ length: 12 }, (_, i) => prefix + "-a" + String(i).padStart(2, "0"));
  for (const id of future) await queue.begin("delete", id, now);
  const dueId = prefix + "-z";
  await queue.begin("delete", dueId, now - 7200_000);
  assert.deepEqual(await queue.due(now, 1), []);
  const saved = (await db.send(new GetCommand({ TableName: table, Key: cursor, ConsistentRead: true }))).Item;
  assert.equal(saved.cursor.pk, partition);
  checks.push("bounded-scan-persists-isolated-cursor");

  const jobs = await queue.due(now, 1);
  assert.equal(jobs.length, 1);
  assert.equal(jobs[0].userId, dueId);
  checks.push("cursor-resumes-to-find-overdue-work");
  const claims = await Promise.all([queue.claim(jobs[0], now), queue.claim(jobs[0], now)]);
  assert.equal(claims.filter(Boolean).length, 1);
  assert.equal((await read(dueId)).attempts, 1);
  checks.push("concurrent-claim-has-exactly-one-owner");

  assert.equal(await queue.recordFailure(jobs[0], now, now + 20, "delete-auth", true), true);
  const failed = await read(dueId);
  assert.equal(failed.lastFailureStage, "delete-auth");
  assert.equal(failed.lastFailedAt, now + 20);
  const retryAt = now + 3600_000 + 1;
  assert.equal(await queue.claim(failed, retryAt), true);
  assert.equal(await queue.recordFailure(failed, retryAt, retryAt + 10, "profile", false), true);
  assert.equal((await read(dueId)).requiresReview, true);
  checks.push("review-flag-survives-later-transient-failure");
  assert.equal(await queue.recordFailure(jobs[0], now, retryAt + 20, "delete-game", true), false);
  assert.equal((await read(dueId)).lastFailureStage, "profile");
  assert.equal((await read(dueId)).attempts, 2);
  checks.push("stale-worker-cannot-rewrite-new-attempt-diagnostics");

  const deferredId = future[0];
  await db.send(new UpdateCommand({ TableName: table, Key: key(deferredId),
    UpdateExpression: "SET dueAt = :due", ExpressionAttributeValues: { ":due": now - 1 },
  }));
  await queue.defer({ kind: "delete", userId: deferredId });
  const resumed = await queue.due(now, 1);
  assert.equal(resumed[0]?.userId, deferredId);
  assert.equal(await queue.claim(resumed[0], now), true);
  checks.push("first-deferred-job-is-included-in-immediate-next-read");

  const legacyId = future[5];
  await db.send(new UpdateCommand({ TableName: table, Key: key(legacyId),
    UpdateExpression: "SET dueAt = :due REMOVE createdAt, attempts",
    ExpressionAttributeValues: { ":due": now - 1 },
  }));
  let legacy;
  for (let i = 0; i < 3 && !legacy; i++) legacy = (await queue.due(now, 1)).find(row => row.userId === legacyId);
  assert.ok(legacy);
  checks.push("cursor-wrap-finds-newly-due-earlier-key");
  assert.equal(await queue.claim(legacy, now + 30), true);
  const claimedLegacy = await read(legacyId);
  assert.equal(claimedLegacy.attempts, 1);
  assert.equal(claimedLegacy.createdAt, undefined);
  checks.push("legacy-claim-counts-attempt-without-inventing-creation-time");
} finally {
  try {
    let start;
    do {
      const rows = await db.send(new QueryCommand({ TableName: table,
        KeyConditionExpression: "pk = :pk", ExpressionAttributeValues: { ":pk": partition },
        ConsistentRead: true, ExclusiveStartKey: start,
      }));
      for (const row of rows.Items ?? []) await db.send(new DeleteCommand({ TableName: table, Key: { pk: partition, sk: row.sk } }));
      start = rows.LastEvaluatedKey;
    } while (start);
    await db.send(new DeleteCommand({ TableName: table, Key: cursor }));
    const rows = await db.send(new QueryCommand({ TableName: table,
      KeyConditionExpression: "pk = :pk", ExpressionAttributeValues: { ":pk": partition }, ConsistentRead: true,
    }));
    assert.equal(rows.Items?.length ?? 0, 0);
    assert.equal((await db.send(new GetCommand({ TableName: table, Key: cursor, ConsistentRead: true }))).Item, undefined);
  } finally { db.destroy(); }
}
console.log(JSON.stringify({ checks, passed: checks.length, qaRecordsAndCursorRemoved: true,
  sharedRecoveryQueueReadOrConsumed: false, realUsersCreatedOrDeleted: false }));
