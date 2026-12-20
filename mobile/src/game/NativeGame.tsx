import type { BattleResult } from "./battle/types";
import { useState } from "react";
import { useRegionMusic } from "../audio/MusicContext";
import { musicRegionForStage } from "@codigdex/game-content/domain/regionMusic";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { findStage } from "@codigdex/game-content/domain/chapters";
import { sourceEncounterStage, openSourceEvolutionFor } from "@codigdex/game-content/domain/openSourceChapters";
import { evolutionIdentity } from "@codigdex/game-content/domain/secondaryEvolutionIds";
import type { SourceReturnTarget } from "@codigdex/game-content/domain/openSourceEncounters";
import type { MonsterDefinition } from "@codigdex/game-core/domain/chapters/types";
import { mobileAssetSource } from "../assets";
import { useSave } from "../state/SaveProvider";
import { PixelButton } from "../ui/PixelButton";
import { Screen } from "../ui/Screen";
import { colors } from "../ui/theme";
import { QA_ENABLED } from "../qa/runtime";
import { QAScreen } from "../qa/QAScreen";
import { BattleScreen } from "./battle/BattleScreen";
import { CareerScreen } from "./career/CareerScreen";
import { WorldMapScreen } from "./world/WorldMapScreen";
import { OpenSourceScreen } from "./openSource/OpenSourceScreen";
import { OpenSourceEventScreen } from "./openSource/OpenSourceEventScreen";
import { TitleScreen } from "./home/TitleScreen";
import { ResultScreen } from "./battle/ResultScreen";
import { DexScreen } from "./dex/DexScreen";
import { MonsterDetail } from "./dex/MonsterDetail";
import { SettingsScreen } from "./settings/SettingsScreen";
import { sharedStyles } from "./shared/styles";
import { canEnterBattle, nextPlayableCheckpoint, resumeCheckpoint } from "@codigdex/game-content/domain/gameProgress";
import { destinationFor, mobileDestination, type MobileRoute } from "./navigation/navigation";

