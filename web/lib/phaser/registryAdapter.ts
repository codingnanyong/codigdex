import type Phaser from "phaser";
import {
  EMPTY_CAREER_DEX_STATE,
  isCareerId,
  normalizeCareerDexState,
  selectCareer,
  type CareerDexState,
  type CareerId,
} from "@codigdex/game-content/domain/careerDex";
import { DexState, EMPTY_DEX_STATE } from "@codigdex/game-core/domain/dex/capture";
import { CAPTURABLE_MONSTERS } from "@codigdex/game-content/domain/chapters";
import {
  findJob,
  findSecondaryJob,
  findTertiaryJob,
  JOB_REGISTRY_KEY,
  SECONDARY_JOB_REGISTRY_KEY,
  TERTIARY_JOB_REGISTRY_KEY,
} from "@codigdex/game-content/domain/player/jobs";
import { DEFAULT_LOCALE, detectLocale, isLocale, type Locale } from "@codigdex/game-core/i18n/locale";
import { createEmptySave, createSave, type StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import { SAVE_STORAGE_KEYS } from "@codigdex/game-core/save/storage";
import { BackupError } from "@codigdex/game-core/save/backup";
import { normalizeGameSave, normalizePromotionSelection } from "@codigdex/game-content/domain/gameProgress";
import { getSaveProtection, hasRecoveryOriginals, readBootSave, setSaveProtection, storedOriginalsMatch, type SaveRecords } from "../save/bootSave";
import { replaceSaveRecords, restoreSaveRecords } from "../save/saveReplacement";
import { assertSaveUnchanged, hasSaveConflict, rememberSaveRecords } from "../save/saveConflict";
import { gameStorage, slotLaunchLocale } from "../save/saveSlots";

const CARDS_KEY = "cards";
const CAREER_DEX_KEY = "careerDex";
export const TUTORIAL_ONBOARDING_SEEN_KEY = "tutorialOnboardingSeen";
export const LOCALE_REGISTRY_KEY = "locale";
export const CHECKPOINT_REGISTRY_KEY = "checkpointId";
export const PROJECTS_REGISTRY_KEY = "completedProjects";
export const SAVE_CHANGE_EVENT = "codigdex-save-changed";
const applying = new WeakSet<Phaser.Data.DataManager>();
// Unknown content stays in the save without fabricating renderable dex cards.
// Keep it per registry so applying another account's snapshot replaces it.
const unrecognizedProgress = new WeakMap<Phaser.Data.DataManager, StoredGameStateV3["progress"]>();
export const SAVE_STORAGE_KEY = SAVE_STORAGE_KEYS.current;
export const PREVIOUS_SAVE_STORAGE_KEY = SAVE_STORAGE_KEYS.previous;
export const LEGACY_SAVE_STORAGE_KEY = SAVE_STORAGE_KEYS.legacy;

function preferredLanguages(): readonly string[] | undefined {
  const selected = slotLaunchLocale();
  if (selected) return [selected];
  if (typeof navigator === "undefined") return undefined;
  const requested = typeof window !== "undefined"
    ? new URLSearchParams(window.location?.search).get("lang") : null;
  if (isLocale(requested)) return [requested];
  return navigator.languages?.length ? navigator.languages : [navigator.language];
}

/** The interface language. Falls back to the default when the registry holds nothing valid. */
export function readLocale(registry: Phaser.Data.DataManager): Locale {
  const value = registry.get(LOCALE_REGISTRY_KEY);
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

function browserStorage(): Storage | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    return gameStorage();
  } catch {
    return undefined;
  }
}

/** Restores saved ids against today's monster definitions, so content edits don't stale the dex. */
export function hydrateRegistry(
  registry: Phaser.Data.DataManager,
  storage = browserStorage(),
  browserLanguages = preferredLanguages()
): boolean {
  if (hasSaveConflict(registry)) return false;
  const retained = getSaveProtection(registry);
  if (hasRecoveryOriginals(retained) && !storedOriginalsMatch(retained.records, storage)) return false;
  const boot = readBootSave(storage);
  if (storage && boot.records) rememberSaveRecords(registry, storage, boot.records);
  setSaveProtection(registry, boot);
  applying.add(registry);
  try {
    registry.set(LOCALE_REGISTRY_KEY, detectLocale(browserLanguages));
    if (!boot.save) return false;
    applySnapshot(registry, boot.save);
  } catch {
    setSaveProtection(registry, { ...boot, status: "damaged" });
    return false;
  } finally { applying.delete(registry); }
  // Valid legacy slots remain intact. A damaged current slot is never migrated over.
  if (boot.status === "migrated") persistRegistry(registry, storage);
  return true;
}

