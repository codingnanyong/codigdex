import { expect, it, vi } from "vitest";

const lifecycle = vi.hoisted(() => ({ create: vi.fn(), preload: vi.fn() }));
vi.mock("@/lib/phaser/scenes/IntroScene", () => ({
  IntroScene: class {
    create() { lifecycle.create(); }
    preload() { lifecycle.preload(); }
  },
}));

import { startupScene } from "@/lib/phaser/startupScene";

it("routes asynchronous initial scene failures to recovery", () => {
  const failed = vi.fn(() => true);
  const Scene = startupScene(failed);
  const error = new Error("scene initialization failed");
  lifecycle.create.mockImplementationOnce(() => { throw error; });
  expect(() => new Scene().create()).not.toThrow();
  expect(failed).toHaveBeenCalledWith(error);
});

it("preserves normal runtime errors once startup recovery no longer handles them", () => {
  const Scene = startupScene(() => false);
  const error = new Error("later runtime failure");
  lifecycle.preload.mockImplementationOnce(() => { throw error; });
  expect(() => new Scene().preload()).toThrow(error);
});
