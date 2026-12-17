import type Phaser from "phaser";
import { expect, it, vi } from "vitest";
import { withSettingsMenu } from "@/lib/phaser/settings/menuControls";

it("preserves an existing safe language-settings action", () => {
  const settings = vi.fn();
  const base = { settings };
  const scene = { sys: { settings: { key: "intro" } } } as unknown as Phaser.Scene;
  expect(withSettingsMenu(scene, base)).toBe(base);
});

it("opens read-only preferences over a battle without replacing its home action", () => {
  const launch = vi.fn(), pause = vi.fn(), home = vi.fn();
  const scene = { sys: { settings: { key: "code-battle" } },
    scene: { key: "code-battle", launch, pause } } as unknown as Phaser.Scene;
  const base = { home };
  const controls = withSettingsMenu(scene, base);
  expect(withSettingsMenu(scene, base)).toBe(controls);
  expect(controls.home).toBe(home);
  controls.settings!();
  expect(launch).toHaveBeenCalledWith("settings", { returnTo: "code-battle", allowLanguage: false });
  expect(pause).toHaveBeenCalledOnce();
});

it("never adds an action that opens settings over itself", () => {
  const scene = { sys: { settings: { key: "settings" } } } as unknown as Phaser.Scene;
  const base = {};
  expect(withSettingsMenu(scene, base)).toBe(base);
  expect(withSettingsMenu(undefined, base)).toBe(base);
});
