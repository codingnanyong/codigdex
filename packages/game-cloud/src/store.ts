import type {
  CloudSlotId,
  CloudSlotPayload,
  CloudSlotSnapshot,
  ConsentVersions,
} from "@codigdex/game-core/save/cloud";

export interface AccountProfile {
  state: "active" | "deleted";
  consent: ConsentVersions;
  consentedAt: string;
  minimumAge: 14;
}

export interface AccountStore {
  profile(userId: string): Promise<AccountProfile | null>;
  /** Only the trusted auth user-creation hook may create a new profile. */
  createProfile(userId: string, versions: ConsentVersions, now: string): Promise<boolean>;
  consent(userId: string, versions: ConsentVersions, now: string): Promise<boolean>;
  saves(userId: string): Promise<CloudSlotSnapshot[]>;
  write(
    userId: string,
    slot: CloudSlotId,
    expectedRevision: number | null,
    payload: CloudSlotPayload,
    now: string,
  ): Promise<CloudSlotSnapshot | null>;
  deleteAccount(userId: string, now: string): Promise<void>;
  finalizeDeletion(userId: string): Promise<void>;
}
