import { SignJWT, jwtVerify } from "jose";
import { consentVersions } from "./database";
import { accountCredentials } from "./accountCredentials";

export const intentCookieName = () => process.env.NODE_ENV === "production"
  ? "__Secure-codigdex.legal_intent" : "codigdex.legal_intent";

async function secret() {
  return new TextEncoder().encode((await accountCredentials()).secret);
}

export async function createConsentIntent(): Promise<string> {
  return new SignJWT({ ...consentVersions(), minimumAgeConfirmed: true })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer("codigdex-account-consent")
    .setAudience("codigdex-social-sign-in")
    .setIssuedAt().setExpirationTime("10m").sign(await secret());
}

/** This short-lived cookie contains consent intent only, never game progress. */
export async function hasConsentIntent(headers?: Headers): Promise<boolean> {
  const name = intentCookieName() + "=";
  const value = headers?.get("cookie")?.split(";")
    .map(part => part.trim()).find(part => part.startsWith(name))?.slice(name.length);
  if (!value) return false;
  try {
    const { payload } = await jwtVerify(value, await secret(), {
      algorithms: ["HS256"], issuer: "codigdex-account-consent",
      audience: "codigdex-social-sign-in",
    });
    const versions = consentVersions();
    return payload.terms === versions.terms && payload.privacy === versions.privacy &&
      payload.minimumAgeConfirmed === true;
  } catch { return false; }
}
