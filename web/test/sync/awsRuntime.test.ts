import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const providers = vi.hoisted(() => ({ oidc: vi.fn(), profile: vi.fn(), identity: vi.fn(), destroy: vi.fn() }));
vi.mock("@vercel/functions/oidc", () => ({ awsCredentialsProvider: providers.oidc }));
vi.mock("@aws-sdk/credential-providers", () => ({ fromIni: providers.profile }));
vi.mock("@aws-sdk/client-sts", () => ({
  STSClient: class { send = providers.identity; destroy = providers.destroy; },
  GetCallerIdentityCommand: class {},
}));
import { accountAwsConfig } from "@/lib/account/awsRuntime";

afterEach(() => { vi.unstubAllEnvs(); vi.clearAllMocks(); });

describe("account AWS credential boundary", () => {
  it("refuses local root credentials before a data client can sign a request", async () => {
    vi.stubEnv("VERCEL", ""); vi.stubEnv("NODE_TLS_REJECT_UNAUTHORIZED", "1");
    providers.profile.mockReturnValue(vi.fn().mockResolvedValue({ accessKeyId: "fixture-root", secretAccessKey: "fixture" }));
    providers.identity.mockResolvedValue({ Arn: "arn:aws:iam::123456789012:root" });
    const credentials = accountAwsConfig().credentials as () => Promise<unknown>;
    await expect(credentials()).rejects.toThrow("refuse root");
    expect(providers.destroy).toHaveBeenCalledOnce();
  });

  it("checks each refreshed local key, defaults to the IAM profile and never falls back on identity failure", async () => {
    vi.stubEnv("VERCEL", ""); vi.stubEnv("AWS_PROFILE", ""); vi.stubEnv("NODE_TLS_REJECT_UNAUTHORIZED", "1");
    const first = { accessKeyId: "fixture-user-1", secretAccessKey: "fixture" };
    const second = { accessKeyId: "fixture-user-2", secretAccessKey: "fixture" };
    const source = vi.fn().mockResolvedValue(first);
    providers.profile.mockReturnValue(source);
    providers.identity.mockResolvedValue({ Arn: "arn:aws:iam::123456789012:user/operator" });
    const credentials = accountAwsConfig().credentials as () => Promise<unknown>;
    expect(providers.profile).toHaveBeenCalledWith({ profile: "codigdex-deployer" });
    await expect(credentials()).resolves.toBe(first);
    await expect(credentials()).resolves.toBe(first);
    expect(providers.identity).toHaveBeenCalledOnce();
    source.mockResolvedValue(second); providers.identity.mockRejectedValueOnce(new Error("identity unavailable"));
    await expect(credentials()).rejects.toThrow("identity unavailable");
    expect(providers.oidc).not.toHaveBeenCalled();
    await expect(credentials()).resolves.toBe(second);
    expect(providers.identity).toHaveBeenCalledTimes(3);
  });
  it("uses the production OIDC role even when static keys or profiles are present", () => {
    vi.stubEnv("NODE_TLS_REJECT_UNAUTHORIZED", "1");
    vi.stubEnv("VERCEL", "1");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("AWS_ROLE_ARN", "fixture-production-role");
    vi.stubEnv("AWS_ACCESS_KEY_ID", "unused-fixture");
    vi.stubEnv("AWS_PROFILE", "unused-profile");
    providers.oidc.mockReturnValue("fixture-short-lived-credentials");
    expect(accountAwsConfig().credentials).toBe("fixture-short-lived-credentials");
    expect(providers.oidc).toHaveBeenCalledWith({ roleArn: "fixture-production-role" });
    expect(providers.profile).not.toHaveBeenCalled();
  });

  it.each(["preview", "development", ""])("rejects %s deployments before requesting credentials", value => {
    vi.stubEnv("NODE_TLS_REJECT_UNAUTHORIZED", "1");
    vi.stubEnv("VERCEL", "1");
    vi.stubEnv("VERCEL_ENV", value);
    expect(() => accountAwsConfig()).toThrow("production deployment");
    expect(providers.oidc).not.toHaveBeenCalled();
    expect(providers.profile).not.toHaveBeenCalled();
  });

  it("rejects disabled TLS verification", () => {
    vi.stubEnv("NODE_TLS_REJECT_UNAUTHORIZED", "0");
    expect(() => accountAwsConfig()).toThrow("TLS certificate verification");
    expect(providers.oidc).not.toHaveBeenCalled();
    expect(providers.profile).not.toHaveBeenCalled();
  });
});
