# Git Branch Strategy

[한국어](../kor/GIT_WORKFLOW.md) · **English**

<!-- This is repo-template's standard policy. If the project has its own
exceptions (binary-file commit rules, release tagging conventions, etc.),
add them after this document. -->

## Branch flow

```text
feat/<slug> ── push ──> Linear issue + mirrored GitHub issue
                              │ automatic Draft PR
                              ▼
                           develop
                              │ PR
                              ▼
                            main
```

Avoid pushing directly to `develop` or `main` — always go through a pull request.

## Branch naming

- Default format: `feat/<slug>`
- Example: `feat/add-login-page`
- To reuse an existing Linear issue: `feat/cod-<linear-id>-<slug>`
- One branch corresponds to one unit of work (= one Linear issue).

## Pull request rules

- `feat/*` → `develop`
  - On first push, automation (`prepare-feature-pr.yml`) creates the paired Linear/GitHub issues and a Draft PR.
  - The PR title includes the related Linear issue number (e.g. `COD-41`).
  - The PR body includes `Closes COD-41` and `Closes #<number>` for the mirrored GitHub issue.
- `develop` → `main`
  - Bundles reviewed changes.
  - Projects that need release tagging/versioning should enable the `validate-release` example in `pr-policy.yml`.

## Linear integration

- Every issue is registered in Linear team `COD` and linked to a mirrored GitHub issue.
- GitHub branches/PRs and Linear issues reference each other for traceability.
- If automation fails, re-run `Prepare feature PR` in Actions on the same branch. Issue creation is keyed by repo+branch, so it reuses existing records.

## New repository automation setup checklist

A new repository that uses this project as a template needs the following one-time setup.

1. Create a `develop` branch and use it as the default PR target.
2. Install the Claude GitHub App.
3. Add Actions secrets: `CLAUDE_CODE_OAUTH_TOKEN` (or `ANTHROPIC_API_KEY`), `SLACK_WEBHOOK_URL`, `LINEAR_API_KEY`, `GH_PAT`.
4. Use a fine-grained PAT for `GH_PAT` with Contents read, Issues write, and Pull requests write on this repository.
5. Add Actions variables: `LINEAR_PROJECT_SLUG`, `LINEAR_PROJECT_NAME`.
6. Require the `validate-flow` and `review` checks in the branch protection rules for `develop` and `main`.

Once configured, pushing `feat/<slug>` automatically creates the Linear/GitHub issue pair and Draft PR, then runs the PR policy check, review, and merge notification.

## Linear to Notion sprint progress sync

`.github/workflows/sync-sprint-progress.yml` updates the matching Notion Sprint Tracker row every 15 minutes and after a feature PR is merged into `develop`. It calculates `Completion %` from completed, non-canceled Codigdex issues in the current Linear cycle and also updates `Status`, `Last Synced`, and `Sync Status`.

One-time repository configuration:

1. Create a Notion internal integration with read and update-content capabilities, then share the Sprint Tracker data source with it.
2. Add its token as the Actions secret `NOTION_API_KEY`.
3. Set `LINEAR_TEAM_KEY`, `LINEAR_WORKSPACE_SLUG`, and `NOTION_SPRINT_DATA_SOURCE_ID` as Actions variables. `LINEAR_PROJECT_NAME` and `LINEAR_PROJECT_SLUG` are shared with feature-PR automation.
4. Run **Sync Linear sprint progress to Notion** manually once to verify the connection. Without `NOTION_API_KEY`, the workflow safely skips the remote update while still testing its calculations.

Each Sprint Tracker row must contain its Linear cycle URL in `Linear Cycle` and project URL in `Linear Project`. The pair uniquely identifies the row when multiple projects share one team cycle.

## Weekly sprint report

`.github/workflows/weekly-sprint-report.yml` writes one report per ISO week under the Notion **Weekly Sprint Reports** page. It covers every Sprint Tracker row that is `In Progress` or ends this week, including projects other than Codigdex. Counts, issue lists, and risks are computed by the script; Claude writes only the overall comment, the focus reasons, and the retrospective draft.

