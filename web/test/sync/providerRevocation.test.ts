import { describe, expect, it, vi } from "vitest";
import {
  revokeLinkedProviders,
  revokeProviderGrant,
} from "@/lib/account/providerRevocation";

const credentials = { clientId: "codigdex-client", clientSecret: "fixture-secret" };

describe("social provider grant revocation", () => {
  it("posts Google tokens in the body, with redirects disabled and a timeout", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 200 }));
    expect(await revokeProviderGrant("google", "fixture-token", undefined, fetcher)).toBe(true);
    const [url, options] = fetcher.mock.calls[0];
    expect(url).toBe("https://oauth2.googleapis.com/revoke");
    expect(String(url)).not.toContain("fixture-token");
    expect(options?.body).toBeInstanceOf(URLSearchParams);
    expect(String(options?.body)).toBe("token=fixture-token");
    expect(options?.redirect).toBe("error");
    expect(options?.signal).toBeInstanceOf(AbortSignal);
  });

  it("uses NAVER's current revocation endpoint and empty HTTP 200 success contract", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValueOnce(Response.json({ error: "unauthorized_client" }, { status: 401 }))
      .mockResolvedValueOnce(new Response(null, { status: 200 }));
    expect(await revokeProviderGrant("naver", "fixture-token", credentials, fetcher)).toBe(false);
    expect(await revokeProviderGrant("naver", "fixture-token", credentials, fetcher)).toBe(true);
    const [url, options] = fetcher.mock.calls[1];
    expect(url).toBe("https://nid.naver.com/oauth2.0/revoke");
    expect(String(url)).not.toContain("fixture-token");
    const body = options?.body as URLSearchParams;
    expect(body.get("token")).toBe("fixture-token");
    expect(body.get("token_type_hint")).toBe("access_token");
    expect(body.has("grant_type")).toBe(false);
    expect(body.get("client_secret")).toBe("fixture-secret");
  });

  it("keeps NAVER outage and undocumented success statuses as manual follow-up", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValueOnce(Response.json({ error: "temporarily_unavailable" }, { status: 503 }))
      .mockResolvedValueOnce(new Response(null, { status: 204 }));
    expect(await revokeProviderGrant("naver", "fixture-token", credentials, fetcher)).toBe(false);
    expect(await revokeProviderGrant("naver", "fixture-token", credentials, fetcher)).toBe(false);
  });

  it("uses Kakao unlink rather than logout", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ id: 123 }));
    expect(await revokeProviderGrant("kakao", "fixture-token", undefined, fetcher)).toBe(true);
    expect(fetcher).toHaveBeenCalledWith("https://kapi.kakao.com/v1/user/unlink", expect.objectContaining({
      headers: { authorization: "Bearer fixture-token" },
    }));
  });

  it("deletes the GitHub grant with app authentication and a JSON token body", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 204 }));
    expect(await revokeProviderGrant("github", "fixture-token", credentials, fetcher)).toBe(true);
    const [url, options] = fetcher.mock.calls[0];
    expect(url).toBe("https://api.github.com/applications/codigdex-client/grant");
    expect(options?.method).toBe("DELETE");
    expect(JSON.parse(options?.body as string)).toEqual({ access_token: "fixture-token" });
    expect(new Headers(options?.headers).get("authorization")).toBe(
      "Basic " + Buffer.from("codigdex-client:fixture-secret").toString("base64"),
    );
  });

  it.each(["google", "naver", "kakao", "github"] as const)("does not call a missing %s token revoked", async provider => {
    const fetcher = vi.fn<typeof fetch>();
    expect(await revokeProviderGrant(provider, "", credentials, fetcher)).toBe(false);
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("keeps provider failure independent so local data deletion can continue", async () => {
    const fetcher = vi.fn<typeof fetch>().mockRejectedValueOnce(new Error("secret upstream body"))
      .mockResolvedValueOnce(Response.json({ id: 123 }));
    const decrypt = vi.fn().mockResolvedValue("decrypted-refresh");
    const accessToken = vi.fn().mockResolvedValue("refreshed-access");
    const results = await revokeLinkedProviders({
      accounts: [
        { id: "google-id", providerId: "google", refreshToken: "encrypted-refresh", accessToken: "old" },
        { id: "kakao-id", providerId: "kakao" },
        { id: "other-id", providerId: "untrusted-provider-private-value" },
      ],
      credentials: {}, decrypt, accessToken, fetcher,
    });
    expect(decrypt).toHaveBeenCalledWith("encrypted-refresh");
    expect(accessToken).toHaveBeenCalledWith("kakao-id");
    expect(results).toEqual([
      { provider: "google", status: "manual_disconnect_required" },
      { provider: "kakao", status: "revoked" },
      { provider: "unsupported", status: "manual_disconnect_required" },
    ]);
    expect(JSON.stringify(results)).not.toContain("secret");
    expect(JSON.stringify(results)).not.toContain("private");
  });

  it("reports refresh errors for manual follow-up without leaking exceptions", async () => {
    const results = await revokeLinkedProviders({
      accounts: [{ id: "naver-id", providerId: "naver" }], credentials: {},
      decrypt: token => token,
      accessToken: async () => { throw new Error("refresh secret"); },
    });
    expect(results).toEqual([{ provider: "naver", status: "manual_disconnect_required" }]);
  });
});