export function NativeGame() {
  const { capture, hydrated, locale, loadError, retryLoad, save, selectCheckpoint, sourceEvents, sourceHistory, saveError, retrySave } = useSave();
  const [route, setRoute] = useState<MobileRoute>({ name: "title" });
  const [qaChecks, setQaChecks] = useState<string[]>([]);
  const [worldStageId, setWorldStageId] = useState<string>();
  const [careerRegionId, setCareerRegionId] = useState<string>();
  const musicStage = route.name === "battle" ? route.battle.monster.id : route.name === "result" ? route.result.monster.id
    : route.name === "encounter" || route.name === "source-region" ? sourceEvents.pending(save) && sourceEncounterStage(save, sourceEvents.pending(save)!)?.id : undefined;
  useRegionMusic(!hydrated ? undefined : musicStage ? musicRegionForStage(musicStage, save.player.primaryJobId)
    : route.name === "title" || route.name === "qa" ? "hub:title" : route.name === "world" ? "hub:world"
    : route.name === "career" ? "hub:career" : route.name === "dex" || route.name === "detail" ? "hub:dex" : undefined);

  if (!hydrated) {
    if (loadError) return <Screen><View style={styles.loading}><Text accessibilityRole="alert" style={styles.wrong}>저장 데이터를 읽지 못했습니다. / Could not read save data.</Text><PixelButton onPress={retryLoad}>다시 불러오기 / RETRY</PixelButton></View></Screen>;
    return <Screen><View style={styles.loading}><ActivityIndicator color={colors.cyan} /><Text style={styles.muted}>SAVE DATA LOADING</Text></View></Screen>;
  }

  const captured = new Set(save.progress.captures.map(({ id }) => id));
  const pending = sourceEvents.pending(save);
  const navigate = (target: SourceReturnTarget) => {
    const next = mobileDestination(target);
    setCareerRegionId(next.regionId);
    setRoute({ name: next.route });
  };
  const startBattle = (monster: MonsterDefinition, sourceEventId?: string, qa = false) => {
    if (sourceEventId ? !sourceEvents.canBattle(save, sourceEventId, monster.id) : monster.id.startsWith("open-source:") || (!(qa && QA_ENABLED) && !canEnterBattle(save, monster.id))) return;
    if (!sourceEventId) { selectCheckpoint(monster.id); setWorldStageId(monster.id); }
    setRoute({ name: "battle", battle: { monster, sourceEventId, victoryId: Date.now().toString(36) + ":" + Math.random().toString(36).slice(2) } });
  };
  const resume = () => {
    if (sourceEvents.resolvePending(save)) { setRoute({ name: "encounter" }); return; }
    const next = resumeCheckpoint(save);
    setWorldStageId(next.monster.id);
    navigate(destinationFor(save, next.monster.id));
  };
  const finishEncounter = () => {
    const target = pending && sourceEvents.pause(save, pending.id);
    navigate(target || { scene: "world-map" });
  };
  const leaveResult = (result: BattleResult, advance: boolean) => {
    if (result.sourceEventId) {
      if (!result.passed) {
        if (!advance) navigate(sourceEvents.leave(save, result.sourceEventId) ?? destinationFor(save, result.beforeCapture.ui.checkpointId ?? result.monster.id));
        else setRoute({ name: "encounter" });
        return;
      }
      if (!advance) { navigate(sourceEvents.leave(save, result.sourceEventId) ?? destinationFor(save, result.beforeCapture.ui.checkpointId ?? result.monster.id)); return; }
      const completed = sourceEvents.completeStage(save, result.sourceEventId, result.monster.id);
      if (completed?.kind === "next") startBattle(completed.stage, result.sourceEventId);
      else navigate(completed?.returnTo ?? destinationFor(save, result.beforeCapture.ui.checkpointId ?? result.monster.id));
      return;
    }
    const next = advance ? nextPlayableCheckpoint(save) : findStage(result.monster.id);
    if (advance) { selectCheckpoint(next.monster.id); setWorldStageId(next.monster.id); }
    const secondary = evolutionIdentity(result.monster.id);
    const target: SourceReturnTarget = !advance && secondary ? { scene: "secondary-atlas", data: { jobId: secondary.jobId } } : destinationFor(save, next.monster.id);
    const pendingRequest = result.passed && sourceEvents.resolvePending(save);
    const offered = pendingRequest && pendingRequest.state !== "paused";
    if (offered) setRoute({ name: "encounter" }); else navigate(target);
  };
  const resumeSource = (toolId: string) => {
    if (sourceEvents.resumeDiscovered(save, toolId)) setRoute({ name: "source-region" });
  };
  const title = () => <TitleScreen onOpenSources={() => setRoute({ name: "open-source", returnTo: "title" })} onCareer={() => setRoute({ name: "career" })} onQA={() => setRoute({ name: "qa" })} onDex={() => setRoute({ name: "dex" })} onPlay={resume} onSettings={() => setRoute({ name: "settings" })} />;

  switch (route.name) {
    case "title": return title();
    case "qa": return QA_ENABLED ? <QAScreen checked={qaChecks} onToggleCheck={(check) => setQaChecks((items) => items.includes(check) ? items.filter((item) => item !== check) : [...items, check])} onBack={() => setRoute({ name: "title" })} onBattle={(monster) => startBattle(monster, undefined, true)} onWorld={() => { setWorldStageId(resumeCheckpoint(save).monster.id); setRoute({ name: "world" }); }} onDex={() => setRoute({ name: "dex" })} /> : title();
    case "encounter":
    case "source-region": return pending ? <OpenSourceEventScreen encounter={pending} stage={sourceEncounterStage(save, pending)!} captured={captured.has(sourceEncounterStage(save, pending)!.id)} capturedLevels={openSourceEvolutionFor(pending.toolId).filter(({ id }) => captured.has(id)).map(({ level }) => level)} locale={locale} saveError={saveError} onRetrySave={retrySave} onLater={finishEncounter} onAccept={() => {
      if (sourceEvents.accept(save, pending.id)) {
        const active = sourceEvents.pending(save);
        const stage = active && sourceEncounterStage(save, active);
        if (stage) startBattle(stage, pending.id);
      }
    }} /> : title();
    case "open-source": return <OpenSourceScreen pendingToolId={pending?.toolId} onResume={resumeSource} locale={locale} save={save} history={sourceHistory} initialIds={route.ids} onBack={() => setRoute({ name: route.returnTo })} />;
    case "career": return <CareerScreen selectedRegionId={careerRegionId} onRegionChange={setCareerRegionId} onBack={() => setRoute({ name: "title" })} onBattle={(id) => startBattle(findStage(id).monster)} onOpenSources={(ids) => setRoute({ name: "open-source", ids, returnTo: "career" })} />;
    case "world": return <WorldMapScreen selectedId={worldStageId} onSelect={(id) => { setWorldStageId(id); selectCheckpoint(id); }} onBack={() => setRoute({ name: "title" })} onBattle={(id) => startBattle(findStage(id).monster)} onDex={() => setRoute({ name: "dex" })} />;
    case "dex": return <DexScreen onCareer={() => setRoute({ name: "career" })} onBack={() => setRoute({ name: QA_ENABLED ? "qa" : "title" })} onSelect={(monster) => setRoute({ name: "detail", monster })} />;
    case "detail": return <MonsterDetail monster={route.monster} onBack={() => setRoute({ name: "dex" })} onBattle={() => startBattle(route.monster)} />;
    case "settings": return <SettingsScreen onBack={() => setRoute({ name: "title" })} />;
    case "battle": {
      const context = route.battle;
      return <BattleScreen monster={context.monster} monsterImage={mobileAssetSource(context.monster.assetKey)} locale={locale} onExit={() => context.sourceEventId ? setRoute({ name: "source-region" }) : navigate(destinationFor(save, context.monster.id))} onFinish={(battle) => {
        const after = battle.status === "passed" ? capture(context.monster.id, battle, context.sourceEventId) : save;
        const authorized = !context.sourceEventId || sourceEvents.canBattle(after, context.sourceEventId, context.monster.id);
        const passed = battle.status === "passed" && authorized && after.progress.captures.some(({ id }) => id === context.monster.id);
        const newCapture = passed && !captured.has(context.monster.id);
        if (passed && !context.sourceEventId) {
          const target = destinationFor(after, after.ui.checkpointId ?? context.monster.id);
          sourceEvents.queue(save, after, context.monster.id, target, Math.random, context.victoryId);
        }
        setRoute({ name: "result", result: { ...context, beforeCapture: save, correct: battle.correctCount, passed, newCapture, total: battle.questions.length } });
      }} />;
    }
    case "result": return <ResultScreen result={route.result} onRetry={() => route.result.sourceEventId ? setRoute({ name: "source-region" }) : startBattle(route.result.monster)} onContinue={() => leaveResult(route.result, true)} onQA={() => setRoute({ name: "qa" })} onDex={() => setRoute({ name: "dex" })} onWorld={() => leaveResult(route.result, false)} />;
  }
}

const styles = StyleSheet.create({
  ...sharedStyles,
  loading: { alignItems: "center", flex: 1, gap: 16, justifyContent: "center" },
});
