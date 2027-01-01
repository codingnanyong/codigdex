# Read-only review response — PR #299

Owner: Codex. Reviewer: user-authorized local Claude CLI and claude[bot] on PR #299. Documentation edits use the user's existing exception; no writer handoff occurred.

- Fixed: sticky operator-review metadata; repeated failures escalate at attempt three while cleanup remains retryable.
- Fixed: a deferred batch now resumes inclusively at its first unstarted job; verified against isolated live DynamoDB cursor state.
- Fixed: far-future hold reviews are flagged, including open inquiries with holds. Added future-hold and expired-follow-up cases.
- Added diagnostic-storage-failure coverage; the original failed result survives and only fixed-stage events are emitted.
- Updated the default CLI profile documentation; legacy historical verification records retain their original provenance.
- Intent/proof cookie invalidation is already documented. A 503 for deferred work deliberately signals a backlog requiring follow-up.
- Kept exact QA table/UUID partition guards rather than accepting arbitrary environment targets. No live verification script is run in uncredentialed CI.
- Runtime STS version and root development STS version are both pinned to 3.1196.0; the lockfile has one installation.

Follow-up source review and final CI are still required. Live provider OAuth, scheduler/alert delivery, policy facts and actual mailbox erasure are not certified. No production promotion was performed.
