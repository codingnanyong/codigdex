# Account and privacy operations — draft, 2026-12-25

[한국어](../kor/ACCOUNT_OPERATIONS.md) · **English**

Owner: Codex, under the user's documentation exception for this account-policy task.
This is an operating draft for individual operator codingnanyong, not evidence of legal approval, live activation or completed execution. Public documents are the [Privacy Policy](PRIVACY_POLICY.md) and [Terms](TERMS_OF_SERVICE.md). Account publication remains blocked while required facts are unresolved.

## 1. Operating facts and publication conditions

- Contact/rights requests: `codingnanyong@gmail.com`. Establish legally required controller/privacy-officer identity before publication.
- Live evidence: [verification record](ACCOUNT_PRIVACY_VERIFICATION_2026-12-25.md), `qa/home/oauth-aws-live-verification-2026-12-25.json`. Both AWS tables are in Seoul; after the initial PITR-off inspection, user-authorized activation was confirmed as On/7 days at 16:21/16:22 KST. Latest changes: `qa/home/account-operations-activation-2026-12-25.json`. Vercel currently runs an older deployment in US IAD1 without the new auth/save APIs. Local Seoul configuration/recovery schedule is undeployed.
- Verify AWS/Vercel/Gmail/social-provider roles, countries, data, periods, contracts, transfer basis and refusal consequences; update both policy languages. A region setting alone does not establish wholly domestic processing.
- Verify console permissions, callbacks, approval and real signup/linking/reauthentication/deletion with test accounts. Do not enable unverified providers. Google testing status, NAVER development restrictions, GitHub's absent client secret and Kakao detail re-login remain outstanding.
- Draft notice targets are seven days for ordinary changes and thirty for materially adverse changes/closure. Establish statutory individual notice/consent separately; notice cannot substitute for required consent.

### Operator-confirmed scope

The individual developer without business registration is also privacy officer and handles complaints. Access is not restricted to a specific country; there are no plans for monetization, advertising or behavioral analytics. Accounts retain age-14+ conditions. The user requires their legal name to remain private, using the operating name and actual responsible role. Keep the existing email as the default contact. The user authorized a designated personal phone number only if legally necessary. Do not copy the number into the repository, verification reports or logs; configure it safely when actually needed for publication. No number has been registered with an external service or published. Legal sufficiency and phone-disclosure necessity remain unresolved; adding a number alone must not clear pending markers or publication gates. Assess actual countries served, overseas-use scale and applicable law separately.

Mail and AWS are preferred for error collection, mail delivery and backup. No particular AWS diagnostic/mail service was newly enabled. Before introduction, establish each route's purpose, minimum data, region/country, processor role, actual retention/erasure, costs and permissions. Existing Vercel hosting logs require separate verification. Never copy tokens, cookies, passwords, whole requests/responses or inquiry bodies to diagnostic events/alerts. Prefer minimum incident type, time, aggregate information and a restricted investigation reference in alert emails. A desired log period in documentation does not substitute for actual configuration.

### Retention-exception decision procedure

The default is no exception. A vague possibility of dispute does not warrant a hold label, and a label creates no legal basis.

| Situation | Handling |
| --- | --- |
| Specific statutory retention obligation | Confirm applicable provision, items and statutory period; separately retain only covered items |
| Actual dispute, rights request or preservation demand | Individually assess validity, processing basis and minimum scope; no blanket indefinite hold |
| Ordinary inquiry or diagnostic error | Erase at purpose end; existing up-to-90-day draft only for necessary ordinary inquiry follow-up, never automatically applied to error logs |
| Unclear basis or no end condition | Do not automatically apply an exception; obtain needed legal review without using review alone to postpone erasure of unnecessary information |

For each decision record minimum case reference, basis, purpose, items, authorized access, start, end condition and review date. Do not collect unnecessary new personal information. On expiry check originals, attachments, forwarded mail, local copies and platform residuals, retaining only minimum handling results. Do not apply paid e-commerce record periods wholesale to this free, ad-free service. No currently active exception is asserted.

## 2. Rights and data provision

1. Record minimum intake time, request type/scope, handler and applicable statutory deadline. Establish category-specific deadlines/exceptions rather than inventing a common period.
2. Verify through the signed-in account and linked social authentication. If access is lost, first offer another linked method or provider recovery. Matching names, sender emails or game progress alone never proves ownership.
3. If recovery fails, individually assess minimum additional verification and safe delivery. Do not disclose, transfer or erase on insufficient proof; explain reasons and reconsideration routes. Verify only necessary representative authority/intent. Never request passwords, tokens or unnecessary ID copies.
4. Select only the subject's information; do not deliver others' data, sessions, tokens or raw internal security records. There is currently no bulk-download UI. Safe email-request data provision needs actual extraction/delivery verification before use; it is not an implemented automatic feature.
5. Explain the outcome or legally permissible delay/restriction, timing and appeal method. Accept reconsideration through the contact address without limiting statutory remedies, mediation or litigation. Verify official remedy contacts and category-specific legal deadlines before publication.

