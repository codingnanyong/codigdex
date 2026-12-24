[한국어](../kor/WEB_LEARNING.md) · **English**

# Web Learning and QA Guide

This guide covers the introduction, help and battle departure, learning features, loginless save backup and save protection, game startup recovery, one-writer-tab save protection, keyboard controls, and the desktop Canvas QA baseline in the Next.js + Phaser Web MVP. For game rules, see [GAME_DESIGN.md](GAME_DESIGN.md). For branch, issue and PR flow, see [GIT_WORKFLOW.md](GIT_WORKFLOW.md).

## Released baseline

**Current release:** `main` at `b6bc3b2` (`b6bc3b2866757a612da807db582fa035d1203d55`), merged on December 19, 2026 at 00:04 (KST). The live site is [codigdex.vercel.app](https://codigdex.vercel.app).

The quiz progression content itself was **already deployed before this release**: the broad content release PR [#247](https://github.com/codingnanyong/codigdex/pull/247) landed as `41eb87f7`, and the evidence follow-up release PR [#250](https://github.com/codingnanyong/codigdex/pull/250) landed as `6a257c5d`, which is the content source the audit measured. Feature PR [#251](https://github.com/codingnanyong/codigdex/pull/251) and release PR [#252](https://github.com/codingnanyong/codigdex/pull/252) are the follow-on security and QA pass (COD-590, COD-591, COD-592, COD-593): dependency hardening, the progression audit itself, the acceptance spec, and the aligned iOS Pod lock, across seven files. PR #251 did not author the content rewrite.

Recorded verification evidence:

| Evidence | Target | Result |
| --- | --- | --- |
| [Feature CI](https://github.com/codingnanyong/codigdex/actions/runs/50312866781) | Feature branch | Succeeded: 1,099 unit, 288 web E2E and 11 feature QA; agent, script, quiz, type and lint checks; both native bundles; web build |
| [Release CI](https://github.com/codingnanyong/codigdex/actions/runs/50317485973) | `develop` before PR [#252](https://github.com/codingnanyong/codigdex/pull/252) | Succeeded, same check set |
| Dependency audit (`check:dependencies`) | Pre-hardening source → release source | 28 advisories total (17 moderate, 7 high, 4 critical) → 0. `--audit-level=high` is the failure threshold for the command, not a filter on the count |
| [Vercel deployment](https://vercel.com/codingnanyongs-projects/codigdex/8FBJYo3gcq9y6Yct7yC6kJRmi67T) | Current production deployment | Succeeded |
| [Production smoke](https://github.com/codingnanyong/codigdex/actions/runs/50322420285) | `main` at `b6bc3b2` | Succeeded (automated) |
| Selected browser acceptance | Korean and English × Chromium and Firefox | 98 passed, with 0 failed, skipped or flaky |
| Production acceptance | Live site | 12 passed, with 0 failed, skipped or flaky |

- The browser and production runs above are **selected** suites, not the full matrix, and the case counts come from the specs each run matched. Their raw reports are local, git-ignored artifacts: they are not committed and can't be downloaded from the repository. The release evidence summary likewise lives only in a local, git-ignored `qa-results/` file; cite the public CI, PR and deployment links above instead.
- The audited tree for the release is `25f8dda0f9fbb457da0c548abe1b4d6d40864814`. The narrative is in [SPRINT_15_CLOSEOUT_2026-12-19.md](SPRINT_15_CLOSEOUT_2026-12-19.md), and the committed quiz audit record is [`qa/home/quiz-progression-release-handoff.json`](../../qa/home/quiz-progression-release-handoff.json).

**Not yet accepted or released:**

- Acceptance in iOS Safari and Android Chrome on real phones (COD-534), and preparation for the Black Mango listing (requirements and submission material, COD-584), are in the backlog. Listing submission and approval are outside the completed MVP scope.
- A larger reading mode (COD-544), navigation improvements (COD-545), review improvements (COD-546), dex filters (COD-547), in-battle resume (COD-549) and follow-up feedback export work (COD-533) are later backlog items and are not in this MVP.
- This release is not a native app release or an account or cloud feature release.

> **Earlier release record — Web MVP (Cycle 15):** feature PR [#230](https://github.com/codingnanyong/codigdex/pull/230) and release PR [#231](https://github.com/codingnanyong/codigdex/pull/231) released the Web MVP (COD-582) to `main` at `cc1ba18` (`cc1ba188256e3ea9ae07b8c1fabd006d895d8fa7`) on December 16, 2026 (KST). It includes the introduction page, support and sharing information (COD-583), help (COD-548), safe battle departure (COD-543), keyboard card browsing (COD-514) and acceptance (COD-537). [Feature CI](https://github.com/codingnanyong/codigdex/actions/runs/49808161123) on `29f35b7` succeeded (874 web unit, 172 mobile, 188 browser and 11 feature QA), [release CI](https://github.com/codingnanyong/codigdex/actions/runs/49812417408) on `develop` at `5b4a690` succeeded, the [Vercel deployment](https://vercel.com/codingnanyongs-projects/codigdex/FLdqsPF9wGP96ovuxvJbQaSmMKGo) succeeded, [deployment smoke](https://github.com/codingnanyong/codigdex/actions/runs/49813133502) passed 3/3, and [production acceptance](https://github.com/codingnanyong/codigdex/pull/231) at 22:55–23:01 KST passed Chromium 82 + Firefox 82 = 164/164 with 0 failed, skipped, flaky or retried. Neither CI run was made directly on the `main` commit, but `29f35b7`, `5b4a690` and `cc1ba18` share the Git tree `ef4b450d490cc7d83c847f2e2de20f08f6f4becd`. That acceptance covered help, the introduction, battle departure and card controls, along with the earlier save protection, backups, real multiple tabs and startup recovery.
>
> **Earlier release record — save conflict protection (Cycle 15):** feature PR [#227](https://github.com/codingnanyong/codigdex/pull/227) and release PR [#228](https://github.com/codingnanyong/codigdex/pull/228) released save conflict protection (COD-530) and keyboard controls for settings and capture results (COD-512) to `main` at `f0360a7` on December 16, 2026. The [release CI](https://github.com/codingnanyong/codigdex/actions/runs/49692871791) succeeded (870 web, 172 mobile, 173 E2E, 11 feature QA), and production acceptance at the time passed Chromium 67 + Firefox 67 = 134/134 (COD-536).
>
> **Earlier release record — Cycle 14 and startup recovery:** `main` at `a23f5d1`, accepted on December 9, 2026. It contains:
>
> - PR [#198](https://github.com/codingnanyong/codigdex/pull/198) (learning features and the Canvas baseline) and PR [#200](https://github.com/codingnanyong/codigdex/pull/200) (COD-497, React Lv1–2 content).
> - The Cycle 14 (Dec 7–13, 2026) work: PR [#212](https://github.com/codingnanyong/codigdex/pull/212) (COD-510, React Lv3–5 content), PR [#214](https://github.com/codingnanyong/codigdex/pull/214) (COD-511, save backup), PR [#216](https://github.com/codingnanyong/codigdex/pull/216) (COD-529, protected boot and recovery) and PR #219 (protection for a failed rollback retry), released through PR #217 at `8906465`. COD-513 integrates the weekly QA for these PRs.
> - **COD-531 (startup recovery):** PR #221 into `develop`, then release PR #222 to `main`.
> - **COD-541:** a test-only correction to the production fault injection in `web/e2e/game.boot-recovery.spec.ts`, with no runtime change. PR #224 into `develop`, then PR #225 to `main` at `a23f5d1`.
>
> `qa-results/cod531/final-release-handoff.json` is the historical release evidence for those revisions only.

These results are records for the stated times and revisions. Judge any later revision by its own CI results and deployment evidence, and keep source, review, CI and production evidence separate.

## Getting started and help

### Introduction page (COD-583)

- The [Korean introduction](https://codigdex.vercel.app/about?lang=ko) and [English introduction](https://codigdex.vercel.app/about?lang=en) explain how to play, where progress is saved, the supported environment and how to get support. **About (new tab)** in the game menu opens the same page.
- The introduction doesn't start the game engine or change saved progress. **Play on the web** opens the game in the language chosen on the introduction. If a language setting is already saved, that setting wins.
- Report bugs through [GitHub Issues](https://github.com/codingnanyong/codigdex/issues). Include your browser, language, the affected screen and steps to reproduce, and leave out personal information and save files.

### How to play (COD-548)

- **How to play** in the game menu shows controls suited to battles, the dex, capture results, or other exploration screens. It also covers the capture and review rules and how saving works.
- The game is paused while help is open. Closing it with **Close** or Escape returns to the same screen; in a battle, the question, typed answer and hints are kept.

### Development notes

> **Implemented locally, not deployed (2026-12-24):** the reader described here passed local unit and browser checks. It is not part of the released baseline above.

- **In the game:** open **Settings** → **Weekly development notes**. The notes open in a dialog that pauses the game; closing it returns to Settings with progress unchanged.
- **Direct link:** `/dev-notes?lang=ko` or `/dev-notes?lang=en` opens the archive page.
- The newest week comes first and starts expanded.

**Adding a weekly note (maintainers).** Notes are Markdown files written by hand. Nothing writes or publishes them automatically.

1. Create the same file name in both languages, using that week's Monday: `docs/kor/dev-notes/YYYY-MM-DD.md` and `docs/eng/dev-notes/YYYY-MM-DD.md`.
2. Start each file with this frontmatter. All five fields are required strings; keep the dates in quotes and identical in both languages.

   ```yaml
   ---
   status: published
   weekStart: "2026-12-21"
   publishedAt: "2026-12-24"
   title: "Short title"
   summary: "One or two sentences for the list."
   ---
   ```

   `weekStart` must be a Monday and match the file name. `publishedAt` is the date the note may first appear, and can't be earlier than `weekStart`.
3. Write two to four short sections for players, with the same facts in both languages. Say clearly when a feature isn't available yet, and leave out internal identifiers and credentials.
4. Use `status: draft` while writing. Only `published` notes appear; drafts and notes with a future `publishedAt` stay hidden.
5. Open the archive page in both languages. A note with invalid frontmatter or a missing translation is left out of that language without an error.

**Dates use the UTC calendar day.** A note with today's UTC date can appear, which means from 09:00 KST on that date. `publishedAt` has no time of day and isn't a precise scheduler: the file must already be deployed, and an API response can be cached for up to 5 minutes.

Notes are written in Markdown. Raw HTML and images are not displayed.

`status: published` only makes a note ready to display. It reaches the public site when the change is reviewed, merged and deployed through the normal flow.

### Safe battle departure (COD-543)

Pressing **HOME** during a battle opens a confirmation instead of leaving right away. Focus starts on **Keep playing**.

- **Keep playing / Escape:** returns to the battle. The current question, typed answer, hints and any feedback already shown stay as they were.
- **End battle and go home:** this battle's question progress, typed answer and hints are lost. Previously saved captures remain, and leaving does not award a new capture or reward. Even if the final answer passed the battle, leaving before moving on to the result screen does not capture the monster.
- **Limits:** the confirmation applies only to the game's **HOME** button. Reloading or closing the tab doesn't ask, and the unfinished battle doesn't resume. The automated tests check this behavior in the tutorial battle.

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

### React content (Lv1–5)

- React Lv1–5 now has 50 logical bilingual questions, each with a Korean and English explanation:
  - Lv1 `state-sprout` and Lv2 `prop-pair` (PR #200, COD-497): the existing 20 questions. Nine prompts were reworded for clarity.
  - Lv3 `component-weaver` (state), Lv4 `hook-conductor` (Hooks) and Lv5 `component-architect` (keys and optimization) (PR #212, COD-510): 30 newly audited questions.
- The Lv3–5 audit is a semantic check of each question against the official react.dev guidance, applied to the repository's React 19.2.3 runtime. Points it clarifies:
  - **Direct assignment:** the prompt states whether a variable is declared with `let` or `const`. Assigning to a `let` changes only the local binding and does not request a React update. Reassigning a `const` throws, so the declaration decides the answer.
  - **Effects:** an empty dependency array avoids re-running setup on ordinary re-renders. It does not mean setup runs once for the component's lifetime: development Strict Mode runs setup → cleanup → setup, and a real remount runs setup again. Effects run after commit, not necessarily after paint.
  - **Hook rules:** the top-level rule is stated for `useState` and `useEffect`. The separate `use` API, which allows conditional and loop calls, is outside that rule.
  - **Keys and memo:** keys must be stable and unique among siblings, not app-wide, and belong on the element returned directly by `map`. Index keys can attach state to a position instead of an item. `memo` and `useMemo` are optimizations, not guarantees; a memoized child still renders when its own state or consumed context changes. Measure (for example, with Profiler) before optimizing. These explanations assume no React Compiler.
- Stage and question IDs, descriptors, tags, difficulty, required flags, per-stage counts, and the grading and capture contracts did not change.
- Because the content signatures changed, existing mistake-review entries for edited questions resolve as **changed**. The player chooses whether to switch to the latest version, as described under [Mistake review](#mistake-review).

### Out of scope

This work adds no new accounts, database, cloud sync, adaptive spaced repetition, ranking, feedback dashboard or mobile features. The shared React content was checked for compatibility with the mobile host and bundle. It has not been tested or accepted on native devices.

## Game save backup and protection

### Loginless JSON backup (PR #214, COD-511)

The **BACK UP / RESTORE GAME** dialog lets a player keep a save v3 file without an account.

- **What is included:** game progress, captures, careers, projects and settings (job selections, onboarding flag, locale and checkpoint).
- **What is excluded:** mistake reviews, pilot feedback, music preferences, and account or token information. These stay in their own stores, and a restore does not change them.
- **File format:** a versioned envelope `{ format: "codigdex-save-backup", formatVersion: 1, exportedAt, save }`. Files larger than 2 MB are rejected.
- **Strict validation:** the file must be valid JSON in that envelope, with a supported format version and save version 3. Entries need well-formed IDs and timestamps, and duplicate capture, career or project IDs are rejected. Job IDs must exist in today's content. If the current runtime would silently repair or normalize the save, the file is rejected rather than restored inexactly. Validation never drops broken entries the way boot-time parsing may. Only game fields are copied; any extra or account fields in the file are discarded.
- **Export** writes the snapshot already stored in this browser. It is not the in-memory game state, so progress that has not been stored yet is not included. If there is no successfully stored save, export reports that instead.
- **Preview and cancel never write.** Choosing a file shows a summary (career, region and stage, capture and career counts). Canceling clears the preview and leaves storage and the live game unchanged.
- **Replacement is explicit and gated.** Restoring requires the player to confirm replacement. It only works while signed out, with account state ready, and when the home (intro) scene is the only scene that is active or paused. The open dialog pauses the intro scene, and a paused intro still allows restoring. The restore replaces the current save; it does not merge. If storage or live state changed since the preview, the restore stops and asks the player to select the file again.
- **Commit order:**
  1. Write to browser storage first.
  2. Then apply the save to the live game and restart the home scene.
  3. If applying fails, restore both the previous stored bytes and the previous live state.
  4. If that compensation also fails, the save is marked protected (see below), and the dialog offers a recovery file of the previous game before the player reloads.

  In that case, the original stored bytes are retained in the protected unavailable state. **Check storage again** does not discard them just because storage now holds a valid replacement. The protection clears only when every original stored byte matches again, or when the player explicitly confirms a backup restore or reset that archives the retained originals (or confirms having downloaded and kept them). The previous-game recovery download stays available after a refused retry. A retry after an ordinary temporary read failure still works as described below.

### Protected boot and explicit recovery (PR #216, COD-529)

At boot, the game reads every save slot and inspects them in priority order: the current v3 slot, then the previous v2 slot, then the legacy v1 slot. The **first occupied slot** decides the status:

| Status | Meaning |
| --- | --- |
| absent | No save slots exist. A fresh game starts. |
| healthy | The current v3 slot is occupied and valid. Lower-priority old slots don't affect this, even if one of them is damaged. |
| migrated | The v3 slot is empty and the first occupied old slot is valid. It is loaded and written as v3; the old slot stays intact. |
| damaged | The first occupied slot can't be read completely, or loading it would silently drop records. |
| unsupported | The first occupied slot uses an unknown save version. |
| unavailable | Browser storage can't be read. |

The last three are **protected** states:

- The original slot bytes are never overwritten by defaults, settings changes or gameplay. New changes in the session are kept in memory only and are not saved until the player resolves the protection.
- If a lower-priority slot is still valid, it may be loaded as a **read-only fallback** so the player can see it. The save stays protected: the fallback is not written back automatically and does not clear the protection.
- Account sync cannot replace the local save while it is protected.
- A **Check storage again** action re-reads storage, for example after a temporary read failure, and then announces the resulting save and locale so the rest of the UI updates.
- Supported legacy job aliases in a fallback are normalized before the fallback preview. The archive still keeps the original bytes unchanged.

**Download original records** saves a diagnostic and safekeeping file (`format: "codigdex-save-recovery"`) that keeps the raw bytes of every slot, damaged text included. It is **not** a game backup and can't be imported through the restore flow. To recover, choose a valid backup file, preview the fallback, or reset.

**Archiving before replacement:**

- Restoring a backup, restoring the fallback, or an explicit reset first archives the original slots in browser storage. If archiving or the save write fails, nothing is replaced.
- Identical originals reuse their existing archive. The browser keeps at most 3 archives, and archives are never deleted silently.
- When the archive limit is reached, the player can download the original records, then tick a checkbox confirming they downloaded and kept the file. Only then is replacement allowed without an extra browser archive. The checkbox stays disabled until the download is requested, and clicking download does not tick it.

**Reset to a new game** requires a second confirmation. It replaces game progress with an empty save and removes the old v1/v2 slots; mistake reviews and feedback are kept. If a write, a deletion or the live apply fails, the previous bytes and live state are restored. If that restoration fails too, the save stays protected. An ordinary new game on a healthy save likewise keeps existing progress when storage fails, and starts only after a successful write.

### One writer tab and stale-tab protection (COD-530, Cycle 15)

- **One writer per origin.** Before the title image or Phaser loads, the game requests the exclusive Web Locks lock `codigdex:local-save-writer`. The tab that gets it is the only one that writes saves, and keeps the lock until its engine is confirmed destroyed.
- **A second tab stays closed.** It shows "Another tab is playing" and creates no game canvas. To continue there, the player closes the writer tab and then explicitly loads the latest save. There is no automatic takeover or merging.
- **No lock API, no writes.** If `navigator.locks` is missing or the request fails, the game shows "Safe saving is unavailable in this browser", does not start, and changes no save records.
- **Foreign change freezes the game.** The game remembers the exact bytes of every save slot it last read or wrote. It compares them before writing, on a `storage` event for a save key, and when the window regains focus. If they changed outside this tab, nothing is written and play pauses behind a modal that Escape doesn't close. **Load latest save** reloads the page; progress this tab could not save is discarded. If this tab still holds protected original records, the player must first download the original-records file and confirm keeping it before reload is enabled.
- **Back/forward cache.** On `pagehide`, the tab releases the lock and marks itself stale. If the browser restores it from the back/forward cache, the same modal requires an explicit reload.
- **Unchanged:** the save v3 format and the backup file format.
- **Limit:** older app versions and other same-origin clients that don't request the lock are not serialized. The byte check catches many of their writes, but not every race.

### Not covered

- COD-530 doesn't add tab takeover, merging or cloud sync, and can't serialize clients that ignore the writer lock.
- Keyboard button support applies only to specific screens (see [Keyboard controls](#keyboard-controls-cod-512-cod-514)).
- Real account OAuth and cloud behavior, and native-device behavior, have not been accepted.
- This work does not establish blanket accessibility or support for every browser.

## Game startup recovery (COD-531)

If the game can't start, the player sees a Korean or English notice instead of a blank canvas. It says the game could not be loaded, asks them to check their connection, and promises that stored game records won't be reset. It offers **Retry** and **Reload page**.

**What counts as a startup failure** (until the first scene is shown):

- The required title image fails to load. It is checked before the Phaser engine is built, and a failure of that image in the initial loader is reported too.
- Importing Phaser or the game config fails.
- The initial intro scene throws during `preload` or `create`, or the engine throws while initializing.
- Startup does not finish within **30 seconds**.

Once the first scene is shown, normal runtime errors are **not** caught by this flow; they surface as before.

**What a retry does:**

- Retrying never resets game progress. Existing original slot bytes, including damaged (protected) originals, are preserved. Startup still loads saves as before, so a valid legacy slot may be migrated into a new v3 slot as described under [Protected boot and explicit recovery](#protected-boot-and-explicit-recovery-pr-216-cod-529); the legacy slot itself stays intact. This flow does not promise that nothing is ever written to storage.
- Before the next attempt, the failed one is cleaned up. Pending title-image loading is aborted. Phaser and config module imports can't be cancelled, so a late completion is ignored and never builds an engine. Music, resize observers, listeners and the engine are disposed.
- A new engine is built only after Phaser **acknowledges** that the previous one was destroyed. This also applies to client-side remounts (for example, leaving and returning to the game page), which are serialized by `web/lib/phaser/runtimeQueue.ts`.
- If a partial or suspended engine can't acknowledge destruction within **1.5 seconds**, the notice offers only **Reload page**, and later attempts and remounts in that page stay reload-only too. Engine destruction needs an animation frame, so a hidden or suspended tab may safely fall back to reload-only.
- A failed Phaser or config module import may be cached by the browser, so **Retry** can fail the same way. **Reload page** loads it again.
- Rapid repeated clicks start only one retry. After a successful retry, keyboard focus moves to the title's Start/Continue button.

**Not covered:**

- There is no automatic or endless retry; the player chooses each attempt.
- This is not offline or PWA support. It does not recover game assets that fail to load after startup.
- It does not add account or cloud recovery. Multi-tab protection is a separate feature (see COD-530 above).

## Keyboard controls (COD-512, COD-514)

Canvas buttons and cards on the settings, capture result, dex, career selection and learning map (path-map) screens work with the keyboard.

### Dex, career selection and learning map (COD-514)

- **Tab / Shift+Tab** move between visible cards and buttons, and **Enter / Space** open them. Moving past the first or last item sends focus to the game menu button.
- **Dex list:** Tab reaches only the cards currently shown. Use the **▲ / ▼** buttons to scroll to the rest. Monsters not captured yet appear as `???` and have no detail to open. The **Monsters** and **Careers** tabs also work with the keyboard.
- **Detail cards, the stage picker and the career confirmation:** while one is open, focus loops inside it. Closing it with **Escape** returns focus to the card that opened it.
- **Escape in the dex:** closes a detail, returns from the Careers tab to the monster list, or closes the dex from the monster list. In career selection and the learning map, it closes only an open panel and doesn't leave the screen.
- Browsing cards or canceling a career confirmation doesn't change capture or career records.

### Settings and capture results (COD-512)

- Each existing Canvas button on the **Settings** scene and the **capture result** panels (success and failure) is mirrored by a native, focusable HTML button with a visible focus outline. The Canvas art doesn't change.
- **Tab / Shift+Tab** move between them. In Settings, focus loops from the last button to the first and back. Settings opens with focus on its first button, and returns there after a language change. The current language's button is marked with `aria-pressed`.
- A capture result opens with focus on its main action: confirm on success, retry on failure. On an open-source request result, the pause button is last in Tab order and never gets the first focus. Toggling the result details rebuilds the panel and keeps focus on the details button.
- **Enter / Space** activate the focused button. **Escape** closes Settings, or leaves a capture result for home. When Settings closes, focus returns to the button that opened it if that button is still on the page and enabled; otherwise it goes to the game canvas. After leaving a capture result, focus goes to the game.
- Confirm, retry, pause, HOME and Escape on a result share one guard, so only one departure starts and no capture or reward is repeated.

### Shared behavior and limits

- These buttons ignore keys pressed during IME composition and held-key repeats.
- **Not covered:** this does not make the whole Canvas accessible. Canvas buttons in other scenes, such as the world map, career regions and regional workshops, don't have this support. Mobile and screen-reader support are not claimed.

## QA

### Standard checks

The runtime is Node 22.x and npm 10.9.2, as set in `.nvmrc` and `package.json`. Run these from the repository root:

```bash
npm ci
npm run check:dependencies
npm run check:scripts
npm run check:quizzes
npm run check:agents
npm run typecheck
npm run lint
npm test
npm run qa:check
npm run build:web
npm run test:e2e   # Chromium only
```

`npm run qa:check` validates the generated QA cases and runs the Canvas-summary negative tests. It does not run the timing matrix.

`npm run check:dependencies` is `npm audit --audit-level=high`. `npm run check:scripts` checks the repository script layout and extensions, plus the script paths explicitly named in npm scripts; it does not resolve aliases or `bin` commands. `npm run check:quizzes` fails while the generated quiz delivery is stale against the authored topics; `npm run qa:quiz` prints the progression audit as JSON. See [Quiz content pipeline](MONOREPO_ARCHITECTURE.md#quiz-content-pipeline) for what is authored and what is generated.

### Verifying the Web MVP

- **Automated:** in Korean and English, `web/e2e/game.mvp.spec.ts` covers the introduction page and first-time language handoff, help during a battle, canceled and confirmed departure, no capture when leaving after a pass, dex and career cards, the learning map's stage picker, and canceling a career confirmation. It also checks that the menu and help fit a phone-sized (390×844) viewport, but that doesn't replace acceptance in real phone browsers.

  ```bash
  npm run test:e2e -- game.mvp.spec.ts
  ```

  This command runs Chromium only. The current target list in `web/playwright.acceptance.config.ts` doesn't include this spec, so running that configuration as-is doesn't reproduce the 164-case production acceptance above. To run it in Firefox, use a local configuration that includes this spec.
- **Manual checklist** (Chrome and Firefox, Korean and English):
  - Start the game from the introduction page and check the language.
  - In a battle, type an answer, then open and close help. Next, choose **HOME** → **Keep playing**. The question, answer and hints should still be there.
  - End the battle and go home. Existing captures should be unchanged, with no new capture.
  - In the dex, open and close a card, scroll the list, and switch to the Careers tab and back. In the learning map and career selection too, check that focus returns to the opening card after Escape.
- **Related source:**
  - Introduction and help: `web/app/about/page.tsx`, `web/lib/help/content.ts`, `web/components/GameHelp.tsx`, `web/components/PhaserGame.tsx`
  - Dialogs and departure: `web/components/GameDialog.tsx`, `web/lib/phaser/navigation.ts`
  - Keyboard focus: `web/lib/phaser/buttonFocus.ts`, `web/lib/phaser/focusScope.ts`

### Verifying save backup and protection

- **Automated:** `npm test` covers the save units (for example, `web/test/phaser/saveProtection.test.ts`). `npm run test:e2e` runs `web/e2e/game.save-backup.spec.ts` and `web/e2e/game.save-protection.spec.ts` in Chromium. They cover backup download, preview, cancel, restore and reload; rejected files and failed storage; protected bytes through boot, settings, play and reload; archive-then-restore and archive-then-reset; temporary read failures; and the full-archive confirmation path.
- **Manual local production check:** run `npm run build:web` and start the production build locally. In Chrome and Firefox, each with Korean and English, check export → preview → cancel → restore; seed a damaged save slot and confirm that play doesn't overwrite it, download the original records, and reset or restore with archiving; then fill the archive limit and confirm the checkbox path.
- **What this shows:** passing automated runs locally or in CI, and a passing local production check, are evidence for that source revision only. They are not evidence of a production deployment. Production acceptance needs a deployed revision and its own checks.

### Verifying startup recovery

- **Automated:** `npm test` covers the recovery units (`web/test/phaser/bootRecovery.test.ts`, `startupScene.test.ts` and `runtimeQueue.test.ts`). For the browser regression, run:

  ```bash
  npm run test:e2e -- game.boot-recovery.spec.ts
  ```

  This uses the default configuration, which runs Chromium only. `web/e2e/game.boot-recovery.spec.ts` covers a failed title image with Retry in Korean and English, with normal and damaged stored originals kept byte-for-byte; a failed initialization destroyed before a rapid double retry; a stalled image hitting the 30-second deadline; a failed Phaser module recovered through Reload page; and leaving during a pending boot. Queue ordering, cancellation and failure for client-side remounts are unit tested in `runtimeQueue.test.ts`; the browser test for leaving during boot uses a full page navigation, so it is not a client-side remount test. Firefox is not a default or CI project. To run it, use an explicit local configuration with Chromium and Firefox projects.
- **Manual local check:** on a local production build, in Korean and English:
  - Block the title image (for example, with browser developer tools), press Retry several times while it still fails, then unblock it and retry. Only one game canvas should appear.
  - Force a failure partway through initialization, retry, and confirm no leftover canvas, music or duplicate title panel.
  - Stall the title image and confirm the notice appears after about 30 seconds.
  - Before and after retrying, compare the existing save slot bytes, including a damaged slot. After a successful retry, confirm keyboard focus is on Start/Continue.
- **What this shows:** these checks cover the listed failure paths on the browsers and devices tested. They don't show that every asset, browser or device recovers, or that the flow is accessible everywhere. Like the save checks, a pass is evidence for that source revision only.

### Verifying tab protection and keyboard (Cycle 15)

- **Automated:** `npm test` includes `web/test/phaser/saveTabs.test.ts`. The browser specs are `web/e2e/game.save-tabs.spec.ts` (second tab, foreign write, missing lock API) and `web/e2e/game.result-keyboard.spec.ts` (Settings and capture results by keyboard, including open-source request results with the pause button). `game.save-tabs.spec.ts` also covers two tabs starting at the same time and a `pagehide` releasing the writer.
- **Repeatable acceptance run:** `web/playwright.acceptance.config.ts` runs the Cycle 15 specs together with the settings-focus, home-settings, save-backup, save-protection, boot-recovery, learning-tools and smoke specs in Chromium and Firefox at 960×540, with retries disabled. From `web/`:

  ```bash
  npx playwright test --config playwright.acceptance.config.ts
  ```

  It writes `qa-results/cycle15/browser-acceptance.json` (git-ignored). This guide doesn't fix a case count: the number of cases comes from whatever the matched specs contain when the run starts, so read it from that report. A pass is evidence for the revision that was run, not for CI, a deployment or production.
- **Manual checklist** (local production build, Chrome and Firefox, Korean and English):
  - Open a second tab: the notice appears and no canvas is created. Close the first tab, then load the latest save.
  - During play, change a save key from another context: the modal appears, Escape doesn't close it, and the stored bytes are the foreign ones.
  - Leave the page and return through the back/forward cache: the reload modal appears.
  - Tab through Settings and both result panels: check the focus outline and the Settings loop; focus on confirm or retry when a result opens, with pause last on a request result; focus staying on the details button after a toggle; focus returning to the Settings opener after close; Escape; and that IME composition and held keys do nothing.

### Canvas baseline (opt-in)

- **Browsers:** Chrome runs through Playwright's `chrome` channel, so Google Chrome must already be installed. If it isn't, install it separately. Firefox runs on Playwright's bundled build. Install it with `npx playwright install firefox`.
- **Run:** Use `npm run qa:canvas` from the repository root. The command always starts its own local QA server at `127.0.0.1:3002`, with QA diagnostics turned on, and never reuses a server that is already running. Each run uses isolated automated browser contexts, so no player progress is overwritten.
- **Test matrix:** Chrome and Firefox × 1440×900 and 1920×1080 × Korean and English, for 8 combinations. Each combination runs one warm-up round and then ten measured map → battle → home → map → dex loops. Each scene sample waits 350 ms to settle, then records 60 raw foreground `requestAnimationFrame` intervals.
- **What the baseline checks:** named and dynamic textures, base caches, scene, game and input listeners, canvas pool counters, the real answer controls, and composited HUD and dex pixels. Official progress must not change during the run.
- **Output:** Results go to `qa-results/canvas-baseline/`, which is git-ignored. Each combination gets a `raw.json` and screenshots from round 0 and the final round. The run also writes a Playwright report and a `summary.json`. Plan constants live in `scripts/qa/canvas/canvas-baseline-plan.mjs`. The summarizer reports missing or corrupt runner reports clearly. If the matrix is incomplete or failed, the result is reported as failed. It is never accepted as a passing subset.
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
