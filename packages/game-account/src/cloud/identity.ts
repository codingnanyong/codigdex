export const SOCIAL_PROVIDERS = ["google", "naver", "kakao", "github"] as const;
export type SocialProvider = (typeof SOCIAL_PROVIDERS)[number];
export const PROVIDER_LABELS: Record<SocialProvider, string> = {
  google: "Google", naver: "NAVER", kakao: "Kakao", github: "GitHub",
};

export interface CloudIdentity {
  id: string;
  email?: string;
}

export function isSocialProvider(value: unknown): value is SocialProvider {
  return SOCIAL_PROVIDERS.some(provider => provider === value);
}
