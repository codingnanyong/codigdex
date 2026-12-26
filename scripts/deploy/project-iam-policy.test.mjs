import { test } from "node:test";
import assert from "node:assert/strict";
import { accountStackTemplate } from "./account-table-definitions.mjs";
import {
  projectIamPolicy, projectRuntimePolicy, projectAccountSecretPolicy,
  projectAccountSecretMaintenancePolicy, vercelProjectTrust,
} from "./project-iam-policy.mjs";

test("both account tables preserve the approved seven-day continuous backup window", () => {
  const resources = Object.values(accountStackTemplate().Resources);
  assert.equal(resources.length, 2);
  for (const resource of resources) {
    assert.deepEqual(resource.Properties.PointInTimeRecoverySpecification, {
      PointInTimeRecoveryEnabled: true,
      RecoveryPeriodInDays: 7,
    });
    assert.equal(resource.DeletionPolicy, "Retain");
  }
});

test("project credentials cannot manage IAM or access another project's database", () => {
  const policy = projectIamPolicy("123456789012");
  for (const statement of policy.Statement) {
    assert.equal(statement.Effect, "Allow");
    for (const action of statement.Action) {
      assert.ok(action.startsWith("dynamodb:") || action === "sts:GetCallerIdentity");
      assert.ok(!action.includes("*"));
      assert.notEqual(action, "dynamodb:DeleteTable");
      assert.notEqual(action, "dynamodb:Scan");
    }
    if (statement.Sid !== "OwnIdentity") {
      for (const resource of statement.Resource) {
        assert.ok(resource.startsWith("arn:aws:dynamodb:ap-northeast-2:123456789012:table/codigdex-"));
      }
    }
  }
});

test("untrusted account and region input cannot expand the policy scope", () => {
  assert.throws(() => projectIamPolicy("*"));
  assert.throws(() => projectIamPolicy("123456789012", "*"));
});

test("web runtime cannot create databases and is limited to the two production tables", () => {
  const policy = projectRuntimePolicy("123456789012");
  assert.ok(!policy.Statement[0].Action.includes("dynamodb:CreateTable"));
  assert.equal(policy.Statement[0].Resource.length, 4);
  for (const resource of policy.Statement[0].Resource) {
    assert.match(resource, /:table\/codigdex-(auth|saves)(\/index\/\*)?$/);
  }
});

test("only this Vercel production project can assume its runtime role", () => {
  const policy = vercelProjectTrust("123456789012", "codingnanyongs-projects", "codigdex");
  const conditions = Object.values(policy.Statement[0].Condition.StringEquals);
  assert.ok(conditions.includes("owner:codingnanyongs-projects:project:codigdex:environment:production"));
  assert.ok(conditions.every(value => !value.includes("*")));
  assert.throws(() => vercelProjectTrust("123456789012", "*", "codigdex"));
});

test("secret permissions allow only the current version of one exact production secret", () => {
  const arn = "arn:aws:secretsmanager:ap-northeast-2:123456789012:secret:codigdex/production/account-Ab12Cd";
  const [statement] = projectAccountSecretPolicy("123456789012", arn).Statement;
  assert.deepEqual(statement.Action, ["secretsmanager:GetSecretValue"]);
  assert.deepEqual(statement.Resource, [arn]);
  assert.deepEqual(statement.Condition, {
    StringEquals: { "secretsmanager:VersionStage": "AWSCURRENT" },
  });
  for (const other of [undefined, "*", arn + "*", arn.replace("production", "preview"),
    arn.replace("123456789012", "999999999999"), arn.replace("ap-northeast-2", "us-east-1")]) {
    assert.throws(() => projectAccountSecretPolicy("123456789012", other));
  }
  // Adding this policy never expands the local deployer's existing privileges.
  assert.ok(projectIamPolicy("123456789012").Statement.every(statement =>
    statement.Action.every(action => !action.startsWith("secretsmanager:"))));
});

test("operator can maintain one named secret without IAM, deletion, or broader discovery", () => {
  const statements = projectAccountSecretMaintenancePolicy("123456789012").Statement;
  assert.equal(statements.length, 2);
  assert.deepEqual(statements[0].Condition, {
    StringEquals: { "secretsmanager:Name": "codigdex/production/account" },
  });
  assert.deepEqual(statements.flatMap(statement => statement.Action), [
    "secretsmanager:CreateSecret", "secretsmanager:DescribeSecret",
    "secretsmanager:PutSecretValue", "secretsmanager:TagResource",
  ]);
  for (const statement of statements) {
    assert.deepEqual(statement.Resource, [
      "arn:aws:secretsmanager:ap-northeast-2:123456789012:secret:codigdex/production/account-??????",
    ]);
    assert.ok(statement.Resource.every(resource => !resource.includes("*")));
  }
  assert.throws(() => projectAccountSecretMaintenancePolicy("*"));
  assert.throws(() => projectAccountSecretMaintenancePolicy("123456789012", "*"));
});
