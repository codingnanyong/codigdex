import type { Locale } from "@codigdex/game-core/i18n/locale";
import { createEmptySave, type StoredGameStateV3 } from "@codigdex/game-core/save/schema";
import { captureCheckpoint, rememberCheckpoint, selectGameCareer, selectSecondaryCareer, normalizeGameSave, completeWorkshopPractice, selectTertiaryCareer } from "@codigdex/game-content/domain/gameProgress";
import { applyBattleCapture } from "@codigdex/game-core/save/battleCapture";
import type { SourceEventSession } from "@codigdex/game-content/domain/openSourceEncounterSession";
import type { SourceEncounterHistory } from "@codigdex/game-content/domain/openSourceEncounters";
import { normalizeMobileSave } from "../game/navigation/navigation";
import type { JobId } from "@codigdex/game-content/domain/player/jobs";
import type { BattleState } from "@codigdex/game-core/domain/dex/battle";
import { createContext, useContext, useEffect, useMemo, useRef, useState, type PropsWithChildren } from "react";
import { mobileSaveStorage, mobileSourceStorage, mobileSaveNamespace } from "@/storage/asyncStorage";
import { MobileSourceEventStore } from "@/storage/sourceEventStore";
import { createSaveWriter } from "@/storage/saveWriter";
import { QA_ENABLED } from "../qa/runtime";
import { createQaProgress, type QaProgress } from "../qa/progress";

interface SaveContextValue {
  capture(monsterId: string, battle: BattleState, sourceEventId?: string): StoredGameStateV3;
  sourceEvents: SourceEventSession;
  sourceHistory: SourceEncounterHistory;
  clearProgress(): void;
  hydrated: boolean;
  loadError: boolean;
  retryLoad(): void;
  locale: Locale;
  save: StoredGameStateV3;
  saveError: boolean;
  saving: boolean;
  retrySave(): void;
  setLocale(locale: Locale): void;
  selectCheckpoint(id: string): void;
  loadQAProgress(scenario: QaProgress): void;
  selectJob(id: JobId): void;
  selectSecondaryJob(id: import("@codigdex/game-content/domain/player/jobs").SecondaryJobId): void;
  selectTertiaryJob(id: import("@codigdex/game-content/domain/player/jobs").TertiaryJobId): void;
  completePractice(stageId: string, phase: number, battle: BattleState): void;
  replaceSave(save: StoredGameStateV3): Promise<void>;
}

const SaveContext = createContext<SaveContextValue | undefined>(undefined);

export function SaveProvider({ children }: PropsWithChildren) {
  const [save, setSave] = useState<StoredGameStateV3>(() => createEmptySave("ko"));
  const [hydrated, setHydrated] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [saveError, setSaveError] = useState(false);
  const [saving, setSaving] = useState(false);
  const pendingWrites = useRef(0);
  const currentSave = useRef(save);
  const writer = useMemo(() => createSaveWriter(mobileSaveStorage), []);
  const latestSaveWrite = useRef<Promise<void>>(Promise.resolve());
  const [sourceRevision, refreshSources] = useState(0);
  const sourceStore = useMemo(() => new MobileSourceEventStore(mobileSourceStorage, () => refreshSources((revision) => revision + 1), mobileSaveNamespace, () => latestSaveWrite.current), []);
  const changeRevision = useRef(0);

  useEffect(() => {
    let active = true;
    const revision = changeRevision.current;
    void mobileSaveStorage.load().then(async (stored) => {
      stored = normalizeMobileSave(stored);
      await sourceStore.load(stored);
      if (!active || revision !== changeRevision.current) return;
      sourceStore.activate(stored);
      currentSave.current = stored;
      setSave(stored);
      setHydrated(true);
    }).catch(() => { if (active && revision === changeRevision.current) setLoadError(true); });
    return () => { active = false; };
  }, [loadAttempt, sourceStore]);

  const update = (produce: (current: StoredGameStateV3) => StoredGameStateV3) => {
    if (!hydrated) return currentSave.current;
    const next = produce(currentSave.current);
    if (next === currentSave.current) return next;
    changeRevision.current++;
    sourceStore.prepareNewAdventure(currentSave.current, next);
    currentSave.current = next;
    setSave(next);
    persist(next);
    return next;
  };

  const write = (next: StoredGameStateV3) => {
    pendingWrites.current++;
    setSaving(true);
    const saved = writer.save(next);
    latestSaveWrite.current = saved;
    return saved.finally(() => {
      pendingWrites.current--;
      setSaving(pendingWrites.current > 0);
    });
  };

  const persist = (next: StoredGameStateV3) => {
    void write(next).then(
      () => { if (currentSave.current === next) setSaveError(false); },
      () => setSaveError(true)
    );
  };

  const value = useMemo<SaveContextValue>(() => ({
    capture(monsterId, battle, sourceEventId) {
      return update((current) => {
        if (!sourceEventId) return monsterId.startsWith("open-source:") ? current : captureCheckpoint(current, monsterId, battle);
        if (!sourceStore.session.canBattle(current, sourceEventId, monsterId)) return current;
        const captured = applyBattleCapture(current, monsterId, battle);
        return captured === current ? current : normalizeGameSave(captured);
      });
    },
    sourceEvents: sourceStore.session,
    sourceHistory: sourceStore.session.read(save),
    clearProgress() {
      update((current) => createEmptySave(current.ui.locale ?? "ko"));
    },
    hydrated,
    loadError,
    retryLoad() { setLoadError(false); setLoadAttempt((attempt) => attempt + 1); },
    locale: save.ui.locale ?? "ko",
    save,
    saveError: saveError || sourceStore.error,
    saving: saving || sourceStore.saving,
    retrySave() { persist(currentSave.current); void sourceStore.retry(currentSave.current).catch(() => undefined); },
    setLocale(locale) {
      update((current) => ({ ...current, ui: { ...current.ui, locale } }));
    },
    selectCheckpoint(id) {
      update((current) => rememberCheckpoint(current, id));
    },
    selectJob(id) { update((current) => selectGameCareer(current, id)); },
    selectSecondaryJob(id) { update((current) => selectSecondaryCareer(current, id)); },
    selectTertiaryJob(id) { update((current) => selectTertiaryCareer(current, id)); },
    completePractice(stageId, phase, battle) { update((current) => completeWorkshopPractice(current, stageId, phase, battle)); },
    async replaceSave(next) {
      const revision = ++changeRevision.current;
      next = normalizeMobileSave(next);
      // Read errors remain retryable: never replace unread pending requests with empty history.
      await sourceStore.load(next);
      if (revision !== changeRevision.current) throw new Error("Progress changed while loading this save.");
      sourceStore.activate(next);
      currentSave.current = next;
      setSave(next);
      setHydrated(true);
      setLoadError(false);
      try {
        await write(next);
        if (currentSave.current === next) setSaveError(false);
      } catch (error) { setSaveError(true); throw error; }
    },
    loadQAProgress(scenario) {
      if (!QA_ENABLED) return;
      update((current) => createQaProgress(QA_ENABLED, scenario, current.ui.locale ?? "ko") ?? current);
    },
  }), [hydrated, loadError, save, saveError, saving, sourceStore, sourceRevision]);

  return <SaveContext.Provider value={value}>{children}</SaveContext.Provider>;
}

export function useSave(): SaveContextValue {
  const value = useContext(SaveContext);
  if (!value) throw new Error("useSave must be rendered inside SaveProvider");
  return value;
}
