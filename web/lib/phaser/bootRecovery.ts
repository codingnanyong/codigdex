import type Phaser from "phaser";

export const BOOT_TIMEOUT_MS = 30_000;
export const BOOT_ERROR_EVENT = "codigdex-boot-error";

/** Check the required title image before Phaser can substitute its missing texture. */
export function loadBootImage(url: string, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const finish = (error?: Error) => {
      image.onload = null;
      image.onerror = null;
      signal.removeEventListener("abort", abort);
      if (error) {
        image.src = "";
        reject(error);
      } else resolve();
    };
    const abort = () => finish(new Error("Boot cancelled"));
    image.onload = () => finish();
    image.onerror = () => finish(new Error("Required title image unavailable"));
    signal.addEventListener("abort", abort, { once: true });
    if (signal.aborted) abort();
    else image.src = url;
  });
}

/** Phaser destroys on its next frame. Never start another engine before that completes. */
export function destroyBootGame(game: Phaser.Game): Promise<boolean> {
  return new Promise(resolve => {
    const complete = () => {
      clearTimeout(timer);
      resolve(true);
    };
    const timer = setTimeout(() => {
      game.events.off("destroy", complete);
      // A partial boot or suspended frame loop may be unable to destroy safely.
      // The caller must offer a page reload instead of constructing another engine.
      resolve(false);
    }, 1500);
    game.events.once("destroy", complete);
    try { game.destroy(true); }
    catch {
      clearTimeout(timer);
      game.events.off("destroy", complete);
      resolve(false);
    }
  });
}