## 3. Inquiry-mail retention and erasure

- Keep minimum information necessary for answers/rights handling while open. Tell senders not to send passwords, tokens or excessive personal data; remove unnecessary received information.
- Track open/closed/separate-hold status and closure date. Erase without delay when the purpose ends. Only ordinary inquiries with a remaining follow-up need may remain for up to 90 days after closure, with earlier erasure when unnecessary. Ninety days is neither a statutory period nor a guarantee of lawfulness.
- Review closure/hold lists at least monthly without using that schedule to delay required erasure. Restrict separate dispute/statutory holds to a recorded basis, scope, end condition and next review date; erase when the hold ends.
- Check sent messages, threads, attachments, trash, local downloads and other copies. Archiving/labels are not deletion. Verify Gmail/other platform residual handling. On 2026-12-25, intake/processing/closed-review/separate-hold labels were placed under `Project/Codigdex/문의`, with a new-inquiry-candidate intake filter. One candidate conversation (two received/sent messages) remains pending classification, without assuming closure or deleting it. The filter only labels messages addressed to the operator with Codigdex/코딕덱스 in the subject, excluding known tool-notification senders. Other subjects require manual review. Closure dates, hold bases and deadline-based automatic erasure are not implemented; receipt age is not closure age.
- Retain technical lessons separately only in a form that cannot identify individuals, checking reidentification risk. This does not justify permanent raw messages. Legal bases and actual erasure still need verification.

## 4. Failed deletion and keys

Retry only server-recorded targets through protected recovery routes, never caller-injected account ids. The local daily schedule is nominally 03:00 KST, not live. Jobs become eligible after one hour; a scheduled run processes at most twenty jobs and ten pages. Check failures, backlogs and ambiguous active signups, using an authorized manual path if needed. No 24-hour completion promise is made. Live alerts, response ownership, deployment secrets and execution verification remain outstanding.

Unfinished work has no TTL and contains no email, token or password. Do not leave permanent failures unattended: record minimum cause, next action and review date. Remove unnecessary completed work.

Keep operational secrets out of repositories, mail and logs. Apply MFA, least privilege and access review, verifying actual settings. The auth secret also protects encrypted provider tokens; blindly replacing it may break decryption. Before rotation, test supported migration, recovery and existing-token continuity in isolation. This document does not implement automatic rotation.

## 5. Backups and safe restore

The target is a **rolling seven-day recovery window**, not weekly execution. User-authorized PITR activation for both tables was confirmed On/7 days on 2026-12-25. The available history grows from activation. Additional charges apply; actual billing, restore permissions, final erasure, other backups and provider system copies need separate verification. AWS documents a potential 35-day system backup when a PITR-enabled table is deleted; seven days is not the maximum lifetime of every copy.

1. Restore to an isolated table inaccessible to the service role, with minimum operator access. Never replace production wholesale.
2. Determine eligible owners from current trustworthy live auth/profiles. Never bulk-restore old auth users, sessions, tokens or connections.
3. Select only necessary saves; exclude deleted, missing or uncertain owners. Recheck active ownership immediately before writes and prevent/verify races with withdrawal.
4. If the live identity authority is also lost, stop for a separately reviewed disaster-recovery plan. Do not infer deletion status from old backups. No deletion-ledger implementation is claimed.
5. Exercise deleted-account exclusion, access isolation and copy erasure; record results without personal data. Actual restore tooling/exercises remain unverified; this document alone does not implement safe recovery.

## 6. Incidents, restrictions and closure

Record awareness time, impact and handler; contain harm, revoke sessions/permissions through approved mechanisms and address exposed secrets. Preserve only necessary evidence with restricted access; never copy tokens/raw personal data into ordinary logs. Immediately assess PIPA Article 34 and Enforcement Decree Articles 39/40 notification/reporting criteria and timing. A qualifying 72-hour reporting rule is not a universal grace period for every incident. Give preliminary notice and supplement facts where required. Legal classification, actual contacts and exercises remain unresolved.

Restrict only functions/durations needed for verified intrusion, impersonation or disruption risks; record evidence/review conditions. Give prior notice where possible, promptly explain urgent action, accept email appeals, reassess evidence and explain maintenance/narrowing/removal. An appeal alone never triggers permanent erasure.

