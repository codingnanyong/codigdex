import { webBattleQuizPack, webLearningMonster, secondaryLesson } from "../../learning/secondaryLearning";
import { drawRecentQuizQuestions } from "@codigdex/game-core/domain/dex/recentQuiz";
import { exposureKey, quizExposureHistory, type QuizExposureHistory } from "../../learning/quizExposure";
import { GAME_SIZE } from "../gameViewport";
import { musicRegionForStage } from "@codigdex/game-content/domain/regionMusic";
import Phaser from "phaser";
import { findStage } from "@codigdex/game-content/domain/chapters";
import type { ChapterDefinition, MonsterDefinition } from "@codigdex/game-core/domain/chapters/types";
import { createBattleState, revealBattleHint, submitBattleAnswer, type BattleState } from "@codigdex/game-core/domain/dex/battle";
import { quizCountForLevel, type QuizAnswer } from "@codigdex/game-core/domain/dex/quiz";
import { loadMixedQuizPack, type PackagedQuizQuestion, type QuizPack } from "@codigdex/quiz-content";
import { reviewStore } from "../../learning/reviewStore";
import { createQaRandom } from "@codigdex/game-core/domain/dex/qaRandom";
import { canEnterBattle, rememberCheckpoint } from "@codigdex/game-content/domain/gameProgress";
import { applySaveToRegistry, snapshotRegistry } from "../registryAdapter";
import { assetUrl } from "../../assets";
import { playAmbience } from "../ambience";
import { MixedControls } from "../battle/mixedControls";
import { drawNpcBanner } from "../battle/banner";
import { lt, sceneLocale, t } from "../i18n";
import { Opponent } from "../battle/opponent";
import { StatusPanel } from "../battle/statusPanel";
import { preloadMonsterArt } from "../monsterArt";
import { createHomeButton } from "../navigation";
import { pixelText } from "../pixelFont";
import { applyPixelFontToScene } from "../ui";
import { sourceEvents } from "../openSourceEvents";
import type { SourceReturnTarget } from "@codigdex/game-content/domain/openSourceEncounters";

export interface CodeBattleData {
  monsterId: string;
  sourceEventId?: string;
  returnTo?: SourceReturnTarget;
  arena?: ChapterDefinition["arena"];
}

/** Runs one battle until its pass line is reached or its questions run out. */
export class CodeBattleScene extends Phaser.Scene {
  private exposureHistory?: QuizExposureHistory;
  private chapter!: ChapterDefinition;
  private monster!: MonsterDefinition;
  private battle?: BattleState<PackagedQuizQuestion>;
  private feedback?: BattleState<PackagedQuizQuestion>;
  private quizDescriptor?: QuizPack["descriptor"];
  private quizSource?: string;
  private locked = false;
  private status!: StatusPanel;
  private opponent!: Opponent;
  private controls!: MixedControls;
  private returnTo?: CodeBattleData["returnTo"];
  private battleArena?: ChapterDefinition["arena"];
  private loadGeneration = 0;
  private sourceEventId?: string;
  private victoryId = "";

  constructor() {
    super("code-battle");
  }

  init(data: CodeBattleData) {
    const { chapter, monster } = findStage(data.monsterId);
    this.chapter = chapter;
    this.monster = webLearningMonster(monster);
    this.sourceEventId = data.sourceEventId;
    this.battle = undefined;
    this.quizDescriptor = undefined;
    this.quizSource = undefined;
    this.feedback = undefined;
    this.returnTo = data.returnTo;
    this.battleArena = data.arena ?? chapter.arena;
    this.locked = false;
    this.loadGeneration += 1;
    this.victoryId = `${Date.now().toString(36)}:${this.loadGeneration}:${Math.random().toString(36).slice(2)}`;
  }

  preload() {
    preloadMonsterArt(this, [this.monster]);
    if (this.battleArena) this.load.image(this.battleArena.textureKey, assetUrl(this.battleArena.assetKey));
  }

  create() {
    const save = snapshotRegistry(this.registry);
    this.data.set("musicRegion", musicRegionForStage(this.monster.id, save.player.primaryJobId));
    if (this.sourceEventId ? !sourceEvents(this.registry).canBattle(save, this.sourceEventId, this.monster.id) : !canEnterBattle(save, this.monster.id)) {
      this.scene.start("world-map");
      return;
    }
    if (!this.sourceEventId) applySaveToRegistry(this.registry, rememberCheckpoint(save, this.monster.id));
    this.events.once("shutdown", () => { this.loadGeneration += 1; this.locked = true; });
    const { width, height } = GAME_SIZE;
    const arena = this.battleArena;

    // Backdrop and its ambience go in first so every battle panel draws on top.
    if (arena) {
      this.add.image(width / 2, height / 2, arena.textureKey).setDisplaySize(width, height);
      if (arena.ambience) playAmbience(this, arena.ambience);
    }

    createHomeButton(this).setDepth(30);
    const loading = this.add
      .text(width / 2, height / 2, t(this, "battle.loadingQuiz"), {
        ...pixelText("body"),
        color: "#f1e4cb",
      })
      .setOrigin(0.5);
    applyPixelFontToScene(this);
    void this.createBattleUi(this.loadGeneration, loading);
  }

