import { GAME_SIZE } from "../gameViewport";
import type Phaser from "phaser";
import type { MonsterDefinition } from "@codigdex/game-core/domain/chapters/types";
import { lt, t, sceneLocale } from "../i18n";
import { PALETTE_HEX } from "../palette";
import { pixelText } from "../pixelFont";
import { addSnippetBlock, createButton, drawOrnateFrame, fitTextInside, popIn } from "../ui";
import { panelScaleToViewport } from "../dex/detailLayout";
import { focusFirstSceneButton, putButtonLast } from "../buttonFocus";

type Positioned = Phaser.GameObjects.GameObject & { y: number };

const CAPTURED_PANEL = { width: 640, minHeight: 360, topPad: 30, bottomPad: 70 };
const MISSED_PANEL = { width: 560, height: 240 };

export interface CapturedPanelOptions {
  monster: MonsterDefinition;
  npcLine: string;
  /** Overrides the ordinary card-registration title for milestone screens. */
  title?: string;
  confirmLabel?: string;
  /** False on a replay: the title says so and nothing new is announced. */
  isNewEntry: boolean;
  unlockNotice?: string;
  onConfirm: () => void;
  onPause?: () => void;
  feedback?: { label: string; onOpen: () => void };
}

/** The card-registered panel: what the monster teaches, a code sample, and what opened up. */
export function showCapturedPanel(scene: Phaser.Scene, options: CapturedPanelOptions) {
  if (options.onPause) putButtonLast(createButton(scene, GAME_SIZE.width - 230, 32, 180, 34, sceneLocale(scene) === "ko" ? "잠시 멈춤" : "PAUSE", options.onPause).setDepth(5));
  return buildCapturedPanel(scene, options, false);
}

function buildCapturedPanel(scene: Phaser.Scene, options: CapturedPanelOptions, expanded: boolean, focusDetails = false): Phaser.GameObjects.Container {
  const { width, height } = GAME_SIZE;
  const { monster } = options;
  const textWidth = CAPTURED_PANEL.width - 120;

  // Lay content out from an arbitrary top (cursor = 0) first, so the panel
  // can be sized to whatever this monster's copy needs, then shift it into place.
  let cursor = 0;
  const title = scene.add
    .text(0, cursor, options.title ?? t(scene, options.isNewEntry ? "capture.registered" : "capture.reviewed", { name: lt(scene, monster.name) }), {
      ...pixelText("subtitle"),
      color: PALETTE_HEX.ink,
      align: "center",
    })
    .setOrigin(0.5, 0);
  fitTextInside(title, textWidth, 48);
  cursor += title.height + 14;

  const description = scene.add
    .text(0, cursor, expanded ? lt(scene, monster.description) : `Lv.${monster.level} · ${lt(scene, monster.classification)}`, {
      ...pixelText("body"),
      color: PALETTE_HEX.ink,
      align: "center",
      wordWrap: { width: textWidth },
    })
    .setOrigin(0.5, 0);
  cursor += description.height + 14;

  const content: Positioned[] = [title, description];
  if (expanded) {
    const snippet = addSnippetBlock(scene, cursor, CAPTURED_PANEL.width - 140, lt(scene, monster.snippet));
    cursor += snippet.height + 16;

    const npcLine = scene.add
      .text(0, cursor, options.npcLine, {
        ...pixelText("body"),
        color: PALETTE_HEX.maroon,
        fontStyle: "bold",
        align: "center",
        wordWrap: { width: textWidth },
      })
      .setOrigin(0.5, 0);
    cursor += npcLine.height;

    content.push(snippet.plate, snippet.text, npcLine);
  }

  if (options.unlockNotice) {
    cursor += 12;
    const notice = scene.add
      .text(0, cursor, options.unlockNotice, {
        ...pixelText("body"),
        color: PALETTE_HEX.wood,
        align: "center",
        wordWrap: { width: textWidth },
      })
      .setOrigin(0.5, 0);
    cursor += notice.height;
    content.push(notice);
  }

  const panelHeight = Math.max(
    expanded ? CAPTURED_PANEL.minHeight : 280,
    cursor + CAPTURED_PANEL.topPad + CAPTURED_PANEL.bottomPad + 44 + (options.feedback ? 44 : 0)
  );
  const shiftY = -panelHeight / 2 + CAPTURED_PANEL.topPad;
  content.forEach((element) => {
    element.y += shiftY;
  });

  const frame = drawOrnateFrame(scene, 0, 0, CAPTURED_PANEL.width, panelHeight);
  const confirm = createButton(
    scene,
    0,
    panelHeight / 2 - 32,
    options.confirmLabel ? 180 : 120,
    34,
    options.confirmLabel ?? t(scene, "common.confirm"),
    options.onConfirm
  );

  const details = createButton(scene, 0, panelHeight / 2 - 76 - (options.feedback ? 44 : 0), 240, 30,
    expanded ? (sceneLocale(scene) === "ko" ? "설명 접기" : "HIDE DETAILS") : (sceneLocale(scene) === "ko" ? "설명 · 코드 예제 보기" : "DETAILS · CODE EXAMPLE"),
    () => { scene.tweens.killTweensOf(panel); panel.destroy(true); buildCapturedPanel(scene, options, !expanded, true); });
  const feedback = options.feedback ? createButton(scene, 0, panelHeight / 2 - 76, 300, 30, options.feedback.label, options.feedback.onOpen) : undefined;
  const panel = scene.add
    .container(width / 2, height / 2, [frame, ...content, details, ...(feedback ? [feedback] : []), confirm])
    .setName(expanded ? "capture-details" : "capture-summary")
    .setDepth(1);
  popIn(scene, panel, 0.85, panelScaleToViewport(CAPTURED_PANEL.width, panelHeight, width, height));
  focusFirstSceneButton(scene, focusDetails ? details : confirm);
  return panel;
}

