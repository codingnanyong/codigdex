import { SOCIAL_PROVIDERS, type SocialProvider } from "@codigdex/game-account/cloud/identity";

interface ProviderSettings {
  clientId: string;
  clientSecret: string;
  disableImplicitSignUp: boolean;
  disableDefaultScope?: boolean;
  scope?: string[];
  includeGrantedScopes?: boolean;
  mapProfileToUser(): { name: string; image: string };
}

export function socialProviderConfig(env: NodeJS.ProcessEnv = process.env) {
  const providers: Partial<Record<SocialProvider, ProviderSettings>> = {};
  for (const provider of SOCIAL_PROVIDERS) {
    const prefix = provider.toUpperCase();
    const clientId = env[prefix + "_CLIENT_ID"];
    const clientSecret = env[prefix + "_CLIENT_SECRET"];
    if (clientId && clientSecret) {
      providers[provider] = {
        clientId, clientSecret, disableImplicitSignUp: true,
        // Provider mappings require a string; the user DB hooks persist null.
        mapProfileToUser: () => ({ name: "Codigdex Player", image: "" }),
      };
      if (provider === "google") {
        providers[provider].disableDefaultScope = true;
        providers[provider].scope = ["openid", "email"];
        providers[provider].includeGrantedScopes = false;
      }
      if (provider === "github") {
        providers[provider].disableDefaultScope = true;
        providers[provider].scope = ["user:email"];
      }
      if (provider === "naver") {
        // NAVER applies consent fields from its app console; its authorization
        // API says scope need not be sent. Avoid the adapter's profile default.
        providers[provider].disableDefaultScope = true;
        providers[provider].scope = [];
      }
      if (provider === "kakao") {
        providers[provider].disableDefaultScope = true;
        providers[provider].scope = ["account_email"];
      }
    }
  }
  return providers;
}
