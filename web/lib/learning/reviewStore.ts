import { gameStorage } from "../save/saveSlots";
import type { PackagedQuizQuestion, QuizPack } from "@codigdex/quiz-content";
import { normalizeQuizAnswer } from "@codigdex/game-core/domain/dex/quiz";

export const REVIEW_KEY = "codigdex:review:v1";
export const REVIEW_CHANGED = "codigdex-review-changed";
export interface ReviewEntry {
  stageId: string; questionId: string; packId: string; contentVersion: number;
  signature: string; lastWrongAt: string; wrongCount: number; reviewedAt?: string;
  explanationViewedAt?: string;
  lastPracticedAt?: string;
  practiceCount?: number;
  lastPracticeResult?: "correct" | "incorrect";
}
export const reviewKey = (entry: Pick<ReviewEntry, "stageId" | "questionId">) => JSON.stringify([entry.stageId, entry.questionId]);

/** Compare authored content, independently of the battle's shuffled choice order. */
export function questionSignature(question: PackagedQuizQuestion): string {
  return JSON.stringify({
    type: question.type ?? "multipleChoice", prompt: question.prompt,
    choices: question.type === "freeText" ? null : question.choices.map(choice => JSON.stringify(choice)).sort(),
    answer: question.type === "freeText" ? question.acceptedAnswers.map(normalizeQuizAnswer).sort() : question.choices[question.answerIndex],
    normalization: question.normalization, explanation: question.explanation, hints: question.hints,
    required: !!question.required, difficulty: question.difficulty, tags: [...question.tags].sort(),
  });
}

type StoragePort = Pick<Storage, "getItem" | "setItem">;
type Persistence = "saved" | "session" | "damaged";
const validString = (value: unknown, max = 300): value is string => typeof value === "string" && value.length > 0 && value.length <= max;
const validDate = (value: unknown): value is string => validString(value, 40) && Number.isFinite(Date.parse(value));
function isEntry(value: unknown): value is ReviewEntry {
  if (!value || typeof value !== "object") return false;
  const entry = value as ReviewEntry;
  return [entry.stageId, entry.questionId, entry.packId].every(value => validString(value)) && validString(entry.signature, 20000)
    && Number.isSafeInteger(entry.contentVersion) && entry.contentVersion > 0 && validDate(entry.lastWrongAt)
    && Number.isSafeInteger(entry.wrongCount) && entry.wrongCount > 0
    && [entry.reviewedAt, entry.explanationViewedAt, entry.lastPracticedAt].every(value => value === undefined || validDate(value))
    && (entry.practiceCount === undefined || (Number.isSafeInteger(entry.practiceCount) && entry.practiceCount > 0))
    && (entry.lastPracticeResult === undefined || ["correct", "incorrect"].includes(entry.lastPracticeResult));
}

/** Separate from save v3. Never stores submitted free text or changes official progress. */
export class ReviewStore {
  private entries: ReviewEntry[] = [];
  private persistence: Persistence = "saved";
  constructor(private storage?: StoragePort, private notify: () => void = () => {}) {
    if (!storage) { this.persistence = "session"; return; }
    let raw: string | null;
    // An unreadable slot may still contain records. Preserve it just like an
    // unknown schema until the user explicitly clears it, even if writes work.
    try { raw = storage.getItem(REVIEW_KEY); } catch { this.persistence = "damaged"; return; }
    try {
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || !("version" in parsed) || parsed.version !== 1
        || !("entries" in parsed) || !Array.isArray(parsed.entries)) { this.persistence = "damaged"; return; }
      const valid = parsed.entries.filter(isEntry);
      if (valid.length !== parsed.entries.length) this.persistence = "damaged";
      this.entries = [...new Map(valid.map(entry => [reviewKey(entry), entry])).values()]
        .sort((a, b) => Date.parse(b.lastWrongAt) - Date.parse(a.lastWrongAt)).slice(0, 50);
    } catch { this.persistence = "damaged"; }
  }
  snapshot() { return { entries: this.entries as readonly ReviewEntry[], persistence: this.persistence }; }
  private commit(entries: ReviewEntry[], resetDamaged = false) {
    this.entries = entries.slice(0, 50);
    // Preserve damaged or newer-schema bytes until an explicit user reset.
    if (this.persistence !== "damaged" || resetDamaged) {
      try {
        if (!this.storage) throw new Error("Storage unavailable");
        this.storage.setItem(REVIEW_KEY, JSON.stringify({ version: 1, entries: this.entries }));
        this.persistence = "saved";
      } catch { this.persistence = "session"; }
    }
    this.notify();
  }
  recordWrong(stageId: string, pack: QuizPack["descriptor"], question: PackagedQuizQuestion, now = new Date().toISOString()) {
    const key = reviewKey({ stageId, questionId: question.id });
    const previous = this.entries.find(entry => reviewKey(entry) === key);
    const entry: ReviewEntry = { stageId, questionId: question.id, packId: pack.id, contentVersion: pack.version,
      signature: questionSignature(question), lastWrongAt: now, wrongCount: (previous?.wrongCount ?? 0) + 1 };
    this.commit([entry, ...this.entries.filter(item => reviewKey(item) !== key)]);
  }
  markReviewed(key: string, signature: string, now = new Date().toISOString()) {
    this.commit(this.entries.map(entry => reviewKey(entry) === key && entry.signature === signature ? { ...entry, reviewedAt: now } : entry));
  }
  recordPractice(key: string, signature: string, correct: boolean, now = new Date().toISOString()) {
    this.commit(this.entries.map(entry => reviewKey(entry) === key && entry.signature === signature
      ? { ...entry, lastPracticedAt: now, practiceCount: (entry.practiceCount ?? 0) + 1,
        lastPracticeResult: correct ? "correct" : "incorrect", reviewedAt: correct ? now : entry.reviewedAt }
      : entry));
  }
  markExplanationViewed(key: string, signature: string, now = new Date().toISOString()) {
    this.commit(this.entries.map(entry => reviewKey(entry) === key && entry.signature === signature
      ? { ...entry, explanationViewedAt: now } : entry));
  }
  useLatest(key: string, pack: QuizPack["descriptor"], question: PackagedQuizQuestion) {
    this.commit(this.entries.map(entry => reviewKey(entry) === key ? { ...entry, packId: pack.id, contentVersion: pack.version,
      signature: questionSignature(question), reviewedAt: undefined, explanationViewedAt: undefined,
      lastPracticedAt: undefined, practiceCount: undefined, lastPracticeResult: undefined } : entry));
  }
  remove(key: string) { this.commit(this.entries.filter(entry => reviewKey(entry) !== key)); }
  clear() { this.commit([], true); }
  retry() { this.commit([...this.entries]); }
}

let session: ReviewStore | undefined;
export function reviewStore() {
  if (!session) {
    let storage: StoragePort | undefined;
    try { storage = gameStorage(); } catch { /* Session-only review remains available. */ }
    session = new ReviewStore(storage, () => window.dispatchEvent(new Event(REVIEW_CHANGED)));
  }
  return session;
}
