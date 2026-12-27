import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ send: vi.fn(), destroy: vi.fn(), config: vi.fn() }));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/account/awsRuntime", () => ({ accountAwsConfig: mocks.config }));
vi.mock("@aws-sdk/client-cloudwatch", () => ({
  CloudWatchClient: class { send = mocks.send; destroy = mocks.destroy; },
  PutMetricDataCommand: class { constructor(public input: unknown) {} },
}));
import { recordRecoveryRun } from "@/lib/account/recoveryMonitoring";

beforeEach(() => {
  vi.clearAllMocks(); mocks.send.mockResolvedValue({}); mocks.config.mockReturnValue({});
  vi.stubEnv("CODIGDEX_ACCOUNT_MONITORING", "cloudwatch");
  vi.stubEnv("CODIGDEX_ACCOUNT_METRICS_ENVIRONMENT", "qa");
});
afterEach(() => vi.unstubAllEnvs());

describe("recovery operational metrics", () => {
  it("does not claim monitoring before explicit activation", async () => {
    vi.stubEnv("CODIGDEX_ACCOUNT_MONITORING", "");
    await recordRecoveryRun(true, { completed: 0, failed: 0 });
    expect(mocks.send).not.toHaveBeenCalled(); expect(mocks.config).not.toHaveBeenCalled();
  });
  it("rejects missing or untrusted environment dimensions before AWS access", async () => {
    vi.stubEnv("CODIGDEX_ACCOUNT_METRICS_ENVIRONMENT", "private-email@example.invalid");
    await expect(recordRecoveryRun(true, { completed: 1, failed: 0 })).rejects.toThrow();
    expect(mocks.config).not.toHaveBeenCalled();
  });
  it("emits a healthy heartbeat only for a completed scheduled run, with counts only", async () => {
    await recordRecoveryRun(true, { completed: 2, failed: 0, userId: "private-user" } as never);
    const input = mocks.send.mock.calls[0][0].input;
    expect(input.Namespace).toBe("Codigdex/AccountRecoveryQA");
    expect(input.MetricData).toContainEqual(expect.objectContaining({ MetricName: "ScheduledHealthy", Value: 1 }));
    expect(JSON.stringify(input)).not.toContain("private-user");
    expect(input.MetricData.every((m: { Dimensions: unknown }) => JSON.stringify(m.Dimensions) ===
      JSON.stringify([{ Name: "Environment", Value: "qa" }]))).toBe(true);
    expect(mocks.destroy).toHaveBeenCalledOnce();
  });
  it.each([false, true])("reports failures without creating a healthy heartbeat (scheduled=%s)", async scheduled => {
    await recordRecoveryRun(scheduled, { completed: 0, failed: 1, deferred: 2 });
    const data = mocks.send.mock.calls[0][0].input.MetricData;
    expect(data).toContainEqual(expect.objectContaining({ MetricName: "UnhealthyRun", Value: 1 }));
    expect(data.some((m: { MetricName: string }) => m.MetricName === "ScheduledHealthy")).toBe(false);
  });
  it("manual success cannot conceal a missing scheduler", async () => {
    await recordRecoveryRun(false, { completed: 1, failed: 0 });
    expect(mocks.send.mock.calls[0][0].input.MetricData.some((m: { MetricName: string }) =>
      m.MetricName === "ScheduledHealthy")).toBe(false);
  });
  it("bounds outbound reporting and surfaces delivery failure while closing the client", async () => {
    mocks.send.mockRejectedValueOnce(new Error("private-aws-error"));
    await expect(recordRecoveryRun(true)).rejects.toThrow();
    expect(mocks.send.mock.calls[0][1].abortSignal).toBeInstanceOf(AbortSignal);
    expect(mocks.destroy).toHaveBeenCalledOnce();
  });
});
