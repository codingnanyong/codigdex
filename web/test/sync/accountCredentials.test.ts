import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const transport = vi.hoisted(() => ({ send: vi.fn(), destroy: vi.fn(), config: vi.fn() }));
vi.mock("@aws-sdk/client-secrets-manager", () => ({
  SecretsManagerClient: class {
    constructor(config: unknown) { transport.config(config); }
    send = transport.send;
    destroy = transport.destroy;
  },
  GetSecretValueCommand: class { constructor(public input: unknown) {} },
}));
vi.mock("@/lib/account/awsRuntime", () => ({
  accountAwsConfig: () => ({ region: "ap-northeast-2", credentials: "fixture-oidc-provider" }),
}));

import { ACCOUNT_SECRET_CACHE_MS, createAccountCredentialLoader } from "@/lib/account/accountCredentials";

const arn = "arn:aws:secretsmanager:ap-northeast-2:123456789012:secret:codigdex/production/account-Ab12Cd";
const fixture = {
  BETTER_AUTH_SECRET: "fixture-auth-key-with-at-least-32-characters",
  GOOGLE_CLIENT_ID: "fixture-client-id",
  GOOGLE_CLIENT_SECRET: "fixture-client-secret",
};
const production = (): NodeJS.ProcessEnv => ({
  NODE_ENV: "production", VERCEL: "1", VERCEL_ENV: "production",
  CODIGDEX_ACCOUNT_SECRET_ARN: arn,
  // These must never be used as a production fallback.
  ...fixture, GOOGLE_CLIENT_SECRET: "environment-fallback-forbidden",
});

afterEach(() => { vi.useRealTimers(); vi.unstubAllEnvs(); vi.clearAllMocks(); });

