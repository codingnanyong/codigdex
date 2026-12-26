import {
  isSocialProvider,
  type SocialProvider,
} from "@codigdex/game-account/cloud/identity";

interface ProviderCredentials {
  clientId: string;
  clientSecret: string;
}

interface LinkedAccount {
  id: string;
  providerId: string;
  accessToken?: string | null;
  refreshToken?: string | null;
}

interface RevocationOptions {
  accounts: readonly LinkedAccount[];
  credentials: Partial<Record<SocialProvider, ProviderCredentials>>;
  decrypt(token: string): string | Promise<string>;
  accessToken(accountId: string): Promise<string | undefined>;
  fetcher?: typeof fetch;
}

export interface ProviderRevocationResult {
  provider: string;
  status: "revoked" | "manual_disconnect_required";
}

/** Fixed provider endpoints only. Never put tokens in URLs, logs or errors. */
export async function revokeProviderGrant(
  provider: SocialProvider,
  token: string,
  credentials: ProviderCredentials | undefined,
  fetcher: typeof fetch = fetch,
): Promise<boolean> {
  if (!token) return false;
  const common: RequestInit = {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(5000),
    cache: "no-store",
  };
  if (provider === "google") {
    const response = await fetcher("https://oauth2.googleapis.com/revoke", {
      ...common,
      body: new URLSearchParams({ token }),
    });
    return response.ok;
  }
  if (provider === "kakao") {
    const response = await fetcher("https://kapi.kakao.com/v1/user/unlink", {
      ...common,
      headers: { authorization: "Bearer " + token },
    });
    if (!response.ok) return false;
    const data = await response.json() as { id?: unknown };
    return typeof data.id === "number" || typeof data.id === "string";
  }
  if (!credentials) return false;
  if (provider === "naver") {
    const response = await fetcher("https://nid.naver.com/oauth2.0/token", {
      ...common,
      body: new URLSearchParams({
        grant_type: "delete",
        client_id: credentials.clientId,
        client_secret: credentials.clientSecret,
        access_token: token,
        service_provider: "NAVER",
      }),
    });
    if (!response.ok) return false;
    const data = await response.json() as { result?: unknown; error?: unknown };
    return data.result === "success" && !data.error;
  }
  const response = await fetcher(
    "https://api.github.com/applications/" + encodeURIComponent(credentials.clientId) + "/grant",
    {
      ...common,
      method: "DELETE",
      headers: {
        authorization: "Basic " + Buffer.from(
          credentials.clientId + ":" + credentials.clientSecret,
        ).toString("base64"),
        accept: "application/vnd.github+json",
        "content-type": "application/json",
        "x-github-api-version": "2026-03-10",
      },
      body: JSON.stringify({ access_token: token }),
    },
  );
  return response.status === 204;
}

/** Provider failures must not prevent a player from deleting our stored data. */
export async function revokeLinkedProviders(
  options: RevocationOptions,
): Promise<ProviderRevocationResult[]> {
  return Promise.all(options.accounts.map(async account => {
    const provider = account.providerId;
    if (!isSocialProvider(provider)) {
      return { provider: "unsupported", status: "manual_disconnect_required" as const };
    }
    try {
      // Google accepts refresh tokens directly. Other providers need a valid
      // access token; Better Auth refreshes it and preserves encrypted storage.
      const token = provider === "google"
        ? await options.decrypt(account.refreshToken || account.accessToken || "")
        : await options.accessToken(account.id);
      if (token && await revokeProviderGrant(
        provider, token, options.credentials[provider], options.fetcher,
      )) {
        return { provider, status: "revoked" as const };
      }
    } catch {
      // Neither provider response bodies nor exception messages are safe to log.
    }
    return { provider, status: "manual_disconnect_required" as const };
  }));
}
