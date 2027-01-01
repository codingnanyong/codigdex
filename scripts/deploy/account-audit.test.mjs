import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const template = JSON.parse(readFileSync(new URL("../../infra/aws/account-audit-stack.json", import.meta.url), "utf8"));

test("audit infrastructure stays in Seoul and does not grant application data or log access", () => {
  assert.deepEqual(template.Conditions.Seoul, { "Fn::Equals": [{ Ref: "AWS::Region" }, "ap-northeast-2"] });
  assert.deepEqual(Object.values(template.Resources).map(resource => resource.Condition), ["Seoul", "Seoul", "Seoul"]);
  assert.deepEqual(Object.values(template.Resources).map(resource => resource.Type).sort(),
    ["AWS::CloudTrail::Trail", "AWS::S3::Bucket", "AWS::S3::BucketPolicy"]);
  const policy = template.Resources.AuditBucketPolicy.Properties.PolicyDocument.Statement;
  const allows = policy.filter(statement => statement.Effect === "Allow");
  assert.equal(allows.length, 2);
  for (const statement of allows) {
    assert.deepEqual(statement.Principal, { Service: "cloudtrail.amazonaws.com" });
    assert.deepEqual(statement.Condition.StringEquals["aws:SourceArn"], {
      "Fn::Sub": "arn:${AWS::Partition}:cloudtrail:${AWS::Region}:${AWS::AccountId}:trail/codigdex-account-audit",
    });
  }
  assert.deepEqual(allows.map(statement => statement.Action).sort(), ["s3:GetBucketAcl", "s3:PutObject"]);
  assert.deepEqual(allows.find(statement => statement.Action === "s3:PutObject").Resource,
    { "Fn::Sub": "${AuditBucket.Arn}/AWSLogs/${AWS::AccountId}/*" });
});

test("Seoul-only trail covers regional management and the two account tables, not global services or stream polling", () => {
  const trail = template.Resources.AccountAuditTrail.Properties;
  assert.equal(trail.IsLogging, true);
  assert.equal(trail.EnableLogFileValidation, true);
  assert.equal(trail.IsMultiRegionTrail, false);
  assert.equal(trail.IncludeGlobalServiceEvents, false);
  assert.equal(trail.AdvancedEventSelectors.length, 2);
  assert.deepEqual(trail.AdvancedEventSelectors.find(selector => selector.Name === "ManagementEvents")?.FieldSelectors,
    [{ Field: "eventCategory", Equals: ["Management"] }]);
  const data = trail.AdvancedEventSelectors.find(selector => selector.Name === "AccountTableDataEvents").FieldSelectors;
  assert.deepEqual(data, [
    { Field: "eventCategory", Equals: ["Data"] },
    { Field: "resources.type", Equals: ["AWS::DynamoDB::Table"] },
    { Field: "resources.ARN", Equals: [
      { "Fn::Sub": "arn:${AWS::Partition}:dynamodb:ap-northeast-2:${AWS::AccountId}:table/codigdex-auth" },
      { "Fn::Sub": "arn:${AWS::Partition}:dynamodb:ap-northeast-2:${AWS::AccountId}:table/codigdex-saves" },
    ] },
    { Field: "eventName", NotEquals: ["GetRecords"] },
  ]);
});

test("audit versions are encrypted, private, protected from ordinary deletion, and expire", () => {
  const bucket = template.Resources.AuditBucket;
  const properties = bucket.Properties;
  assert.equal(bucket.DeletionPolicy, "Retain");
  assert.equal(bucket.UpdateReplacePolicy, "Retain");
  assert.deepEqual(properties.PublicAccessBlockConfiguration, {
    BlockPublicAcls: true, BlockPublicPolicy: true, IgnorePublicAcls: true, RestrictPublicBuckets: true,
  });
  assert.deepEqual(properties.OwnershipControls, { Rules: [{ ObjectOwnership: "BucketOwnerEnforced" }] });
  assert.deepEqual(properties.VersioningConfiguration, { Status: "Enabled" });
  assert.deepEqual(properties.BucketEncryption, {
    ServerSideEncryptionConfiguration: [{ ServerSideEncryptionByDefault: { SSEAlgorithm: "AES256" } }],
  });
  assert.equal(properties.ObjectLockEnabled, true);
  assert.deepEqual(properties.ObjectLockConfiguration.Rule.DefaultRetention, { Mode: "GOVERNANCE", Days: 365 });
  const expiry = properties.LifecycleConfiguration.Rules[0];
  assert.equal(expiry.Status, "Enabled");
  assert.equal(expiry.ExpirationInDays, 366);
  assert.deepEqual(expiry.NoncurrentVersionExpiration, { NoncurrentDays: 1 });
  const deny = template.Resources.AuditBucketPolicy.Properties.PolicyDocument.Statement.find(statement => statement.Effect === "Deny");
  assert.equal(deny.Principal, "*");
  assert.deepEqual(deny.Condition, { Bool: { "aws:SecureTransport": "false" } });
});
