export const cloudLegal = {
  terms: process.env.NEXT_PUBLIC_TERMS_VERSION ?? "",
  privacy: process.env.NEXT_PUBLIC_PRIVACY_VERSION ?? "",
  published: process.env.NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED === "true",
};
