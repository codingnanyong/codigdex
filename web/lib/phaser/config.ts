import Phaser from "phaser";
import { startupScene } from "./startupScene";
import { JobSelectScene } from "./scenes/JobSelectScene";
import { PathMapScene } from "./scenes/PathMapScene";
import { WorldMapScene } from "./scenes/WorldMapScene";
import { CodeBattleScene } from "./scenes/CodeBattleScene";
import { CaptureQuizScene } from "./scenes/CaptureQuizScene";
import { CodigdexScene } from "./scenes/CodigdexScene";
import { CareerRegionScene } from "./scenes/CareerRegionScene";
import { PromotionChapterScene } from "./scenes/PromotionChapterScene";
import { CareerWorkshopScene } from "./scenes/CareerWorkshopScene";
import { SecondaryAtlasScene, SecondaryRegionScene } from "./scenes/SecondaryExplorationScenes";
import { OpenSourceEventScene } from "./scenes/OpenSourceEventScene";
import { SettingsScene } from "./scenes/SettingsScene";
import { announceLocale } from "./i18n";
import { initializeRegistryPersistence, readLocale } from "./registryAdapter";

export function createGameConfig(
  parent: HTMLElement,
  onBootFailure?: (error: unknown) => boolean,
): Phaser.Types.Core.GameConfig {
  return {
    // Keep the HTML quiz and the battle HUD composited correctly in browsers.
    // WebGL readback was correct, but the overlay obscured the on-screen HUD.
    type: Phaser.CANVAS,
    parent,
    width: 960,
    height: 540,
    pixelArt: true,
    // The shell supplies a dim backdrop outside the fitted gameplay frame.
    transparent: true,
    backgroundColor: "#f1e4cb",
    callbacks: {
      preBoot: (game) => {
        initializeRegistryPersistence(game.registry);
        announceLocale(readLocale(game.registry));
      },
    },
    scale: {
      // The renderbuffer owns the viewport. gameViewport fits authored content
      // with a uniform camera zoom, independently of the decorative background.
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      expandParent: false,
      autoRound: true,
    },
    scene: [
      startupScene(onBootFailure),
      JobSelectScene,
      PathMapScene,
      WorldMapScene,
      CareerRegionScene,
      PromotionChapterScene,
      CareerWorkshopScene,
      SecondaryAtlasScene,
      SecondaryRegionScene,
      OpenSourceEventScene,
      CodeBattleScene,
      CaptureQuizScene,
      CodigdexScene,
      SettingsScene,
    ],
  };
}
