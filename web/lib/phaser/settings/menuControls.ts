import type Phaser from "phaser";
import type { GameControls } from "../gameControls";
import { openSettings } from "./openSettings";

const readOnlyControls = new WeakMap<Phaser.Scene, { base: GameControls; value: GameControls }>();

/** Help remains available in battles; only already-approved scenes change language. */
export function withSettingsMenu(scene: Phaser.Scene | undefined, base: GameControls): GameControls {
  if (!scene || scene.sys.settings.key === "settings" || base.settings) return base;
  const cached = readOnlyControls.get(scene);
  if (cached?.base === base) return cached.value;
  const value = { ...base, settings: () => openSettings(scene, false) };
  readOnlyControls.set(scene, { base, value });
  return value;
}
