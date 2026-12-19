# Cycle 15 Closeout Report (2026-12-19)

*Sibling report: [Korean](../kor/SPRINT_15_CLOSEOUT_2026-12-19.md). The raw QA reports behind these runs are local, git-ignored artifacts under `qa-results/`: they are not committed and cannot be downloaded from the repository. Cite the public CI, PR and deployment links below. The committed quiz audit record is [`qa/home/quiz-progression-release-handoff.json`](../../qa/home/quiz-progression-release-handoff.json).*

## Scope

| | |
|---|---|
| Cycle | 15, 2026-12-14 – 2026-12-20 (Asia/Seoul), Codigdex project only |
| Release | `main` at `b6bc3b2` (`b6bc3b2866757a612da807db582fa035d1203d55`), merged 2026-12-19 00:04 KST |
| Pull requests | Feature [#251](https://github.com/codingnanyong/codigdex/pull/251) → release [#252](https://github.com/codingnanyong/codigdex/pull/252) |
| Audited tree | `25f8dda0f9fbb457da0c548abe1b4d6d40864814` |
| Source / content commits | `10a254fb` (source), `6a257c5d` (quiz content, released earlier by PR [#250](https://github.com/codingnanyong/codigdex/pull/250)) |
| Implementation owner | Codex |
| Owner of this report | Claude (documentation only) |
| Reviewer of this report | Codex (read-only) |

## Result summary

The Cycle 15 security and QA pass (COD-590, COD-591, COD-592, COD-593) is on `main` and in production. The Vercel deployment succeeded, the automated production smoke run succeeded on the release SHA, and the selected production acceptance passed. The dependency audit went from 28 advisories to 0. The quiz progression audit shows no adjacent secondary stage still reusing the previous stage's pool in full.

**What this release is, and is not.** The progression content itself shipped earlier in the cycle: broad content release PR [#247](https://github.com/codingnanyong/codigdex/pull/247) landed as `41eb87f7`, and evidence follow-up release PR [#250](https://github.com/codingnanyong/codigdex/pull/250) landed as `6a257c5d` — the content source the audit measured. PR #251 touched seven files (CI workflow, root and web `package.json`, `package-lock.json`, the progression audit, the acceptance spec, the iOS Pod lock); it did not author the content rewrite.

Everything below is a record for the stated revisions and run times. Judge any later revision by its own CI and deployment evidence.

## Verification results

| Check | Result |
|---|---|
| [Feature CI](https://github.com/codingnanyong/codigdex/actions/runs/50312866781) | Succeeded |
| [Release CI](https://github.com/codingnanyong/codigdex/actions/runs/50317485973) | Succeeded on `develop` before PR #252 |
| Unit tests | 1,099 passed |
| Web E2E (CI) | 288 passed |
| Feature-level web QA (CI) | 11 passed |
| Selected browser acceptance (ko/en × Chromium/Firefox) | 98 passed, 0 failed, 0 skipped, 0 flaky |
| Selected iOS simulator acceptance | 15 passed (9 earlier + 6 focused), 0 failed, 0 skipped |
| Production acceptance | 12 passed, 0 failed, 0 skipped, 0 flaky |
| [Production smoke](https://github.com/codingnanyong/codigdex/actions/runs/50322420285) | Succeeded on `b6bc3b2` (automated) |
| [Vercel deployment](https://vercel.com/codingnanyongs-projects/codigdex/8FBJYo3gcq9y6Yct7yC6kJRmi67T) | Succeeded |
| Dependency audit (`check:dependencies`) | 28 advisories pre-hardening (17 moderate, 7 high, 4 critical) → 0 |
| Typecheck, lint, `check:agents`, web build | Passed |
| Native bundles (Expo SDK 57) | Android and iOS `expo export` passed; 84 packed offline quiz topics in each |
| iOS fingerprint and debug build | Passed, with the final Pod lock included |

The browser, iOS simulator and production runs are **selected** suites. Case counts come from the specs each run matched, not from a fixed target.

`--audit-level=high` is the threshold at which `npm audit` exits non-zero; it does not filter the advisory count. The 28 figure is the total across severities on the pre-hardening source, and there is no measurement pinning it to the cycle's first day.

## Quiz progression audit

Measured on content commit `6a257c5d` against baseline `7fa5d1c5` (PR #240), with the same normalization on both sides — NFC, collapsed whitespace, trim, in both locales.

| Measure | Before | After |
|---|---|---|
| Adjacent secondary stage pairs examined | 100 | 100 |
| Pairs where the previous stage's pool was fully reused | 96 | 0 |

Measured content at the release:

| Scope | Topic series | Stages | Bilingual questions |
|---|---|---|---|
| Common (tutorial, Git, Linux) | 3 | 11 | 220 |
| Primary careers | 20 | 100 | 1,000 |
| Secondary careers | 25 | 125 | 1,243 |
| Tertiary (final projects) | 5 | 25 | 325 |
| Open-source tools | 38 | 190 | 1,900 |
| **Total** | **91** | **451** | **4,688** |

Excluding the three common chapters, the career and open-source scope is 88 topic series and 440 stages. Secondary stages hold ten questions each except the Release Harbor family, whose five stages run 8/8/8/9/10 (43) — do not read the secondary figure as a flat ten everywhere. Tertiary milestones hold 13: three required design criteria plus the authored `master-*` lesson's ten supporting questions.

The audit is reproducible with `npm run qa:quiz`; CI captures it to `qa-results/quiz-progression-audit.json` and uploads it with the existing `feature-qa-results` artifact. The per-family figures come from the audit's own `coverage` block, recorded in [`qa/home/quiz-progression-release-handoff.json`](../../qa/home/quiz-progression-release-handoff.json).

Prompt-equality and lexical near-copy scores are screening metrics. They do not establish semantic uniqueness, difficulty progression, or educational effect.

## Issue ledger

Provenance: the Codigdex Cycle 15 query in Linear (team COD, Codigdex project only — not the whole team's cycle), read by Codex on 2026-12-19.

The original cycle scope is 18 issues, all Done:

| Group | Issues |
|---|---|
| Save conflict protection and keyboard actions (PRs #227/#228) | COD-530, COD-512, COD-536 |
| Web MVP (PRs #230/#231) | COD-582, COD-583, COD-548, COD-543, COD-514, COD-537 |
| Content, repository organization and evidence follow-up (PRs #234 – #250) | COD-586, COD-587, COD-588, COD-589, COD-594 |
| Security and QA pass (PRs #251/#252) | COD-590, COD-591, COD-592, COD-593 |

[COD-597](https://linear.app/codingnanyong/issue/COD-597) — this bilingual documentation closeout — was requested after the scope was set and joined the cycle as a 19th issue. The denominator counts it as soon as it exists, so:

| Snapshot | Cycle total | Completed | Share |
|---|---|---|---|
| Pre-merge, 2026-12-19 (COD-597 In Progress) | 19 | 18 | 94.736842% |
| After this documentation PR is reviewed and merged | 19 | 19 | 100% |

COD-597 closes through this PR, so treat 18/19 as a dated snapshot rather than a standing status. [COD-596](https://linear.app/codingnanyong/issue/COD-596) — scoped dependency override removal — remains Backlog and outside Cycle 15; the `overrides` block in the root `package.json` stays in place until then.

## Not claimed

- No run of the **entire** native suite. Native coverage this cycle is 15 selected iOS simulator scenarios against a source carrying 35 generated flows and 23 manual starting states (`qa/home/cases.json`). The October 2026 full-suite result stands only for commit `ddc1e73`, when the source had 28 flows and 17 starting states.
- No **physical-device** acceptance: IME, touch comfort and accessibility checks on real hardware remain deferred, as does acceptance in iOS Safari and Android Chrome on real phones (COD-534).
- No **store or EAS release**. `expo export` bundles JavaScript and the assets it references but produces no APK or IPA, and says nothing about native module linking, app startup, or on-device layout.
- No **account or cloud-sync** acceptance. COD-258 (local save attribution and merge) and COD-259 (online/offline sync) stay postponed until the environment is designed.
- No claim of **learning efficacy**. Nothing here measures whether players learn more.

## Follow-ups

| Item | State |
|---|---|
| COD-597 bilingual documentation closeout | Closed by this documentation PR on review and merge; In Progress only in the dated pre-merge snapshot above. [COD-597](https://linear.app/codingnanyong/issue/COD-597) is the status authority |
| COD-596 scoped dependency override removal | Backlog, outside the cycle |
| COD-534 real-phone browser acceptance | Backlog |
| Device acceptance for the new workshops and tier 3 projects (35 generated flows, 23 manual starting states) | Deferred |
| COD-258 / COD-259 account attribution and sync | Postponed |
