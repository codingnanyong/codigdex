import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { readFile, writeFile } from "node:fs/promises";
import { fromRepo } from "../lib/repo-paths.mjs";

const require = createRequire(fromRepo("web/package.json"));
const { getAuthTables } = await import(pathToFileURL(require.resolve("better-auth/db")).href);
const { assignSlots, buildTableDefinition, deriveIndexMap } = await import(
  pathToFileURL(require.resolve("@datar-platform/better-auth-dynamodb")).href
);
const providerIdentity = JSON.parse(await readFile(fromRepo("packages/game-cloud/src/auth-indexes.json"), "utf8"));

export function accountIndexMap() {
  const indexes = deriveIndexMap(getAuthTables({ emailAndPassword: { enabled: false } }));
  indexes.account = [...(indexes.account ?? []), providerIdentity];
  return indexes;
}

export function accountTableDefinitions() {
  const lookupSlots = assignSlots(accountIndexMap()).maxSlots;
  const auth = buildTableDefinition("codigdex-auth", lookupSlots);
  const saves = {
    TableName: "codigdex-saves",
    BillingMode: "PAY_PER_REQUEST",
    AttributeDefinitions: [
      { AttributeName: "pk", AttributeType: "S" },
      { AttributeName: "sk", AttributeType: "S" },
    ],
    KeySchema: [
      { AttributeName: "pk", KeyType: "HASH" },
      { AttributeName: "sk", KeyType: "RANGE" },
    ],
  };
  return [auth, saves].map(table => ({
    ...table,
    DeletionProtectionEnabled: true,
    Tags: [{ Key: "Project", Value: "codigdex" }],
  }));
}

export function accountStackTemplate() {
  const [auth, saves] = accountTableDefinitions();
  const resource = (table, ttl) => ({
    Type: "AWS::DynamoDB::Table",
    DeletionPolicy: "Retain",
    UpdateReplacePolicy: "Retain",
    Properties: {
      ...table,
      TimeToLiveSpecification: { AttributeName: ttl, Enabled: true },
      PointInTimeRecoverySpecification: {
        PointInTimeRecoveryEnabled: true,
        RecoveryPeriodInDays: 7,
      },
    },
  });
  return {
    AWSTemplateFormatVersion: "2010-09-09",
    Description: "Codigdex social accounts, sessions and versioned cross-platform game saves",
    Resources: {
      AuthTable: resource(auth, "__ba_ttl"),
      SavesTable: resource(saves, "expiresAt"),
    },
  };
}

const filename = fromRepo("infra/aws/account-stack.json");
const expected = JSON.stringify(accountStackTemplate(), null, 2) + "\n";
if (process.argv.includes("--write-template")) {
  await writeFile(filename, expected);
  console.log("Generated the reviewed account table template.");
} else if (process.argv.includes("--check")) {
  if (await readFile(filename, "utf8") !== expected) {
    throw new Error("Account table template differs from the pinned authentication schema");
  }
  console.log("Account table template matches the authentication schema.");
} else if (process.argv.includes("--print-definitions")) {
  console.log(JSON.stringify(accountTableDefinitions()));
}
