# Monorepo architecture

[한국어](../kor/MONOREPO_ARCHITECTURE.md) · **English**

Codigdex uses independently owned packages inside one repository. This is a
modular monolith, not a set of networked microservices: web and mobile need the
same deterministic game rules and content, while their rendering and device
integration differ.

```text
codigdex/
├─ web/                       Next.js + Phaser web application
├─ mobile/                    Expo (SDK 57) + React Native application
└─ packages/
   ├─ game-account/           shared account state and provider list
   ├─ game-assets/            art files + generated asset-key manifest
   ├─ game-core/              rules, domain types, save schema/migrations
   ├─ game-content/           monsters, chapters, careers, surprise-request rules
   ├─ game-i18n/              translated UI message catalogs
   └─ quiz-content/           bilingual quiz packs, loaded on demand
```

## Dependency direction

```text
web ────────┐
mobile ─────┼──> game-account ──> game-content, game-core
            ├──> quiz-content ──> game-content, game-core
            ├──> game-content ──> game-core
            ├──> game-i18n ─────> game-core
            ├───────────────────> game-core
            └───────────────────> game-assets
```

- `game-core` must stay platform-neutral and must not import another workspace.
- `game-content` may import only `game-core`.
- `game-i18n` may import only locale contracts from `game-core`.
- `quiz-content` may import only `game-core` and `game-content`.
- `game-account` may import only `game-core` and `game-content`, plus React.
- `game-assets` must not import another workspace.
- Inside `game-content`, secondary-career terrain data is one file per career
  under `domain/secondaryTerrain/` (`platform-engineer`, `fullstack-engineer`,
  `ml-developer`, `mlops-engineer`, `analytics-engineer`).
  `domain/secondaryTerrainGeometry.ts` aggregates them and keeps the public API,
  so importers are unchanged.

## Assets

Art lives in `packages/game-assets/files/` and is referenced by an **asset
key**, the path relative to that folder (for example
`monsters/ch01.git/sprout-lv1.png`). Shared packages store asset keys only —
never `/assets/...` URLs or bundler imports — so each client can decide how to
serve them. `check:boundaries` rejects URL-style asset paths in shared
packages.

- **web** runs `web/scripts/assets/sync-assets.mjs` before `dev` and `build`, which
  mirrors the files into the git-ignored `web/public/assets/`, and resolves
  keys with `assetUrl()` from `web/lib/assets.ts`.
- **mobile** runs `mobile/scripts/assets/generate-asset-map.mjs`, which reads the key
  list from `packages/game-assets/src/manifest.generated.ts`, filters it to the
  art the native game draws, and emits a static `require()` per key into the
  committed `mobile/src/assets.generated.ts` — Metro cannot resolve dynamic
  `require()` calls. `mobile/src/assets.ts`
  resolves a key through that map with `mobileAssetSource()`. Every mobile
  script that feeds the bundler — `start`, `android`, `ios`,
  `export:android`, `export:ios` — regenerates the map first, and the mobile
  `typecheck` runs the generator with `--check`, which fails while the committed
  map is stale.
- After adding, renaming, or removing art, run
  `npm run generate --workspace @codigdex/game-assets`; `typecheck` fails while
  the manifest is stale.
- Apps own rendering, navigation, input, audio, analytics, and persistence
  adapters. Shared packages must not import Phaser, React, Next.js, Expo,
  `window`, `document`, or a concrete device storage API.
- Prefer a new package only when code has a stable public contract and at least
  two consumers. Keep feature-specific UI inside its app.

## Quiz content pipeline

Quiz questions are authored as readable TypeScript and shipped as generated,
git-ignored artifacts. Only the authored side is reviewed or committed.

- **Authored source:** one directory per topic under
  `packages/quiz-content/src/sources/progression/topics/<id>/index.ts`, registered
  in `AUTHORED_TOPIC_LOADERS` (`sources/progression/sourceRegistry.ts`). There are
  84 authored topics, covering every open-source tool, all five `master-*` paths,
  and most primary and secondary families.
- **Maintained sources outside the registry.** Seven of the 91 measured topic
  series do not come from the generated registry, and each has its own
  hand-maintained source:

  | Series | Source |
  | --- | --- |
  | Tutorial, Git, Linux | `packs/tutorial.ts`, `packs/git.ts`, `packs/linux.ts`, over the per-stage pools in `sources/git/` and `sources/linux/` |
  | React, Network (primary careers) | `packs/career.ts` over `sources/career/` |
  | `platform-release-ferry` (Release Harbor) | `sources/progression/releaseHarbor.ts`; `loadProgressionLesson()` rotates its choices per level |
  | `platform-signal-owl` (Signal Lighthouse) | `sources/progression/signalLighthouse/` |

  `loader.ts` routes a stage to a progression topic when one exists and otherwise
  to the per-chapter pack; `progression/index.ts` special-cases the two platform
  keys before reaching `TOPIC_LOADERS`.
