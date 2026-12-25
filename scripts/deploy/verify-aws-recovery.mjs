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
const { DynamoDBDocumentClient, GetCommand, QueryCommand } = await load("@aws-sdk/lib-dynamodb");
const { betterAuth } = await load("better-auth");
const { dynamoAdapter } = await load("@datar-platform/better-auth-dynamodb");
const { createDynamoStore } = await import(pathToFileURL(fromRepo("packages/game-cloud/src/dynamoStore.ts")).href);
const { createDynamoRecovery, recoverAccounts } = await import(pathToFileURL(fromRepo("packages/game-cloud/src/recovery.ts")).href);
const { createDynamoRateLimiter } = await import(pathToFileURL(fromRepo("packages/game-cloud/src/rateLimit.ts")).href);
const { createEmptySave } = await import(pathToFileURL(fromRepo("packages/game-core/src/save/schema.ts")).href);
const table = "codigdex-saves";
const versions = { terms: "qa-only", privacy: "qa-only" };
const db = DynamoDBDocumentClient.from(new DynamoDBClient({
  ...await verificationAwsConfig(), maxAttempts: 2,
}), { marshallOptions: { removeUndefinedValues: true } });
const send = db.send.bind(db);
db.send = async command => {
  try { return await send(command); }
  catch (error) {
    if (process.argv.includes("--diagnostics") && command.constructor.name === "TransactWriteCommand") {
      console.warn(JSON.stringify({ diagnostic: "qa-transaction", name: error.name,
        reasons: error.CancellationReasons?.map(reason => reason.Code) }));
    }
    throw error;
  }
};
const secret = randomBytes(32).toString("hex");
const auth = betterAuth({ baseURL: "http://localhost:3005", secret,
  database: dynamoAdapter({ tableName: "codigdex-auth", documentClient: db,
    ttl: { defaultField: "expiresAt" }, atomicUniqueness: true, unsafeAllowScan: false }),
  emailAndPassword: { enabled: false }, verification: { disableCleanup: true },
});
const context = await auth.$context;
const store = createDynamoStore(db, table, versions);
const queue = createDynamoRecovery(db, table);
const checks = [];
const marker = "qa-recovery-" + randomUUID();
let user;
const recordKey = kind => ({ pk: "ACCOUNT#RECOVERY", sk: kind + "#" + user.id });
const readJob = async kind => (await db.send(new GetCommand({
  TableName: table, Key: recordKey(kind), ConsistentRead: true,
}))).Item;
try {
  user = await context.adapter.create({ model: "user", data: {
    name: "QA", email: marker + "@example.invalid", emailVerified: true,
    createdAt: new Date(), updatedAt: new Date(),
  } });
  const now = Date.now();
  await queue.begin("signup", user.id, now - 7200_000);
  await queue.provision(user.id, versions, new Date(now).toISOString());
  assert.equal((await readJob("signup")).phase, "committed");
  assert.equal((await store.profile(user.id)).state, "active");
  await queue.complete("signup", user.id);
  checks.push("live-transactional-signup-provisioning");
  await store.write(user.id, 1, null, { version: 1, save: createEmptySave("ko"), records: {} }, new Date().toISOString());
  const limiter = createDynamoRateLimiter(db, table, secret, () => now);
  const attempts = await Promise.allSettled(Array.from({ length: 8 }, () =>
    limiter.consume(marker, { window: 3600, max: 3 }, user.id)));
  assert.equal(attempts.filter(value => value.status === "rejected").length, 0,
    "Concurrent QA requests should resolve without transaction errors");
  const limits = attempts.map(value => value.value);
  assert.equal(limits.filter(value => value.allowed).length, 3);
  checks.push("live-concurrent-rate-limit-exact-budget");
  await queue.begin("delete", user.id, now - 7200_000);
  let injected = true;
  // Never call the shared due() selector: only this exact QA job is eligible.
  // No production recovery work or maintenance cursor is read or advanced.
  const isolatedQueue = { ...queue, async due() {
    const row = await readJob("delete");
    return row ? [row] : [];
  } };
  const dependencies = { queue: isolatedQueue,
    profile: id => store.profile(id), signupReady: async () => false,
    deleteGame: id => store.deleteAccount(id, new Date().toISOString()),
    deleteAuth: async id => {
      assert.equal(id, user.id);
      if (injected) { injected = false; throw new Error("Intentional isolated QA interruption"); }
      await context.internalAdapter.deleteUser(id);
    }, finalize: id => store.finalizeDeletion(id),
  };
  assert.deepEqual(await recoverAccounts(dependencies, now), { completed: 0, failed: 1 });
  const pending = await readJob("delete");
  assert.equal(pending.phase, "recovering");
  assert.equal(pending.expiresAt, undefined);
  assert.equal((await store.profile(user.id)).state, "deleted");
  assert.equal((await store.saves(user.id)).length, 0);
  const late = await limiter.consume(marker, { window: 3600, max: 3 }, user.id);
  assert.equal(late.inactive, true);
  checks.push("live-interrupted-deletion-remains-durable-and-blocks-writes");
  assert.deepEqual(await recoverAccounts(dependencies, pending.dueAt + 1), { completed: 1, failed: 0 });
  assert.equal(await readJob("delete"), undefined);
  assert.equal(await store.profile(user.id), null);
  assert.equal(await context.internalAdapter.findUserById(user.id), null);
  checks.push("live-retry-finishes-auth-game-profile-and-job-deletion");
} finally {
  const failures = [];
  if (user) {
    for (const action of [
      () => store.deleteAccount(user.id, new Date().toISOString()),
      () => context.internalAdapter.deleteUser(user.id),
      () => store.finalizeDeletion(user.id),
      () => queue.complete("signup", user.id),
      () => queue.complete("delete", user.id),
    ]) { try { await action(); } catch { failures.push("qa-cleanup"); } }
    try {
      const rows = await db.send(new QueryCommand({ TableName: table,
        KeyConditionExpression: "pk = :pk", ExpressionAttributeValues: { ":pk": "USER#" + user.id },
        ConsistentRead: true, Limit: 1,
      }));
      assert.equal(rows.Items?.length ?? 0, 0);
      assert.equal(await readJob("delete"), undefined);
      assert.equal(await readJob("signup"), undefined);
      assert.equal(await context.internalAdapter.findUserById(user.id), null);
    } catch { failures.push("qa-cleanup-verification"); }
  }
  db.destroy();
  assert.deepEqual(failures, [], "Isolated QA cleanup failed");
}
console.log(JSON.stringify({ profile: process.env.AWS_PROFILE || "codigdex-deployer", checks, passed: checks.length,
  testRecordsRemoved: true, sharedRecoveryQueueConsumed: false,
  realProviderOAuthTested: false, scheduledDeploymentTested: false }));
