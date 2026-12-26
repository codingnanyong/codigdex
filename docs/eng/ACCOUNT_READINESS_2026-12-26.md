# Account readiness — production on hold, 2026-12-26

[한국어](../kor/ACCOUNT_READINESS_2026-12-26.md) · **English**

Owner: Codex, using the user's documentation exception. This report records implementation and evidence, not legal certification. Release PR #297 is Draft; this batch has not deployed to production. Historical reports retain their original scope.

| Area | Evidence / current status | Required next proof |
| --- | --- | --- |
| Code quality | 122 web files / 1,140 tests; 9 account-gate/guest browser cases; lint, all workspace/tool typechecks and account-disabled Webpack build pass | Independent review and CI on the final candidate |
| Recovery durability | Live IAM worker: 4 cases; isolated QA cursor/claim diagnostics: 6 cases; cleanup verified | Live scheduler run, missed-run/backlog monitoring and actual alert delivery |
| Local credentials | Refreshed local keys checked with STS; root rejected; production OIDC path preserved | Actual deployed OIDC role assumption and request-header behavior |
| Deletion reauthentication | Purpose-specific HKDF keys; replay/session binding tests | Each provider's actual reauthentication, signup/linking/deletion using the approved test account |
| Inquiry retention | Read-only purpose/deadline planner, 4 native tests; no blanket 90-day extension | Operator classification/closure dates, necessary follow-up and individual holds; actual deletion including copies |
| Backup | Earlier 7-day PITR activation and isolated physical restore evidence; IAM QA replay checks recorded separately | Reviewed recovery procedure if current auth authority is lost; copy erasure/retention facts |
| Policies | Bilingual drafts and operational procedures | Identity/contact sufficiency, processor/country/retention facts, professional legal review |

## Changes in this batch

Recovery jobs retain minimal attempt/failure diagnostics with conditional stale-worker fencing. The HTTP worker leaves a 45-second budget for starting jobs and reports unfinished batches as 503. It does not guarantee completion of an in-flight call within that budget. Local runtime credentials now refuse root before data access. Deletion intent and proof use different derived keys; existing short-lived deletion cookies require a new reauthentication. Auth/token encryption keys are unchanged.

The mailbox planner runs locally against an ignored metadata register. It neither reads nor changes Gmail and does not determine a legal basis. Existing Gmail labels/filter alone do not establish purpose-based erasure. See [operations](ACCOUNT_OPERATIONS.md) for exact paths and commands.

Live checks in this batch used only the STS-verified deployer IAM user. The isolated queue test did not read or consume the shared recovery queue or create/delete real provider users. Worker-test QA records and isolated queue/cursor records were removed and absence checked. These are not actual provider OAuth or deployed scheduler tests. Earlier physical PITR tests used a different session before root use was prohibited; do not relabel them as IAM-only tests.

## Inputs and permissions still needed

- Provider console configuration and the user's interactive login/consent for each enabled provider. Passwords, MFA codes and client secrets must never be sent in chat. Missing provider credentials must be entered directly into the authorized secret store. Do not enable a provider just because a client id exists.
- Choose and approve a concrete operational-alert service, recipients, minimum payload, retention, costs and scoped permissions before enabling it. No new alert service or email subscription was created by this batch.
- Privately classify inquiry threads and record closure, necessary purpose/deadline, or individually justified hold. The operator must resolve these facts; received date cannot substitute for closure date.
- Establish legally sufficient public operator/privacy-officer identification while respecting the requested legal-name privacy. Do not publish the personal phone in code or reports. Verify actual processors, transfers and log/copy retention; unresolved facts keep account publication blocked.
- A new go-ahead is needed before resuming production deployment. A local build cannot prove the real Vercel OIDC/cron path. Operator secret-read access remains optional and has not been added; it would expose the whole named auth-secret document, not only recovery values.

Update: the user separately authorized source-only read-only Claude review. Local Claude and PR #299 reviews completed on the initial candidate. Three operational findings were fixed; focused tests (30), full web tests (1,143), planner tests (5), and isolated live IAM queue cases (8) passed. Final-candidate review/CI remains pending. See `qa/home/release-readiness-2026-12-26/launch-validation.json` and `review-followup.md`. The earlier approval rejection has been resolved for this code-only review; credentials, mail and production data were not sent.

Evidence: `qa/home/release-readiness-2026-12-26/operational-hardening-results.json`; earlier IAM checks: `qa/home/release-readiness-2026-12-26/iam-live-results.json`.