- **Master milestones are authored, not fallbacks.** `sources/master.ts` keeps the
  three required design criteria per milestone (75 across the 25 milestones) and
  appends the authored `master-*` progression lesson's ten supporting questions,
  for the 13 questions per milestone in the manifest.
- **Generated delivery:** `npm run generate:quizzes`
  (`scripts/content/generate-quiz-packs.mts`) validates every authored topic with
  `scripts/content/topic-validation.mts`, then writes the deflated payloads and the
  loader registries:

  | Output | Consumer |
  | --- | --- |
  | `sources/progression/packed/<id>.ts` | bundler import of the packed string |
  | `sources/progression/packed/<id>.quiz` | native asset for `require()` |
  | `sources/progression/registry.ts` | default topic loaders |
  | `sources/progression/registry.native.ts` | Metro selects this sibling so packed strings are never embedded in Hermes; it defers to `configureNativeQuizDelivery()` in `nativeDelivery.ts` |
  | `mobile/src/generated/quizAssets.ts` | static `require()` per `.quiz` asset |

  All five paths are git-ignored, so a fresh clone has none of them until a
  generate runs. `postinstall`, `pretest`, and `pretypecheck` each run
  `generate:quizzes`, so `npm ci`, `npm test`, and `npm run typecheck` regenerate
  first. The generator also fails on a packed file whose topic is no longer
  registered.
- **Staleness gate:** `npm run check:quizzes` runs the same generator with
  `--check`. It writes nothing and fails on the first output that differs from what
  the authored topics produce.
- **Progression audit:** `npm run qa:quiz`
  (`scripts/qa/quiz-progression-audit.mts` → `web/lib/learning/progressionAudit.ts`)
  prints a JSON report of bilingual exact prompt repeats, metadata coverage, and
  lexical near-copy candidates. Those are screening metrics, not proof of
  difficulty or of learning.
- **Dependency audit:** `npm run check:dependencies` is
  `npm audit --audit-level=high`.
- **In CI** (`.github/workflows/ci.yml`), the groups run in parallel: `checks`
  (audits, types, lint, unit tests, web build), `mobile-bundles`, `e2e` (the
  Playwright suite split into five shards), and `feature-journeys`. The required
  check is `test`, which passes only when every group succeeded and names the
  groups that did not.
- **CI artifacts:** `checks` writes `qa:quiz` output to
  `qa-results/quiz-progression-audit.json` and uploads it as
  `quiz-progression-audit`. Each shard uploads `e2e-results-<n>` (screenshots, and
  Playwright traces of retried tests), and `feature-journeys` uploads
  `feature-qa-results`. All use `if: always()`.

## Mobile implementation

