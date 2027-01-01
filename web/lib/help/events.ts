import type Phaser from "phaser";

export const SETTINGS_CONTENT_REQUEST = "codigdex-settings-content";
export interface SettingsContentRequest {
  game: Phaser.Game;
  section: "help" | "about" | "dev-notes" | "account";
  scene: string;
}
