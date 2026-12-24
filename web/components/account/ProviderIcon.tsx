import type { SocialProvider } from "@codigdex/game-account/cloud/identity";
import { assetUrl } from "@/lib/assets";

const PROVIDER_ASSETS: Record<SocialProvider, string> = {
  google: "icons/providers/google.png",
  naver: "icons/providers/naver.png",
  kakao: "icons/providers/kakao-login.svg",
  github: "icons/providers/github.svg",
};

/** Provider names remain in text; these locally served marks are decorative. */
export function ProviderIcon({ provider }: { provider: SocialProvider }) {
  return <span aria-hidden="true"
    className={`provider-icon provider-icon--${provider}`}
    style={{ backgroundImage: `url(${JSON.stringify(assetUrl(PROVIDER_ASSETS[provider]))})` }} />;
}
