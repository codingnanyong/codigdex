import type Phaser from "phaser";

export type FocusObject = Phaser.GameObjects.Container | Phaser.GameObjects.Rectangle | Phaser.GameObjects.Arc;
interface Scope { root: Phaser.GameObjects.Container; close(): void }
const scopes = new WeakMap<Phaser.Scene, Scope[]>();

export function hasFocusScope(scene: Phaser.Scene) {
  return Boolean(scopes.get(scene)?.length);
}

export function focusObjectVisible(scene: Phaser.Scene, object: FocusObject) {
  const scope = scopes.get(scene)?.at(-1);
  let inside = !scope;
  let current: FocusObject | null = object;
  while (current) {
    if (!current.visible) return false;
    if (current === scope?.root) inside = true;
    current = current.parentContainer;
  }
  return inside;
}

export function closeFocusScope(scene: Phaser.Scene) {
  const scope = scopes.get(scene)?.at(-1);
  scope?.close();
  return Boolean(scope);
}

/** Modal Canvas content gets a keyboard scope, including nested detail cards. */
export function focusCanvasGroup(scene: Phaser.Scene, root: Phaser.GameObjects.Container, close: () => void) {
  if (typeof document === "undefined") return;
  const opener = document.activeElement instanceof HTMLElement ? document.activeElement : undefined;
  const stack = scopes.get(scene) ?? [];
  const scope = { root, close };
  stack.push(scope);
  scopes.set(scene, stack);
  const focus = () => {
    const parent = scene.game?.canvas?.parentElement;
    parent?.querySelector<HTMLButtonElement>('.canvas-action:not([hidden]):not(:disabled)')?.focus();
  };
  scene.events.once("postupdate", focus);
  root.once("destroy", () => {
    scene.events.off("postupdate", focus);
    const index = stack.indexOf(scope);
    if (index >= 0) stack.splice(index, 1);
    if (!scene.sys.isActive()) return;
    const restore = () => {
      scene.events.off("shutdown", cancel);
      if (scene.sys.isActive() && opener?.isConnected && !opener.hidden) opener.focus({ preventScroll: true });
    };
    const cancel = () => scene.events.off("postupdate", restore);
    scene.events.once("postupdate", restore);
    scene.events.once("shutdown", cancel);
  });
}
