[한국어](../kor/WEB_LEARNING.md) · **English**

# Web Learning and QA Guide

This guide covers the learning features and the desktop Canvas QA baseline in the Next.js + Phaser Web MVP. For game rules, see [GAME_DESIGN.md](GAME_DESIGN.md). For branch, issue and PR flow, see [GIT_WORKFLOW.md](GIT_WORKFLOW.md).

> **Scope:** This guide describes the learning features and desktop Canvas QA baseline introduced in PR [#198](https://github.com/codingnanyong/codigdex/pull/198). It explains intended behavior and how to verify it. It is not operational acceptance: neither this guide nor local QA results show that the work is merged, deployed or release-ready. For release readiness, rely on the current CI results and deployment evidence for the revision in question.

## Learning features

### Home progress summary

- For a returning save, a summary appears beneath the existing continue action. It shows the selected career(s), region capture progress, the current checkpoint or stage, and the next goal the player can act on. A fresh save keeps the existing start action and mandatory onboarding, and shows no persisted-progress summary.
- All of these values come from the existing save and progression contract. There is no second progress store.
- The summary handles these cases: a fresh save, a finished common path that still needs a career choice, pending source requests, checkpoints that are invalid, locked or deleted, and bookmarks left over from retired standalone expeditions.
- All existing unlock, promotion and onboarding gates still apply. The UI supports Korean and English, uses native buttons, and works with keyboard focus.

### Mistake review

- The toolbar has a **REVIEW MISTAKES** action. It opens a dialog only when the player chooses to open it.
- For each battle mistake, the game records the stable stage and question IDs, the content version and the canonical content signature. Repeat mistakes on the same question update one record: its most recent time and its wrong-answer count. The game keeps the latest 50 records. Players can delete one record or clear all of them after confirming.
- Each record shows the question, the answer and the explanation. Players can retry multiple-choice and short-answer questions. If an explanation is missing, the dialog says so. Short answers are checked with the same normalization the game uses now.
- If a question's content has changed, the player must choose to switch to the latest version. If a question has been removed, that record can't be reviewed, but no other records are deleted.
- Finishing a review is tracked separately. It never grants captures, promotions, projects or rewards, and it doesn't change official battle stats. Free-text answers are not saved.
- Review data is stored only in this browser, separate from save v3. It survives a new game and a page reload. It is not synced to the cloud.
- **Storage failures:**
  - If a write fails (for example, the storage quota is full), the dialog shows a session-only warning. Review changes stay in the current session, and the player can retry saving.
  - Stored review data that is unreadable, corrupt or uses a newer schema is preserved as-is until the player explicitly clears it. The dialog explains that the data can't be read and that the original data won't be overwritten. While that data is protected, new mistakes and review changes are kept only in session memory and are not written to storage, so they don't survive a reload.

### Optional pilot feedback (Release Harbor only)

- A feedback button appears on the Release Harbor result and learning screens, but only after all five Release Harbor forms are captured. The form never opens by itself, and players can always skip or close it.
- The form has two radio questions, in Korean and English:
  - difficulty: Easy / About right / Hard
  - explanation clarity: Clear / Partly clear / Hard to understand
- Answers are saved in their own local record: schema and content version, region, and the chosen options. Players can come back to edit it, delete it after confirming, or download it as a local JSON file.
- There are no free-text or personal fields. Nothing is sent over the network or combined on a server. Local responses are not evidence of learning effects across players.
- If saving fails, official game progress doesn't change and isn't blocked. If an existing record is unknown or corrupt, the player must delete it before saving a new one.
- This is not a survey system for the whole game. It covers Release Harbor only.

### React pilot content

- Lv1 `state-sprout` and Lv2 `prop-pair` each still have their ten stable questions, 20 in total.
- Nine prompts were reworded for clarity. All 20 questions have explanations in Korean and English, based on the official React docs and React 19 examples.
- IDs, descriptors, counts, difficulty, required flags, tags, and the pass and capture contracts did not change. Later levels were not rewritten.

### Out of scope

This work adds no new accounts, database, cloud sync, adaptive spaced repetition, ranking, feedback dashboard or mobile features. The shared React content was checked for compatibility with the mobile host and bundle. It has not been tested or accepted on native devices.

## QA

### Standard checks

The runtime is Node 22.x and npm 10.9.2, as set in `.nvmrc` and `package.json`. Run these from the repository root:

```bash
npm ci
npm run check:agents
npm run typecheck
npm run lint
npm test
npm run qa:check
npm run build:web
npm run test:e2e   # Chromium only
```

`npm run qa:check` validates the generated QA cases and runs the Canvas-summary negative tests. It does not run the timing matrix.

### Canvas baseline (opt-in)

- **Browsers:** Chrome runs through Playwright's `chrome` channel, so Google Chrome must already be installed. If it isn't, install it separately. Firefox runs on Playwright's bundled build. Install it with `npx playwright install firefox`.
- **Run:** Use `npm run qa:canvas` from the repository root. The command always starts its own local QA server at `127.0.0.1:3002`, with QA diagnostics turned on, and never reuses a server that is already running. Each run uses isolated automated browser contexts, so no player progress is overwritten.
- **Test matrix:** Chrome and Firefox × 1440×900 and 1920×1080 × Korean and English, for 8 combinations. Each combination runs one warm-up round and then ten measured map → battle → home → map → dex loops. Each scene sample waits 350 ms to settle, then records 60 raw foreground `requestAnimationFrame` intervals.
- **What the baseline checks:** named and dynamic textures, base caches, scene, game and input listeners, canvas pool counters, the real answer controls, and composited HUD and dex pixels. Official progress must not change during the run.
- **Output:** Results go to `qa-results/canvas-baseline/`, which is git-ignored. Each combination gets a `raw.json` and screenshots from round 0 and the final round. The run also writes a Playwright report and a `summary.json`. Plan constants live in `scripts/canvas-baseline-plan.mjs`. The summarizer reports missing or corrupt runner reports clearly. If the matrix is incomplete or failed, the result is reported as failed. It is never accepted as a passing subset.
- **CI scope:** The default `web/playwright.config.ts` E2E and CI runs leave out the baseline on purpose. Passing CI does not mean the full timing matrix ran.

### Limits of the measurements

- Everything runs on one host against a headless development QA server, and garbage collection is not forced.
- `requestAnimationFrame` timing includes the browser's own scheduling, so it does not isolate renderer cost.
- `performance.memory` exists only in Chromium and is approximate. In Firefox, heap values are reported as `null`, never as zero or as a pass.
- Stable texture, cache and listener counts do not prove that the browser is free of every kind of memory leak. The review dialog's DOM can also grow as its 50-record history fills up.
- The baseline doesn't switch or optimize the renderer and doesn't guarantee 60 fps in general.
- Timing results apply only to the source revision they were measured on. Rerun `npm run qa:canvas` against the exact source revision being evaluated; historical measurements do not validate later code.

### Safety rules

- `CODIGDEX_WEB_QA` is an opt-in flag set on the server. Leave it unset for normal deployments, and never turn it on in production.
- Source art lives in `packages/game-assets/files/`. `web/public/assets/` is a generated, git-ignored mirror. Never edit it directly. The existing QA of the 100 source sprites made no changes to game art.
