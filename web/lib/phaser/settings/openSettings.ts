import type Phaser from "phaser";
import type { SettingsData } from "../scenes/SettingsScene";

/** Keep the current scene paused until settings (and its nested content) close. */
export function openSettings(scene: Phaser.Scene, allowLanguage = true) {
  const data: SettingsData = { returnTo: scene.scene.key, allowLanguage };
  if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
    data.focusTarget = document.activeElement;
  }
  scene.scene.launch("settings", data);
  scene.scene.pause();
}
