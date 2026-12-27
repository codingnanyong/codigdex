import { afterEach, describe, expect, it, vi } from "vitest";
import { SOCIAL_PROVIDERS } from "@codigdex/game-account/cloud/identity";
import { socialProviderConfig } from "@/lib/account/providerConfig";
import { kakao, naver } from "better-auth/social-providers";

const read = vi.hoisted(() => vi.fn());
vi.mock("node:fs/promises", () => ({ readFile: read }));
import { accountLegalReady, legalDocument } from "@/lib/account/legalDocuments";

afterEach(() => { vi.unstubAllEnvs(); vi.resetAllMocks(); });

describe("social provider configuration", () => {
  it("supports the four requested providers without email signup", () => {
    expect(SOCIAL_PROVIDERS).toEqual(["google", "naver", "kakao", "github"]);
    const env: NodeJS.ProcessEnv = { NODE_ENV: "test" };
    for (const provider of SOCIAL_PROVIDERS) {
      env[provider.toUpperCase() + "_CLIENT_ID"] = "id";
      env[provider.toUpperCase() + "_CLIENT_SECRET"] = "secret";
    }
    expect(Object.keys(socialProviderConfig(env))).toEqual(SOCIAL_PROVIDERS);
    delete env.NAVER_CLIENT_SECRET;
    expect(socialProviderConfig(env).naver).toBeUndefined();
  });

  it("requests only Kakao email without profile permissions or exposing the secret", async () => {
    const config = socialProviderConfig({
      NODE_ENV: "test",
      KAKAO_CLIENT_ID: "fixture-kakao-id",
      KAKAO_CLIENT_SECRET: "fixture-kakao-secret",
    });
    const url = await kakao(config.kakao!).createAuthorizationURL({
      state: "fixture-state",
      codeVerifier: "fixture-code-verifier-for-local-authorization-url-test",
      redirectURI: "https://example.invalid/api/auth/callback/kakao",
    });
    expect(url.origin).toBe("https://kauth.kakao.com");
    expect(url.searchParams.get("scope")).toBe("account_email");
    expect(url.searchParams.get("client_id")).toBe("fixture-kakao-id");
    expect(url.searchParams.get("redirect_uri"))
      .toBe("https://example.invalid/api/auth/callback/kakao");
    expect(url.toString()).not.toContain("fixture-kakao-secret");
  });

  it("uses NAVER console consent fields without the adapter's profile scope", async () => {
    const config = socialProviderConfig({ NODE_ENV: "test",
      NAVER_CLIENT_ID: "fixture-naver-id", NAVER_CLIENT_SECRET: "fixture-naver-secret" });
    const url = await naver(config.naver!).createAuthorizationURL({
      state: "fixture-state", redirectURI: "https://example.invalid/api/auth/callback/naver",
      codeVerifier: "fixture-code-verifier-for-local-naver-url-test",
    });
    expect(url.origin).toBe("https://nid.naver.com");
    expect(url.searchParams.has("scope")).toBe(false);
    expect(url.searchParams.get("client_id")).toBe("fixture-naver-id");
    expect(url.searchParams.get("redirect_uri")).toBe("https://example.invalid/api/auth/callback/naver");
    expect(url.toString()).not.toContain("fixture-naver-secret");
  });
});

// Parsing fixtures exercise publication gates; these are not service legal documents.
const fixture = (status = "published", version = "2026-01-01") =>
  `---\nstatus: ${status}\nversion: "${version}"\neffectiveDate: "2026-01-01"\noperatorName: Fixture\ncontact: fixture@example.invalid\n---\nFixture body`;

describe("account legal publication gate", () => {
  it("keeps signup closed when publication is disabled", async () => {
    vi.stubEnv("NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED", "false");
    expect(await accountLegalReady()).toBe(false);
    expect(read).not.toHaveBeenCalled();
  });

  it("requires all four language/type documents at the advertised versions", async () => {
    vi.stubEnv("NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED", "true");
    vi.stubEnv("NEXT_PUBLIC_TERMS_VERSION", "2026-01-01");
    vi.stubEnv("NEXT_PUBLIC_PRIVACY_VERSION", "2026-01-01");
    read.mockResolvedValue(fixture());
    expect(await accountLegalReady()).toBe(true);
    expect(read).toHaveBeenCalledTimes(4);
    read.mockResolvedValue(fixture("draft"));
    expect(await accountLegalReady()).toBe(false);
    read.mockResolvedValue(fixture("published", "2025-12-31"));
    expect(await accountLegalReady()).toBe(false);
  });

  it("distinguishes same-day consent revisions instead of reusing an old identifier", async () => {
    vi.stubEnv("NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED", "true");
    vi.stubEnv("NEXT_PUBLIC_TERMS_VERSION", "2026-01-01.2");
    vi.stubEnv("NEXT_PUBLIC_PRIVACY_VERSION", "2026-01-01.2");
    read.mockResolvedValue(fixture("published", "2026-01-01.2"));
    expect(await accountLegalReady()).toBe(true);
    read.mockResolvedValue(fixture("published", "2026-01-01"));
    expect(await accountLegalReady()).toBe(false);
  });

  it.each(["2026-01-01.0", "2026-01-01.01", "2026-01-01.preview"])(
    "rejects malformed consent revision %s", async version => {
      read.mockResolvedValue(fixture("published", version));
      expect(await legalDocument("terms", "ko")).toBeNull();
    });

  it("fails closed for missing files, future publication or missing operator details", async () => {
    read.mockRejectedValueOnce(new Error("missing"));
    expect(await legalDocument("terms", "ko")).toBeNull();
    read.mockResolvedValueOnce(fixture().replace('effectiveDate: "2026-01-01"', 'effectiveDate: "2999-01-01"'));
    expect(await legalDocument("privacy", "en")).toBeNull();
    read.mockResolvedValueOnce(fixture().replace("operatorName: Fixture", 'operatorName: ""'));
    expect(await legalDocument("terms", "en")).toBeNull();
  });

  it.each(["[미정: 개인정보 보관 기간]", "[PENDING: legal review]", "[UNVERIFIED]", "TBD", "TODO"])(
    "rejects incomplete legal text even when metadata says published: %s", async marker => {
      read.mockResolvedValue(fixture() + "\n" + marker);
      expect(await legalDocument("privacy", "ko")).toBeNull();
    });
});
