# Local checkout

Keep the primary repository worktree on `develop`. Verify its branch at task
start and before handoff. Update it with a fast-forward from `origin/develop`
when its working tree is clean; preserve existing changes and divergent commits.
Never reset or discard work to restore this convention.

Create feature branches in separate worktrees based on current `origin/develop`,
following the existing Owner/Reviewer and feature PR protocol. Run release and
`main` operations through refs, APIs, or separate worktrees so the primary
worktree stays on `develop`.

Before deleting a local feature branch, fetch current refs and verify its tip is
an ancestor of `origin/develop`, it has no unpublished commits relative to its
upstream, and no worktree uses it. Preserve unmerged or uncertain work. Remote
branch deletion still requires authorization.

At handoff, report the primary branch and commit, deleted branches, and retained
unmerged work. This convention does not authorize pushing or merging changes.
