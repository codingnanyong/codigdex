import { parseSave, type StoredGameStateV3 } from "./schema";

export const CLOUD_SAVE_VERSION = 1;
export const CLOUD_SLOT_IDS = [1, 2, 3] as const;
export type CloudSlotId = (typeof CLOUD_SLOT_IDS)[number];
export const MAX_CLOUD_SLOT_BYTES = 320 * 1024;
export const MAX_CLOUD_RECORD_BYTES = 128 * 1024;
export const CLOUD_AUXILIARY_KEYS = [
  "codigdex:review:v1",
  "codigdex:quiz-exposure:v1",
  "codigdex:learning-feedback:v1",
  "codigdex:music:v1",
  "codigdex:source-events:v1",
  "codigdex:source-events:v2",
] as const;

export function isCloudAuxiliaryKey(key: string): boolean {
  return key.length <= 1024 && ((CLOUD_AUXILIARY_KEYS as readonly string[]).includes(key) ||
    key.startsWith("codigdex:source-events:v1:"));
}

export interface CloudSlotPayload {
  version: 1;
  save: StoredGameStateV3;
  records: Record<string, string>;
}

export interface CloudSlotSnapshot {
  slot: CloudSlotId;
  revision: number;
  updatedAt: string;
  payload: CloudSlotPayload;
}

export interface ConsentVersions {
  terms: string;
  privacy: string;
}

export interface CloudAccount {
  consent: ConsentVersions | null;
  requiredConsent: ConsentVersions;
}

export function isCloudSlot(value: unknown): value is CloudSlotId {
  return CLOUD_SLOT_IDS.some(slot => slot === value);
}

export function isRevision(value: unknown): value is number {
  return Number.isSafeInteger(value) && (value as number) > 0 &&
    (value as number) < Number.MAX_SAFE_INTEGER;
}

export function jsonBytes(value: unknown): number {
  return new TextEncoder().encode(JSON.stringify(value)).byteLength;
}

/** A portable envelope; OAuth tokens and device storage metadata are never accepted. */
export function parseCloudPayload(value: unknown): CloudSlotPayload | undefined {
  if (!value || typeof value !== "object") return;
  const input = value as Partial<CloudSlotPayload>;
  if (input.version !== CLOUD_SAVE_VERSION || !input.records ||
      typeof input.records !== "object" || Array.isArray(input.records)) return;
  if (Object.keys(input).some(key => !["version", "save", "records"].includes(key))) return;
  const save = parseSave(JSON.stringify(input.save));
  if (!save || input.save?.version !== 3) return;
  const records: Record<string, string> = {};
  for (const [key, record] of Object.entries(input.records)) {
    if (!isCloudAuxiliaryKey(key) ||
        typeof record !== "string" || jsonBytes(record) > MAX_CLOUD_RECORD_BYTES) return;
    try { JSON.parse(record); } catch { return; }
    records[key] = record;
  }
  const payload: CloudSlotPayload = { version: CLOUD_SAVE_VERSION, save, records };
  return jsonBytes(payload) <= MAX_CLOUD_SLOT_BYTES ? payload : undefined;
}

export function parseCloudSnapshot(value: unknown): CloudSlotSnapshot | undefined {
  if (!value || typeof value !== "object") return;
  const item = value as Partial<CloudSlotSnapshot>;
  const payload = parseCloudPayload(item.payload);
  if (!isCloudSlot(item.slot) || !isRevision(item.revision) || !payload ||
      typeof item.updatedAt !== "string" || !Number.isFinite(Date.parse(item.updatedAt))) return;
  return { slot: item.slot, revision: item.revision, updatedAt: item.updatedAt, payload };
}
