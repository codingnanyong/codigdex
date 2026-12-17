import type Phaser from "phaser";
import { registerGameControl } from "../gameControls";
import { openSettings } from "./openSettings";
export { openSettings } from "./openSettings";

/** Expose settings only on the scenes where changing language is safe. */
export function createSettingsButton(
  scene: Phaser.Scene,
  x = 66,
  y = 26
): Phaser.GameObjects.Container {
  registerGameControl(scene, "settings", () => openSettings(scene));
  return scene.add.container(x, y).setName("SETTINGS").setVisible(false);
}
