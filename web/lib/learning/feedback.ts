import { gameStorage } from "../save/saveSlots";
import type { StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import { evolutionStageId } from "@codigdex/game-content/domain/secondaryEvolutionIds";

export const FEEDBACK_KEY = "codigdex:learning-feedback:v1";
export const FEEDBACK_REGION = "platform-release-ferry";
export const DIFFICULTIES = ["easy", "right", "hard"] as const;
export const UNDERSTANDING = ["clear", "partly", "unclear"] as const;
export interface LearningFeedback {
  difficulty: typeof DIFFICULTIES[number];
  understanding: typeof UNDERSTANDING[number];
}
export function canGiveLearningFeedback(save: StoredGameStateV3, stageId: string) {
  const ids = Array.from({ length: 5 }, (_, index) => evolutionStageId(FEEDBACK_REGION, index + 1));
  const captured = new Set(save.progress.captures.map(({ id }) => id));
  return ids.includes(stageId) && ids.every(id => captured.has(id));
}
function isFeedback(value: unknown): value is LearningFeedback {
  if (!value || typeof value !== "object") return false;
  const answer = value as LearningFeedback;
  return DIFFICULTIES.includes(answer.difficulty) && UNDERSTANDING.includes(answer.understanding);
}
/** Export and persistence share the same small allowlist; no free text or save data. */
function serialize(response: LearningFeedback | null) {
  return JSON.stringify({ version: 1, region: FEEDBACK_REGION, contentVersion: 1,
    response: response ? { difficulty: response.difficulty, understanding: response.understanding } : null }, null, 2);
}
type StoragePort = Pick<Storage, "getItem" | "setItem">;
type Persistence = "saved" | "session" | "damaged";
export class FeedbackStore {
  private response: LearningFeedback | null = null;
  private persistence: Persistence = "saved";
  constructor(private storage?: StoragePort) {
    if (!storage) { this.persistence = "session"; return; }
    try {
      const raw = storage.getItem(FEEDBACK_KEY);
      if (!raw) return;
      const value = JSON.parse(raw);
      if (value?.version !== 1 || value.region !== FEEDBACK_REGION || value.contentVersion !== 1
        || (value.response !== null && !isFeedback(value.response))) { this.persistence = "damaged"; return; }
      // Copy only the supported options, even if a local record has extra fields.
      this.response = value.response ? { difficulty: value.response.difficulty, understanding: value.response.understanding } : null;
    } catch { this.persistence = "damaged"; }
  }
  snapshot() { return { response: this.response ? { ...this.response } : null, persistence: this.persistence }; }
  private commit(response: LearningFeedback | null, resetDamaged = false) {
    if (this.persistence === "damaged" && !resetDamaged) return;
    this.response = response ? { difficulty: response.difficulty, understanding: response.understanding } : null;
    try {
      if (!this.storage) throw Error("Storage unavailable");
      this.storage.setItem(FEEDBACK_KEY, serialize(this.response)); this.persistence = "saved";
    } catch { this.persistence = "session"; }
  }
  save(response: LearningFeedback) { if (isFeedback(response)) this.commit(response); }
  clear() { this.commit(null, true); }
  retry() { this.commit(this.response); }
  export() { return this.response ? serialize(this.response) : undefined; }
}
let session: FeedbackStore | undefined;
export function feedbackStore() {
  if (!session) {
    let storage: StoragePort | undefined;
    try { storage = gameStorage(); } catch { /* Keep voluntary feedback usable in memory. */ }
    session = new FeedbackStore(storage);
  }
  return session;
}
