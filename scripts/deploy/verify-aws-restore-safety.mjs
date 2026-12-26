import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { fromRepo } from "../lib/repo-paths.mjs";
import { verificationAwsConfig } from "./aws-verification-identity.mjs";

if (!process.argv.includes("--allow-test-writes")) {
  throw new Error("Pass --allow-test-writes for isolated QA records and cleanup.");
}
const require = createRequire(fromRepo("web/package.json"));
const load = specifier => import(pathToFileURL(require.resolve(specifier)).href);
const { DynamoDBClient } = await load("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, DeleteCommand, QueryCommand } = await load("@aws-sdk/lib-dynamodb");
const { betterAuth } = await load("better-auth");
const { dynamoAdapter } = await load("@datar-platform/better-auth-dynamodb");
const { createDynamoStore } = await import(pathToFileURL(fromRepo("packages/game-cloud/src/dynamoStore.ts")).href);
const { createEmptySave } = await import(pathToFileURL(fromRepo("packages/game-core/src/save/schema.ts")).href);
const table = "codigdex-saves";
const versions = { terms: "qa-only", privacy: "qa-only" };
const db = DynamoDBDocumentClient.from(new DynamoDBClient({
  ...await verificationAwsConfig(), maxAttempts: 2,
}), { marshallOptions: { removeUndefinedValues: true } });
const auth = betterAuth({ baseURL: "http://localhost:3005", secret: randomBytes(32).toString("hex"),
  database: dynamoAdapter({ tableName: "codigdex-auth", documentClient: db,
    ttl: { defaultField: "expiresAt" }, atomicUniqueness: true, unsafeAllowScan: false }),
  emailAndPassword: { enabled: false }, verification: { disableCleanup: true },
});
const context = await auth.$context;
const store = createDynamoStore(db, table, versions);
const users = [];
const checks = [];
const now = () => new Date().toISOString();
async function qaUser() {
  const user = await context.adapter.create({ model: "user", data: {
    name: "QA", email: "qa-restore-" + randomUUID() + "@example.invalid", emailVerified: true,
    createdAt: new Date(), updatedAt: new Date(),
  } });
  users.push(user);
  assert.equal(await store.createProfile(user.id, versions, now()), true);
  return user;
}
function owned(id) { assert.ok(users.some(user => user.id === id), "Only this run's QA owners are allowed"); }

// This is a narrowly scoped drill of the documented procedure, not a general
// production restore tool. It never reads a real user's save or restores auth.
async function replay(owner, backup, expectedRevision, beforeWrite = async () => {}) {
  owned(owner);
  if (backup.owner !== owner) return { skipped: "owner-mismatch" };
  if (!await context.internalAdapter.findUserById(owner)) return { skipped: "auth-missing" };
  if ((await store.profile(owner))?.state !== "active") return { skipped: "profile-inactive" };
  await beforeWrite();
  return store.write(owner, backup.snapshot.slot, expectedRevision, backup.snapshot.payload, now());
}
try {
  const active = await qaUser();
  const payload = { version: 1, save: createEmptySave("ko"), records: {} };
  assert.ok(await store.write(active.id, 1, null, payload, now()));
  const backup = { owner: active.id, snapshot: structuredClone((await store.saves(active.id))[0]) };
  owned(active.id);
  await db.send(new DeleteCommand({ TableName: table, Key: { pk: "USER#" + active.id, sk: "SLOT#1" } }));
  assert.equal((await store.saves(active.id)).length, 0);
  const restored = await replay(active.id, backup, null);
  assert.deepEqual(restored.payload, payload);
  checks.push("active-owner-save-payload-restored");

  assert.equal(await replay(active.id, backup, null), null);
  checks.push("existing-live-save-not-overwritten");
  assert.deepEqual(await replay(active.id, { ...backup, owner: "unrelated-qa-owner" }, 1),
    { skipped: "owner-mismatch" });
  checks.push("owner-mismatch-excluded");

  assert.equal(await store.consent(active.id, { terms: "qa-stale", privacy: "qa-stale" }, now()), true);
  assert.equal(await replay(active.id, backup, 1), null);
  checks.push("stale-consent-cannot-authorize-replay");
  assert.equal(await store.consent(active.id, versions, now()), true);

  assert.equal(await replay(active.id, backup, 1, () => store.deleteAccount(active.id, now())), null);
  assert.equal((await store.saves(active.id)).length, 0);
  checks.push("deletion-between-selection-and-write-blocks-replay");
  assert.deepEqual(await replay(active.id, backup, null), { skipped: "profile-inactive" });
  checks.push("deleted-owner-excluded");
  await store.finalizeDeletion(active.id);
  assert.deepEqual(await replay(active.id, backup, null), { skipped: "profile-inactive" });
  checks.push("purged-profile-not-recreated");

  const missingAuth = await qaUser();
  await context.internalAdapter.deleteUser(missingAuth.id);
  assert.deepEqual(await replay(missingAuth.id, { ...backup, owner: missingAuth.id }, null),
    { skipped: "auth-missing" });
  assert.equal((await store.saves(missingAuth.id)).length, 0);
  checks.push("missing-live-auth-excluded");
} finally {
  const failures = [];
  for (const user of users) {
    owned(user.id);
    for (const action of [() => store.deleteAccount(user.id, now()),
      () => context.internalAdapter.deleteUser(user.id), () => store.finalizeDeletion(user.id)]) {
      try { await action(); } catch { failures.push("qa-cleanup"); }
    }
    try {
      const rows = await db.send(new QueryCommand({ TableName: table,
        KeyConditionExpression: "pk = :pk", ExpressionAttributeValues: { ":pk": "USER#" + user.id },
        ConsistentRead: true, Limit: 1,
      }));
      assert.equal(rows.Items?.length ?? 0, 0);
      assert.equal(await context.internalAdapter.findUserById(user.id), null);
    } catch { failures.push("qa-cleanup-verification"); }
  }
  db.destroy();
  assert.deepEqual(failures, [], "Isolated QA cleanup failed");
}
console.log(JSON.stringify({ checks, passed: checks.length, testRecordsRemoved: true,
  source: "isolated QA snapshots only", realBackupContentsRead: false,
  authIdentitiesReplayed: false, sharedRecoveryQueueConsumed: false,
  generalProductionRestoreToolImplemented: false }));
