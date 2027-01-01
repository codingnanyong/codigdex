import { GAME_SIZE } from "../gameViewport";
import Phaser from "phaser";
import { LOCALE_NAMES, LOCALES, type Locale } from "@codigdex/game-core/i18n/locale";
import { sceneLocale, setSceneLocale, t } from "../i18n";
import { PALETTE, PALETTE_HEX } from "../palette";
import { pixelText } from "../pixelFont";
import { addShade, applyPixelFontToScene, createButton, drawOrnateFrame, popIn, setButtonEnabled } from "../ui";
import { panelScaleToViewport } from "../dex/detailLayout";
import { focusFirstSceneButton, restoreFocusTarget } from "../buttonFocus";
import { releaseSceneFocus } from "../focusTargets";
import { SETTINGS_CONTENT_REQUEST, type SettingsContentRequest } from "../../help/events";

export interface SettingsData {
  /** The paused scene underneath, resumed — or rebuilt in the new language — on close. */
  returnTo: string;
  /** Set once a language was picked, so closing rebuilds the scene underneath. */
  languageChanged?: boolean;
  focusTarget?: HTMLElement;
  allowLanguage?: boolean;
}

const PANEL = { width: 500, height: 480 };
const OPTION = { width: 194, height: 44, gap: 12, y: -102 };
const CONTENT_WIDTH = OPTION.width * 2 + OPTION.gap;
const ROW = {
  heading: -194, language: -142, hint: -66, account: -22,
  divider: 14, information: 40, help: 82, notes: 140, close: 206,
};

/** Neutral choices and the footer share the same parchment surface. */
function setChoiceAppearance(button: Phaser.GameObjects.Container, selected = false) {
  const background = button.list[0] as Phaser.GameObjects.Rectangle;
  const text = button.list[1] as Phaser.GameObjects.Text;
  const reset = () => {
    background.setFillStyle(selected ? PALETTE.maroon : PALETTE.sand);
    background.setStrokeStyle(2, selected ? PALETTE.maroon : PALETTE.wood);
    text.setColor(selected ? PALETTE_HEX.cream : PALETTE_HEX.ink);
  };
  reset();
  background.on("pointerover", () => text.setColor(PALETTE_HEX.cream));
  background.on("pointerout", reset);
}

/** One settings menu owns preferences, account management and game information. */
export class SettingsScene extends Phaser.Scene {
  private returnTo = "intro";
  private languageChanged = false;
  private closing = false;
  private restarting = false;
  private focusTarget?: HTMLElement;
  private allowLanguage = true;

  constructor() {
    super("settings");
  }

  init(data?: SettingsData) {
    this.returnTo = data?.returnTo ?? this.returnTo;
    this.languageChanged = data?.languageChanged ?? false;
    this.closing = false;
    this.restarting = false;
    this.focusTarget = data?.focusTarget;
    this.allowLanguage = data?.allowLanguage ?? true;
  }

