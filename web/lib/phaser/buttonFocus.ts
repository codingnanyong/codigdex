import type Phaser from "phaser";
import { gameViewport } from "./gameViewport";
import { closeFocusScope, focusObjectVisible, hasFocusScope } from "./focusScope";
import { focusTargetFor, orderedSceneFocusButtons, registerFocusTarget, type FocusObject } from "./focusTargets";

const NATIVE_FOCUS_SCENES = new Set(["settings", "capture-quiz", "codigdex", "job-select", "path-map"]);

export function setFocusButtonEnabled(object: FocusObject, enabled: boolean) {
  const button = focusTargetFor(object);
  if (button) button.disabled = !enabled;
}

export function focusSceneObject(scene: Phaser.Scene, object: FocusObject) {
  const focus = () => {
    scene.events.off("shutdown", cancel);
    focusTargetFor(object)?.focus({ preventScroll: true });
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
  const button = focusTargetFor(container);
  if (button) button.dataset.secondaryAction = "true";
}

/** Native focus targets follow the existing Canvas buttons without changing their art. */
export function attachButtonFocus(
  scene: Phaser.Scene, container: FocusObject,
  label: string, activate: () => void, pressed?: boolean,
) {
  if (typeof document === "undefined" || !NATIVE_FOCUS_SCENES.has(scene.sys?.settings.key)) return;
  const canvas = scene.game?.canvas;
  const parent = canvas?.parentElement;
  if (!canvas || !parent) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "canvas-action";
  button.textContent = pressed === undefined ? label : label.replace(/^◆ /, "");
  if (pressed !== undefined) button.setAttribute("aria-pressed", String(pressed));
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
      const buttons = orderedSceneFocusButtons(scene);
      const index = buttons.indexOf(button);
      const next = index + (event.shiftKey ? -1 : 1);
      const filters = scene.sys.settings.key === "codigdex" && !hasFocusScope(scene)
        ? parent.querySelector<HTMLElement>(".dex-filters:not([hidden])") : null;
      if (next < 0 && filters) {
        Array.from(filters.querySelectorAll<HTMLElement>("input, button, select")).at(-1)?.focus({ preventScroll: true });
        return;
      }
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
  button.addEventListener("click", () => { if (button.isConnected && scene.sys.isActive() && !button.hidden && !button.disabled) activate(); });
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
    unregister();
    scene.events.off("postupdate", position);
    scene.events.off("shutdown", cleanup);
    container.off("destroy", cleanup);
    scene.events.off("pause", pause);
    scene.events.off("resume", position);
  };
  const pause = () => { button.hidden = true; };
  const unregister = registerFocusTarget(scene, container, { button, update: position, dispose: cleanup });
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
    const buttons = orderedSceneFocusButtons(scene);
    for (const button of buttons) parent?.append(button);
    (preferred ? focusTargetFor(preferred) : buttons[0])?.focus({ preventScroll: true });
  };
  const cancel = () => scene.events.off("postupdate", focus);
  scene.events.once("postupdate", focus);
  scene.events.once("shutdown", cancel);
}
