# Release Automation Plan

[한국어](../kor/RELEASE_AUTOMATION_PLAN.md) · **English**

> **Status: IMPLEMENTED IN THE WORK BRANCH, NOT ACTIVE (2026-12-24).** The automation described here now exists as code on `feat/release-automation-game-notes`, verified locally against mocks and a local production build only. It is not in `develop` or `main`, it has never run against GitHub, there is no GitHub Actions CI run for it, no tag or Release has been created, no workflow dispatch was performed, and the production rollout still needs separate authorization. The local check sweep and the independent read-only review are finished; their outcome is recorded in [`WORK_LOG_2026-12-24.md`](WORK_LOG_2026-12-24.md), which also separates baseline from branch-only.

## Goal

When a production deployment succeeds, the Git tag and GitHub Release are created **automatically**. Routine releases must not require creating a tag, publishing a Release, or bumping a package version by hand. GitHub Actions is the runtime; a skill or checklist alone does not count as automation.

## Baseline state (`develop`, `0a2daa5e`)

- `main` is the default branch and the only branch with Vercel Git deployments (`web/vercel.json`). `develop` is integration only, and there is no staging environment.
- Published tags and Releases: `v1.0.0` and `v1.0.1`. The root `package.json` on `develop` is `1.0.1`. Package versions are never bumped by hand for a release; the tags are the version authority.
- `.github/workflows/web-smoke.yml` runs on `deployment_status` and `workflow_dispatch`. For production it tests the moving alias `https://codigdex.vercel.app`, not the specific deployment that triggered it.
- `.github/workflows/pr-policy.yml` contains only a commented-out release validation example.

Production deployment metadata read from the public GitHub deployment API, verified before implementation:

| Field | Observed value |
|---|---|
| Environment | `Production` |
| Deployment and status creator | `vercel[bot]` |
| `ref` | The full commit SHA, **not** `main`; `sha` matches it |
| `performed_via_github_app` | Absent or null, so `app.slug` cannot be relied on |
| `production_environment` | `false`, even though the environment is `Production`, so the flag is not trusted |
| `environment_url` | Unique and immutable: `https://codigdex-<hash>-codingnanyongs-projects.vercel.app` |

## Flow

```text
authorized develop → main merge
  → Vercel production deployment succeeds
  → [read-only] verify deployment, status, and that the SHA is in main's history
  → [read-only] smoke-test that immutable deployment URL
  → [read-only] upload the verified production target as a small proof artifact
  → a separate default-branch workflow sees that smoke run complete successfully
  → [read-only] re-query the run and the live deployment, then prove the proof
  → [write] allocate the version, tag the deployed SHA
  → [write] publish the GitHub Release
  → the in-game developer notes read that same Release
```

The smoke workflow never holds a write token. Publication lives in a second workflow that only ever runs code from the protected default branch.

The Release contains GitHub-generated change notes, the deployed SHA, the deployment URL, and the verification-run URL. That one body is also what players read in the game, so there is no game-only copy to maintain.

These must **never** publish: a failed deployment, a failed smoke test, a preview or feature-branch deployment, a manual URL-only check, or a merge into `develop`. None of those produce a proof artifact, and a listener run without a verified proof stops without any write.

## Requirements

**Trust and permissions**

- Look up the authoritative deployment and status, and check the creator, environment, SHA, and URL against each other. Check ancestry against `main` instead of expecting `ref` to be `main`.
- The smoke workflow has no write permission anywhere: its `target` and `smoke` jobs are read-only, and `smoke` narrows itself to `contents: read` explicitly. `contents: write` exists only in the publication job of the separate listener workflow, and only once the proof is verified.
- Prefer `GITHUB_TOKEN`. Do not widen existing PAT scopes or add a secret without proving the need.
- Never run code from the deployed commit with a write token. Use a trusted workflow source and validated metadata only.
- Keep the existing preview trust check and manual smoke run, without letting either one release.

**Idempotence and ordering**

