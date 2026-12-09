import type Phaser from "phaser";
import { WALLPAPERS } from "@codigdex/game-assets/visuals";
import { assetUrl } from "../assets";
import { fitGameScene, gameViewport } from "./gameViewport";
import { trackSceneImageURLs } from "./sceneBackdrop";
import { gameControlsFor, type GameControls } from "./gameControls";
import { whenPixelFontReady } from "./pixelFont";
import { devicePixelsPerGamePixel, imageRenderingFor } from "./displayScale";
import { MusicPlayer } from "../musicPlayer";
import { musicRegionForView } from "@codigdex/game-content/domain/regionMusic";
import { installRuntimeDiagnostics } from "../qa/runtimeDiagnostics";
import { BOOT_ERROR_EVENT, BOOT_TIMEOUT_MS, destroyBootGame, loadBootImage } from "./bootRecovery";
import { detectLocale, type Locale } from "@codigdex/game-core/i18n/locale";
import { readBootSave } from "../save/bootSave";

interface RuntimeCallbacks {
  setLocale(locale: Locale): void;
  setMusic(player: MusicPlayer): void;
  setHudCompact(compact: boolean): void;
  setAccountOpen(open: boolean): void;
  setControls(controls: GameControls): void;
  setBackdrop(source: string): void;
  setBootState(state: "ready"): void;
  setRuntime(game: Phaser.Game): void;
  setFullscreenAvailable(available: boolean): void;
  setActiveScene(scene: string): void;
  onFailed(reloadOnly: boolean): void;
}

