import type Phaser from "phaser";
import { gameViewport } from "./gameViewport";
import { closeFocusScope, focusObjectVisible, hasFocusScope, type FocusObject } from "./focusScope";
const nativeButtons = new WeakMap<FocusObject, HTMLButtonElement>();

export function setFocusButtonEnabled(object: FocusObject, enabled: boolean) {
  const button = nativeButtons.get(object);
  if (button) button.disabled = !enabled;
}

export function focusSceneObject(scene: Phaser.Scene, object: FocusObject) {
  const focus = () => {
    scene.events.off("shutdown", cancel);
    nativeButtons.get(object)?.focus({ preventScroll: true });
  };
  const cancel = () => scene.events.off("postupdate", focus);
  scene.events.once("postupdate", focus);
  scene.events.once("shutdown", cancel);
}

/** React can still be committing the toolbar's enabled state after Phaser resumes. */
export function restoreFocusTarget(target: HTMLElement | undefined, fallback: HTMLElement) {
  if (!target?.isConnected) { fallback.focus({ preventScroll: true }); return; }
  if (!target.matches(":disabled")) { target.focus({ preventScroll: true }); return; }
  const observer = new MutationObserver(() => {
    if (target.isConnected && !target.matches(":disabled")) {
      clearTimeout(deadline);
      observer.disconnect();
      target.focus({ preventScroll: true });
    }
  });
  observer.observe(target, { attributes: true, attributeFilter: ["disabled"] });
  const deadline = setTimeout(() => {
    observer.disconnect(); fallback.focus({ preventScroll: true });
  }, 1000);
}

export function putButtonLast(container: Phaser.GameObjects.Container) {
  const button = nativeButtons.get(container);
  if (button) button.dataset.secondaryAction = "true";
}

/** Native focus targets follow the existing Canvas buttons without changing their art. */
export function attachButtonFocus(
  scene: Phaser.Scene, container: FocusObject,
  label: string, activate: () => void, pressed?: boolean,
) {
  if (typeof document === "undefined" || !["settings", "capture-quiz", "codigdex", "job-select", "path-map"].includes(scene.sys?.settings.key)) return;
  const canvas = scene.game?.canvas;
  const parent = canvas?.parentElement;
  if (!canvas || !parent) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "canvas-action";
  button.textContent = pressed === undefined ? label : label.replace(/^◆ /, "");
  if (pressed !== undefined) button.setAttribute("aria-pressed", String(pressed));
  nativeButtons.set(container, button);
  button.addEventListener("focus", () => container.emit("keyboardfocus"));
  let composing = false;
  button.addEventListener("compositionstart", () => { composing = true; });
  button.addEventListener("compositionend", () => { composing = false; });
  button.addEventListener("keydown", event => {
    event.stopPropagation();
    if (composing || event.isComposing || event.keyCode === 229 || event.repeat) {
      event.preventDefault(); return;
    }
    if (event.key === "Tab" && scene.sys.settings.key !== "capture-quiz") {
      event.preventDefault();
      const buttons = [...parent.querySelectorAll<HTMLButtonElement>(".canvas-action:not([hidden]):not(:disabled)")];
      buttons.sort((a, b) => parseFloat(a.style.top) - parseFloat(b.style.top) || parseFloat(a.style.left) - parseFloat(b.style.left));
      const index = buttons.indexOf(button);
      const next = index + (event.shiftKey ? -1 : 1);
      if (next >= 0 && next < buttons.length) {
        buttons[next].focus();
      } else if (scene.sys.settings.key === "settings" || hasFocusScope(scene)) {
        buttons[(next + buttons.length) % buttons.length]?.focus();
      } else {
        const menu = parent.closest(".game-shell")?.querySelector<HTMLButtonElement>(".game-menu-toggle");
        (menu ?? parent).focus({ preventScroll: true });
      }
    }
    if (event.key === "Escape" && !event.isComposing && !event.repeat) {
      event.preventDefault();
      if (!closeFocusScope(scene)) scene.events.emit("keyboard-close");
    }
  });
  button.addEventListener("keyup", event => {
    event.stopPropagation();
    if (composing || event.isComposing || event.keyCode === 229) event.preventDefault();
  });
  button.addEventListener("click", () => { if (scene.sys.isActive() && !button.hidden && !button.disabled) activate(); });
  parent.append(button);
  const position = () => {
    const bounds = container.getBounds();
    const view = gameViewport(canvas.clientWidth, canvas.clientHeight);
    button.style.left = `${canvas.offsetLeft + view.x + bounds.x * view.zoom}px`;
    button.style.top = `${canvas.offsetTop + view.y + bounds.y * view.zoom}px`;
    button.style.width = `${bounds.width * view.zoom}px`;
    button.style.height = `${bounds.height * view.zoom}px`;
    button.hidden = !scene.sys.isActive() || !focusObjectVisible(scene, container);
    if (button.hidden && document.activeElement === button) parent.focus({ preventScroll: true });
  };
  const focusGame = () => { if (document.activeElement === button) parent.focus({ preventScroll: true }); };
  const cleanup = () => {
    focusGame(); button.remove();
    nativeButtons.delete(container);
    scene.events.off("postupdate", position);
    scene.events.off("shutdown", cleanup);
    container.off("destroy", cleanup);
    scene.events.off("pause", pause);
    scene.events.off("resume", position);
  };
  const pause = () => { button.hidden = true; };
  container.once("destroy", cleanup);
  scene.events.once("shutdown", cleanup);
  scene.events.on("postupdate", position);
  scene.events.on("pause", pause);
  scene.events.on("resume", position);
  position();
}

export function focusFirstSceneButton(scene: Phaser.Scene, preferred?: Phaser.GameObjects.Container) {
  if (typeof document === "undefined" || !scene.game?.canvas?.parentElement) return;
  // create() runs before the scene is active and before parent transforms settle.
  const focus = () => {
    scene.events.off("shutdown", cancel);
    const parent = scene.game?.canvas?.parentElement;
    const buttons = [...(parent?.querySelectorAll<HTMLButtonElement>(".canvas-action:not([hidden])") ?? [])];
    buttons.sort((a, b) => Number(!!a.dataset.secondaryAction) - Number(!!b.dataset.secondaryAction) ||
      parseFloat(a.style.top) - parseFloat(b.style.top) || parseFloat(a.style.left) - parseFloat(b.style.left));
    for (const button of buttons) parent?.append(button);
    (preferred ? nativeButtons.get(preferred) : buttons[0])?.focus({ preventScroll: true });
  };
  const cancel = () => scene.events.off("postupdate", focus);
  scene.events.once("postupdate", focus);
  scene.events.once("shutdown", cancel);
}
