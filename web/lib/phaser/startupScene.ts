import { IntroScene } from "./scenes/IntroScene";

/** Scene lifecycle callbacks run outside the constructor's promise boundary. */
export function startupScene(onFailure?: (error: unknown) => boolean): typeof IntroScene {
  if (!onFailure) return IntroScene;
  return class RecoverableIntroScene extends IntroScene {
    preload() {
      try { super.preload(); }
      catch (error) { if (!onFailure(error)) throw error; }
    }

    create() {
      try { super.create(); }
      catch (error) { if (!onFailure(error)) throw error; }
    }
  };
}
