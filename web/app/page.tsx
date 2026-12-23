import PhaserGame from "@/components/game/PhaserGame";
import { CloudGame } from "@/components/account/CloudGame";
import { accountLegalReady } from "@/lib/account/legalDocuments";
import { configuredSocialProviders } from "@/lib/account/providerConfig";

export default async function Home() {
  return (
    <div className="game-page">
      <CloudGame legalReady={await accountLegalReady()} providers={configuredSocialProviders()}>
        <PhaserGame qaEnabled={process.env.CODIGDEX_WEB_QA === "1"} />
      </CloudGame>
    </div>
  );
}