- Repeated success events for one SHA produce one version.
- If a run stops after creating the tag, a retry completes the Release without moving the tag.
- Never repoint an existing tag to another SHA, and never silently overwrite manually written Release content or drafts.
- Handle concurrent deployments and older or superseded events without allocation races.
- Rolling back to an already released SHA does not create another version by default.

## Decisions, as implemented

| Decision | Resolution |
|---|---|
| Version authority | **Existing stable tags.** `scripts/deploy/releases/versions.mjs` allocates from the repository's `vMAJOR.MINOR.PATCH` tags; prereleases and malformed tags are ignored. No `package.json` bump is part of a release. |
| Default increment | **Automatic patch** from the newest stable tag (`nextPatch`). `v1.0.0` is created automatically only when no stable tag exists at all. |
| Major/minor selection | **Out of scope for this workflow.** The routine path is patch-only; a deliberate major or minor version is chosen through a reviewed future policy or a manual tag, not by this automation. |
| Concurrency control | **Serialized publisher.** The `publish` job uses `group: <repository>-production-release` with `cancel-in-progress: false` and `queue: max`, so a queued publisher waits instead of being dropped. Same-SHA runs are idempotent and a superseded or older deployment skips without allocating a version. |
| Trusted workflow source | **The protected default branch, in a separate workflow.** The smoke workflow's `target` job checks out `github.event.repository.default_branch` and publishes the resolved full `source_sha`, which `smoke` then checks out — never the deployment's branch. Publication is not in that workflow at all: `publish-release.yml` is a `workflow_run` listener that GitHub always runs from the default branch, and both of its jobs check out the pinned `github.sha`. |
| Smoke → publish handover | **A proof artifact, re-verified from scratch.** A successful production smoke uploads a small `verified-production-target` JSON (run ID, SHA, URL, deployment and status ids). The listener trusts none of it on sight: it re-queries the real Actions workflow and run, proves the run's `head_sha` is in `main` **before** downloading anything, fetches that one bounded artifact by id, and re-matches every field against the live deployment API. |

An earlier prototype required a manual root `package.json` version bump. The automatic requirement superseded that gate; the implemented flow does not touch package versions.

## Implementation map

| Path | Role |
|---|---|
| `scripts/deploy/releases/deployment.mjs` | Read-only validation: repository identity, `vercel[bot]` creator, `Production` environment, 40-hex `sha` with `ref` equal to it, matching event/API ids, immutable `codigdex-<hash>-codingnanyongs-projects.vercel.app` URL, `main` ancestry via `compareCommits`, and a relist that skips a superseded deployment. Also resolves manual and same-repository preview smoke targets, neither of which can publish. |
| `scripts/deploy/releases/versions.mjs` | Stable-version parsing, ordering, and patch allocation. |
| `scripts/deploy/releases/publish.mjs` | The only writer: requires a successful smoke with identical metadata, reuses an existing Release for the same SHA, resumes a tag-only partial failure without moving the ref, reserves tags with `createRef`, never adopts a human tag or overwrites a draft/prerelease, and skips rollbacks and superseded history. |
| `scripts/deploy/releases/notes.mjs` | Builds the single bilingual Release body: GitHub-generated changes plus version, commit, verified deployment link, and smoke-run link. |
| `scripts/deploy/releases/smoke-proof.mjs` | The trust boundary between the two workflows. `inspectSmokeRun()` re-queries the authentic `web-smoke.yml` workflow and the triggering run and requires matching workflow id, `.github/workflows/web-smoke.yml` path, `deployment_status` event, completed/successful conclusion, a 40-hex `head_sha`, and `codingnanyong/codigdex` as both repository and head repository — then checks `main` ancestry *before* any artifact is touched, and resolves exactly one non-expired, non-empty, ≤64 KB `verified-production-target`. `verifySmokeProof()` re-runs that inspection and binds the proof's `kind`, `runId`, and `sha` to the real run before revalidating the deployment through `deployment.mjs`. `publishAfterSmoke()` revalidates once more and only then calls the existing publisher. |
| `.github/workflows/web-smoke.yml` | Read-only end to end: `target` (trusted default-branch checkout) → `smoke` (pinned immutable URL, explicit `contents: read`) → on success, upload the production target JSON as the proof artifact. No publication job. |
| `.github/workflows/publish-release.yml` | The separate `workflow_run` listener on **Web deployment smoke**, `completed` type, gated to a successful `deployment_status` run. `proof` is read-only and verifies; the artifact's file is checked as a regular non-symlink JSON of ≤16 KB before parsing. `publish` runs only when `proof` says eligible, is the only job with `contents: write`, checks out the pinned `github.sha`, has no `run:` step, and serializes on `group: <repository>-production-release`. |
| `web/lib/development-notes/readReleaseNotes.ts` | Reads published stable Releases from the public API without a token, with a 2 s request timeout and a 300 s server cache, and validates draft/prerelease, tag format, body size, date, and canonical `html_url`. |
| `web/lib/development-notes/readNotes.ts` | Merges Release notes with the curated Markdown archive, which remains the fallback. |

