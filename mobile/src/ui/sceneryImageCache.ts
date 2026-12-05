interface SceneryImage { width(): number; height(): number }

/** Cache decoded scenery, not every sprite. Mounted canvases retain their own image references. */
export function createSceneryImageCache<T extends SceneryImage>(load: (source: number) => Promise<T | null>, maxBytes = 24 * 1024 * 1024) {
  const images = new Map<number, { image: T; bytes: number }>();
  const pending = new Map<number, Promise<T | null>>();
  let bytes = 0;
  return {
    peek(source: number): T | null { return images.get(source)?.image ?? null; },
    load(source: number): Promise<T | null> {
      const cached = images.get(source);
      if (cached) {
        images.delete(source); images.set(source, cached);
        return Promise.resolve(cached.image);
      }
      const loading = pending.get(source);
      if (loading) return loading;
      const request = Promise.resolve().then(() => load(source)).then(image => {
        if (!image) return null;
        const size = image.width() * image.height() * 4;
        if (size <= maxBytes) {
          images.set(source, { image, bytes: size }); bytes += size;
          while (bytes > maxBytes) {
            const oldest = images.entries().next().value!;
            images.delete(oldest[0]); bytes -= oldest[1].bytes;
          }
        }
        return image;
      }).finally(() => pending.delete(source));
      pending.set(source, request);
      return request;
    },
  };
}
