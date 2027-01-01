# Operating facts to resolve before public accounts

## Live operations update — 2027-01-01 11:09 UTC

The approved Seoul audit plan passed source and exact-plan independent review, was rechecked immediately before execution, and reached CREATE_COMPLETE. Administrator configuration checks verified private/TLS-scoped delivery, encryption, ownership/versioning, 365-day governance and lifecycle. Restricted IAM confirmed active single-region logging, global events excluded and the exact two-table/regional-management selectors. Delivery errors were absent. At 11:09 UTC three encrypted/governance-locked objects contained both successful absent-key GetItem probe records under the expected IAM identity. Restricted-IAM HEAD of an existing object returned HTTP 403 without downloading a body. No write probe was made and digest validation remains unverified. Read-only probes used unique absent QA keys, with no account mutation. No audit IAM reader permission was added.

QA failure and recovery metric evaluations both delivered matching emails. Missing-heartbeat evaluations also delivered emails in QA and production; no scheduler success metric has been injected and real scheduled recovery is still unverified. Vercel Privacy has not replied to the approved inquiry. Public policy remains draft (privacy 2027-01-01.2, terms 2027-01-01.1), including the separate audit-retention disclosure. No public deployment or merge has occurred. Earlier snapshots below are historical and do not replace these current facts.

## Earlier candidate observations — 2027-01-01

At 06:55–06:58 UTC, after explicit operator approval, the Seoul QA and production monitoring stacks both reached `CREATE_COMPLETE`. Each has an SNS email topic and two enabled alarms. Both email subscriptions were confirmed. The runtime role received only the fixed-namespace metric permission; `codigdex-deployer` received the prepared operational-read and QA-only metric policies as customer-managed policies because its inline-policy size limit was exhausted. A fresh check through that restricted IAM identity successfully read all four alarms and both confirmed subscriptions. A synthetic QA failure metric caused an actual evaluated `ALARM` transition at 06:59:42 UTC, and the matching SNS email was received and read in the operating Gmail account. A QA normal metric then produced an evaluated `OK` at 07:04:42 UTC; the matching recovery email was received and read. Neither transition used forced alarm state. No production success heartbeat was injected and no recovery worker was invoked.

Administrator budget inspection confirmed the existing monthly USD 40 budget has no included filters, with one actual-cost >100% alert and a verified operating-email recipient. This is an alert budget, not a spending cap. The administrator's successful Seoul read showed zero CloudTrail trails before this activation; audit storage and retention were separately approved afterward, but remain unapplied pending review. A user-authorized clarification was sent to Vercel Privacy at 07:01 UTC; no answer has been received. Runtime monitoring flags, actual scheduler execution, vendor-processing facts and final public disclosures remain unfinished. Earlier access-denied observations below are historical.

The PR candidate includes settings/account dialogs, legal documents opened and closed within the same page, actionable recent-login guidance for individual unlinking, and deletion confirmation when removing the final sign-in method. Bilingual policy text now describes actual service processing rather than verification-only use, but all four documents retain `status: draft` in this PR. Display/consent versions on the protected operator site are separate from public policy adoption; wording changes alone must not open the public account gate.

At 04:56 UTC on 2027-01-01, `codigdex-deployer` metadata reads reconfirmed ACTIVE status, deletion protection, enabled TTL and seven-day PITR on both account tables. Project recovery-alarm `DescribeAlarms` returned AccessDenied, so alarm existence/email delivery remain unverified. The audit-storage template is a source proposal and has not been applied to AWS. A cron definition in a PR is not evidence of actual scheduled execution.

Automated tests cover cancellation, failure, other-owner isolation and final-link protection. Actual account unlinking/deletion and acceptance of changed terms were not performed automatically. Final-head CI/independent review, operational access and delivered notifications, and actual contract/international-processing disclosures remain public-launch conditions.

## Earlier observations

[한국어](../kor/ACCOUNT_PUBLICATION_FACTS.md) · **English**

Owner: Codex under the authorized documentation exception. Checked 2026-12-31. This is not a legal-compliance certificate; unverified facts must not become definitive consent disclosures.

