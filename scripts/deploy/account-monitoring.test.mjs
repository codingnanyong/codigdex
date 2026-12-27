import test from "node:test";
import assert from "node:assert/strict";
import { accountMonitoringTemplate, recoveryMetricsPolicy } from "./account-monitoring.mjs";

test("new monitoring infrastructure cannot access account storage or accept arbitrary environments", () => {
  const template = accountMonitoringTemplate();
  assert.deepEqual(template.Parameters.Environment.AllowedValues, ["qa", "production"]);
  assert.equal(template.Parameters.NotificationEmail.NoEcho, true);
  assert(!JSON.stringify(template).includes("dynamodb:"));
  assert(!JSON.stringify(template).includes("secretsmanager:"));
  const statement = template.Resources.AlertsTopicPolicy.Properties.PolicyDocument.Statement[0];
  assert.deepEqual(statement.Principal, { Service: "cloudwatch.amazonaws.com" });
  assert(statement.Condition.StringEquals["aws:SourceAccount"]);
  assert(statement.Condition.ArnLike["aws:SourceArn"]);
});
test("missing heartbeat cannot be concealed by manual success or tolerated missing data", () => {
  const { MissingScheduledRun, UnhealthyRun } = accountMonitoringTemplate().Resources;
  assert.equal(MissingScheduledRun.Properties.Metrics[0].MetricStat.Metric.MetricName, "ScheduledHealthy");
  assert.equal(MissingScheduledRun.Properties.Metrics[1].Expression, "FILL(healthy, 0)");
  assert.equal(MissingScheduledRun.Properties.EvaluationPeriods, 27);
  assert.equal(MissingScheduledRun.Properties.DatapointsToAlarm, 27);
  assert.equal(MissingScheduledRun.Properties.TreatMissingData, "breaching");
  assert.equal(UnhealthyRun.Properties.TreatMissingData, "notBreaching");
});
test("runtime metric permission grants no alert management or unrelated namespace", () => {
  const policy = recoveryMetricsPolicy();
  assert.equal(policy.Statement.length, 1);
  assert.deepEqual(policy.Statement[0].Action, ["cloudwatch:PutMetricData"]);
  assert.deepEqual(policy.Statement[0].Condition.StringEquals["cloudwatch:namespace"],
    ["Codigdex/AccountRecovery", "Codigdex/AccountRecoveryQA"]);
  assert.deepEqual(recoveryMetricsPolicy(true).Statement[0].Condition.StringEquals["cloudwatch:namespace"],
    ["Codigdex/AccountRecoveryQA"]);
  assert.equal(policy.Statement[0].Condition.StringEquals["aws:RequestedRegion"], "ap-northeast-2");
});
