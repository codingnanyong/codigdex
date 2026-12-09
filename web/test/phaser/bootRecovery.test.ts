import { EventEmitter } from "node:events";
import type Phaser from "phaser";
import { afterEach, expect, it, vi } from "vitest";
import { destroyBootGame, loadBootImage } from "@/lib/phaser/bootRecovery";

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

it("requires Phaser destruction acknowledgement before allowing another engine", async () => {
  const events = new EventEmitter();
  const destroy = vi.fn();
  const pending = destroyBootGame({ events, destroy } as unknown as Phaser.Game);
  const done = vi.fn();
  void pending.then(done);
  await Promise.resolve();
  expect(destroy).toHaveBeenCalledExactlyOnceWith(true);
  expect(done).not.toHaveBeenCalled();
  events.emit("destroy");
  await expect(pending).resolves.toBe(true);
});

it("requires a reload when a partial engine cannot acknowledge destruction", async () => {
  vi.useFakeTimers();
  const events = new EventEmitter();
  const pending = destroyBootGame({ events, destroy: vi.fn() } as unknown as Phaser.Game);
  await vi.advanceTimersByTimeAsync(1500);
  await expect(pending).resolves.toBe(false);
  expect(events.listenerCount("destroy")).toBe(0);
});

it("handles a throwing partial engine without permitting another instance", async () => {
  const events = new EventEmitter();
  await expect(destroyBootGame({ events, destroy: () => { throw Error("partial boot"); } } as unknown as Phaser.Game)).resolves.toBe(false);
  expect(events.listenerCount("destroy")).toBe(0);
});

class TestImage {
  static last: TestImage;
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  src = "";
  constructor() { TestImage.last = this; }
}

it("does not permit engine creation after the required image fails", async () => {
  vi.stubGlobal("Image", TestImage);
  const pending = loadBootImage("/title.png", new AbortController().signal);
  TestImage.last.onerror?.();
  await expect(pending).rejects.toThrow("Required title image");
  expect(TestImage.last.src).toBe("");
  expect(TestImage.last.onload).toBeNull();
});

it("cancels an in-flight image and removes its callbacks on navigation or timeout", async () => {
  vi.stubGlobal("Image", TestImage);
  const controller = new AbortController();
  const pending = loadBootImage("/title.png", controller.signal);
  controller.abort();
  await expect(pending).rejects.toThrow("cancelled");
  expect(TestImage.last.onload).toBeNull();
  expect(TestImage.last.onerror).toBeNull();
});
