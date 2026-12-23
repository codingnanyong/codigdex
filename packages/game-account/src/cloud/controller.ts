import {
  isCloudAuxiliaryKey,
  CLOUD_SLOT_IDS,
  parseCloudPayload,
  type CloudSlotId,
  type CloudSlotPayload,
  type CloudSlotSnapshot,
} from "@codigdex/game-core/save/cloud";
import { SAVE_STORAGE_KEYS } from "@codigdex/game-core/save/storage";
import { CloudRequestError, type CloudRemote } from "./remote";

export type CloudSaveStatus = "guest" | "saved" | "saving" | "pending" | "error" | "conflict" | "account-changed";

export class MemoryGameStorage implements Storage {
  private readonly values = new Map<string, string>();
  constructor(private readonly changed: (key: string) => void = () => {}) {}
  get length() { return this.values.size; }
  key(index: number) { return [...this.values.keys()][index] ?? null; }
  getItem(key: string) { return this.values.get(key) ?? null; }
  setItem(key: string, value: string) {
    if (this.values.get(key) === value) return;
    this.values.set(key, value);
    this.changed(key);
  }
  removeItem(key: string) {
    if (this.values.delete(key)) this.changed(key);
  }
  clear() {
    const keys = [...this.values.keys()];
    this.values.clear();
    keys.forEach(this.changed);
  }
}

const rootKey = (slot: CloudSlotId, key: string) =>
  slot === 1 ? key : "codigdex:slot:" + slot + ":" + key;

function ownedKey(key: string) {
  const match = /^codigdex:slot:([23]):(.+)$/.exec(key);
  const slot = (match ? Number(match[1]) : 1) as CloudSlotId;
  const record = match?.[2] ?? key;
  const allowed = record === SAVE_STORAGE_KEYS.current || isCloudAuxiliaryKey(record);
  return allowed ? { slot, record } : undefined;
}

/** No progress, revision baselines or account backups are written to device storage. */
export class CloudSaveController {
  readonly storage = new MemoryGameStorage(key => this.changed(key));
  private readonly revisions = new Map<CloudSlotId, number>();
  private readonly generations = new Map<CloudSlotId, number>();
  private readonly dirty = new Set<CloudSlotId>();
  private readonly pending = new Map<CloudSlotId, Promise<void>>();
  private readonly failures = new Set<CloudSlotId>();
  private readonly conflicts = new Set<CloudSlotId>();
  private readonly listeners = new Set<() => void>();
  private timer?: ReturnType<typeof setTimeout>;
  private stopped = false;
  private accountChanged = false;
  private seeding = false;
  private status: CloudSaveStatus;

  constructor(private readonly remote?: CloudRemote) {
    this.status = remote ? "saved" : "guest";
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  };
  snapshot = () => this.status;

  private publish() {
    const status: CloudSaveStatus = this.accountChanged ? "account-changed" : !this.remote ? "guest"
      : this.conflicts.size ? "conflict" : this.failures.size ? "error"
      : this.pending.size ? "saving" : this.dirty.size ? "pending" : "saved";
    if (status === this.status) return;
    this.status = status;
    this.listeners.forEach(listener => listener());
  }

  seed(slots: readonly CloudSlotSnapshot[]) {
    if (this.pending.size || this.dirty.size) throw new Error("Cannot replace unsaved progress");
    this.seeding = true;
    try {
      for (const snapshot of slots) {
        this.revisions.set(snapshot.slot, snapshot.revision);
        this.storage.setItem(rootKey(snapshot.slot, SAVE_STORAGE_KEYS.current),
          JSON.stringify(snapshot.payload.save));
        for (const [key, value] of Object.entries(snapshot.payload.records)) {
          this.storage.setItem(rootKey(snapshot.slot, key), value);
        }
      }
    } finally { this.seeding = false; }
  }

  private changed(key: string) {
    const owner = ownedKey(key);
    if (this.stopped || this.seeding || !this.remote || !owner) return;
    if (owner.record !== SAVE_STORAGE_KEYS.current &&
        !this.storage.getItem(rootKey(owner.slot, SAVE_STORAGE_KEYS.current))) return;
    this.generations.set(owner.slot, (this.generations.get(owner.slot) ?? 0) + 1);
    this.dirty.add(owner.slot);
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => { void this.flush(); }, 500);
    this.publish();
  }

  payload(slot: CloudSlotId): CloudSlotPayload | undefined {
    const raw = this.storage.getItem(rootKey(slot, SAVE_STORAGE_KEYS.current));
    if (!raw) return;
    const records: Record<string, string> = {};
    for (let index = 0; index < this.storage.length; index++) {
      const key = this.storage.key(index)!;
      const owner = ownedKey(key);
      if (owner?.slot === slot && owner.record !== SAVE_STORAGE_KEYS.current) {
        records[owner.record] = this.storage.getItem(key)!;
      }
    }
    try { return parseCloudPayload({ version: 1, save: JSON.parse(raw), records }); }
    catch { return; }
  }

  async flush(): Promise<void> {
    if (this.timer) clearTimeout(this.timer);
    if (!this.remote || this.stopped) return;
    await Promise.all(CLOUD_SLOT_IDS.map(slot => this.save(slot)));
  }

  private async save(slot: CloudSlotId): Promise<void> {
    if (this.pending.has(slot)) return this.pending.get(slot);
    if (!this.dirty.has(slot) || this.conflicts.has(slot) || this.stopped || !this.remote) return;
    const generation = this.generations.get(slot);
    const payload = this.payload(slot);
    if (!payload) { this.failures.add(slot); this.publish(); return; }
    const remote = this.remote;
    const pending = (async () => {
      try {
        const saved = await remote.write(slot, this.revisions.get(slot) ?? null, payload);
        if (this.stopped) return;
        this.revisions.set(slot, saved.revision);
        this.failures.delete(slot);
        if (this.generations.get(slot) === generation) this.dirty.delete(slot);
      } catch (error) {
        if (this.stopped) return;
        if (error instanceof CloudRequestError &&
            (error.status === 401 || error.status === 410 || error.code === "account_changed")) {
          this.accountChanged = true;
          this.stopped = true;
          if (this.timer) clearTimeout(this.timer);
        } else if (error instanceof CloudRequestError && error.status === 409) this.conflicts.add(slot);
        else this.failures.add(slot);
      } finally {
        this.pending.delete(slot);
        this.publish();
      }
    })();
    this.pending.set(slot, pending);
    this.publish();
    await pending;
    if (!this.stopped && this.dirty.has(slot) &&
        !this.failures.has(slot) && !this.conflicts.has(slot)) await this.save(slot);
  }

  hasUnsavedChanges = () => this.dirty.size > 0 || this.pending.size > 0;
  isWritable = () => Boolean(this.remote) && !this.stopped;

  stop() {
    this.stopped = true;
    if (this.timer) clearTimeout(this.timer);
    this.listeners.clear();
  }
}
