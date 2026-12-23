import type { CloudIdentity, SocialProvider } from "@codigdex/game-account/cloud/identity";
import { cloudLegal } from "./legalConfig";

let identity: Promise<ReturnType<typeof createIdentity>> | undefined;

async function createClient() {
  const { createAuthClient } = await import("better-auth/react");
  return createAuthClient({ baseURL: window.location.origin });
}

function createIdentity(client: Awaited<ReturnType<typeof createClient>>) {
  async function prepare() {
    const response = await fetch("/api/cloud/intent", {
      method: "POST", credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...cloudLegal, minimumAgeConfirmed: true }),
    });
    if (!response.ok) throw new Error("Consent could not be prepared");
  }
  return {
    async session(): Promise<CloudIdentity | null> {
      const result = await client.getSession({ query: { disableCookieCache: true } });
      if (result.error) throw new Error("Could not validate the account session");
      return result.data ? { id: result.data.user.id, email: result.data.user.email } : null;
    },
    async signIn(provider: SocialProvider) {
      await prepare();
      const result = await client.signIn.social({ provider, callbackURL: "/auth/callback" });
      if (result.error) throw new Error("Could not start social sign-in");
    },
    async link(provider: SocialProvider) {
      await prepare();
      const result = await client.linkSocial({ provider, callbackURL: "/auth/callback" });
      if (result.error) throw new Error("Could not link this social account");
    },
    async linkedProviders() {
      const result = await client.listAccounts();
      if (result.error) throw new Error("Could not load connected providers");
      return result.data?.map(account => account.providerId) ?? [];
    },
    async linkedAccounts() {
      const result = await client.listAccounts();
      if (result.error) throw new Error("Could not load connected providers");
      return result.data?.map(account => ({ id: account.id, providerId: account.providerId })) ?? [];
    },
    async unlink(accountId: string) {
      const result = await client.unlinkAccount({ accountId });
      if (result.error) throw new Error("Sign in again before unlinking an account");
    },
    async signOut() {
      const result = await client.signOut();
      if (result.error) throw new Error("Could not sign out");
      notifyAccountChange();
    },
    subscribe(listener: () => void, expectedUserId: string) {
      let active = true;
      let checking = false;
      const check = async () => {
        if (!active || checking) return;
        checking = true;
        try {
          const result = await client.getSession({ query: { disableCookieCache: true } });
          if (active && (result.error?.status === 401 ||
              (!result.error && result.data?.user.id !== expectedUserId))) listener();
        } catch { /* Connectivity failures leave pending progress in memory for retry. */ }
        finally { checking = false; }
      };
      const channel = typeof BroadcastChannel === "undefined" ? undefined : new BroadcastChannel("codigdex-account");
      if (channel) channel.onmessage = () => { void check(); };
      const focus = () => { void check(); };
      window.addEventListener("focus", focus);
      const timer = setInterval(focus, 30_000);
      return () => {
        active = false;
        clearInterval(timer);
        window.removeEventListener("focus", focus);
        channel?.close();
      };
    },
  };
}

export async function browserCloudIdentity() {
  identity ??= createClient().then(createIdentity);
  return identity;
}

export function notifyAccountChange() {
  if (typeof BroadcastChannel === "undefined") return;
  const channel = new BroadcastChannel("codigdex-account");
  channel.postMessage("changed");
  channel.close();
}
