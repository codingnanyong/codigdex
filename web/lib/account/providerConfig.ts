import { SOCIAL_PROVIDERS, type SocialProvider } from "@codigdex/game-account/cloud/identity";

interface ProviderSettings {
  clientId: string;
  clientSecret: string;
  disableImplicitSignUp: boolean;
  disableDefaultScope?: boolean;
  scope?: string[];
}

export function socialProviderConfig(env: NodeJS.ProcessEnv = process.env) {
  const providers: Partial<Record<SocialProvider, ProviderSettings>> = {};
  for (const provider of SOCIAL_PROVIDERS) {
    const prefix = provider.toUpperCase();
    const clientId = env[prefix + "_CLIENT_ID"];
    const clientSecret = env[prefix + "_CLIENT_SECRET"];
    if (clientId && clientSecret) {
      providers[provider] = { clientId, clientSecret, disableImplicitSignUp: true };
      if (provider === "kakao") {
        providers[provider].disableDefaultScope = true;
        providers[provider].scope = ["account_email"];
      }
    }
  }
  return providers;
}
