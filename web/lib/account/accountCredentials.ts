import "server-only";
import { GetSecretValueCommand, SecretsManagerClient } from "@aws-sdk/client-secrets-manager";
import { SOCIAL_PROVIDERS } from "@codigdex/game-account/cloud/identity";
import { accountAwsConfig } from "./awsRuntime";
import { socialProviderConfig } from "./providerConfig";

export interface AccountCredentials {
  secret: string;
  providers: ReturnType<typeof socialProviderConfig>;
}

export const ACCOUNT_SECRET_CACHE_MS = 5 * 60 * 1000;
const RECOVERY_COPY_KEYS = ["CRON_SECRET", "CODIGDEX_ACCOUNT_RECOVERY_SECRET"];
const SECRET_KEYS = ["BETTER_AUTH_SECRET", ...RECOVERY_COPY_KEYS, ...SOCIAL_PROVIDERS.flatMap(provider =>
  [provider.toUpperCase() + "_CLIENT_ID", provider.toUpperCase() + "_CLIENT_SECRET"])];
const ACCOUNT_SECRET_REFERENCE = new RegExp(
  "^arn:aws:secretsmanager:([a-z]{2}-[a-z]+-\\d):(\\d{12}):secret:" +
  "codigdex/production/account-[A-Za-z0-9]{6}$",
);

function credentials(env: NodeJS.ProcessEnv, requireProvider: boolean): AccountCredentials {
  const secret = env.BETTER_AUTH_SECRET;
  if (!secret || secret.length < 32) throw new Error("Invalid account credentials");
  for (const provider of SOCIAL_PROVIDERS) {
    const prefix = provider.toUpperCase();
    if (!!env[prefix + "_CLIENT_ID"] !== !!env[prefix + "_CLIENT_SECRET"]) {
      throw new Error("Incomplete account provider credentials");
    }
  }
  const providers = socialProviderConfig(env);
  if (requireProvider && !Object.keys(providers).length) {
    throw new Error("No account providers configured");
  }
  return { secret, providers };
}

function validateRecoveryCopies(env: NodeJS.ProcessEnv) {
  // Optional protected operator copies share this named secret, but are never
  // returned as auth credentials or provider options. Runtime uses deployment env.
  for (const key of RECOVERY_COPY_KEYS) {
    if (env[key] !== undefined && (env[key]!.length < 32 || env[key] === env.BETTER_AUTH_SECRET)) {
      throw new Error("Invalid recovery credential copy");
    }
  }
  if (env.CRON_SECRET && env.CRON_SECRET === env.CODIGDEX_ACCOUNT_RECOVERY_SECRET) {
    throw new Error("Recovery credential copies must differ");
  }
}

function parseCredentials(raw: string): AccountCredentials {
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value) ||
        Object.entries(value).some(([key, item]) =>
          !SECRET_KEYS.includes(key) || typeof item !== "string" || !item.trim())) {
      throw new Error("Invalid format");
    }
    validateRecoveryCopies(value as NodeJS.ProcessEnv);
    return credentials(value as NodeJS.ProcessEnv, true);
  } catch {
    // Never retain JSON parse errors: their messages can include secret values.
    throw new Error("Invalid account secret configuration");
  }
}

async function retrieveAccountSecret(arn: string): Promise<string> {
  try {
    const client = new SecretsManagerClient({ ...accountAwsConfig(), maxAttempts: 2 });
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const request = client.send(new GetSecretValueCommand({
        SecretId: arn, VersionStage: "AWSCURRENT",
      }), { abortSignal: controller.signal });
      // SDK abort signals may not interrupt the OIDC provider's STS exchange.
      const timeout = new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          controller.abort();
          reject(new Error("Account secret deadline exceeded"));
        }, 5_000);
      });
      const result = await Promise.race([request, timeout]);
      if (!result.SecretString) throw new Error("Missing secret string");
      return result.SecretString;
    } finally {
      clearTimeout(timer);
      client.destroy();
    }
  } catch {
    throw new Error("Account secret is unavailable");
  }
}

/** Share concurrent reads, bound cache reuse, and never serve stale data on failure. */
export function createAccountCredentialLoader(
  readSecret: (arn: string) => Promise<string>,
  env: NodeJS.ProcessEnv = process.env,
  now: () => number = Date.now,
) {
  let cached: { arn: string; expires: number; value: AccountCredentials } | undefined;
  let pending: { arn: string; value: Promise<AccountCredentials> } | undefined;
  let local: AccountCredentials | undefined;
  return async (): Promise<AccountCredentials> => {
    const arn = env.CODIGDEX_ACCOUNT_SECRET_ARN;
    if ((env.VERCEL && env.VERCEL_ENV !== "production") ||
        ((env.VERCEL || env.NODE_ENV === "production") && !arn)) {
      throw new Error("Production account secret configuration is required");
    }
    if (!arn) {
      const next = credentials(env, false);
      if (JSON.stringify(local) !== JSON.stringify(next)) local = next;
      return local!;
    }
    const region = env.AWS_REGION || "ap-northeast-2";
    const match = ACCOUNT_SECRET_REFERENCE.exec(arn);
    if (!match || match[1] !== region) throw new Error("Invalid account secret reference");
    if (cached?.arn === arn && cached.expires > now()) return cached.value;
    const previous = cached;
    cached = undefined;
    if (pending?.arn === arn) return pending.value;
    const request = { arn, value: Promise.resolve().then(async () => {
      try {
        const next = parseCredentials(await readSecret(arn));
        const value = previous?.arn === arn && JSON.stringify(previous.value) === JSON.stringify(next)
          ? previous.value : next;
        cached = { arn, expires: now() + ACCOUNT_SECRET_CACHE_MS, value };
        return value;
      } catch {
        throw new Error("Account secret is unavailable");
      } finally {
        if (pending === request) pending = undefined;
      }
    }) };
    pending = request;
    return request.value;
  };
}

export const accountCredentials = createAccountCredentialLoader(retrieveAccountSecret);

/** Only provider names cross the server/client boundary. */
export async function configuredSocialProviders() {
  if (process.env.NEXT_PUBLIC_CLOUD_SAVE_MODE !== "aws") return [];
  const { providers } = await accountCredentials();
  return SOCIAL_PROVIDERS.filter(provider => !!providers[provider]);
}