describe("runtime account secret loading", () => {
  it("accepts protected recovery copies without returning them as auth options", async () => {
    const copies = { CRON_SECRET: "fixture-cron-copy-with-more-than-32-characters",
      CODIGDEX_ACCOUNT_RECOVERY_SECRET: "fixture-manual-copy-with-more-than-32-characters" };
    const load = createAccountCredentialLoader(vi.fn().mockResolvedValue(JSON.stringify({ ...fixture, ...copies })), production());
    const loaded = await load();
    expect(Object.keys(loaded).sort()).toEqual(["providers", "secret"]);
    expect(loaded.secret).toBe(fixture.BETTER_AUTH_SECRET);
    expect(Object.keys(loaded.providers)).toEqual(["google"]);
    for (const value of Object.values(copies)) expect(JSON.stringify(loaded)).not.toContain(value);
  });

  it("does not couple local authentication to optional empty recovery deployment variables", async () => {
    const load = createAccountCredentialLoader(vi.fn(), { NODE_ENV: "test", ...fixture,
      CRON_SECRET: "", CODIGDEX_ACCOUNT_RECOVERY_SECRET: "" });
    await expect(load()).resolves.toMatchObject({ secret: fixture.BETTER_AUTH_SECRET });
  });

  it.each([
    { CRON_SECRET: "short" },
    { CODIGDEX_ACCOUNT_RECOVERY_SECRET: fixture.BETTER_AUTH_SECRET },
    { CRON_SECRET: "fixture-duplicate-with-more-than-32-characters",
      CODIGDEX_ACCOUNT_RECOVERY_SECRET: "fixture-duplicate-with-more-than-32-characters" },
  ])("rejects weak or reused recovery copies without exposing values (case %#)", async copies => {
    const load = createAccountCredentialLoader(vi.fn().mockResolvedValue(JSON.stringify({ ...fixture, ...copies })), production());
    await expect(load()).rejects.toThrow("Account secret is unavailable");
  });
  it("deduplicates concurrent reads, caches briefly, and refreshes the current version", async () => {
    let now = 100;
    const read = vi.fn().mockResolvedValue(JSON.stringify(fixture));
    const load = createAccountCredentialLoader(read, production(), () => now);
    const [a, b] = await Promise.all([load(), load()]);
    expect(a).toBe(b);
    expect(a.providers.google?.clientSecret).toBe("fixture-client-secret");
    expect(read).toHaveBeenCalledExactlyOnceWith(arn);
    expect(await load()).toBe(a);
    now += ACCOUNT_SECRET_CACHE_MS;
    read.mockResolvedValue(JSON.stringify({ ...fixture, GOOGLE_CLIENT_SECRET: "rotated-fixture" }));
    expect((await load()).providers.google?.clientSecret).toBe("rotated-fixture");
    expect(read).toHaveBeenCalledTimes(2);
  });

  it("rejects expired cache on AWS failure, hides upstream details, and permits recovery", async () => {
    let now = 0;
    const read = vi.fn().mockResolvedValue(JSON.stringify(fixture));
    const load = createAccountCredentialLoader(read, production(), () => now);
    await load();
    now += ACCOUNT_SECRET_CACHE_MS;
    read.mockRejectedValue(new Error("private-credential-from-upstream"));
    const failures = await Promise.allSettled([load(), load()]);
    for (const failure of failures) {
      expect(failure.status).toBe("rejected");
      if (failure.status === "rejected") {
        expect(failure.reason.message).toBe("Account secret is unavailable");
        expect(String(failure.reason.stack)).not.toContain("private-credential");
      }
    }
    expect(read).toHaveBeenCalledTimes(2);
    read.mockResolvedValue(JSON.stringify(fixture));
    await expect(load()).resolves.toMatchObject({ secret: fixture.BETTER_AUTH_SECRET });
  });

  it("keeps the same auth configuration after an unchanged refresh", async () => {
    let now = 0;
    const read = vi.fn().mockResolvedValue(JSON.stringify(fixture));
    const load = createAccountCredentialLoader(read, production(), () => now);
    const first = await load();
    now += ACCOUNT_SECRET_CACHE_MS;
    expect(await load()).toBe(first);
    expect(read).toHaveBeenCalledTimes(2);
  });

  it("requires Secrets Manager outside Vercel too when running in production", async () => {
    const read = vi.fn();
    const load = createAccountCredentialLoader(read, { NODE_ENV: "production", ...fixture });
    await expect(load()).rejects.toThrow("Production account secret configuration is required");
    expect(read).not.toHaveBeenCalled();
  });

  it.each([
    { ...fixture, CODIGDEX_ACCOUNT_SECRET_ARN: undefined },
    { ...fixture, VERCEL_ENV: "preview" },
    { ...fixture, VERCEL_ENV: undefined },
    { ...fixture, CODIGDEX_ACCOUNT_SECRET_ARN: arn + "*" },
    { ...fixture, CODIGDEX_ACCOUNT_SECRET_ARN: arn.replace("production", "preview") },
    { ...fixture, AWS_REGION: "us-east-1" },
  ])("fails closed for missing or invalid production references (%j)", async overrides => {
    const read = vi.fn();
    const load = createAccountCredentialLoader(read, { ...production(), ...overrides });
    await expect(load()).rejects.toThrow();
    expect(read).not.toHaveBeenCalled();
  });

  it.each([
    "private-client-secret-is-not-json", "null", "[]",
    JSON.stringify({ ...fixture, GOOGLE_CLIENT_SECRET: 123 }),
    JSON.stringify({ ...fixture, GOOGLE_CLIENT_SECRET: "" }),
    JSON.stringify({ ...fixture, NAVER_CLIENT_ID: "incomplete-pair" }),
    JSON.stringify({ ...fixture, BETTER_AUTH_SECRET: "short" }),
    JSON.stringify({ ...fixture, UNEXPECTED_KEY: "private-value" }),
    JSON.stringify({ BETTER_AUTH_SECRET: fixture.BETTER_AUTH_SECRET }),
  ])("rejects malformed secret values without exposing contents (case %#)", async raw => {
    const load = createAccountCredentialLoader(vi.fn().mockResolvedValue(raw), production());
    await expect(load()).rejects.toThrow("Account secret is unavailable");
  });

  it("keeps isolated local fixtures usable without touching AWS", async () => {
    const read = vi.fn();
    const env: NodeJS.ProcessEnv = { NODE_ENV: "test", ...fixture };
    const load = createAccountCredentialLoader(read, env);
    const a = await load();
    expect(await load()).toBe(a);
    env.GOOGLE_CLIENT_SECRET = "local-fixture-change";
    expect((await load()).providers.google?.clientSecret).toBe("local-fixture-change");
    expect(read).not.toHaveBeenCalled();
  });

  it("uses only AWSCURRENT with a deadline and releases the SDK client", async () => {
    vi.resetModules();
    for (const [key, value] of Object.entries(production())) vi.stubEnv(key, value);
    transport.send.mockResolvedValue({ SecretString: JSON.stringify(fixture) });
    const { accountCredentials, configuredSocialProviders } = await import("@/lib/account/accountCredentials");
    await accountCredentials();
    expect(transport.config).toHaveBeenCalledWith({
      region: "ap-northeast-2", credentials: "fixture-oidc-provider", maxAttempts: 2,
    });
    expect(transport.send).toHaveBeenCalledWith(
      expect.objectContaining({ input: { SecretId: arn, VersionStage: "AWSCURRENT" } }),
      { abortSignal: expect.any(AbortSignal) },
    );
    expect(transport.destroy).toHaveBeenCalledOnce();
    vi.stubEnv("NEXT_PUBLIC_CLOUD_SAVE_MODE", "aws");
    expect(await configuredSocialProviders()).toEqual(["google"]);
    vi.stubEnv("NEXT_PUBLIC_CLOUD_SAVE_MODE", "");
    expect(await configuredSocialProviders()).toEqual([]);
    expect(transport.send).toHaveBeenCalledOnce();
  });

  it("bounds even a stalled credential exchange and does not cache its late response", async () => {
    vi.useFakeTimers();
    vi.resetModules();
    for (const [key, value] of Object.entries(production())) vi.stubEnv(key, value);
    let finish!: (value: unknown) => void;
    transport.send.mockImplementationOnce(() => new Promise(resolve => { finish = resolve; }));
    const { accountCredentials } = await import("@/lib/account/accountCredentials");
    const failure = expect(accountCredentials()).rejects.toThrow("Account secret is unavailable");
    await vi.advanceTimersByTimeAsync(5_000);
    await failure;
    expect(transport.send.mock.calls[0][1].abortSignal.aborted).toBe(true);
    expect(transport.destroy).toHaveBeenCalledOnce();
    finish({ SecretString: JSON.stringify({ ...fixture, GOOGLE_CLIENT_SECRET: "late-stale-value" }) });
    transport.send.mockResolvedValue({ SecretString: JSON.stringify(fixture) });
    expect((await accountCredentials()).providers.google?.clientSecret).toBe(fixture.GOOGLE_CLIENT_SECRET);
    expect(transport.send).toHaveBeenCalledTimes(2);
  });
});