export interface MissedPanelOptions {
  monster: MonsterDefinition;
  /** How the battle measured up against the pass line. */
  resultLine: string;
  npcLine: string;
  onRetry: () => void;
  onPause?: () => void;
}

/** The capture-failed panel: nothing is registered, just a nudge and a retry. */
export function showMissedPanel(scene: Phaser.Scene, options: MissedPanelOptions) {
  const { width, height } = GAME_SIZE;

  const frame = drawOrnateFrame(scene, 0, 0, MISSED_PANEL.width, MISSED_PANEL.height);

  const title = scene.add
    .text(0, -MISSED_PANEL.height / 2 + 40, t(scene, "capture.failed", { name: lt(scene, options.monster.name) }), {
      ...pixelText("subtitle"),
      color: PALETTE_HEX.ink,
      align: "center",
    })
    .setOrigin(0.5);

  const resultLine = scene.add
    .text(0, -44, options.resultLine, {
      ...pixelText("body"),
      color: PALETTE_HEX.mutedBrown,
      align: "center",
    })
    .setOrigin(0.5);

  const npcLine = scene.add
    .text(0, -14, options.npcLine, {
      ...pixelText("body"),
      color: PALETTE_HEX.maroon,
      fontStyle: "bold",
      align: "center",
      wordWrap: { width: MISSED_PANEL.width - 120 },
    })
    .setOrigin(0.5, 0);

  const retry = createButton(scene, 0, MISSED_PANEL.height / 2 - 32, 140, 34, t(scene, "capture.retry"), options.onRetry);

  const panel = scene.add
    .container(width / 2, height / 2, [frame, title, resultLine, npcLine, retry])
    .setDepth(1);
  if (options.onPause) putButtonLast(createButton(scene, width - 230, 32, 180, 34, sceneLocale(scene) === "ko" ? "잠시 멈춤" : "PAUSE", options.onPause).setDepth(5));
  popIn(scene, panel, 0.85, panelScaleToViewport(MISSED_PANEL.width, MISSED_PANEL.height, width, height));
  focusFirstSceneButton(scene, retry);
  return panel;
}
