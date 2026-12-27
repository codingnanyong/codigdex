import "server-only";
import { betterAuth, type BetterAuthOptions } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { bearer } from "better-auth/plugins";
import { expo } from "@better-auth/expo";
import { dynamoAdapter } from "@datar-platform/better-auth-dynamodb";
import { randomUUID } from "node:crypto";
import { symmetricDecrypt } from "better-auth/crypto";
import { accountDatabase, accountRecoveryQueue, consentVersions, gameAccountStore, requiredServerConfig } from "./database";
import { createDynamoRateLimiter } from "@codigdex/game-cloud/rateLimit";
import { accountCredentials, type AccountCredentials } from "./accountCredentials";
import { accountLegalReady } from "./legalDocuments";
import { hasConsentIntent } from "./consentIntent";
import { revokeLinkedProviders } from "./providerRevocation";
import { completeDeletionReauth, deletionCookie, hasDeletionIntent, hasDeletionProof } from "./deletionProof";
import { accountIndexMap } from "./authSchema";

let cached: { credentials: AccountCredentials; auth: ReturnType<typeof buildAuth> } | undefined;

function buildAuth(credentials: AccountCredentials): ReturnType<typeof betterAuth> {
  const baseURL = requiredServerConfig("BETTER_AUTH_URL");
  const origin = new URL(baseURL);
  if (origin.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(origin.hostname)) {
    throw new Error("Social account server requires HTTPS");
  }
  const secret = credentials.secret;
  const auth = betterAuth<BetterAuthOptions>({
    appName: "Codigdex",
    logger: {
      level: "warn",
      // Upstream OAuth errors may contain private response bodies or tokens.
      log(level) { console.warn("codigdex.account.auth_event", { level }); },
    },
    baseURL,
    secret,
    // Early OAuth/state failures have no parsed per-request errorCallbackURL.
    // Keep them on the app's error view instead of the library's silent fallback.
    onAPIError: { errorURL: origin.origin + "/auth/callback" },
    rateLimit: {
      customStorage: {
        consume: (key, rule) => createDynamoRateLimiter(accountDatabase(),
          requiredServerConfig("CODIGDEX_SAVES_TABLE"), secret).consume("auth:" + key, rule),
      },
      customRules: {
        "/sign-in/social": { window: 60, max: 20 },
        "/link-social": { window: 60, max: 10 },
      },
    },
    database: dynamoAdapter({
      tableName: requiredServerConfig("CODIGDEX_AUTH_TABLE"),
      documentClient: accountDatabase(),
      indexMap: accountIndexMap(),
      ttl: { defaultField: "expiresAt" },
      atomicUniqueness: true,
      unsafeAllowScan: false,
    }),
    emailAndPassword: { enabled: false },
    socialProviders: credentials.providers,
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
      // Pending provider-link state contains an email and user id. Keep it in
      // Better Auth's encrypted, short-lived cookie rather than a TTL DB row.
      storeStateStrategy: "cookie",
      encryptOAuthTokens: true,
      accountLinking: {
        enabled: true,
        disableImplicitLinking: true,
        allowDifferentEmails: true,
        // NAVER does not assert verified email. Only fresh-session, explicit
        // linking may attach its authenticated provider identity.
        trustedProviders: ["naver"],
      },
    },
    hooks: {
      before: createAuthMiddleware(async context => {
        if (context.path === "/delete-user/callback" ||
            (context.path === "/delete-user" && context.body?.token)) {
          throw new APIError("FORBIDDEN", { message: "Email-token deletion is not supported" });
        }
        if (context.path === "/delete-user") {
          const headers = context.request?.headers ?? context.headers ?? new Headers();
          const session = await auth.api.getSession({ headers });
          if (!session || !await hasDeletionProof(headers, session.user.id, session.session.id, secret)) {
            throw new APIError("UNAUTHORIZED", { message: "Social reauthentication is required before deletion" });
          }
        }
        if (["/sign-in/social", "/link-social"].includes(context.path)) {
          const needsConsent = context.path === "/link-social" || context.body?.requestSignUp === true;
          const legalReady = await accountLegalReady();
          let deletionReauth = false;
          if (!legalReady && context.path === "/sign-in/social" && !needsConsent) {
            const headers = context.request?.headers ?? context.headers ?? new Headers();
            const session = await auth.api.getSession({ headers });
            deletionReauth = !!session && await hasDeletionIntent(headers,
              session.user.id, session.session.id, context.body?.provider, secret);
          }
          // Withdrawing consent must not depend on accepting newly unpublished
          // terms. Only the already authenticated, signed deletion flow bypasses.
          if ((!legalReady && !deletionReauth) ||
              (needsConsent && !await hasConsentIntent(context.request?.headers))) {
            throw new APIError("FORBIDDEN", { message: "Account consent is required before social sign-in" });
          }
          if (context.path === "/link-social") {
            const session = await auth.api.getSession({ headers: context.request?.headers ?? new Headers() });
            if (!session || Date.now() - session.session.createdAt.getTime() > 15 * 60 * 1000) {
              throw new APIError("UNAUTHORIZED", { message: "Sign in again before linking another provider" });
            }
          }
        }
      }),
      after: createAuthMiddleware(async context => {
        const session = context.context.newSession;
        if (!context.path.startsWith("/callback/") || !session) return;
        const provider = context.params?.id ?? context.path.slice("/callback/".length);
        if (typeof provider !== "string") return;
        const proof = await completeDeletionReauth(context.request?.headers ?? context.headers ?? new Headers(),
          provider, session.session, secret);
        if (!proof) return;
        const attributes = { httpOnly: true, secure: origin.protocol === "https:", sameSite: "lax" as const, path: "/" };
        context.setCookie(deletionCookie("proof"), proof, { ...attributes, maxAge: 300 });
        context.setCookie(deletionCookie("intent"), "", { ...attributes, maxAge: 0 });
      }),
    },
    databaseHooks: {
      user: { create: {
        async before(user, context) {
          if (!await hasConsentIntent(context?.request?.headers)) return false;
          const id = user.id ?? randomUUID();
          // Record recovery before the auth insert, so process termination and
          // ambiguous database acknowledgements leave durable cleanup work.
          await accountRecoveryQueue().begin("signup", id, Date.now());
          return { data: { ...user, id, name: "Codigdex Player", image: null } };
        },
        async after(user) {
          try {
            await accountRecoveryQueue().provision(user.id, consentVersions(), new Date().toISOString());
          } catch {
            // The user was already inserted before this hook. Roll it back so
            // a failed signup cannot permanently reserve the email address.
            try { await accountRecoveryQueue().abortSignup(user.id); }
            catch { console.warn("codigdex.account.signup_recovery_pending"); }
            try {
              await gameAccountStore().deleteAccount(user.id, new Date().toISOString());
              await (await auth.$context).internalAdapter.deleteUser(user.id);
              await gameAccountStore().finalizeDeletion(user.id);
              await accountRecoveryQueue().complete("signup", user.id);
            }
            catch { console.warn("codigdex.account.signup_cleanup_incomplete"); }
            throw new APIError("INTERNAL_SERVER_ERROR", { message: "Account signup could not be completed" });
          }
        },
      }, update: {
        async before(user) { return { data: { ...user, name: "Codigdex Player", image: null } }; },
      } },
      account: {
        create: {
          async before(account) { return { data: { ...account, idToken: null } }; },
          async after(account) {
            // Keep recovery until the provider identity itself was inserted.
            try { await accountRecoveryQueue().complete("signup", account.userId); }
            catch { console.warn("codigdex.account.signup_recovery_pending"); }
          },
        },
        update: { async before(account) { return { data: { ...account, idToken: null } }; } },
      },
      session: { create: {
        async before(session) {
          if ((await gameAccountStore().profile(session.userId))?.state !== "active") return false;
          return { data: { ...session, ipAddress: null, userAgent: null } };
        },
        async after(session) {
          const context = await auth.$context;
          if ((await gameAccountStore().profile(session.userId))?.state !== "active" ||
              !await context.internalAdapter.findUserById(session.userId)) {
            // A deletion may have raced the session insert after the before hook.
            await context.internalAdapter.deleteSession(session.token);
            throw new APIError("UNAUTHORIZED", { message: "Account is no longer active" });
          }
        },
      }, update: {
        async before(session) { return { data: { ...session, ipAddress: null, userAgent: null } }; },
      } },
    },
    user: {
      deleteUser: {
        enabled: true,
        async beforeDelete(user) {
          await accountRecoveryQueue().begin("delete", user.id, Date.now());
          const context = await auth.$context;
          const results = await revokeLinkedProviders({
            accounts: await context.internalAdapter.findAccounts(user.id),
            credentials: credentials.providers,
            decrypt: token => symmetricDecrypt({ key: context.secretConfig, data: token }),
            accessToken: async accountId => {
              const result = await auth.api.getAccessToken({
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
          await gameAccountStore().finalizeDeletion(user.id);
          await accountRecoveryQueue().complete("signup", user.id);
          await accountRecoveryQueue().complete("delete", user.id);
        },
      },
    },
  });
  return auth;
}

export async function serverAuth() {
  if (process.env.NEXT_PUBLIC_CLOUD_SAVE_MODE !== "aws") {
    throw new Error("Cloud account saving is not enabled");
  }
  try {
    const credentials = await accountCredentials();
    if (cached?.credentials !== credentials) {
      cached = { credentials, auth: buildAuth(credentials) };
    }
    return cached.auth;
  } catch {
    cached = undefined;
    throw new Error("Account authentication is unavailable");
  }
}
