import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ auth: vi.fn(), recover: vi.fn(), monitor: vi.fn() }));
vi.mock("@/lib/account/recoveryMonitoring", () => ({ recordRecoveryRun: mocks.monitor }));
vi.mock("@/lib/account/serverAuth", () => ({ serverAuth: mocks.auth }));
vi.mock("@/lib/account/database", () => ({ accountRecoveryQueue: () => ({}), gameAccountStore: () => ({}) }));
vi.mock("@codigdex/game-cloud/recovery", () => ({ recoverAccounts: mocks.recover }));
import { GET, POST } from "@/app/api/internal/account-recovery/route";
import { readFile } from "node:fs/promises";

const secret = "fixture-only-independent-operator-secret-over-32-chars";
const request = (value?: string) => new Request("https://codigdex.example.invalid/api/internal/account-recovery", {
  method: "POST", headers: value ? { authorization: value } : {}, body: '{"userId":"ignored"}',
});
beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("CODIGDEX_ACCOUNT_RECOVERY_SECRET", secret);
  vi.stubEnv("CRON_SECRET", "fixture-only-cron-secret-independent-over-32-chars");
  mocks.auth.mockResolvedValue({ $context: Promise.resolve({ internalAdapter: {} }) });
  mocks.recover.mockResolvedValue({ completed: 1, failed: 0 });
  mocks.monitor.mockResolvedValue(undefined);
});
afterEach(() => vi.unstubAllEnvs());

describe("operator-only account recovery", () => {
  it("runs scheduled recovery with its own credential and a bounded larger batch", async () => {
    const response = await GET(request("Bearer " + process.env.CRON_SECRET));
    expect(response.status).toBe(200);
    expect(mocks.recover).toHaveBeenCalledWith(expect.any(Object), expect.any(Number), 20,
      { canStartJob: expect.any(Function), clock: expect.any(Function) });
    mocks.recover.mockClear();
    expect((await GET(request("Bearer " + secret))).status).toBe(401);
    expect(mocks.recover).not.toHaveBeenCalled();
    expect((await POST(request("Bearer " + process.env.CRON_SECRET))).status).toBe(401);
  });

  it("fails closed when the scheduler credential is absent", async () => {
    vi.stubEnv("CRON_SECRET", "");
    expect((await GET(request("Bearer " + secret))).status).toBe(503);
    expect(mocks.auth).not.toHaveBeenCalled();
  });

  it("wires an authenticated daily production cron without requiring a paid hourly schedule", async () => {
    const config = JSON.parse(await readFile(new URL("../../vercel.json", import.meta.url), "utf8"));
    expect(config.crons).toEqual([{ path: "/api/internal/account-recovery", schedule: "0 18 * * *" }]);
    expect(config.git.deploymentEnabled.main).toBe(true);
  });

  it.each([undefined, "Bearer wrong", secret, "Bearer " + secret + "extra"])("rejects unauthorized caller %s before accessing data", async value => {
    expect((await POST(request(value))).status).toBe(401);
    expect(mocks.auth).not.toHaveBeenCalled();
    expect(mocks.recover).not.toHaveBeenCalled();
    expect(mocks.monitor).not.toHaveBeenCalled();
  });

  it.each(["", "short"])("fails closed with an unconfigured or weak operator secret", async value => {
    vi.stubEnv("CODIGDEX_ACCOUNT_RECOVERY_SECRET", value);
    expect((await POST(request("Bearer " + secret))).status).toBe(503);
    expect(mocks.auth).not.toHaveBeenCalled();
  });

  it("returns counts only and does not accept target account ids from the request", async () => {
    const response = await POST(request("Bearer " + secret));
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.json()).toEqual({ completed: 1, failed: 0 });
    expect(mocks.recover.mock.calls[0]).toHaveLength(4);
    expect(mocks.recover.mock.calls[0][2]).toBe(5);
    expect(mocks.recover.mock.calls[0][1]).toEqual(expect.any(Number));
  });

  it("reports partial failures and hides backend errors", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    mocks.recover.mockResolvedValueOnce({ completed: 0, failed: 1 });
    expect((await POST(request("Bearer " + secret))).status).toBe(503);
    mocks.recover.mockRejectedValueOnce(new Error("private-token"));
    const response = await POST(request("Bearer " + secret));
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain("private-token");
    expect(JSON.stringify(warn.mock.calls)).not.toContain("private-token");
    warn.mockRestore();
  });

  it("reports deferred work as unhealthy without exposing account ids", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    mocks.recover.mockResolvedValueOnce({ completed: 1, failed: 0, deferred: 2 });
    const response = await POST(request("Bearer " + secret));
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ completed: 1, failed: 0, deferred: 2 });
    const options = mocks.recover.mock.calls[0][3];
    expect(options.canStartJob()).toBe(true);
    warn.mockRestore();
  });

  it("makes an unavailable monitor visible without leaking its error or returning a healthy response", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    mocks.monitor.mockRejectedValue(new Error("private-monitor-credential"));
    const response = await GET(request("Bearer " + process.env.CRON_SECRET));
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: "recovery_unavailable" });
    expect(JSON.stringify(warn.mock.calls)).not.toContain("private-monitor-credential");
    warn.mockRestore();
  });
});
