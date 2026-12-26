import { SignJWT, jwtVerify } from "jose";
import { hkdfSync } from "node:crypto";
import { isSocialProvider, type SocialProvider } from "@codigdex/game-account/cloud/identity";

export const deletionCookie = (kind: "intent" | "proof") =>
  (process.env.NODE_ENV === "production" ? "__Secure-" : "") + "codigdex.delete_" + kind;
const key = (secret: string, kind: "intent" | "proof") => new Uint8Array(hkdfSync(
  "sha256", secret, "codigdex-account-deletion/v1", kind, 32,
));
function cookie(headers: Headers, kind: "intent" | "proof") {
  const prefix = deletionCookie(kind) + "=";
  return headers.get("cookie")?.split(";").map(value => value.trim())
    .find(value => value.startsWith(prefix))?.slice(prefix.length);
}
async function verify(headers: Headers, kind: "intent" | "proof", secret: string) {
  const token = cookie(headers, kind);
  if (!token) return null;
  try {
    return (await jwtVerify(token, key(secret, kind), { algorithms: ["HS256"],
      issuer: "codigdex-delete-" + kind, audience: "codigdex-account-deletion" })).payload;
  } catch { return null; }
}
async function sign(payload: Record<string, unknown>, kind: "intent" | "proof", secret: string) {
  return new SignJWT(payload).setProtectedHeader({ alg: "HS256" })
    .setIssuer("codigdex-delete-" + kind).setAudience("codigdex-account-deletion")
    .setIssuedAt().setExpirationTime(kind === "intent" ? "10m" : "5m").sign(key(secret, kind));
}
export function createDeletionIntent(userId: string, sessionId: string, provider: SocialProvider, secret: string) {
  return sign({ sub: userId, previousSession: sessionId, provider }, "intent", secret);
}
export async function hasDeletionIntent(headers: Headers, userId: string, sessionId: string,
  provider: unknown, secret: string) {
  const intent = await verify(headers, "intent", secret);
  return intent?.sub === userId && intent.previousSession === sessionId &&
    isSocialProvider(provider) && intent.provider === provider;
}
export async function completeDeletionReauth(headers: Headers, provider: string,
  session: { id: string; userId: string; createdAt: Date }, secret: string) {
  const intent = await verify(headers, "intent", secret);
  if (!intent || !isSocialProvider(provider) || intent.provider !== provider || intent.sub !== session.userId ||
      intent.previousSession === session.id || typeof intent.iat !== "number" ||
      session.createdAt.getTime() < intent.iat * 1000) return null;
  return sign({ sub: session.userId, sessionId: session.id }, "proof", secret);
}
export async function hasDeletionProof(headers: Headers, userId: string, sessionId: string, secret: string) {
  const proof = await verify(headers, "proof", secret);
  return proof?.sub === userId && proof.sessionId === sessionId;
}
