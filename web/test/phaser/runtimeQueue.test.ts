import { expect, it, vi } from "vitest";
import { createRuntimeQueue } from "@/lib/phaser/runtimeQueue";

it("blocks a remounted engine until the previous engine acknowledges teardown", async () => {
  const reserve = createRuntimeQueue();
  const first = reserve();
  await expect(first.previous).resolves.toBe(true);
  const remount = reserve();
  const start = vi.fn();
  void remount.previous.then(start);
  await Promise.resolve();
  expect(start).not.toHaveBeenCalled();
  first.release(true);
  await expect(remount.previous).resolves.toBe(true);
});

it("keeps later mounts reload-only after an engine cannot be destroyed", async () => {
  const reserve = createRuntimeQueue();
  const first = reserve();
  first.release(false);
  const second = reserve();
  await expect(second.previous).resolves.toBe(false);
  second.release(true);
  await expect(reserve().previous).resolves.toBe(false);
});

it("does not unlock the current engine when a queued mount is cancelled", async () => {
  const reserve = createRuntimeQueue();
  const current = reserve();
  const cancelled = reserve();
  cancelled.release(true);
  const next = reserve();
  const start = vi.fn();
  void next.previous.then(start);
  await Promise.resolve();
  expect(start).not.toHaveBeenCalled();
  current.release(false);
  await expect(next.previous).resolves.toBe(false);
});