  create() {
    this.scene.bringToTop();
    // The native toolbar stops Escape propagation while it owns focus. Once
    // settings are visible, their Phaser keyboard handler must own the key.
    this.game.canvas.closest<HTMLElement>('[role="application"]')?.focus({ preventScroll: true });
    const { width, height } = GAME_SIZE;
    const current = sceneLocale(this);

    addShade(this, 0.62).on("pointerup", () => this.close());

    const frame = drawOrnateFrame(this, 0, 0, PANEL.width, PANEL.height);
    // Swallow clicks on the panel itself so only the shade around it closes settings.
    const panelHitArea = this.add.rectangle(0, 0, PANEL.width, PANEL.height, 0xffffff, 0).setInteractive();
    const heading = this.add.rectangle(0, ROW.heading, PANEL.width - 22, 64, PALETTE.wood)
      .setStrokeStyle(1, PALETTE.ink);
    const title = this.add
      .text(-CONTENT_WIDTH / 2, ROW.heading, t(this, "settings.title"), {
        ...pixelText("subtitle"),
        color: PALETTE_HEX.cream,
      })
      .setOrigin(0, 0.5);
    const ornament = this.add.text(CONTENT_WIDTH / 2, ROW.heading, "◆", {
      ...pixelText("body"), color: PALETTE_HEX.amber,
    }).setOrigin(1, 0.5);
    const label = this.add
      .text(-CONTENT_WIDTH / 2, ROW.language, t(this, "settings.language"), {
        ...pixelText("body"),
        color: PALETTE_HEX.wood,
      })
      .setOrigin(0, 0.5);

    const divider = this.add.rectangle(0, ROW.divider, CONTENT_WIDTH, 1, PALETTE.wood, 0.3);
    const guideLabel = this.add.text(-CONTENT_WIDTH / 2, ROW.information,
      current === "ko" ? "도움말 및 정보" : "Help & information", {
        ...pixelText("body"), color: PALETTE_HEX.wood,
      }).setOrigin(0, 0.5);
    const items: Phaser.GameObjects.GameObject[] = [
      frame, panelHitArea, heading, title, ornament, label, divider, guideLabel,
    ];
    const totalWidth = LOCALES.length * OPTION.width + (LOCALES.length - 1) * OPTION.gap;
    LOCALES.forEach((locale, index) => {
      const x = -totalWidth / 2 + OPTION.width / 2 + index * (OPTION.width + OPTION.gap);
      const selected = locale === current;
      const option = createButton(
        this, x, OPTION.y, OPTION.width, OPTION.height,
        `${selected ? "◆ " : ""}${LOCALE_NAMES[locale]}`,
        () => this.choose(locale), { pressed: selected }
      );
      setChoiceAppearance(option, selected);
      setButtonEnabled(option, this.allowLanguage);
      items.push(option);
    });

    if (!this.allowLanguage) {
      items.push(this.add
        .text(CONTENT_WIDTH / 2, ROW.hint, current === "ko" ? "홈·지도에서 변경 가능" : "Change from home or the map", {
          ...pixelText("caption"),
          color: PALETTE_HEX.mutedBrown,
          align: "right",
          wordWrap: { width: CONTENT_WIDTH },
        })
        .setOrigin(1, 0.5));
    }
    const account = createButton(this, 0, ROW.account, CONTENT_WIDTH, 40,
      current === "ko" ? "계정 · 저장" : "Account and save", () => this.openContent("account"));
    setChoiceAppearance(account);
    items.push(account);
    const close = createButton(this, 0, ROW.close, CONTENT_WIDTH, 36,
      t(this, "common.close"), () => this.close());
    setChoiceAppearance(close);
    items.push(close);

    const help = createButton(this, -(OPTION.width + OPTION.gap) / 2, ROW.help, OPTION.width, 40,
      current === "ko" ? "조작 도움말" : "How to play", () => this.openContent("help"));
    const about = createButton(this, (OPTION.width + OPTION.gap) / 2, ROW.help, OPTION.width, 40,
      current === "ko" ? "게임 정보" : "About the game", () => this.openContent("about"));
    const notes = createButton(this, 0, ROW.notes, CONTENT_WIDTH, 40,
      current === "ko" ? "개발자 노트" : "Developer notes",
      () => this.openContent("dev-notes"));
    setChoiceAppearance(notes);
    items.push(help, about, notes);

    const panel = this.add.container(width / 2, height / 2, items);
    popIn(this, panel, 0.9, panelScaleToViewport(PANEL.width, PANEL.height, width, height));
    const escape = (event: KeyboardEvent) => {
      if (!event.isComposing && event.keyCode !== 229 && !event.repeat) this.close();
    };
    this.input.keyboard?.on("keydown-ESC", escape);
    const closeFromKeyboard = () => this.close();
    this.events.on("keyboard-close", closeFromKeyboard);
    this.events.once("shutdown", () => {
      this.events.off("keyboard-close", closeFromKeyboard);
      this.input.keyboard?.off("keydown-ESC", escape);
    });
    focusFirstSceneButton(this, this.allowLanguage ? undefined : help);
    applyPixelFontToScene(this);
  }

  private choose(locale: Locale) {
    if (this.closing || this.restarting || !this.allowLanguage || locale === sceneLocale(this)) return;
    this.restarting = true;
    // Registry writes are synchronous, but restart is queued until the next
    // frame. Retire the old controls so keyboard input cannot close/reopen that
    // stale scene while its replacement is being created.
    releaseSceneFocus(this);
    setSceneLocale(this, locale);
    const data: SettingsData = { returnTo: this.returnTo, languageChanged: true,
      focusTarget: this.focusTarget, allowLanguage: this.allowLanguage };
    this.scene.restart(data);
  }

  private openContent(section: SettingsContentRequest["section"]) {
    if (this.closing || this.restarting) return;
    window.dispatchEvent(new CustomEvent<SettingsContentRequest>(SETTINGS_CONTENT_REQUEST, {
      detail: { game: this.game, section, scene: this.returnTo },
    }));
  }

  private close() {
    if (this.closing || this.restarting) return;
    this.closing = true;
    this.scene.stop();
    if (this.languageChanged) {
      // Scenes build their text in create(), so rebuilding is what redraws them.
      // Starting without data keeps the scene's previous init data.
      this.scene.stop(this.returnTo);
      this.scene.start(this.returnTo);
    } else {
      this.scene.resume(this.returnTo);
    }
    const target = this.focusTarget;
    const canvas = this.game.canvas.closest<HTMLElement>('[role="application"]');
    this.game.events.once("poststep", () => { if (canvas) restoreFocusTarget(target, canvas); });
  }
}
