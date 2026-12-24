import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const providers = vi.hoisted(() => ({ oidc: vi.fn(), profile: vi.fn() }));
vi.mock("@vercel/functions/oidc", () => ({ awsCredentialsProvider: providers.oidc }));
vi.mock("@aws-sdk/credential-providers", () => ({ fromIni: providers.profile }));
import { accountAwsConfig } from "@/lib/account/awsRuntime";

afterEach(() => { vi.unstubAllEnvs(); vi.clearAllMocks(); });

describe("account AWS credential boundary", () => {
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
