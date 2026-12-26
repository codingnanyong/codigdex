# Handoff

- Owner: Codex.
- Reviewer: User-authorized Claude read-only source/test review completed with no blocking findings. Static review was complemented by locally executed tests and build.
- Scope: Reject explicit foreign Origin and cross-site browser metadata on POST auth requests, including before a first-login cookie exists. Retain canonical web origin, existing native scheme, absent-Origin native clients and GET OAuth callbacks.
- Changed files: `web/app/api/auth/[...all]/route.ts`, `web/test/sync/accountAuthRoute.test.ts`, this report and aggregate Google lifecycle evidence. `operations-readonly-policy.json` is a user-reviewed metadata permission artifact; the operator was left to apply it directly.
- Generated assets: None.
- Checks run: 123 web files / 1,153 tests; focused 38 tests; changed-file lint; account-disabled production webpack build. Prior current-commit remote CI passed all required test/check/review/E2E/mobile gates. Protected QA rerun on this change remains pending.
- Remaining risks or review items: The initial protected QA HTTP run found foreign-Origin social sign-in returned 200 without a cookie; source confirms upstream only forced those checks on password endpoints. This patch closes that boundary without enabling password auth or scans. Actual Google signup, meaningful progress save/reload, logout/relogin, deletion reauth, user-approved deletion, exact AWS cleanup and Google linked-app absence have now passed on the prior runtime. Public policy publication, active scheduler dispatch/alerts and audit settings are still separate gates. No public production promotion or original user changes discarded.
