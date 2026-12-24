import { GAME_SIZE } from "../gameViewport";
import Phaser from "phaser";
import { WALLPAPERS } from "@codigdex/game-assets/visuals";
import { assetUrl } from "../../assets";
import { playAmbience } from "../ambience";
import { breathe } from "../ambience/effects";
import { t } from "../i18n";
import { PALETTE_HEX } from "../palette";
import { createSettingsButton } from "../settings/settingsButton";
import { pixelText } from "../pixelFont";
import { addShade, applyPixelFontToScene, createButton, drawOrnateFrame } from "../ui";
import { hasSavedProgress, resetGameProgress, snapshotRegistry } from "../registryAdapter";
import { sourceEvents } from "../openSourceEvents";
import { homeProgress } from "../../learning/homeProgress";
import { IntroPanel } from "../introPanel";
import { sceneLocale } from "../i18n";
import { findOpenSource } from "@codigdex/game-content/domain/openSourceCatalog";
import { BOOT_ERROR_EVENT } from "../bootRecovery";
import { consumeSlotLaunch, getActiveSlot, OPEN_SAVE_SLOTS } from "../../save/saveSlots";
import { getSaveProtection } from "../../save/bootSave";
import { saveSlotSummaries } from "../../save/slotSummary";
import { gameRootStorage } from "../../account/cloudStorage";

/** Title screen with the archive painting and a keyboard-accessible adventure entry. */
export class IntroScene extends Phaser.Scene {
  private leaving = false;
  private confirmingReset = false;
  private resetDialog?: Phaser.GameObjects.Container;
  private panel?: IntroPanel;
  private reportBootLoadFailure = () => {
    this.game.events.emit(BOOT_ERROR_EVENT, new Error("Required title image unavailable"));
  };

  constructor() {
    super("intro");
  }

  preload() {
    this.load.off(Phaser.Loader.Events.FILE_LOAD_ERROR, this.reportBootLoadFailure);
    this.load.once(Phaser.Loader.Events.FILE_LOAD_ERROR, this.reportBootLoadFailure);
    this.load.image("codigdex-title-archive", assetUrl(WALLPAPERS.field));
  }

  create() {
    this.load.off(Phaser.Loader.Events.FILE_LOAD_ERROR, this.reportBootLoadFailure);
    const { width, height } = GAME_SIZE;
    // Phaser reuses scene instances. Reset the previous departure so HOME →
    // Continue can leave the title a second time.
    this.leaving = false;
    this.confirmingReset = false;
    this.resetDialog = undefined;
    this.cameras.main.resetFX();
    const background = this.add
      .image(width / 2, height / 2, "codigdex-title-archive")
      .setDisplaySize(width, height);
    breathe(this, background);
    playAmbience(this, "title-archive");

    this.drawTitle();
    this.createStartPrompt(hasSavedProgress(this.registry));
    createSettingsButton(this, 26, 26).setDepth(10);

    const choose = () => this.chooseSave();
    this.input.keyboard?.on("keydown-ENTER", choose);
    this.input.keyboard?.on("keydown-SPACE", choose);
    this.events.once("shutdown", () => {
      this.input.keyboard?.off("keydown-ENTER", choose);
      this.input.keyboard?.off("keydown-SPACE", choose);
    });
    applyPixelFontToScene(this);
    // The dialog listener mounts after the first ready frame. Only a deliberate
    // cross-slot launch bypasses the chooser on this fresh engine.
    try {
      if (consumeSlotLaunch() && !getSaveProtection(this.registry)) this.finishIntro();
    } catch { /* Keep the title and existing records accessible if session storage fails. */ }
  }

  private drawTitle() {
    const { width } = GAME_SIZE;

    this.add
      .text(width / 2, 82, "CODIGDEX", {
        ...pixelText("display"),
        color: PALETTE_HEX.cream,
        stroke: PALETTE_HEX.ink,
        strokeThickness: 8,
        letterSpacing: 8,
        shadow: {
          offsetX: 5,
          offsetY: 6,
          color: PALETTE_HEX.amber,
          blur: 0,
          stroke: true,
          fill: true,
        },
      })
      .setOrigin(0.5)
      .setDepth(5);

    this.add
      .text(width / 2, 135, t(this, "intro.subtitle"), {
        ...pixelText("body"),
        color: PALETTE_HEX.sand,
        letterSpacing: 3,
      })
      .setOrigin(0.5)
      .setDepth(5);
  }

  private createStartPrompt(hasProgress: boolean) {
    const save = snapshotRegistry(this.registry);
    const pending = sourceEvents(this.registry).pending(save);
    let anyProgress = hasProgress;
    try { anyProgress ||= saveSlotSummaries(sceneLocale(this), gameRootStorage()).some(slot => slot.hasProgress || slot.protected); }
    catch { /* The chooser can still explain unavailable storage. */ }
    this.panel = new IntroPanel(this, sceneLocale(this), anyProgress
      ? homeProgress(save, sceneLocale(this), pending ? findOpenSource(pending.toolId)?.name : undefined) : undefined,
    () => this.chooseSave(), hasProgress ? () => this.showResetConfirmation() : undefined);
  }

  private chooseSave() {
    if (this.leaving || this.confirmingReset) return;
    window.dispatchEvent(new CustomEvent(OPEN_SAVE_SLOTS, {
      detail: { game: this.game, start: () => this.finishIntro() },
    }));
  }

  private showResetConfirmation() {
    if (this.resetDialog || this.leaving) return;
    this.confirmingReset = true;
    this.panel?.hide(true);
    const { width, height } = GAME_SIZE;
    const shade = addShade(this, 0.58, 20);
    const frame = drawOrnateFrame(this, width / 2, height / 2, 480, 190, { radius: 14 });
    const title = this.add
      .text(width / 2, height / 2 - 48, `${t(this, "intro.resetTitle")} · ${sceneLocale(this) === "ko" ? "저장" : "Save"} ${getActiveSlot()}`, {
        ...pixelText("subtitle"),
        color: PALETTE_HEX.ink,
      })
      .setOrigin(0.5);
    const body = this.add
      .text(width / 2, height / 2 - 6, t(this, "intro.resetBody"), {
        ...pixelText("body"),
        color: PALETTE_HEX.mutedBrown,
      })
      .setOrigin(0.5);
    const cancel = createButton(this, width / 2 - 82, height / 2 + 55, 120, 34, t(this, "common.cancel"), () => {
      this.resetDialog?.destroy(true);
      this.resetDialog = undefined;
      this.confirmingReset = false;
      this.panel?.hide(false);
    });
    const confirm = createButton(this, width / 2 + 82, height / 2 + 55, 120, 34, t(this, "intro.resetConfirm"), () => {
      if (!resetGameProgress(this.registry)) return;
      this.leaving = true;
      this.scene.start("world-map");
    });

    this.resetDialog = this.add
      .container(0, 0, [shade, frame, title, body, cancel, confirm])
      .setDepth(20)
      .setAlpha(0);
    this.tweens.add({ targets: this.resetDialog, alpha: 1, duration: 180, ease: "Quad.Out" });
    applyPixelFontToScene(this);
  }

  private finishIntro() {
    if (this.leaving || this.confirmingReset) return;
    this.leaving = true;
    this.panel?.disable();

    this.cameras.main.fadeOut(450, 24, 15, 8);
    this.time.delayedCall(450, () => this.scene.start(sourceEvents(this.registry).resolvePending(snapshotRegistry(this.registry)) ? "open-source-event" : "world-map"));
  }
}
