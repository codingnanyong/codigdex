import "server-only";
import { CloudWatchClient, PutMetricDataCommand } from "@aws-sdk/client-cloudwatch";
import { accountAwsConfig } from "./awsRuntime";

type RecoveryOutcome = { completed: number; failed: number; deferred?: number };

/** Explicit activation keeps QA runs from claiming a production heartbeat. */
export async function recordRecoveryRun(scheduled: boolean, outcome?: RecoveryOutcome) {
  if (!process.env.CODIGDEX_ACCOUNT_MONITORING) return;
  const environment = process.env.CODIGDEX_ACCOUNT_METRICS_ENVIRONMENT;
  if (process.env.CODIGDEX_ACCOUNT_MONITORING !== "cloudwatch" ||
      !["production", "qa"].includes(environment ?? "")) {
    throw new Error("Recovery monitoring configuration is incomplete");
  }
  const dimensions = [{ Name: "Environment", Value: environment! }];
  const counts = outcome ? [outcome.completed, outcome.failed, outcome.deferred ?? 0] : [0, 0, 0];
  if (!counts.every(value => Number.isSafeInteger(value) && value >= 0 && value <= 20)) {
    throw new Error("Invalid recovery counters");
  }
  const [completed, failed, deferred] = counts;
  const unhealthy = !outcome || failed > 0 || deferred > 0;
  // Only fixed names, counts and an allowlisted environment leave the service.
  const values = [
    ["CompletedJobs", completed], ["FailedJobs", failed], ["DeferredJobs", deferred],
    ["UnhealthyRun", unhealthy ? 1 : 0],
    ...(scheduled && !unhealthy ? [["ScheduledHealthy", 1]] : []),
  ] as const;
  const client = new CloudWatchClient({ ...accountAwsConfig(), maxAttempts: 1 });
  try {
    await client.send(new PutMetricDataCommand({ Namespace: environment === "production"
      ? "Codigdex/AccountRecovery" : "Codigdex/AccountRecoveryQA",
      MetricData: values.map(([MetricName, Value]) => ({
        MetricName: String(MetricName), Value: Number(Value), Unit: "Count", Dimensions: dimensions,
      })),
    }), { abortSignal: AbortSignal.timeout(2500) });
  } finally { client.destroy(); }
}
