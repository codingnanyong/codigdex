import { test } from "node:test";
import assert from "node:assert/strict";
import { projectIamPolicy, projectRuntimePolicy, vercelProjectTrust } from "./project-iam-policy.mjs";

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
