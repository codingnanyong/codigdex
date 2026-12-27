import { readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "yaml";
import type { Locale } from "@codigdex/game-core/i18n/locale";

export type LegalKind = "terms" | "privacy";
export interface LegalDocument {
  version: string;
  effectiveDate: string;
  operatorName: string;
  contact: string;
  body: string;
}

export async function legalDocument(kind: LegalKind, locale: Locale): Promise<LegalDocument | null> {
  const root = path.resolve(process.cwd(), "../docs");
  const filename = kind === "terms" ? "TERMS_OF_SERVICE.md" : "PRIVACY_POLICY.md";
  try {
    const raw = await readFile(path.join(root, locale === "ko" ? "kor" : "eng", filename), "utf8");
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]+)$/.exec(raw);
    if (!match) return null;
    const metadata = parse(match[1]) as Record<string, unknown>;
    if (!metadata || metadata.status !== "published" ||
        // A material same-day change needs a distinct consent identifier too.
        typeof metadata.version !== "string" || !/^\d{4}-\d{2}-\d{2}(?:\.[1-9]\d{0,2})?$/.test(metadata.version) ||
        typeof metadata.effectiveDate !== "string" || !Number.isFinite(Date.parse(metadata.effectiveDate)) ||
        Date.parse(metadata.effectiveDate) > Date.now() ||
        typeof metadata.operatorName !== "string" || !metadata.operatorName.trim() ||
        typeof metadata.contact !== "string" || !metadata.contact.trim() ||
        /\[(?:미정|확인\s*필요|법률\s*검토\s*필요|pending|unverified)[^\]]*\]|\b(?:TBD|TODO)\b/i.test(raw)) return null;
    return {
      version: metadata.version, effectiveDate: metadata.effectiveDate,
      operatorName: metadata.operatorName, contact: metadata.contact, body: match[2],
    };
  } catch { return null; }
}

/** Account saving stays closed until both maintained languages are published. */
export async function accountLegalReady(): Promise<boolean> {
  if (process.env.NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED !== "true") return false;
  const documents = await Promise.all((["ko", "en"] as const).flatMap(locale =>
    (["terms", "privacy"] as const).map(async kind => ({
      kind, document: await legalDocument(kind, locale),
    }))));
  return documents.every(({ kind, document }) => document &&
    document.version === (kind === "terms"
      ? process.env.NEXT_PUBLIC_TERMS_VERSION : process.env.NEXT_PUBLIC_PRIVACY_VERSION));
}
