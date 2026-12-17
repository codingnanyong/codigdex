import type Phaser from "phaser";

export type FocusObject = Phaser.GameObjects.Container | Phaser.GameObjects.Rectangle | Phaser.GameObjects.Arc;
interface FocusTarget {
  button: HTMLButtonElement;
  update(): void;
  dispose(): void;
}

const targets = new WeakMap<FocusObject, FocusTarget>();
const sceneTargets = new WeakMap<Phaser.Scene, Map<FocusObject, FocusTarget>>();

export function focusTargetFor(object: FocusObject) {
  return targets.get(object)?.button;
}

export function registerFocusTarget(scene: Phaser.Scene, object: FocusObject, target: FocusTarget) {
  const entries = sceneTargets.get(scene) ?? new Map<FocusObject, FocusTarget>();
  entries.set(object, target);
  sceneTargets.set(scene, entries);
  targets.set(object, target);
  return () => {
    if (entries.get(object) === target) entries.delete(object);
    if (targets.get(object) === target) targets.delete(object);
    if (!entries.size && sceneTargets.get(scene) === entries) sceneTargets.delete(scene);
  };
}

/** Refresh visibility before choosing a target, including newly opened scopes. */
export function orderedSceneFocusButtons(scene: Phaser.Scene): HTMLButtonElement[] {
  const entries = [...(sceneTargets.get(scene)?.values() ?? [])];
  for (const entry of entries) entry.update();
  return entries.map(entry => entry.button)
    .filter(button => button.isConnected && !button.hidden && !button.disabled)
    .sort((a, b) => Number(!!a.dataset.secondaryAction) - Number(!!b.dataset.secondaryAction) ||
      (parseFloat(a.style.top) || 0) - (parseFloat(b.style.top) || 0) ||
      (parseFloat(a.style.left) || 0) - (parseFloat(b.style.left) || 0));
}

/** Remove old native controls immediately, before a queued scene restart. */
export function releaseSceneFocus(scene: Phaser.Scene) {
  for (const entry of [...(sceneTargets.get(scene)?.values() ?? [])]) entry.dispose();
}
