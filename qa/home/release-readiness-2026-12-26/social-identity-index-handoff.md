# Handoff

- Owner: Codex
- Reviewer: Claude (read-only review in progress)
- Scope: Repair provider identity lookup after Google OAuth callback without allowing scans.
- Changed files: `packages/game-cloud/package.json`, `packages/game-cloud/src/auth-indexes.json`, `web/lib/account/authSchema.ts`, `web/lib/account/serverAuth.ts`, `scripts/deploy/account-table-definitions.mjs`, `scripts/deploy/verify-aws-account.mjs`, `web/test/sync/authSchema.test.ts`, `web/test/sync/cloudAuthLifecycle.test.ts`, and these QA evidence files.
- Generated assets: None.
- Checks run: Focused 29 tests; AWS template and permission checks 10; actual IAM/DynamoDB isolated checks 11 with cleanup; production webpack build; lint; agent and script layout gates. Existing provider account count query returned zero, so no existing identity rows require backfill at this point.
- Remaining risks or review items: Retry actual Google signup on protected operator QA deployment; verify save, return login, reauthentication, provider revocation and account deletion. This index change does not publish policies, open public signup, or certify legal compliance. Future existing-data deployments require identity index backfill before enabling this map.
