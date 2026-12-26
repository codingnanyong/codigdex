import assert from "node:assert/strict";
import test from "node:test";
import { assertVerificationIdentity } from "./aws-verification-identity.mjs";

test("only the approved account's deployer IAM user can authorize verification", () => {
  assert.doesNotThrow(() => assertVerificationIdentity("arn:aws:iam::611913894051:user/codigdex-deployer"));
  for (const arn of [undefined, "arn:aws:iam::611913894051:root",
    "arn:aws:iam::111111111111:user/codigdex-deployer",
    "arn:aws:iam::611913894051:user/other-user",
    "arn:aws:sts::611913894051:assumed-role/Admin/session"]) {
    assert.throws(() => assertVerificationIdentity(arn), /root and other identities are refused/);
  }
});