/** One attempt owns all engines, audio, observers and listeners until teardown. */
export function startGameRuntime(
  container: HTMLDivElement,
  shell: HTMLDivElement,
  qaEnabled: boolean,
  callbacks: RuntimeCallbacks,
): () => void {
  const { setLocale, setMusic, setHudCompact, setAccountOpen, setControls, setBackdrop,
    setBootState, setRuntime, setFullscreenAvailable, setActiveScene, onFailed } = callbacks;
  let cancelled = false;
  let mounted = true;
  let ready = false;
  let failing = false;
  let ownedGame: Phaser.Game | null = null;
  let disposal: Promise<boolean> | undefined;
  const controller = new AbortController();
  const deadline = setTimeout(() => fail(new Error("Game startup timed out")), BOOT_TIMEOUT_MS);
  let observer: ResizeObserver | undefined;
  const stopTracking: (() => void)[] = [];
  const player = new MusicPlayer();

  // Phaser's FIT mode sizes the canvas box to the container; pick the
  // interpolation that stays even at whatever scale that works out to.
  const syncRendering = () => {
    const canvas = ownedGame?.canvas;
    if (!canvas) return;
    const scale = devicePixelsPerGamePixel(
      canvas.getBoundingClientRect().width,
      window.devicePixelRatio,
      canvas.width
    );
    canvas.style.imageRendering = imageRenderingFor(scale);
  };

  async function boot() {
    try { setLocale(readBootSave(localStorage).save?.ui.locale ?? detectLocale(navigator.languages)); }
    catch { setLocale(detectLocale(navigator.languages)); }
    await loadBootImage(assetUrl(WALLPAPERS.field), controller.signal);
    if (cancelled) return;
    const [{ default: PhaserLib }, { createGameConfig }] = await Promise.all([
      import("phaser"),
      import("@/lib/phaser/config"),
    ]);
    await new Promise<void>((resolve) => whenPixelFontReady(resolve));
    if (cancelled || !container) return;
    const config = createGameConfig(container, fail);
    const preBoot = config.callbacks?.preBoot;
    config.callbacks = { ...config.callbacks, preBoot: game => {
      ownedGame = game;
      game.events.on(BOOT_ERROR_EVENT, fail);
      stopTracking.push(() => game.events.off(BOOT_ERROR_EVENT, fail));
      preBoot?.(game);
    } };
    const game = new PhaserLib.Game(config);
    ownedGame = game;
    if (qaEnabled) stopTracking.push(installRuntimeDiagnostics(game, PhaserLib.Display.Canvas.CanvasPool));
    setMusic(player);
    const textureSources = new Map<string, string>();
    let previousCompact = false;
    let previousScene = "";
    let previousRoot: unknown;
    let previousBackdrop = "";
    let previousControls: GameControls | undefined;
    const duringBoot = (callback: () => void) => () => {
      if (cancelled || failing) return;
      try { callback(); }
      catch (error) {
        if (ready) throw error;
        fail(error);
      }
    };
    game.events.on(PhaserLib.Core.Events.POST_STEP, duringBoot(() => {
      const scene = game.scene.getScenes(true).at(-1);
      const current = scene?.sys.settings.key ?? "";
      const compact = ["open-source-event", "career-workshop"].includes(current) || !!scene?.children.list.some(child => child.name === "game-dialog");
      if (compact !== previousCompact) { previousCompact = compact; setHudCompact(compact); if (compact) setAccountOpen(false); }
      const nextControls = gameControlsFor(scene);
      if (nextControls !== previousControls) { previousControls = nextControls; setControls(nextControls); }
      const root = scene?.children.list[0];
      if (scene && (root !== previousRoot || current !== previousScene)) {
        previousRoot = root;
        const painting = scene.children.list.find((child) => {
          const image = child as Phaser.GameObjects.Image;
          return image.visible && image.displayWidth >= 900 && image.displayHeight >= 500 && image.texture?.source?.[0];
        }) as Phaser.GameObjects.Image | undefined;
        // Phaser may revoke its decoded image's blob URL. Use the loader's
        // original asset URL so CSS can independently fill the viewport.
        const source = painting && textureSources.get(painting.texture.key);
        const artwork = source?.includes("/assets/") ? source.split("/assets/")[1].split(/[?#]/)[0] : source;
        const stageRegion: unknown = ["code-battle", "capture-quiz", "career-workshop"].includes(current) ? scene.data.get("musicRegion") : undefined;
        player.setRegion(typeof stageRegion === "string" ? stageRegion : musicRegionForView(current, artwork));
        if (source && source !== previousBackdrop) {
          previousBackdrop = source;
          setBackdrop(source);
        }
      }
      if (!current || current === previousScene) return;
      if (!previousScene) { ready = true; clearTimeout(deadline); setBootState("ready"); setRuntime(game); setFullscreenAvailable(Boolean(document.fullscreenEnabled)); }
      previousScene = current;
      setActiveScene(current);
    }));
    game.events.once(PhaserLib.Core.Events.READY, duringBoot(() => {
      if (cancelled || !container) return;
      for (const scene of game.scene.scenes) {
        stopTracking.push(trackSceneImageURLs(scene, textureSources, {
          fileLoad: PhaserLib.Loader.Events.FILE_LOAD,
          start: PhaserLib.Scenes.Events.START,
          destroy: PhaserLib.Scenes.Events.DESTROY,
        }));
      }
      for (const scene of game.scene.scenes) {
        const fit = () => fitGameScene(scene);
        scene.events.on(PhaserLib.Scenes.Events.START, fit);
        scene.events.on(PhaserLib.Scenes.Events.CREATE, fit);
        stopTracking.push(() => {
          scene.events.off(PhaserLib.Scenes.Events.START, fit);
          scene.events.off(PhaserLib.Scenes.Events.CREATE, fit);
        });
      }
      // Phaser also resizes after browser/fullscreen events, independently
      // of ResizeObserver. Refit after that path so cameras keep one frame.
      const fitScenes = () => {
        for (const scene of game.scene.getScenes(false)) fitGameScene(scene);
      };
      game.scale.on(PhaserLib.Scale.Events.RESIZE, fitScenes);
      stopTracking.push(() => game.scale.off(PhaserLib.Scale.Events.RESIZE, fitScenes));
      observer = new ResizeObserver(() => {
        const viewport = gameViewport(container.clientWidth, container.clientHeight);
        shell?.style.setProperty("--game-inset-x", `${viewport.x}px`);
        shell?.style.setProperty("--game-inset-y", `${viewport.y}px`);
        // Update the full renderbuffer, then refit each logical game camera.
        game.scale.setParentSize(container.clientWidth, container.clientHeight);
        fitScenes();
        syncRendering();
      });
      observer.observe(container);
      game.scale.refresh();
      syncRendering();
    }));
  }

  function dispose(): Promise<boolean> {
    if (disposal) return disposal;
    cancelled = true;
    clearTimeout(deadline);
    controller.abort();
    player.dispose();
    observer?.disconnect();
    stopTracking.forEach(stop => stop());
    window.removeEventListener("resize", syncRendering);
    const ownedNodes = Array.from(container.childNodes);
    disposal = (ownedGame ? destroyBootGame(ownedGame) : Promise.resolve(true)).then(clean => {
      // A scene that threw before registering shutdown may have appended DOM.
      if (clean) ownedNodes.forEach(node => node.parentNode === container && node.remove());
      return clean;
    });
    return disposal;
  }

  function fail(error: unknown): boolean {
    if (ready) return false;
    if (cancelled || failing) return true;
    failing = true;
    console.error("[PhaserGame] boot failed", error);
    // Leave any current loader/frame callback before destroying its scene.
    queueMicrotask(() => {
      if (cancelled) return;
      void dispose().then(clean => { if (mounted) onFailed(!clean); });
    });
    return true;
  }

  void boot().catch(fail);
  window.addEventListener("resize", syncRendering);
  return () => { mounted = false; void dispose(); };
}
