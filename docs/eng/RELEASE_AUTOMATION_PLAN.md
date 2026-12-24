# Release Automation Plan

[한국어](../kor/RELEASE_AUTOMATION_PLAN.md) · **English**

> **Status: PLANNED / NOT IMPLEMENTED (2026-12-24).** Only this plan is delivered. No workflow creates tags or GitHub Releases today, and nothing here has been deployed.

## Goal

When a production deployment succeeds, the Git tag and GitHub Release are created **automatically**. Routine releases must not require creating a tag, publishing a Release, or bumping a package version by hand. GitHub Actions is the planned runtime; a skill or checklist alone does not count as automation.

## Current state

- `main` is the default branch and the only branch with Vercel Git deployments (`web/vercel.json`). `develop` is integration only, and there is no staging environment.
- Published tags and Releases: `v1.0.0` and `v1.0.1`. The root `package.json` on `develop` is `1.0.1`.
- `.github/workflows/web-smoke.yml` runs on `deployment_status` and `workflow_dispatch`. For production it tests the moving alias `https://codigdex.vercel.app`, not the specific deployment that triggered it.
- `.github/workflows/pr-policy.yml` contains only a commented-out release validation example.

Production deployment metadata read from the public GitHub deployment API:

| Field | Observed value |
|---|---|
| Environment | `Production` |
| Deployment and status creator | `vercel[bot]` |
| `ref` | The full commit SHA, **not** `main`; `sha` matches it |
| `performed_via_github_app` | Absent or null, so `app.slug` cannot be relied on |
| `environment_url` | Unique and immutable: `https://codigdex-<hash>-codingnanyongs-projects.vercel.app` |

## Planned flow

```text
authorized develop → main merge
  → Vercel production deployment succeeds
  → verify deployment, status, and that the SHA is in main's history
  → smoke-test that immutable deployment URL
  → allocate the version, tag the deployed SHA
  → publish the GitHub Release
```

The Release contains GitHub-generated change notes, the deployed SHA, the deployment URL, and the verification-run URL.

These must **never** publish: a failed deployment, a failed smoke test, a preview or feature-branch deployment, a manual URL-only check, or a merge into `develop`.

## Requirements

**Trust and permissions**

- Look up the authoritative deployment and status, and check the creator, environment, SHA, and URL against each other. Check ancestry against `main` instead of expecting `ref` to be `main`.
- Only the publication job gets `contents: write`, and only after the smoke test passes. The resolve and smoke jobs stay read-only.
- Prefer `GITHUB_TOKEN`. Do not widen existing PAT scopes or add a secret without proving the need.
- Never run code from the deployed commit with a write token. Use a trusted workflow source and validated metadata only.
- Keep the existing preview trust check and manual smoke run, without letting either one release.

**Idempotence and ordering**

- Repeated success events for one SHA produce one version.
- If a run stops after creating the tag, a retry completes the Release without moving the tag.
- Never repoint an existing tag to another SHA, and never silently overwrite manually written Release content or drafts.
- Handle concurrent deployments and older or superseded events without allocation races.
- Rolling back to an already released SHA does not create another version by default.

## Decisions to make before implementing

| Decision | Status |
|---|---|
| Version authority | **Open.** Either allocate from existing tags/Releases, or prepare the version before release in a fully automated way. It must be one coherent source with no manual step. |
| Default increment | **Recommended, not approved:** automatic patch increment from the latest stable version, currently `v1.0.1`. |
| Major/minor selection | **Open.** An optional override, decided at implementation. |
| Concurrency control | **Open.** Serialize publication or resolve races another way. Check that queued runs are not dropped. |
| Trusted workflow source | **Open.** Confirm which revision supplies the workflow file for `deployment_status` events. |

An earlier prototype required a manual root `package.json` version bump. The automatic requirement supersedes that gate, so it is not an approved solution. The prototype is untested, uncommitted work in a separate local worktree. It is not in `develop`, will not be available at home, and is not needed to resume.

## Tests to write

Use mocks only. Local tests must not create live tags or Releases.

- Success path, deployment failure, and smoke failure
- Preview, manual, untrusted, and fork events
- SHA or URL mismatch
- Repeated events, existing-tag mismatch, and partial retries
- Concurrent, out-of-order, and rollback deployments
- Semantic version rules
- Job permissions and dependency wiring

## Resuming at home

Always work from the latest `develop` checkout. This plan alone does not enable any automation; the steps below still have to be done.

1. Run `git switch develop`, then `git pull`, and read this plan.
2. Settle the open decisions above.
3. Create a new branch, for example `feat/release-automation`, and announce the owner.
4. Implement the resolve, smoke, and publish jobs. Put scripts in `scripts/deploy/` and tests beside them; `web-smoke-target.mjs` already accepts the immutable URL format.
5. Add the new tests to `ci.yml`. Run them with `npm run check:scripts`, `npm run check:agents`, `npm run typecheck`, `npm run lint`, and `npm test`.
6. Get a read-only review from the other agent, then integrate into `develop`.
7. Request **separate authorization** for the production rollout. Merging to `main` deploys, and the finished automation would then publish a real tag and Release.

## Out of scope

Linear issues move to Done on merge into `develop`. Notion sprint progress and status sync on that merge and every 15 minutes. Neither records a `main` deployment, and the sync does not rewrite Notion narrative. This plan adds no Linear or Notion deployment tracking.

## Handoff

- Owner: Claude (documentation only)
- Reviewer: Codex (read-only)
- Scope: record the plan; no code, workflow, package, or configuration changes
- Changed files: `RELEASE_AUTOMATION_PLAN.md` and a link in `GIT_WORKFLOW.md`, in both `docs/eng` and `docs/kor`
- Generated assets: none
- Claude documentation review: plan read against the repository files cited above; Claude ran no automated checks
- Codex verification: read-only review of both plans completed, requirements found accurate. Checks run: `git diff --check`; `npm run check:agents` (pass, two existing Windows skips); `npm run check:scripts` (pass)
- Integration state: see the delivery PR for this plan
- Remaining: the entire automation implementation and the separately authorized production rollout
