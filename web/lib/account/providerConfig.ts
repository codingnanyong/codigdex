import { SOCIAL_PROVIDERS, type SocialProvider } from "@codigdex/game-account/cloud/identity";

export function socialProviderConfig(env: NodeJS.ProcessEnv = process.env) {
  const providers: Partial<Record<SocialProvider, { clientId: string; clientSecret: string }>> = {};
  for (const provider of SOCIAL_PROVIDERS) {
    const prefix = provider.toUpperCase();
    const clientId = env[prefix + "_CLIENT_ID"];
    const clientSecret = env[prefix + "_CLIENT_SECRET"];
    if (clientId && clientSecret) providers[provider] = { clientId, clientSecret };
  }
  return providers;
}

export function configuredSocialProviders(): SocialProvider[] {
  return SOCIAL_PROVIDERS.filter(provider => !!socialProviderConfig()[provider]);
}
