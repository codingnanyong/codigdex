import PhaserGame from "@/components/game/PhaserGame";
import { CloudGame } from "@/components/account/CloudGame";
import { accountLegalReady } from "@/lib/account/legalDocuments";
import { configuredSocialProviders } from "@/lib/account/accountCredentials";
import type { SocialProvider } from "@codigdex/game-account/cloud/identity";

// Credentials must be retrieved with runtime OIDC, never during a build.
export const dynamic = "force-dynamic";

export default async function Home({ searchParams }: {
  searchParams: Promise<{ lang?: string; account?: string }>;
}) {
  const query = await searchParams;
  const locale = query.lang === "en" ? "en" : "ko";
  const initialEntry = query.account === "sign-up" || query.account === "sign-in"
    ? query.account : "welcome";
  const legalReady = await accountLegalReady();
  let providers: SocialProvider[] = [];
  let accountAvailable = true;
  if (legalReady) {
    try { providers = await configuredSocialProviders(); }
    catch {
      accountAvailable = false;
      console.warn("codigdex.account.configuration_unavailable");
    }
  }
  return (
    <div className="game-page">
      <CloudGame legalReady={legalReady} providers={providers}
        accountAvailable={accountAvailable} locale={locale} initialEntry={initialEntry}>
        <PhaserGame qaEnabled={process.env.CODIGDEX_WEB_QA === "1"} />
      </CloudGame>
    </div>
  );
}
