import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { fromRepo } from "../lib/repo-paths.mjs";
import { verificationAwsConfig } from "./aws-verification-identity.mjs";
import { accountIndexMap } from "./account-table-definitions.mjs";

if (!process.argv.includes("--allow-test-writes")) {
  throw new Error("Live verification requires --allow-test-writes; it creates and removes isolated QA records.");
}
const require = createRequire(fromRepo("web/package.json"));
const load = specifier => import(pathToFileURL(require.resolve(specifier)).href);
const { DynamoDBClient } = await load("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient } = await load("@aws-sdk/lib-dynamodb");
const { betterAuth } = await load("better-auth");
const { bearer } = await load("better-auth/plugins");
const { dynamoAdapter } = await load("@datar-platform/better-auth-dynamodb");
const { createDynamoStore } = await import(pathToFileURL(fromRepo("packages/game-cloud/src/dynamoStore.ts")).href);
const { createEmptySave } = await import(pathToFileURL(fromRepo("packages/game-core/src/save/schema.ts")).href);

const region = "ap-northeast-2";
const client = DynamoDBDocumentClient.from(new DynamoDBClient({
  ...await verificationAwsConfig(),
}), { marshallOptions: { removeUndefinedValues: true } });
const subject = "qa-" + randomUUID();
const versions = { terms: "qa-verification-only", privacy: "qa-verification-only" };
const store = createDynamoStore(client, "codigdex-saves", versions);
const auth = betterAuth({
  baseURL: "http://localhost:3005",
  secret: randomBytes(32).toString("hex"),
  database: dynamoAdapter({
    tableName: "codigdex-auth", documentClient: client,
    indexMap: accountIndexMap(),
    ttl: { defaultField: "expiresAt" }, atomicUniqueness: true, unsafeAllowScan: false,
  }),
  emailAndPassword: { enabled: false },
  plugins: [bearer()],
  verification: { disableCleanup: true },
  session: { cookieCache: { enabled: false } },
});
const context = await auth.$context;
const created = [];
const checks = [];
const now = new Date().toISOString();
async function eventually(action) {
  for (let attempt = 0; attempt < 12; attempt++) {
    const value = await action();
    if (value) return value;
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  throw new Error("An indexed QA record did not become visible");
}
try {
  const user = await context.adapter.create({ model: "user", data: {
    name: "QA", email: subject + "@example.invalid", emailVerified: true,
    createdAt: new Date(), updatedAt: new Date(),
  } });
  created.push({ model: "user", id: user.id });
  assert.equal((await eventually(() => context.adapter.findOne({
    model: "user", where: [{ field: "email", value: user.email }],
  }))).id, user.id);
  checks.push("auth-user-index");
  assert.equal(await context.internalAdapter.findAccountOwnerByKey({ providerId: "google", accountId: subject }), null);
  checks.push("social-identity-missing-scoped-lookup");
  const account = await context.adapter.create({ model: "account", data: {
    userId: user.id, providerId: "google", accountId: subject,
    createdAt: new Date(), updatedAt: new Date(),
  } });
  created.push({ model: "account", id: account.id });
  const owner = await eventually(() => context.internalAdapter.findAccountOwnerByKey({ providerId: "google", accountId: subject }));
  assert.equal(owner.user.id, user.id);
  checks.push("social-identity-owner-lookup");
  await assert.rejects(async () => {
    const duplicate = await context.adapter.create({ model: "account", data: {
      userId: subject, providerId: "google", accountId: subject,
      createdAt: new Date(), updatedAt: new Date(),
    } });
    created.push({ model: "account", id: duplicate.id });
  });
  checks.push("atomic-social-identity-uniqueness");
  const session = await context.internalAdapter.createSession(user.id, false);
  if (!session) throw new Error("QA session was not created");
  created.push({ model: "session", id: session.id });
  const headers = () => new Headers({ authorization: "Bearer " + session.token });
  const authenticated = await eventually(() => auth.api.getSession({ headers: headers() }));
  assert.equal(authenticated.user.id, user.id);
  checks.push("real-dynamodb-session-authentication");
  await context.adapter.delete({ model: "session", where: [{ field: "id", value: session.id }] });
  await eventually(async () => !await auth.api.getSession({ headers: headers() }));
  checks.push("session-revocation");
  await assert.rejects(async () => {
    const duplicate = await context.adapter.create({ model: "user", data: {
      name: "QA", email: user.email, emailVerified: true,
      createdAt: new Date(), updatedAt: new Date(),
    } });
    // Track even an unexpected success so a failed assertion leaves no QA user.
    created.push({ model: "user", id: duplicate.id });
  });
  checks.push("atomic-user-uniqueness");

  assert.equal(await store.createProfile(subject, versions, now), true);
  assert.equal(await store.consent(subject, versions, now), true);
  const payload = { version: 1, save: createEmptySave("ko"), records: {} };
  payload.save.ui.checkpointId = "tutorial";
  payload.save.progress.projects = [{ id: "qa-project", completedAt: now }];
  for (const slot of [1, 2, 3]) assert.ok(await store.write(subject, slot, null, payload, now));
  const saves = await store.saves(subject);
  assert.equal(saves.length, 3);
  assert.equal(saves[0].payload.save.ui.checkpointId, "tutorial");
  assert.equal(saves[0].payload.save.progress.projects[0].id, "qa-project");
  checks.push("three-slot-continue-and-projects-roundtrip");
  assert.equal(await store.write(subject, 1, null, payload, now), null);
  checks.push("stale-revision-rejected");
  const race = await Promise.allSettled([
    store.write(subject, 1, 1, payload, now),
    store.write(subject, 1, 1, payload, now),
  ]);
  assert.equal(race.filter(result => result.status === "fulfilled" && result.value).length, 1);
  assert.equal(await store.write(subject, 1, 1, payload, now), null);
  checks.push("concurrent-compare-and-set");
  await store.deleteAccount(subject, now);
  assert.deepEqual(await store.saves(subject), []);
  assert.equal(await store.write(subject, 1, null, payload, now), null);
  assert.equal(await store.consent(subject, versions, now), false);
  await store.finalizeDeletion(subject);
  assert.equal(await store.profile(subject), null);
  assert.equal(await store.consent(subject, versions, now), false);
  assert.equal(await store.write(subject, 1, null, payload, now), null);
  checks.push("deletion-and-recreation-protection");
} finally {
  const failures = [];
  for (const item of [...created].reverse()) {
    try { await context.adapter.delete({ model: item.model, where: [{ field: "id", value: item.id }] }); }
    catch { failures.push(item.model); }
  }
  try {
    await store.deleteAccount(subject, now);
    await store.finalizeDeletion(subject);
  } catch { failures.push("game-qa-records"); }
  client.destroy();
  assert.deepEqual(failures, [], "QA record cleanup failed");
}
console.log(JSON.stringify({
  profile: process.env.AWS_PROFILE || "codigdex-deployer", region, checks, passed: checks.length,
  testRecordsRemoved: true, realSocialProviderLogin: "requires developer app credentials",
}));