| Area | Current evidence | Required resolution |
| --- | --- | --- |
| Service/controller | Individual developer without business registration; codingnanyong; operator handles privacy/inquiries; existing email retained | Actual responsible-person/department identification and contact including telephone under Article 30(1)(6), while respecting the private-legal-name instruction. Never infer a personal number or record it in the repository |
| Account data/purposes | Code agrees with the draft inventory of identity/email, sessions, encrypted connection tokens, consent, saves, counters and recovery | NAVER review approved. Internal erasure of a QA account linked to all four providers and fresh NAVER signup verified. A remaining Google grant was separately removed with user approval; Kakao disconnection history and absence from GitHub authorized apps were checked. Future revocation success is not guaranteed |
| AWS account store | Seoul, ACTIVE, deletion protection, enabled TTL and seven-day PITR reconfirmed with IAM; isolated restore evidence exists | Actual contracting entity, access/audit handling and separate copies. TTL does not guarantee immediate physical deletion |
| Vercel | Older public deployment; QA functions observed in Seoul icn1; Hobby runtime-log dashboard window one hour | Actual countries, recipient/contact, items, purposes, timing/method, retention, transfer basis and refusal effects for overseas/control-plane processing. One-hour visibility is not universal copy erasure |
| Support Gmail | Existing mailbox, classification labels/filter; per-inquiry closure/retention decisions unresolved | Actual personal-Gmail processing, countries, retention and individual inquiry necessity/closure dates. Do not delete old mail arbitrarily or treat receipt as closure |
| Audit/alerts | Built-in event history is distinct from trails. Last administrator observation found no trails/alarms; current IAM metadata reads denied | Actual protected/tamper-resistant access records, retention/review and received failure/missed-run alerts. Aggregate metrics do not implement personal-data access auditing |

Rechecked current statutory responsible-person/department/contact requirements in Article 30 and international-transfer disclosures in Article 28-8. Necessary contract-performance outsourcing/storage and separate consent have different conditions; another checkbox does not resolve missing countries, recipients or periods. [Current Articles 30 and 28-8](https://www.law.go.kr/LSW/lsPdfPrint.do?ancYnChk=0&efYd=20260911&joAllCheck=Y&lsiSeq=283839).

Vercel's public DPA distinguishes customer-data processing from platform operational information. Reading public terms does not verify this account's actual contract, countries and internal retention. [Vercel DPA](https://vercel.com/legal/dpa), [Privacy Notice](https://vercel.com/legal/privacy-notice), [runtime logs](https://vercel.com/docs/logs/runtime).

Limit operator fact requests to: (1) actual public responsible-contact wording and business contact, (2) account-applicable AWS/Vercel/Gmail contractual country/retention evidence, (3) each inquiry's handling/closure state. Do not invent periods, countries or statutory duties. Do not send vendor inquiries or personal information externally without separate user instruction.

Publication status, effective dates and the account-publication flag remain unchanged. Resolve the facts, update both maintained policy languages, and pass outstanding-marker/version checks before activation.

## Deployment assessment, 2026-12-31

Live QA found no remaining user, connection, session, profile, save, counter or recovery records after deleting the previous account. Fresh NAVER signup started with one NAVER connection and no save slots. This does not establish immediate erasure of every backup or provider record. The fresh QA account remains intact.

The public address still serves the older deployment and the active schedule list is empty. Full CI and incremental Claude review passed for PR #305 at `4d9dd2fe`; subsequent documentation commits require their own verification.

The minimal operational inspection policy is prepared in `infra/aws/account-operations-read-policy.json` but has not been applied. Budget/cost reads by the verification IAM remain AccessDenied, so the actual USD 40 monthly budget and total spending headroom are unverified. USD 40 covers the entire AWS monthly budget and is not a hard billing cap. The monitoring estimate of USD 3–5/month also falls within it; actual spending and taxes must be checked before application.

The [AWS DPA explanation](https://docs.aws.amazon.com/whitepapers/latest/navigating-gdpr-compliance/aws-data-processing-addendum-dpa.html) describes incorporation into service terms, so a separate manual signature is not a blanket prerequisite. The [public Vercel DPA](https://vercel.com/legal/dpa) expressly addresses Pro/Enterprise, while this project uses Hobby. Applicable Hobby contractual coverage remains unresolved. This does not establish that Pro is legally mandatory or authorize a paid upgrade.

Public accounts require finalized bilingual notices, applicable processing/international-transfer terms, operational access records, genuine scheduled execution and received failure/missed-run alerts, and cost-setting verification. Guest deployment and public-account activation can be considered separately. Operator-only QA terms must not be promoted into public-service terms.