function applySnapshot(registry: Phaser.Data.DataManager, restored: StoredGameStateV3) {
  const save = normalizePromotionSelection(restored);

  const knownMonsters = new Set(CAPTURABLE_MONSTERS.map(({ id }) => id));
  unrecognizedProgress.set(registry, {
    captures: save.progress.captures.filter(({ id }) => !knownMonsters.has(id)),
    careers: save.progress.careers.filter(({ id }) => !isCareerId(id)),
  });

  const capturedAtById = new Map(
    save.progress.captures
      .map((entry) => [entry.id, entry.capturedAt])
  );
  const cards = CAPTURABLE_MONSTERS.filter((monster) => capturedAtById.has(monster.id)).map((monster) => ({
    id: monster.id,
    dexNumber: monster.dexNumber,
    name: monster.name,
    classification: monster.classification,
    trait: monster.trait,
    description: monster.description,
    snippet: monster.snippet,
    capturedAt: capturedAtById.get(monster.id)!,
  }));

  registry.set(CARDS_KEY, cards);
  registry.set(PROJECTS_REGISTRY_KEY, save.progress.projects ?? []);
  registry.set(
    CAREER_DEX_KEY,
    normalizeCareerDexState({
      careers: save.progress.careers.flatMap((record) =>
        isCareerId(record.id) ? [{ ...record, id: record.id }] : []
      ),
    })
  );
  registry.set(JOB_REGISTRY_KEY, findJob(save.player.primaryJobId).id);
  registry.set(SECONDARY_JOB_REGISTRY_KEY, findSecondaryJob(save.player.secondaryJobId)?.id ?? null);
  registry.set(TERTIARY_JOB_REGISTRY_KEY, findTertiaryJob(save.player.tertiaryJobId)?.id ?? null);
  registry.set(TUTORIAL_ONBOARDING_SEEN_KEY, save.ui.tutorialOnboardingSeen);
  registry.set(CHECKPOINT_REGISTRY_KEY, save.ui.checkpointId);
  if (save.ui.locale) registry.set(LOCALE_REGISTRY_KEY, save.ui.locale);
}

export function persistRegistry(registry: Phaser.Data.DataManager, storage = browserStorage()): boolean {
  if (applying.has(registry) || !storage) return false;
  if (getSaveProtection(registry)) {
    if (typeof window !== "undefined") window.dispatchEvent(new Event("codigdex-save-error"));
    return false;
  }
  const save = snapshotRegistry(registry);
  try {
    const records = assertSaveUnchanged(registry, storage);
    const raw = JSON.stringify(save);
    storage.setItem(SAVE_STORAGE_KEY, raw);
    rememberSaveRecords(registry, storage, { ...records, [SAVE_STORAGE_KEY]: raw });
    if (typeof window !== "undefined") window.dispatchEvent(new Event(SAVE_CHANGE_EVENT));
    return true;
  } catch {
    if (typeof window !== "undefined") window.dispatchEvent(new Event("codigdex-save-error"));
    return false;
  }
}

export function snapshotRegistry(registry: Phaser.Data.DataManager): StoredGameStateV3 {
  const state = readDexState(registry);
  const unrecognized = unrecognizedProgress.get(registry);
  return normalizePromotionSelection(createSave({
    captures: [...state.cards.map(({ id, capturedAt }) => ({ id, capturedAt })), ...(unrecognized?.captures ?? [])],
    careers: [...readCareerDexState(registry).careers, ...(unrecognized?.careers ?? [])],
    projects: registry.get(PROJECTS_REGISTRY_KEY) as StoredGameStateV3["progress"]["projects"],
    primaryJobId: findJob(registry.get(JOB_REGISTRY_KEY) as string | undefined).id,
    secondaryJobId:
      findSecondaryJob(registry.get(SECONDARY_JOB_REGISTRY_KEY) as string | null | undefined)?.id ?? null,
    tertiaryJobId:
      findTertiaryJob(registry.get(TERTIARY_JOB_REGISTRY_KEY) as string | null | undefined)?.id ?? null,
    tutorialOnboardingSeen: registry.get(TUTORIAL_ONBOARDING_SEEN_KEY) === true,
    locale: readLocale(registry),
    checkpointId: registry.get(CHECKPOINT_REGISTRY_KEY) as string | undefined,
  }));
}

/** Apply an entire shared snapshot without persisting intermediate registry fields. */
export function applySaveToRegistry(
  registry: Phaser.Data.DataManager,
  save: StoredGameStateV3,
  options: { persist?: boolean } = {},
) {
  applying.add(registry);
  try {
    applySnapshot(registry, save);
  } finally { applying.delete(registry); }
  if (options.persist !== false) persistRegistry(registry);
}

