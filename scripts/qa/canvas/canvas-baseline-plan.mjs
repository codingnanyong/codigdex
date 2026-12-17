// Shared by the runner config, browser measurement and report summarizer.
export const BASELINE_BROWSERS = /** @type {const} */ (["chrome", "firefox"]);
export const BASELINE_VIEWPORTS = [{ width: 1440, height: 900 }, { width: 1920, height: 1080 }];
export const BASELINE_LOCALES = /** @type {const} */ (["ko", "en"]);
export const BASELINE_SCREENS = /** @type {const} */ (["map", "battle", "dex"]);
export const BASELINE_WARMUP_ROUNDS = 1;
export const BASELINE_MEASURED_ROUNDS = 10;
export const BASELINE_SAMPLE_COUNT = BASELINE_WARMUP_ROUNDS + BASELINE_MEASURED_ROUNDS;
export const BASELINE_FRAMES_PER_SAMPLE = 60;
export const BASELINE_STABILIZE_MS = 350;
export const baselineSpecTitle = (viewport, locale) => `Canvas cadence and caches ${viewport.width}x${viewport.height} (${locale})`;
export const baselineMatrix = () => BASELINE_BROWSERS.flatMap(browser => BASELINE_VIEWPORTS.flatMap(viewport => BASELINE_LOCALES.map(locale => ({
  id: `${browser}-${viewport.width}x${viewport.height}-${locale}`, browser, viewport, locale, title: baselineSpecTitle(viewport, locale),
}))));
