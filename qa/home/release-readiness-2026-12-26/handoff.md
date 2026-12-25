# Handoff

- Owner: Codex.
- Reviewer: Local Claude CLI unavailable; repository Claude review workflow requested through normal PR flow before merge. No independent approval claimed yet.
- Scope: User-approved account-disabled release and live verification; root use subsequently prohibited.
- Changed files: Account/auth/cloud/recovery code and tests; bilingual draft policies and operations evidence; seven-day PITR template; operator identity guard; STS development dependency; explicit Webpack production build command; QA reports. Full file list is the isolated branch diff. Unrelated existing release-automation commit excluded; original working tree preserved.
- Generated assets: Prior QA summary SVG/PNG included; no new game assets.
- Checks run: Isolated candidate 121 web test files / 1,122 tests passed; lint; all workspace/tool typechecks; aws/legal=false Webpack production build; agent setup; ten infrastructure tests; script layout; whitespace; initial scan found no private-key/access-key/personal-phone patterns. Previous live AWS checks and this follow-up's eight QA replay-safety checks are recorded separately. QA cleanup verified.
- Remaining risks or review items: Current IAM-user CLI login is pending diagnosis of Bad request. Root login cache was removed and three verification entry points now check the exact project deployer IAM principal before data access. No further root AWS resource operations permitted. Vercel flags/node/protected recovery secrets are configured; actual deployment/OIDC/cron invocation remains pending. Provider OAuth, public policy facts, mailbox purpose-based erasure and alert delivery are not certified.
