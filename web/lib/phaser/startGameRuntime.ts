import type Phaser from "phaser";
import { WALLPAPERS } from "@codigdex/game-assets/visuals";
import { assetUrl } from "../assets";
import { fitGameScene, gameViewport } from "./gameViewport";
import { trackSceneImageURLs } from "./sceneBackdrop";
import { gameControlsFor, type GameControls } from "./gameControls";
import { withSettingsMenu } from "./settings/menuControls";
import { whenPixelFontReady } from "./pixelFont";
import { devicePixelsPerGamePixel, imageRenderingFor } from "./displayScale";
import { MusicPlayer } from "../musicPlayer";
import { musicRegionForView } from "@codigdex/game-content/domain/regionMusic";
import { installRuntimeDiagnostics } from "../qa/runtimeDiagnostics";
import { BOOT_ERROR_EVENT, BOOT_TIMEOUT_MS, destroyBootGame, loadBootImage } from "./bootRecovery";
import { detectLocale, type Locale } from "@codigdex/game-core/i18n/locale";
import { readBootSave } from "../save/bootSave";
import { createRuntimeQueue } from "./runtimeQueue";
import { acquireSaveWriter, type SaveWriter } from "../save/tabOwnership";
import { assertSaveUnchanged, markSaveConflict } from "../save/saveConflict";
import { SAVE_KEYS } from "../save/bootSave";
import { gameStorage, getActiveSlot, slotKey, slotLaunchLocale } from "../save/saveSlots";

const reserveRuntime = createRuntimeQueue();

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
  onSaveBlocked(reason: "busy" | "unavailable"): void;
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
  let reloadOnly = false;
  let player: MusicPlayer | undefined;
  let writer: SaveWriter | undefined;
  const turn = reserveRuntime();
  const controller = new AbortController();
  const deadline = setTimeout(() => fail(new Error("Game startup timed out")), BOOT_TIMEOUT_MS);
  let observer: ResizeObserver | undefined;
  const stopTracking: (() => void)[] = [];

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
    try { setLocale(readBootSave(gameStorage()).save?.ui.locale ?? slotLaunchLocale() ?? detectLocale(navigator.languages)); }
    catch { setLocale(detectLocale(navigator.languages)); }
    const previousClean = await turn.previous;
    if (cancelled) return;
    if (!previousClean) {
      reloadOnly = true;
      throw new Error("A previous engine could not be safely destroyed");
    }
    writer = await acquireSaveWriter(controller.signal);
    if (cancelled) { writer.release(); return; }
    if (writer.status !== "owned") {
      clearTimeout(deadline);
      callbacks.onSaveBlocked(writer.status);
      return;
    }
    const attemptPlayer = new MusicPlayer();
    player = attemptPlayer;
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
    const checkStorage = (event: Event) => {
      if (event instanceof StorageEvent && event.key !== null &&
        !SAVE_KEYS.some(key => slotKey(getActiveSlot(), key) === event.key)) return;
      try { assertSaveUnchanged(game.registry, gameStorage()); }
      catch { /* The conflict event opens the explicit reload flow. Read errors keep the save retry flow. */ }
    };
    const suspendWriter = () => { markSaveConflict(game.registry); writer?.release(); };
    window.addEventListener("storage", checkStorage);
    window.addEventListener("focus", checkStorage);
    window.addEventListener("pagehide", suspendWriter);
    stopTracking.push(() => {
      window.removeEventListener("storage", checkStorage);
      window.removeEventListener("focus", checkStorage);
      window.removeEventListener("pagehide", suspendWriter);
    });
    if (qaEnabled) stopTracking.push(installRuntimeDiagnostics(game, PhaserLib.Display.Canvas.CanvasPool));
    setMusic(attemptPlayer);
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
      const nextControls = withSettingsMenu(scene, gameControlsFor(scene));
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
        attemptPlayer.setRegion(typeof stageRegion === "string" ? stageRegion : musicRegionForView(current, artwork));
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
    let resourcesClean = true;
    const cleanup = [
      () => player?.dispose(),
      () => observer?.disconnect(),
      ...stopTracking,
      () => window.removeEventListener("resize", syncRendering),
    ];
    cleanup.forEach(stop => {
      try { stop(); }
      catch { resourcesClean = false; }
    });
    disposal = (ownedGame ? destroyBootGame(ownedGame) : Promise.resolve(true)).then(gameClean => {
      // A scene that threw before registering shutdown may have appended DOM.
      // No later engine can use this container until this turn has been released.
      if (ownedGame && gameClean) container.replaceChildren();
      // Release only after Phaser teardown: an old engine must not outlive its lock.
      const clean = gameClean && resourcesClean;
      if (clean) { writer?.release(); controller.abort(); }
      turn.release(clean);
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
      void dispose().then(clean => { if (mounted) onFailed(reloadOnly || !clean); });
    });
    return true;
  }

  void boot().catch(fail);
  window.addEventListener("resize", syncRendering);
  return () => { mounted = false; void dispose(); };
}