Game-side rendering uses the same Release body, skips HTML, and links the original Release. Once this integration is deployed, later Release publications reach the game without a redeploy.

## Tests

Mocks only; the tests create no live tag or Release.

- `scripts/deploy/releases/release.test.mjs` and `workflow.test.mjs` — 18 Node tests covering version rules, the verified-production path with the false `production_environment` flag, manual and preview runs never publishing, untrusted metadata and mutable URLs, a known success superseded by a newer status regardless of API order, smoke failure and metadata mismatch, superseded and rollback deployments, tag-only resumption, human releases and drafts, reservation collisions, the default-branch follow-up binding a proof to the authentic smoke SHA, forged proofs and preview SHAs being rejected (preview before any artifact download), missing-proof runs skipping without writes, and the job permission and checkout wiring. Wired into `ci.yml` as `node --test scripts/deploy/releases/*.test.mjs`.
- `web/test/sync/releaseNotes.test.ts` and `web/test/sync/developmentNotes.test.ts` — Release parsing and rejection rules, rendering, and the curated-archive fallback when the Release feed is unavailable.

## Remaining steps

1. Both configuration questions the independent review raised are **resolved**, so nothing blocks merge: the repository API reports `default_branch: main`, matching the value `smoke-proof.mjs` and `deployment.mjs` hard-code, and the current official [Actions concurrency documentation](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency) documents `queue: max` (up to 100 waiting runs, with `cancel-in-progress: false`).
2. Open the PR under the normal Linear/GitHub flow and integrate into `develop` after review. The branch is local and unpushed, so there is still no GitHub Actions run of any of this.
3. Request **separate authorization** for the production rollout. Merging to `main` deploys, and the automation would then publish a real tag and Release for the first time. A local dry run of `nextPatch` against the current stable tags yields `v1.0.2`; no tag was created.

## Out of scope

Linear issues move to Done on merge into `develop`. Notion sprint progress and status sync on that merge and every 15 minutes. Neither records a `main` deployment, and the sync does not rewrite Notion narrative. This plan adds no Linear or Notion deployment tracking.

## Handoff

- Owner: Claude (documentation only)
- Reviewer: Codex (read-only)
- Scope: update this plan to match the implementation in `feat/release-automation-game-notes`; no code, workflow, package, or configuration changes
- Changed files: `RELEASE_AUTOMATION_PLAN.md`, `WORK_LOG_2026-12-24.md`, and a link in `GIT_WORKFLOW.md`, in both `docs/eng` and `docs/kor`
- Generated assets: none
- Claude documentation review: this plan read against the working-tree files cited above; Claude ran no automated checks of its own and quotes only the owner's local logs
- Integration state: local feature branch based on `develop` at `0a2daa5e`; not pushed, not integrated into `develop` or `main`, no GitHub Actions CI run
- Independent review: complete and read-only, with no blocking trust, artifact, or race finding; the two configuration items it raised are now verified, so no blocking finding remains
- Remaining: integration, and the separately authorized production rollout
