import type { PackagedQuizQuestion } from "@codigdex/quiz-content";
import { quizExposureKey } from "@codigdex/game-core/domain/dex/recentQuiz";
import { gameStorage, getActiveSlot, type SaveSlotId } from "../save/saveSlots";

export const QUIZ_EXPOSURE_KEY = "codigdex:quiz-exposure:v1";
type StoragePort = Pick<Storage, "getItem" | "setItem">;
const MAX_ROUNDS = 3;
const MAX_KEYS = 32;
const MAX_KEY_LENGTH = 2000;

export const exposureKey = (question: PackagedQuizQuestion) =>
  question.tags.find(tag => tag.startsWith("scenario:")) ?? quizExposureKey(question);

/** Optional, slot-local learning history. Never stores answers or changes save v3. */
export class QuizExposureHistory {
  private rounds: string[][] = [];
  private current?: string[];
  private preserveOriginal = false;

  constructor(private readonly storage?: StoragePort) {
    try {
      const raw = storage?.getItem(QUIZ_EXPOSURE_KEY);
      if (!raw) return;
      if (raw.length > 500000) throw new Error("Exposure history too large");
      const value: unknown = JSON.parse(raw);
      if (!value || typeof value !== "object" || !("version" in value) || value.version !== 1
        || !("rounds" in value) || !Array.isArray(value.rounds)
        || value.rounds.length > MAX_ROUNDS
        || !value.rounds.every(round => Array.isArray(round) && round.length <= MAX_KEYS
          && round.every(key => typeof key === "string" && key.length > 0 && key.length <= MAX_KEY_LENGTH))) {
        throw new Error("Unsupported exposure history");
      }
      this.rounds = value.rounds.map(round => [...new Set<string>(round)]);
    } catch {
      // Corrupt/newer/unreadable bytes are not ours to replace. Play stays usable.
      this.preserveOriginal = true;
    }
  }

  recent(): readonly (readonly string[])[] {
    return this.rounds.filter(round => round.length).slice(-2).map(round => [...round]);
  }

  beginRound() {
    this.current = [];
    this.rounds = [...this.recent().map(round => [...round]), this.current];
  }

  shown(key: string) {
    if (!this.current || !key || key.length > MAX_KEY_LENGTH
      || this.current.includes(key) || this.current.length >= MAX_KEYS) return;
    this.current.push(key);
    if (this.preserveOriginal) return;
    try {
      this.storage?.setItem(QUIZ_EXPOSURE_KEY, JSON.stringify({ version: 1, rounds: this.rounds }));
    } catch { /* Session history still improves retries when optional persistence fails. */ }
  }
}

const sessions = new Map<SaveSlotId, QuizExposureHistory>();

export function quizExposureHistory(): QuizExposureHistory {
  const slot = getActiveSlot();
  let history = sessions.get(slot);
  if (!history) {
    let storage: StoragePort | undefined;
    try { storage = gameStorage(); } catch { /* Private/blocked storage remains playable. */ }
    history = new QuizExposureHistory(storage);
    sessions.set(slot, history);
  }
  return history;
}