For closure, review the thirty-day advance-notice target and statutory individual notices; announce the request window, social verification, safe delivery and deletion schedule. Verify actual extraction/delivery and separate live/backup/mail/log erasure. Retain only items with a remaining established basis, separately managed. Never waive intentional misconduct, gross negligence or non-excludable statutory liability.

## 7. Content rights

Verified evidence is the software MIT notice in root `LICENSE`, not a completed provenance/licensing audit of every asset. Before publication, record actual sources/contracts, authors, licenses, attribution and modification/redistribution scope.

| Category | Evidence required | Status |
| --- | --- | --- |
| Source code | Root `LICENSE`, dependency-specific licenses | Project MIT verified; dependency notices need checking |
| Art, sprites, fonts | Sources/licenses for `packages/game-assets/files/` and actual uses | Pending |
| Music/sound effects | Source, generation/creation evidence, distribution rights | Pending; do not retrieve external protected music for verification |
| Educational text/questions | Authorship/source, permission, quotation scope | Pending |
| Provider logos/names | Provider brand guidelines/trademark conditions | Pending; not blanket-authorized by project MIT |

## Official review materials

- [PIPA](https://www.law.go.kr/LSW/lsInfoP.do?lsId=011357): check applicable provisions including Article 15 consent disclosures, Article 21 erasure, Article 28-8 transfers, Article 30 policies and Article 34 breach notification.
- [Enforcement Decree](https://www.law.go.kr/lsInfoP.do?efYd=20260911&lsiSeq=289537): assess rights and breach-notification/reporting criteria and deadlines against the actual facts.

Checking legislation does not establish completed professional legal review.


## 2026-12-26 verification follow-up

Both isolated PITR restores and eight QA-only replay-safety cases passed; see `qa/home/release-readiness-2026-12-25/restore-results.json` and `qa/home/release-readiness-2026-12-26/progress.json`. This is not a general production replay tool. Verification scripts now require the exact codigdex-deployer IAM principal and refuse root before data access. Authentication uses the current named Secrets Manager account secret. Two independent recovery values are also kept there as protected operator copies and as Sensitive Vercel Production variables. When rotating recovery credentials, update the matching store/deployment variable and redeploy, preserving BETTER_AUTH_SECRET/provider values; verify both manual and scheduled authentication. Do not put values in tickets, commands, logs or mail. Optional copies must be distinct from each other and the auth key and at least 32 characters; current generated values are longer. The auth loader returns only auth/provider options, never the recovery copies. Per-client budgets precede the global ceiling, so a request rejected by that ceiling may already have used its client budget. Missing/non-Vercel trusted address metadata shares a fallback budget; a Vercel deployment must verify header behavior. Recovery logs contain only fixed kind/phase/step enums; actual failure-alert email delivery remains unverified.


## 2026-12-26 operational hardening and release hold

Production publication is on hold; release PR #297 is Draft. These working-tree improvements do not establish a live deployment. See [current readiness and remaining verification](ACCOUNT_READINESS_2026-12-26.md).

Recovery records retain creation time for new jobs, attempt count, last attempt/failure times, a fixed failure-stage enum and an ambiguous-signup review flag. Legacy records remain readable; unknown creation times are not invented. Failure metadata updates require the same lease/attempt, preventing stale workers from overwriting newer diagnostics. No mail body, token or exception message is stored. The route stops starting new jobs after a 45-second budget and returns 503 for deferred/failed work. An in-flight SDK call may still overrun this budget. The next authorized run must resume durable work. These logs/flags do not establish delivered operator alerts.

The local runtime defaults to `codigdex-deployer` and checks each refreshed access key with STS, rejecting root or unavailable identity before data access. Production continues to use only OIDC. Deletion intent/proof signatures use distinct HKDF-derived purpose keys; pre-change deletion cookies require fresh reauthentication. The main auth/provider-token encryption key is unchanged; this is not an encryption-key rotation procedure.

Keep an operator-only mailbox metadata register under ignored `.local/account-operations/`. Start from `infra/operations/inquiry-retention.example.json`, replacing example cases locally. Run `node scripts/deploy/inquiry-retention-plan.mjs --input .local/account-operations/inquiries.json`. Do not commit real case identifiers, content or legal-basis details. The planner is read-only: opaque case references and review actions only, without Gmail changes or legal certification. Closed cases without a remaining recorded purpose are due for erasure review immediately. Necessary follow-up needs a reason and an end within 90 days of closure; this maximum operating limit is not automatic permission to retain. Separate holds need a basis/end condition/review date and explicit release. Overdue reviews are flagged, not silently extended. Map the register to threads privately, check all copies and record actual erasure separately. Existing labels/filter do not perform these steps.

`npm run check:operations` verifies the planner and is included in CI. `node --import tsx scripts/deploy/verify-aws-recovery-queue.mjs --allow-test-writes` checks cursor wrap, concurrent claiming, stale diagnostic fencing and legacy metadata using UUID-isolated QA queue/cursor partitions after the exact IAM-principal guard. Cleanup does not consume the shared production queue or create real provider users.


### Independent-review corrections, 2026-12-26

The approved local read-only Claude review and PR #299 review found additional operational concerns. Review flags are now sticky: a later transient error does not clear them, and a third failed attempt also raises review without stopping deletion retries. When time runs out, an inclusive `resumeAt` cursor makes the next invocation revisit the first unstarted job rather than skip the entire returned batch. Concurrent cursor writers may still cause rereads; conditional job claims prevent duplicate ownership. Failure-record errors retain the original failed result and emit two separate fixed-stage events. A 503 for deferred work is intentional backlog alerting, not proof of a total service outage.

The mail planner now flags unreleased holds whose review date is overdue or more than 30 days ahead, including holds on open cases. This is an operating review cadence, not a determination of lawful retention or an instruction to erase an active valid hold. Tests cover future holds, released holds, expired follow-up and the far-future review-date loophole. Exact IAM live queue tests additionally prove sticky flags and immediate inclusive resumption. No real mailbox messages were deleted.


### Deployed-build and policy verification findings

The protected unpromoted candidate at source `7457286` failed on Vercel: the web application imported `@codigdex/game-cloud` without declaring it as a runtime dependency. A root local install hoisted the workspace and concealed the omission. The fix declares it, includes it in Next transpilation and makes the package-boundary check reject undeclared web runtime workspace imports. The public domain stayed on the prior deployment. A local build alone is not the deployment acceptance result; a successful candidate rebuild and real runtime requests remain required.

Google's official Audience documentation exempts requests limited to basic name/email/profile scopes (including the app's openid/email subset) from the trusted-test-user-list restriction. Zero test users is therefore not by itself a login blocker. Actual requested scopes, credentials and consent still need testing; branding/policy preparation is separate. See https://support.google.com/cloud/answer/15549945 .

The current Korean safety standard Article 8 requires access records for accessors other than the data subject, generally for at least one year, with longer cases to assess. This does not mean retaining every visitor request or inquiry for a year. Verify administrative/service-access audit scope, minimum fields, restricted tamper-resistant storage and review separately. A Hobby runtime-log UI showing one hour of logs does not establish those controls or the lifetime of every provider copy. No new audit trail or alert delivery is claimed. Source: https://www.law.go.kr/LSW/admRulLsInfoP.do?admRulSeq=2100000281400 .

## Current flow and operational inspection, 2026-12-31

This section supersedes the historical reauthentication/deletion-proof-cookie descriptions above. Deletion now uses the signed-in account panel and one confirmation, without separate social reauthentication, preparation cookies or deletion-proof cookies. The server validates the session and requested owner and restricts browser mutation origins. Adding or individually unlinking sign-in methods retains the recent-login requirement. Direct deletion through public authentication paths is blocked; session-independent recovery retains its separate operator authentication.

NAVER approval, fresh signup after actual deletion, internal record cleanup, user-approved removal of a remaining Google grant, Kakao disconnection history and absence from GitHub authorized apps were verified. Provider revocation remains best effort. The fresh QA account is retained and must not be arbitrarily deleted for additional testing.

Generate the minimal operational inspection policy with the following command. An administrator must review it before application; generating it grants no access.

```sh
node scripts/deploy/project-iam-policy.mjs 611913894051 --operations-read
```

The output matches `infra/aws/account-operations-read-policy.json`. It contains exactly 14 read actions for budget, cost, trail, alarm, log-group and SNS metadata. The budget is limited to `codigdex-account-monthly-40usd`, SNS to QA/production recovery topics, with available regional/resource restrictions. It excludes account records, secret values, log messages, IAM administration, publishing and configuration writes. Creating alert resources and publishing metrics require separate permissions.

Verification scripts retain the exact `codigdex-deployer` IAM identity guard, rejecting root/other identities, and retain TLS validation. Budget, cost and alarm metadata reads currently lack permission. Review/apply the minimal policy through an administrator session, then retry with the same verification identity.

The public project's active schedule list remains empty. A successful manual authenticated call is not evidence of real scheduler dispatch or received alert mail. Monitoring and the USD 40 monthly budget remain unverified until actual application/delivery evidence exists. Follow the [operating facts table](ACCOUNT_PUBLICATION_FACTS.md) for publication conditions.
