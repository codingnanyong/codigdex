// @vitest-environment happy-dom
import { EventEmitter } from "node:events";
import type Phaser from "phaser";
import { afterEach, expect, it, vi } from "vitest";
import { attachButtonFocus, setFocusButtonEnabled } from "@/lib/phaser/buttonFocus";
import { focusCanvasGroup } from "@/lib/phaser/focusScope";
import { releaseSceneFocus } from "@/lib/phaser/focusTargets";

type TestObject = EventEmitter & {
  visible: boolean;
  parentContainer: TestObject | null;
  getBounds(): { x: number; y: number; width: number; height: number };
};

function object(y = 10): TestObject {
  return Object.assign(new EventEmitter(), {
    visible: true,
    parentContainer: null,
    getBounds: () => ({ x: 20, y, width: 100, height: 30 }),
  });
}

function fixture() {
  const parent = document.createElement("div");
  parent.tabIndex = 0;
  const canvas = document.createElement("canvas");
  Object.defineProperties(canvas, {
    clientWidth: { value: 960 },
    clientHeight: { value: 540 },
  });
  parent.append(canvas);
  document.body.append(parent);
  const events = new EventEmitter();
  const scene = {
    events,
    sys: { settings: { key: "codigdex" }, isActive: () => true },
    game: { canvas },
  } as unknown as Phaser.Scene;
  const add = (target: ReturnType<typeof object>, name: string, action = vi.fn()) => {
    attachButtonFocus(scene, target as unknown as Phaser.GameObjects.Rectangle, name, action);
    return parent.querySelector<HTMLButtonElement>(`button:last-child`)!;
  };
  return { parent, events, scene, add };
}

afterEach(() => document.body.replaceChildren());

it("tabs in visual order while excluding disabled and hidden-parent cards", () => {
  const { add, events, parent } = fixture();
  const firstObject = object(10), laterObject = object(80), hiddenObject = object(40);
  hiddenObject.parentContainer = object();
  hiddenObject.parentContainer.visible = false;
  const later = add(laterObject, "later");
  const first = add(firstObject, "first");
  const hidden = add(hiddenObject, "hidden");
  events.emit("postupdate");
  expect(hidden.hidden).toBe(true);
  first.focus();
  first.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true }));
  expect(document.activeElement).toBe(later);
  setFocusButtonEnabled(laterObject as unknown as Phaser.GameObjects.Rectangle, false);
  first.focus();
  first.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true }));
  expect(document.activeElement).toBe(parent);
});

it("isolates nested details, restores the opener and clears lifecycle listeners", () => {
  const { add, events, scene } = fixture();
  const rowObject = object();
  const row = add(rowObject, "row");
  row.focus();
  const baseline = events.listenerCount("shutdown");
  for (let count = 0; count < 4; count++) {
    const root = object();
    const closeObject = object();
    closeObject.parentContainer = root;
    const close = add(closeObject, "close");
    focusCanvasGroup(scene, root as unknown as Phaser.GameObjects.Container, () => root.emit("destroy"));
    events.emit("postupdate");
    expect(row.hidden).toBe(true);
    expect(document.activeElement).toBe(close);
    close.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    closeObject.emit("destroy");
    events.emit("postupdate");
    expect(document.activeElement).toBe(row);
    expect(row.hidden).toBe(false);
    expect(events.listenerCount("shutdown")).toBe(baseline);
  }
  rowObject.emit("destroy");
  expect(events.listenerCount("postupdate")).toBe(0);
  expect(events.listenerCount("shutdown")).toBe(0);
});

it("blocks composition and repeats and never activates a disabled card", () => {
  const { add, events } = fixture();
  const target = object();
  const activate = vi.fn();
  const button = add(target, "card", activate);
  events.emit("postupdate");
  for (const options of [{ isComposing: true }, { repeat: true }, { keyCode: 229 }]) {
    const event = new KeyboardEvent("keydown", { key: "Enter", cancelable: true, ...options });
    button.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  }
  setFocusButtonEnabled(target as unknown as Phaser.GameObjects.Rectangle, false);
  button.click();
  expect(activate).not.toHaveBeenCalled();
  setFocusButtonEnabled(target as unknown as Phaser.GameObjects.Rectangle, true);
  button.click();
  expect(activate).toHaveBeenCalledOnce();
});

it("does not schedule stale focus restoration during scene shutdown", () => {
  const { scene, events } = fixture();
  const root = object();
  focusCanvasGroup(scene, root as unknown as Phaser.GameObjects.Container, vi.fn());
  vi.spyOn(scene.sys, "isActive").mockReturnValue(false);
  events.once("shutdown", () => root.emit("destroy"));
  events.emit("shutdown");
  expect(events.listenerCount("postupdate")).toBe(0);
  expect(events.listenerCount("shutdown")).toBe(0);
});

it("retires old controls before a queued restart and focuses the replacement", () => {
  const { scene, add, events, parent } = fixture();
  const activate = vi.fn();
  const old = add(object(), "old language", activate);
  old.focus();
  releaseSceneFocus(scene);
  expect(parent.querySelectorAll(".canvas-action")).toHaveLength(0);
  expect(events.listenerCount("postupdate")).toBe(0);
  expect(events.listenerCount("shutdown")).toBe(0);
  old.click();
  expect(activate).not.toHaveBeenCalled();
  const replacement = add(object(), "new language");
  events.emit("postupdate");
  replacement.focus();
  expect(document.activeElement).toBe(replacement);
});

it("focuses new modal children even before their first position update", () => {
  const { scene, add, events } = fixture();
  const row = add(object(), "covered row");
  row.focus();
  const root = object();
  focusCanvasGroup(scene, root as unknown as Phaser.GameObjects.Container, vi.fn());
  const closeObject = object();
  const close = add(closeObject, "modal close");
  // Constructing a container attaches children after their buttons exist.
  expect(close.hidden).toBe(true);
  closeObject.parentContainer = root;
  events.emit("postupdate");
  expect(document.activeElement).toBe(close);
  expect(row.hidden).toBe(true);
});

it("keeps Tab navigation within the owning scene on a shared canvas", () => {
  const { scene, add, events, parent } = fixture();
  const first = add(object(), "first scene");
  const other = { ...scene, events: new EventEmitter() } as unknown as Phaser.Scene;
  attachButtonFocus(other, object(80) as unknown as Phaser.GameObjects.Rectangle, "other scene", vi.fn());
  events.emit("postupdate");
  first.focus();
  first.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true }));
  expect(document.activeElement).toBe(parent);
  releaseSceneFocus(other);
  releaseSceneFocus(scene);
});