`mobile/` is an Expo SDK 57 application (React Native 0.86, React 19) that
consumes the workspace packages directly. Entry point is `App.tsx`, which
renders `NativeGame` — a native game built from plain React Native views plus a
[React Native Skia](https://shopify.github.io/react-native-skia/) canvas that
draws the shared wallpapers. See `mobile/README.md` for the full walkthrough.

- **Navigation** is an in-memory route state machine in
  `mobile/src/game/NativeGame.tsx`, typed by `MobileRoute` in
  `mobile/src/game/navigation/navigation.ts`. It is not file-based routing.
  `NativeGame.tsx` stays the router entry point at the root of
  `mobile/src/game/`, and the screens and their helpers are grouped by
  responsibility beneath it: `navigation/` (the route union and route rules
  only), `battle/` (battle flow, result, and the `BattleContext`/`BattleResult`
  types that navigation imports), `career/`, `world/`, `dex/`, `learning/`
  (native quiz delivery and the lesson hook), `openSource/` (surprise-request
  encounter and notes), `home/`, `settings/`, and `shared/` for the common style
  primitives. Progression gates are imported straight from
  `@codigdex/game-content/domain/gameProgress` rather than re-exported by the
  mobile tree. Only `shared/styles.ts` and `dex/styles.ts` (shared by the dex
  list and monster detail) are separate style modules; other screens keep a
  private `StyleSheet.create`. Tests sit with the code they exercise — feature
  tests inside each folder, the progression integration test at
  `mobile/src/state/progression.test.ts` next to `SaveProvider`. The QA screen
  stays in `mobile/src/qa/`.
- **Phaser is not reused.** Mobile screens are plain React Native components;
  there is no WebView or Phaser dependency in the workspace. Web scene
  classes stay in `web/`. Behavior that must match both clients belongs in
  `game-core` or `game-content`, not in a ported scene.
- **Shared packages in use:** `game-core` for the save schema, migrations,
  locale contracts, and battle rules; `game-content` for chapters, careers,
  progression gates, the surprise-request session, and QA starting states;
  `quiz-content` for `loadQuizPack()` in the battle screen; `game-i18n` for UI
  messages; `game-account` for account state; `game-assets` for art through the
  generated `require()` map.
- **Persistence** is `@react-native-async-storage/async-storage` bound to the
  shared `SaveStorage` contract in `mobile/src/storage/`. `load()` reads
  `codigdex:save:v3`, then `:v2`, then `:v1`; `parseSave()` from `game-core`
  migrates v1 and v2 payloads to `StoredGameStateV3`, and a migrated result is
  written back to the v3 key. Corrupt values fall through to the next key. A
  storage read failure is not treated as an empty save: the app offers a retry
  and rejects local updates until loading finishes. Writes target only the v3 key
  and run in order, and a failed write shows a retry prompt.
- **Surprise-request history** is stored per adventure and device under
  `codigdex:source-events:v1:<first tutorial capture time>`, separate from the
  save, with the same read-retry and queued, retryable write behavior. Captured
  tool cards are ordinary save-v3 captures.
- **QA data is isolated.** QA requires `__DEV__` and `EXPO_PUBLIC_QA=1`, so release
  bundles never enable it. Manual QA uses the `qa-sprint04:` key namespace and
  automated QA uses `qa-home-e2e:`, for both saves and request history.
- **Native projects are committed.** `android/` and `ios/` are checked-in source
  trees; only build output, Pods, and local IDE state are git-ignored. `app.json`
  uses `"orientation": "default"`, so both platforms rotate. iOS uses the UIScene
  lifecycle through `EXExpoAppSceneDelegate`, and
  `mobile/scripts/checks/check-native.mjs` statically checks these settings.
- **Typography** is the Galmuri14 pixel font (`mobile/src/ui/theme.ts`), loaded by
  `mobile/src/ui/PixelFontGate.tsx` with `expo-font` before the game renders.
- **Release state:** no EAS, APK/IPA, or store release has been made. Native
  simulator acceptance is recorded in
  `qa/home/native-simulator-acceptance.json` (see [Native QA](#native-qa)).

## Commands

Run commands from the repository root:

```bash
npm ci
npm run check:boundaries
npm run typecheck
npm run lint
npm test
npm run build:web
```

`typecheck` and `test` fan out across every workspace, mobile included. To work
on mobile alone:

```bash
npm run typecheck --workspace @codigdex/mobile   # asset-map --check, then tsc --noEmit
npm test --workspace @codigdex/mobile            # vitest run
npm run generate:assets --workspace @codigdex/mobile
npm run export:android --workspace @codigdex/mobile
npm run export:ios --workspace @codigdex/mobile
```

This project is configured for a native dev/build workflow — `expo run` and
`expo start --dev-client`. Build and install a native dev build first, then start
Metro against it:

```bash
npm run android --workspace @codigdex/mobile   # build, install, and launch on Android
npm run ios --workspace @codigdex/mobile       # build, install, and launch on iOS

npm run start --workspace @codigdex/mobile     # expo start --dev-client
```

`start`, `android`, and `ios` all regenerate the asset map before Expo starts,
so a separate `generate:assets` run is no longer needed after changing art.

### Native QA

After `npm ci`, boot a device and start a QA build. Android needs an Android
emulator, and iOS needs an Xcode simulator on macOS:

```bash
npm run mobile:qa:android
npm run mobile:qa:ios
npm run qa:home -- --platform android --feature all   # automated flows; requires Maestro CLI 2.11+
```

The October acceptance used 17 manual QA starting states and 28 automated native
scenarios. The current source has 23 starting states and 35 flows; the additions
still need simulator/device acceptance. Acceptance on commit `ddc1e73`, finished on
2026-10-29 KST:

| Platform | Device | Initial full run | Outcome |
| --- | --- | --- | --- |
| Android | Pixel_8 · API 36 | 28/28 passed | All 28 scenarios accepted |
| iOS | iPhone 18 Pro · iOS 27.0 | 27/28 passed, 1 failed | All 28 accepted after the Analytics promotion path passed a full retest with centered taps |

No gameplay code changed for the retest. The run predates the progression guards
in `7a332d2`. Physical-device IME and accessibility acceptance, real DB, OAuth, and
cloud round trips, and any EAS or store release remain deferred. COD-258 and
COD-259 are postponed until the environment is designed.

`export:android` and `export:ios` are the bundler-level checks for mobile. Each
regenerates the asset map and then runs `expo export` for one platform, into its
own sibling directory under `.tmp-expo-export/`:

| Script | Command it runs | Output |
| --- | --- | --- |
| `export:android` | `expo export --platform android --output-dir .tmp-expo-export/android` | `_expo/static/js/android/entry-*.hbc` |
| `export:ios` | `expo export --platform ios --output-dir .tmp-expo-export/ios` | `_expo/static/js/ios/entry-*.hbc` |

Each produces a full Metro bundle plus Hermes bytecode for its platform and
catches what `typecheck` and Vitest never exercise — an unresolved `require()`,
a shared-package import Metro cannot follow, a platform-conditional import only
one platform takes. `expo export` bundles JavaScript and the assets it
references — including the 84 packed `.quiz` topics — but produces no APK or IPA:
no native build happens, so both run with no Android SDK installed and
`export:ios` needs no macOS host, Xcode, or CocoaPods. That bounds what a green
run proves — the JS and asset graph resolves and Hermes accepts the bytecode for
that platform, and nothing more. It
says nothing about native module linking, manifest/entitlement or permission
configuration, app startup, or on-device layout, and it does **not** replace a
native development build (`expo run:android`, `expo run:ios`) or a run on an
emulator, simulator, or real device.

Because the two output directories are siblings, the scripts are independent and
can run in either order without clobbering each other. Expo CLI replaces its own
output directory at the start of every run, so no manual pre-clean is needed;
the generated bundles remain there afterward and `.tmp-expo-export/` is
git-ignored in full. `.github/workflows/ci.yml` runs `npm run build:mobile` —
`mobile/scripts/checks/check-native.mjs`, **both** exports sequentially, then the
`mobile/scripts/checks/check-bundle.mjs` size budgets — in its own `mobile-bundles` job. Both exports share that job, so the
iOS run reuses the Metro transform cache the Android run warmed.

Vercel should use `web` as its Root Directory. Because the web application
imports workspace packages outside that directory, keep **Include source files
outside of the Root Directory in the Build Step** enabled. The default
`npm run build` command is sufficient because the web package's `prebuild`
script synchronizes `@codigdex/game-assets` first.

## Regional workshops and final projects

`promotionWorkshops.ts` owns 25 bilingual worked examples and references.
`secondaryExploration.ts` defines five atlases and 25 regional evolution families.
Capturing each of the first four forms settles one practice record, saving 100
checkpoints across the five careers. Each of the 125 secondary stages now draws
from its own authored pool — 1,243 bilingual questions in that scope, ten per
stage except the Release Harbor family's 8/8/8/9/10 ladder (43); no stage reuses
the previous stage's pool wholesale. `masterChapters.ts` adds
five final projects with five milestones each; `quiz-content/sources/master.ts`
keeps the three required design criteria per milestone (75 in total) and appends
the authored `master-*` lesson's ten supporting questions, for 13 per milestone
and 325 in the tertiary scope. The
shared draw and battle reducer always include and require all design criteria.

Save v3 adds optional `progress.projects` entries (`id`, `completedAt`). Missing
records are recovered from early evolution captures after an interrupted write;
otherwise missing entries mean unfinished practice. Existing captures remain. Schema,
parser, creation, merge, Web registry snapshots and native queued writes preserve
the field, including unknown IDs. `gameProgress.ts` derives eligibility and
settles final projects; explicit confirmation equips tier 3. The source now has
451 monster entries, 23 manual QA starting states and 35 generated native flows
(`qa/home/cases.json`).
The October acceptance above remains a historical result for the older build. On
the web this expansion is already released: the content shipped at `6a257c5d` and
the current release is `b6bc3b2`. On native, Cycle 15 passed 15 selected iOS
simulator scenarios; acceptance of the full current suite, physical devices, and
any native store or EAS distribution is separate and still outstanding.

OSS encounter history optionally pins `stageId` when accepted. One request captures
one form and returns to the original career; its next meeting offers the next
uncaptured form. `monsters/open-source/<family>/<tool>/` owns all five forms,
including byte-identical relocated final art. Native wallpaper keys map to
640×360 derivatives; the bundle checker measures the files actually imported.
`scripts/assets/art/generate-dex-art-archive.mts` emits the 451-entry archive and
canonical hash audit.

`web-smoke.yml` supports production and same-repository PR Preview deployment
events. Tests and scripts for deployment events come from the default branch.
Protected Preview access uses an authorized `VERCEL_AUTOMATION_BYPASS_SECRET`
repository secret, the official Vercel automation header and a browser cookie.
URLs must be exact project origins; external redirects are rejected and
authenticated traces are disabled. Without a valid credential, protected Preview
checks fail with a setup diagnostic. Live authenticated Preview verification is
still required; see [Vercel's automation access documentation](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation).