/** Hydrates once, then mirrors every registry mutation to browser storage. */
export function initializeRegistryPersistence(registry: Phaser.Data.DataManager, storage = browserStorage()) {
  hydrateRegistry(registry, storage);
  const save = () => persistRegistry(registry, storage);
  registry.events.on("setdata", save);
  registry.events.on("changedata", save);
}

export function hasSavedProgress(registry: Phaser.Data.DataManager): boolean {
  const careerProgress = readCareerDexState(registry).careers.some(
    (career) => career.id !== "junior" || Boolean(career.masteredAt)
  );
  return (
    readDexState(registry).cards.length > 0 ||
    Boolean(unrecognizedProgress.get(registry)?.captures.length || unrecognizedProgress.get(registry)?.careers.length) ||
    careerProgress ||
    registry.get(TUTORIAL_ONBOARDING_SEEN_KEY) === true
  );
}

/** Clears the current adventure while leaving the game's code and asset cache intact. */
export function resetGameProgress(registry: Phaser.Data.DataManager, storage = browserStorage()) {
  if (!storage || getSaveProtection(registry)) return false;
  const empty = createEmptySave(readLocale(registry));
  const previous = snapshotRegistry(registry);
  let records: SaveRecords = {};
  try {
    records = assertSaveUnchanged(registry, storage);
    replaceSaveRecords(storage, JSON.stringify(empty), records, true);
  } catch (error) {
    if (error instanceof BackupError && error.code === "recovery") {
      setSaveProtection(registry, { status: "unavailable", records });
      // Our partial reset must not be mistaken for a foreign write on focus.
      try { rememberSaveRecords(registry, storage); } catch { /* Protection retains the originals. */ }
    }
    if (typeof window !== "undefined") window.dispatchEvent(new Event("codigdex-save-error"));
    return false;
  }
  try {
    applySaveToRegistry(registry, empty, { persist: false });
  } catch {
    let recovered = restoreSaveRecords(storage, records);
    try { applySaveToRegistry(registry, previous, { persist: false }); }
    catch { recovered = false; }
    try { rememberSaveRecords(registry, storage, recovered ? records : undefined); } catch { recovered = false; }
    if (!recovered) setSaveProtection(registry, { status: "unavailable", records });
    if (typeof window !== "undefined") window.dispatchEvent(new Event("codigdex-save-error"));
    return false;
  }
  rememberSaveRecords(registry, storage, {
    [SAVE_STORAGE_KEY]: JSON.stringify(empty), [PREVIOUS_SAVE_STORAGE_KEY]: null, [LEGACY_SAVE_STORAGE_KEY]: null,
  });
  if (typeof window !== "undefined") window.dispatchEvent(new Event(SAVE_CHANGE_EVENT));
  return true;
}

export function ensureDexDefaults(registry: Phaser.Data.DataManager) {
  if (registry.get(CARDS_KEY) === undefined) {
    registry.set(CARDS_KEY, EMPTY_DEX_STATE.cards);
  }
  if (registry.get(CAREER_DEX_KEY) === undefined) {
    registry.set(CAREER_DEX_KEY, EMPTY_CAREER_DEX_STATE);
  }
}

export function readDexState(registry: Phaser.Data.DataManager): DexState {
  return {
    cards: (registry.get(CARDS_KEY) as DexState["cards"]) ?? EMPTY_DEX_STATE.cards,
  };
}

export function writeDexState(registry: Phaser.Data.DataManager, state: DexState) {
  registry.set(CARDS_KEY, state.cards);
}

export function readCareerDexState(registry: Phaser.Data.DataManager): CareerDexState {
  return normalizeCareerDexState(
    (registry.get(CAREER_DEX_KEY) as CareerDexState | undefined) ?? EMPTY_CAREER_DEX_STATE
  );
}

export function activateCareerInRegistry(registry: Phaser.Data.DataManager, id: CareerId) {
  registry.set(CAREER_DEX_KEY, selectCareer(readCareerDexState(registry), id));
}

/** Reconciles capture-based completion once, then lets lineage screens read career milestones. */
export function reconcileCareerDexRegistry(registry: Phaser.Data.DataManager): CareerDexState {
  const current = readCareerDexState(registry);
  const save = normalizeGameSave(snapshotRegistry(registry));
  const next = normalizeCareerDexState({
    careers: save.progress.careers.flatMap((record) =>
      isCareerId(record.id) ? [{ ...record, id: record.id }] : []
    ),
  });
  if (JSON.stringify(next) !== JSON.stringify(current)) registry.set(CAREER_DEX_KEY, next);
  return next;
}
