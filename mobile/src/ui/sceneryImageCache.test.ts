import { expect, it, vi } from "vitest";
import { createSceneryImageCache } from "./sceneryImageCache";

const image = (id: number) => ({ id, width: () => 2, height: () => 2 });

it("shares a decode across concurrent canvases and returns it immediately on revisits", async () => {
  const decode = vi.fn(async (id: number) => image(id));
  const cache = createSceneryImageCache(decode);
  const first = cache.load(1);
  expect(cache.load(1)).toBe(first);
  const loaded = await first;
  expect(cache.peek(1)).toBe(loaded);
  expect(await cache.load(1)).toBe(loaded);
  expect(decode).toHaveBeenCalledOnce();
});

it("evicts the least recently used scenery within the decoded byte budget", async () => {
  const cache = createSceneryImageCache(async id => image(id), 32);
  const mountedImage = await cache.load(1);
  await cache.load(2); await cache.load(1); await cache.load(3);
  expect(cache.peek(2)).toBeNull();
  expect(cache.peek(1)).toBe(mountedImage);
  expect(cache.peek(3)?.id).toBe(3);
  // Eviction drops only the cache reference, never invalidates a live canvas.
  await cache.load(4);
  expect(cache.peek(1)).toBeNull();
  expect(mountedImage?.width()).toBe(2);
});

it("retries failed decodes and does not retain images larger than the budget", async () => {
  const decode = vi.fn<(id: number) => Promise<ReturnType<typeof image> | null>>();
  decode.mockRejectedValueOnce(new Error("temporary asset failure")).mockResolvedValueOnce(null).mockResolvedValue(image(1));
  const cache = createSceneryImageCache(decode, 8);
  await expect(cache.load(1)).rejects.toThrow("temporary asset failure");
  expect(await cache.load(1)).toBeNull();
  expect((await cache.load(1))?.id).toBe(1);
  expect(cache.peek(1)).toBeNull();
  expect(decode).toHaveBeenCalledTimes(3);
});
