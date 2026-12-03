import type Phaser from "phaser";

/** Read-only, on-demand counters for the explicitly enabled local QA host. */
export function installRuntimeDiagnostics(game: Phaser.Game, pool: { total(): number; free(): number }) {
  const snapshot = () => {
    const textureKeys = game.textures.getTextureKeys().sort();
    // Verified against Phaser 4.2.1: Text owns UUID textures; tintImage owns
    // scene-generation keys. Recheck these heuristics when upgrading Phaser.
    // Their identities change on every restart, so compare their counts instead.
    const dynamic = (key: string) => /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(key) || key.startsWith("scene-tint-");
    const listeners = (emitter: Phaser.Events.EventEmitter) =>
      emitter.eventNames().reduce<number>((total, event) => total + emitter.listenerCount(event), 0);
    game.canvas.dataset.qaSnapshot = JSON.stringify({
      renderer: game.config.renderType,
      textureKeys,
      stableTextureKeys: textureKeys.filter(key => !dynamic(key)),
      dynamicTextures: textureKeys.filter(dynamic).length,
      caches: Object.fromEntries(["binary", "bitmapFont", "json", "text", "audio", "tilemap", "xml"]
        .map(key => [key, game.cache[key as "json"].getKeys().length])),
      canvasPool: { used: pool.total(), free: pool.free() },
      gameListeners: listeners(game.events),
      scenes: game.scene.scenes.map(scene => ({
        key: scene.sys.settings.key,
        active: scene.sys.isActive(),
        paused: scene.sys.isPaused(),
        objects: scene.children.length,
        sceneListeners: listeners(scene.events),
        loaderListeners: listeners(scene.load),
        inputListeners: listeners(scene.input),
        keyboardListeners: scene.input.keyboard ? listeners(scene.input.keyboard) : 0,
      })),
    });
  };
  game.canvas.addEventListener("codigdex-qa-snapshot", snapshot);
  return () => {
    game.canvas.removeEventListener("codigdex-qa-snapshot", snapshot);
    delete game.canvas.dataset.qaSnapshot;
  };
}