The report is due on Sunday at 18:00 (KST). GitHub often starts scheduled runs hours late or drops them, so the workflow is scheduled at 10:07, 12:07, 14:07, 16:07, 18:00, 19:37, 21:17, and 22:47. An attempt exits early when it starts before 18:00 or when the Agent & Skill Registry row already shows a healthy run since then. An attempt delayed past midnight still reports the week that ended, until Monday noon; Linear has then moved unfinished issues to the next cycle, so the report uses the saved completion rate. If Linear or Claude is unavailable, the facts are still published, the row is marked `경고`, and the next attempt replaces the report. A persistent failure therefore rewrites the same page several times a week; this is deliberate.

In addition to the sync settings above:

1. Share **Weekly Sprint Reports** and **Agent & Skill Registry** with the Notion integration, and give the integration the insert-content capability.
2. Set the Actions variables `NOTION_SPRINT_REPORTS_PAGE_ID` and `NOTION_SPRINT_REPORT_REGISTRY_PAGE_ID` (the registry row for this report).
3. Keep `CLAUDE_CODE_OAUTH_TOKEN` configured. `LINEAR_API_KEY` must be able to read every project listed in Sprint Tracker.
4. Once the workflow is on `main`, run **Weekly sprint report** manually with `preview`, which writes nothing, and then with `publish`.

This repository's Actions logs are public. Keep the script's output limited to counts and status codes; never print sprint names, issue titles, or API responses.

## GitKraken agent integration

The repository registers the GitKraken CLI for both agents, in two independent pieces: a read-only MCP server and a lifecycle activity observer. Verify them separately — one working does not imply the other does.

### MCP server

- `.mcp.json` (Claude Code) and `.codex/config.toml` (Codex) both register a `gitkraken` stdio server that runs `hooks/shared-gitkraken.mjs mcp`.
- The launcher starts the CLI with `--readonly --no-telemetry`, so MCP tools read repository, PR, and issue state and never write.
- On shutdown the launcher forwards `SIGINT`/`SIGTERM` to the CLI and escalates to `SIGKILL` after two seconds, so an unresponsive child is always reaped.
- Executable discovery, in order: `gk` on `PATH`; otherwise, on macOS, the GitLens CLI bundled with VS Code or Cursor, then GitKraken Desktop. `GK_EXECUTABLE` overrides discovery entirely. If nothing is found, install the GitKraken CLI, or GitLens / GitKraken Desktop, which bundle it.

### Lifecycle activity hooks

- `.claude/settings.json` and `.codex/hooks.json` register the same launcher as `hook claude-code` / `hook codex` on session and tool lifecycle events.
- The observer has a four-second timeout, its stdout is discarded, and failures are non-blocking. It reports activity only — it is not a remote permission approver and cannot approve or deny a tool call.
- Project hooks are **not** trusted automatically. After installing hooks for Codex, review them in Codex Settings → Hooks or run `/hooks` in the Codex CLI to trust them, then start a new session so they take effect. Never bypass the trust prompt, and do not treat a registration as proof that trust is active or that live GitLens/GitKraken UI was verified.

### Verifying

- `npm run check:gitkraken` prints the resolved executable path. It verifies discovery only — not authentication, not live activity — and needs a local install, so it is an optional developer check and is **not** run in CI.
- `npm run check:agents` **is** run in CI. It runs `scripts/agents/check-agent-gitkraken.mjs` with mocks, so it passes without `gk` installed, and `scripts/agents/check-agent-setup.mjs` checks the required files and registrations are present.
- To verify the transport itself, drive the launcher directly: an MCP `initialize`, a `tools/list`, then a `git_status` `tools/call`. That exercises stdio transport only and says nothing about whether the lifecycle observer is trusted or running.

### Requirements and limits

- The registrations use POSIX `sh` and `git`. Tested on macOS; Linux needs `gk` on `PATH` or `GK_EXECUTABLE`; Windows is unverified.
- Session events can include prompts, tool arguments, and local paths, and are sent to the GitKraken applications on the same machine. `--no-telemetry` is passed on every invocation.

See [AGENTS.md](../../AGENTS.md#pr--issue-policy) for the full policy and procedure.
