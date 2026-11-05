# Sprint 09 Native QA — Final Acceptance Report (2026-11-05)

*Sibling report: [Korean](../kor/SPRINT_09_NATIVE_QA_2026-11-05.md). Evidence under `qa-results/` is a local, git-ignored artifact set from this verification run — not committed, and may not exist in a fresh clone.*

## Scope

| | |
|---|---|
| Week | 2026-11-02 – 2026-11-08 (Asia/Seoul) |
| Cycle | 9, **Codigdex project only** (26 issues — not the global cycle count across all projects) |
| Branch / commit | `test/native-sprint09-validation` @ `47a9449` (base `main` @ `e8e3a4f9`) |
| Verification order | Android full suite + install → iOS full suite + install → Web regression |
| Owner of this report | Claude (documentation only, user-approved 2026-11-05) |
| Owner of implementation / Linear closeout | Codex |

## Result summary

Android and iOS native suites, the installed standalone smoke test on both platforms, and Web regression all pass on the same clean commit (`47a9449`). The sprint's feature matrix is 5/5 complete across Web, Android, and iOS. COD-452 ([linear.app/codingnanyong/issue/COD-452](https://linear.app/codingnanyong/issue/COD-452)) is Done in Linear, and the user reports company verification concurs. Codigdex-project Cycle 9 is now **26/26 Done** — COD-464 completed after the earlier 25/25 snapshot, closed under the user's simulator-evaluation criterion. See [Company verification](#company-verification-cod-464) and [Remaining items](#remaining-items).

## Verification results

| Suite | Result |
|---|---|
| Android native (core) | 35/35 PASS |
| Android native (extra) | 3/3 PASS |
| Android standalone install smoke | 1/1 PASS (Metro off) |
| iOS native (core) | 35/35 PASS |
| iOS native (extra) | 3/3 PASS (notes/music run + corrected landscape retest) |
| iOS standalone install smoke | 1/1 PASS (Metro off) |
| Web regression | 11/11 PASS |
| Mobile unit tests | 167/167 (21 files) |
| Mobile typecheck | PASS |
| QA contract check | 22/22 (37 generated files) |
| Agent workspace check | PASS |

Full step log: [`qa-results/handoff-47a9449.json`](../../qa-results/handoff-47a9449.json).

## Feature matrix (5/5, same clean SHA)

| Feature | Branch | Web | Android | iOS |
|---|---|---|---|---|
| COD-234 mobile battle UI | `test/cod-234-mobile-battle-ui` | PASS | PASS | PASS |
| COD-235 mixed quiz | `test/cod-235-mixed-quiz` | PASS | PASS | PASS |
| COD-236 mobile QA | `test/cod-236-mobile-qa` | PASS | PASS | PASS |
| COD-237 world map | `test/cod-237-mobile-world-map` | PASS | PASS | PASS |
| COD-238 mobile continue | `test/cod-238-mobile-continue` | PASS | PASS | PASS |

Source: [`qa-results/report-47a9449.json`](../../qa-results/report-47a9449.json).

## Weekly delivery (Codigdex project, Cycle 9)

| Area | Issues | Status |
|---|---|---|
| Earned career progression locks | COD-426, COD-440 | Done |
| Tier-3 promotion and five mastery-project chapters | COD-223–230 | Done |
| Open-source resume, pause/resume, notebook compaction | COD-436, COD-459, COD-461 | Done |
| Fullscreen in-game viewport & left-rail controls | COD-438, COD-440, COD-450 | Done |
| Regional background music (79 tracks) | COD-429 | Done |
| Quiz quality & native QA scaffolding | COD-250, COD-251, COD-430, COD-453, COD-454 | Done |
| Web ops (main-only Vercel deploys, Node/npm pin) | COD-249, COD-462 | Done |
| Docs sync (KR/EN) | COD-411 | Done |
| Device acceptance for the above delta | COD-452 | Done |
| Mobile music-preference hydration race (company-side fix) | COD-464 | Done |

26/26 issues Done.

## This week's new fixes (validated at `47a9449`)

- Deduplicated decoded scenery image loads with an estimated-size RGBA cache (cap ~24 MiB) that discards stale async results.
- Separated the stable music registration context from frequently-changing music controls to stop unrelated re-renders.
- Virtualized the open-source notebook list (38 source cards) instead of eagerly rendering every stage image.
- Isolated the 1 Hz QA frame counter's state from the rest of the QA screen.
- Kept Android landscape text input inside the game view instead of letting the OS fullscreen IME editor take over.
- Synchronized the native `expo-audio` 57.0.5 iOS pod lock and re-centered the world-battle QA tap target.

## Performance acceptance

**2026-11-05 user decision:** simulator/emulator performance evaluation substitutes for physical-device performance acceptance in this sprint. This changes the *acceptance criterion* only — it does not mean physical-device measurements were taken.

| Metric (Android emulator `gfxinfo`, career/restart flow) | Baseline | Final (`47a9449`) |
|---|---|---|
| Frames sampled | 69 | 53 |
| Janky frames | 15 | 11 |
| p90 | 36 ms | 34 ms |
| p95 | 48 ms | 36 ms |
| p99 | 105 ms | 44 ms |

p95/p99 were lower on this small sample, but the sample is too small to prove a general jank reduction; **11/53 frames remain janky**, and this is not a general FPS claim or a physical-device result. iOS was evaluated functionally/visually only; no quantitative iOS FPS benchmark was collected this sprint.

## iOS landscape fixture correction

The iOS landscape automation originally failed because the nested-scroll view hierarchy reported a clipped text input as "visible," so the test driver tried to type into an input it could not actually reach. The fix was in the **test fixture**, not the app: an explicit in-container swipe is issued before the input is focused. Every existing answer/feedback/capture/save assertion was retained unchanged; the corrected run passed 1/1 on the unmodified `47a9449` app build. The original failing attempts are preserved in `qa-results/` rather than deleted.

## Artifacts & scope boundaries

- Android: local Release-mode test APK, signed with the existing debug keystore, offline account configuration. `sha256: cf1badba…aab3f`.
- iOS: zipped build of the actual installed Simulator app (not a physical iPhone, not an App Store package). `sha256: 4b3a5c68…e01f61`.
- Both artifacts were installed and smoke-tested with Metro off (standalone, not dev-server-backed).
- No store/EAS/physical-device acceptance. No push, PR, merge, or production Web deployment for the four local commits on this branch.
- Live OAuth, cross-device cloud sync, and physical touch/accessibility testing were never part of this sprint's recorded native QA; they remain outside this sprint's accepted scope and are not automatically scheduled for a future sprint. This is independent of the 2026-11-05 decision to substitute simulator/emulator evaluation for the physical-device performance criterion — only the performance criterion was substituted.

## Independent review status

- **Existing read-only reviewer:** No blocking findings — feature matrix and native suites reviewed against the same clean SHA.
- **Claude final read-only review** (`qa-results/claude-final47a-approved-review-retry.jsonl`): completed successfully. No blocking findings in `sceneryImageCache.ts`, `useSceneryImage.ts`, or `MusicContext.tsx` — the LRU eviction, stale-request guarding, and stable-registration-context split all hold up. One non-blocking item was recorded: a hydration/write race in `MusicProvider.tsx:30` vs `:36-40`, where an unconditioned AsyncStorage hydration read can resolve after a user calls `setPreferences` and overwrite the just-set value with the stale pre-write snapshot. This is a pre-existing pattern already present in base `e8e3a4f9`, confirmed by Codex — it is tracked as an existing follow-up review item, not a new regression or a failed acceptance item for this sprint's changes. This finding is now resolved on the company side by COD-464 — see [Company verification](#company-verification-cod-464) below — but remains present, unresolved, and unmodified on this local branch.

## Company verification (COD-464)

Separately from this local branch, company-side COD-464 fixed the hydration race flagged above. PR [#177](https://github.com/codingnanyong/codigdex/pull/177) merged into `develop` at `4343527`; PR [#178](https://github.com/codingnanyong/codigdex/pull/178) merged into `main` at `edf19fb4`. Reviewed source commit `07b19cc0`; source, `develop`, and `main` share tree `ca53fafc`, confirmed via fetch. Three implementation commits (`47881eec`, `881dbc65`, `07b19cc0`) land partial field patches: untouched saved fields are preserved, writes defer until restoration finishes, consecutive updates keep the latest in-flight reference, and a failed read falls back to existing default preferences and preserves explicit early changes; unread saved fields cannot be recovered.

CI: source [run #159](https://github.com/codingnanyong/codigdex/actions/runs/41940620487) and release [run #160](https://github.com/codingnanyong/codigdex/actions/runs/41943725989) both succeeded (Web 773, Mobile 166, Chromium 72, feature journeys 11); the main-only Vercel production deployment from PR #178 passed its automatic post-deploy smoke in [run #41946709291](https://github.com/codingnanyong/codigdex/actions/runs/41946709291). Codex independently verified these not just from workflow status/steps and the PR merge/source tree, but from the actual log summary counts — release run #160's job 126970616901 (Web 773, Mobile 166, Chromium 72, feature journeys 11) and production job 126980611997 (3 passed) — this report does not claim a new local execution of the counts above.

**Branch distinction:** this local test branch (`test/native-sprint09-validation` @ `47a9449`) is unchanged and still contains the older race; the company fix lives on company `main`/`develop` only and is not merged into this branch. The 47a9449 native acceptance above (Android 39/39, iOS 39/39, Web 11) and its render/cache/list/IME changes remain unpublished and outside company `main`, and were not re-run against the COD-464 patch — the two sources are distinct, with no combined native verification.

## Remaining items

- **COD-452** (device acceptance for this sprint's delta) is Done in Linear, closed under the user's simulator-evaluation acceptance criterion — [linear.app/codingnanyong/issue/COD-452](https://linear.app/codingnanyong/issue/COD-452). The user reports company verification concurs; this is not an independent physical-device claim.
- **COD-464** (company-side fix for the [hydration race](#independent-review-status) above) is Done — see [Company verification](#company-verification-cod-464). The fix exists only on company `main`/`develop`; it is not merged into this local test branch, which still contains the race unmodified.
- Codigdex-project Cycle 9 is **26/26 Done**. Store publication and live-account cloud sync acceptance remain outside this sprint's accepted scope; there is no automatic next-sprint assignment. Physical-device performance acceptance was replaced by simulator/emulator evaluation per the 2026-11-05 user decision above — it is not an unfinished gate.