  private async createBattleUi(generation: number, loading: Phaser.GameObjects.Text) {
    try {
      const pack = webBattleQuizPack(await loadMixedQuizPack(this.monster.quizPackId));
      if ((!this.sys.isActive() && !this.sys.isPaused()) || generation !== this.loadGeneration) return;
      const rng = process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_E2E === "1" ? createQaRandom() : Math.random;
      this.exposureHistory = quizExposureHistory();
      this.battle = createBattleState(drawRecentQuizQuestions(
        pack.questions, quizCountForLevel(this.monster.level),
        this.exposureHistory.recent(), rng, exposureKey,
      ));
      this.exposureHistory.beginRound();
      this.quizDescriptor = pack.descriptor;
      this.quizSource = pack.lesson?.source;
      if (pack.lesson) {
        this.monster = {
          ...this.monster,
          briefing: pack.lesson.goal,
          preBattleLine: pack.lesson.goal,
        };
      }
      loading.destroy();
    } catch (error) {
      console.error(`[CodeBattleScene] failed to load ${this.monster.quizPackId}`, error);
      if ((!this.sys.isActive() && !this.sys.isPaused()) || generation !== this.loadGeneration) return;
      loading.setText(t(this, "battle.quizLoadFailed"));
      loading.setInteractive({ useHandCursor: true }).once("pointerup", () => this.scene.restart({ monsterId: this.monster.id, sourceEventId: this.sourceEventId, returnTo: this.returnTo, arena: this.battleArena }));
      return;
    }

    const { npcName } = this.chapter;

    drawNpcBanner(this, this.sourceEventId ? `${sceneLocale(this) === "ko" ? "오픈소스 의뢰" : "OPEN-SOURCE REQUEST"} · Lv.${this.monster.level}/5` : `${lt(this, npcName)}: ${lt(this, this.monster.preBattleLine)}`);
    this.status = new StatusPanel(this, this.monster);
    this.opponent = new Opponent(this, this.monster);
    this.controls = new MixedControls(this, this.quizSource ?? secondaryLesson(this.monster.id)?.source);
    this.status.setBattle(this.battle);

    this.showQuestion();
    applyPixelFontToScene(this);
  }

  private showQuestion() {
    if (!this.battle) return;
    // A draw is not an exposure: record only the displayed prompt, not unvisited
    // questions after an early capture, nor the same prompt's hint/feedback.
    if (!this.feedback) this.exposureHistory?.shown(exposureKey(this.battle.questions[this.battle.questionIndex]));
    this.controls.show(this.battle, sceneLocale(this), {
      answer: (index, value) => this.onAnswer(index, value),
      hint: (index) => {
        if (this.locked || !this.battle) return;
        this.battle = revealBattleHint(this.battle, index);
        this.showQuestion();
      },
      next: () => this.advance(),
    }, this.feedback);
  }

  private onAnswer(index: number, answer: QuizAnswer) {
    if (this.locked || !this.battle) return;
    const next = submitBattleAnswer(this.battle, index, answer);
    if (next === this.battle) return;
    this.locked = true;
    if (!next.attempts.at(-1)?.correct && this.quizDescriptor) {
      reviewStore().recordWrong(this.monster.id, this.quizDescriptor, this.battle.questions[index]);
    }
    this.feedback = next;
    this.status.setBattle(next);
    if (next.attempts.at(-1)?.correct) this.opponent.flinch();
    this.showQuestion();
  }

  private advance() {
    if (!this.feedback) return;
    const next = this.feedback;
    this.feedback = undefined;
    if (next.status !== 'active') {
      this.scene.start('capture-quiz', {
        monsterId: this.monster.id, correctCount: next.correctCount,
        total: next.questions.length, returnTo: this.returnTo,
          passed: next.status === "passed",
        sourceEventId: this.sourceEventId,
        victoryId: this.victoryId,
        mistakeQuestionIds: next.attempts.flatMap((attempt, index) => attempt.correct ? [] : [next.questions[index].id]),
      });
      return;
    }
    this.battle = next;
    this.locked = false;
    this.showQuestion();
  }
}
