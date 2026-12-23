import "server-only";
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { bearer } from "better-auth/plugins";
import { expo } from "@better-auth/expo";
import { dynamoAdapter } from "@datar-platform/better-auth-dynamodb";
import { randomUUID } from "node:crypto";
import { symmetricDecrypt } from "better-auth/crypto";
import { accountDatabase, consentVersions, gameAccountStore, requiredServerConfig } from "./database";
import { socialProviderConfig } from "./providerConfig";
import { accountLegalReady } from "./legalDocuments";
import { hasConsentIntent } from "./consentIntent";
import { revokeLinkedProviders } from "./providerRevocation";

let auth: ReturnType<typeof buildAuth> | undefined;

function buildAuth() {
  const baseURL = requiredServerConfig("BETTER_AUTH_URL");
  const origin = new URL(baseURL);
  if (origin.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(origin.hostname)) {
    throw new Error("Social account server requires HTTPS");
  }
  const secret = requiredServerConfig("BETTER_AUTH_SECRET");
  if (secret.length < 32) throw new Error("Account authentication secret is too short");
  return betterAuth({
    appName: "Codigdex",
    baseURL,
    secret,
    database: dynamoAdapter({
      tableName: requiredServerConfig("CODIGDEX_AUTH_TABLE"),
      documentClient: accountDatabase(),
      ttl: { defaultField: "expiresAt" },
      atomicUniqueness: true,
      unsafeAllowScan: false,
    }),
    emailAndPassword: { enabled: false },
    socialProviders: socialProviderConfig(),
    trustedOrigins: [origin.origin, "codigdex://"],
    plugins: [expo(), bearer()],
    verification: { disableCleanup: true },
    advanced: {
      cookiePrefix: "codigdex",
      database: { generateId: () => randomUUID() },
      defaultCookieAttributes: { httpOnly: true, sameSite: "lax", secure: origin.protocol === "https:" },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 30,
      updateAge: 60 * 60 * 24,
      freshAge: 60 * 15,
      cookieCache: { enabled: false },
    },
    account: {
      encryptOAuthTokens: true,
      accountLinking: { enabled: true, disableImplicitLinking: true, allowDifferentEmails: true },
    },
    hooks: {
      before: createAuthMiddleware(async context => {
        if (["/sign-in/social", "/link-social"].includes(context.path)) {
          if (!await accountLegalReady() || !await hasConsentIntent(context.request?.headers)) {
            throw new APIError("FORBIDDEN", { message: "Account consent is required before social sign-in" });
          }
          if (context.path === "/link-social") {
            const session = await serverAuth().api.getSession({ headers: context.request?.headers ?? new Headers() });
            if (!session || Date.now() - session.session.createdAt.getTime() > 15 * 60 * 1000) {
              throw new APIError("UNAUTHORIZED", { message: "Sign in again before linking another provider" });
            }
          }
        }
      }),
    },
    databaseHooks: {
      user: { create: {
        async before(user, context) {
          if (!await hasConsentIntent(context?.request?.headers)) return false;
          return { data: { ...user, name: "Codigdex Player", image: null } };
        },
        async after(user) {
          if (!await gameAccountStore().consent(user.id, consentVersions(), new Date().toISOString())) {
            throw new Error("Account consent could not be recorded");
          }
        },
      } },
      session: { create: {
        async before(session) {
          if ((await gameAccountStore().profile(session.userId))?.state === "deleted") return false;
        },
      } },
    },
    user: {
      deleteUser: {
        enabled: true,
        async beforeDelete(user) {
          const context = await serverAuth().$context;
          const results = await revokeLinkedProviders({
            accounts: await context.internalAdapter.findAccounts(user.id),
            credentials: socialProviderConfig(),
            decrypt: token => symmetricDecrypt({ key: context.secretConfig, data: token }),
            accessToken: async accountId => {
              const result = await serverAuth().api.getAccessToken({
                body: { accountId, userId: user.id },
              });
              return result.accessToken;
            },
          });
          for (const result of results) {
            if (result.status === "manual_disconnect_required") {
              console.warn("codigdex.account.provider_revocation_incomplete", {
                provider: result.provider,
              });
            }
          }
          await gameAccountStore().deleteAccount(user.id, new Date().toISOString());
        },
        async afterDelete(user) {
          await gameAccountStore().finalizeDeletion?.(user.id, new Date().toISOString());
        },
      },
    },
  });
}

export function serverAuth() {
  if (process.env.NEXT_PUBLIC_CLOUD_SAVE_MODE !== "aws") {
    throw new Error("Cloud account saving is not enabled");
  }
  auth ??= buildAuth();
  return auth;
}
