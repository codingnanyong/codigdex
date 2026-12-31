---
status: draft
version: "2026-12-31"
effectiveDate: "TBD"
operatorName: "codingnanyong"
contact: "codingnanyong@gmail.com"
---

# Codigdex Privacy Policy (draft)

[한국어](../kor/PRIVACY_POLICY.md) · **English**

> **DRAFT — not in effect.** This policy has not been legally reviewed or
> published. Items marked **[PENDING]** — effective date, verification of the
> next Vercel deployment region, subprocessors, international transfer, log
> retention, legally required retention, the permission items configured in each
> provider console, and the operator follow-up for a failed final deletion step —
> must be confirmed before publication. It is meant to be checked
> against the Personal Information Protection Act (PIPA), including Articles
> 22-2 and 30 (see privacy.go.kr and law.go.kr). Account saving stays disabled
> while this document is a draft.

> **2026-12-25 operating decisions:** individual operation, social authentication/reauthentication, deletion retry code, draft seven-day general/thirty-day adverse-change notices. The backup target is a rolling seven-day recovery window; the inquiry draft requires purpose-limited erasure, with up to 90 days after closure only where follow-up remains necessary. Seven-day PITR activation for both tables is verified; other actual settings and category-specific legal bases remain unresolved. This does not establish completed legal approval, overall operational verification or publication.

## 1. Controller and contact

An individual developer without business registration operates this service under the name **codingnanyong**. The operator also serves as privacy officer and handles inquiries/rights requests. Privacy inquiries and requests go to the operator's personal mailbox, `codingnanyong@gmail.com`. Using a personal mailbox does not remove the service's data-protection or erasure obligations.

The operator requests that their legal name remain private, using the operating name and responsible role for identification. The email above is the default inquiry/rights channel. Use of an operator-designated phone number is authorized only if legally required for publication. The personal number itself is not recorded in this public-repository draft.

**[PENDING: legal sufficiency of an individual operator withholding their legal name and using an operating name/responsible role and email contact; whether a phone number must be disclosed. Adding a phone number alone does not establish sufficient identity disclosure. Publication stays blocked until a lawful presentation is established.]**

Access is not restricted to a particular country and is intended to be available to anyone; accounts retain the age-14+ self-declaration condition. There are no plans for monetization, advertising or behavioral analytics. Overseas accessibility does not establish completed foreign-law review or legal compliance in every country. **[PENDING: applicable-law review against actual overseas use.]**

## 2. Guests

Guest play (all ages) does not create a new account and does not persist game
progress: guest progress stays only in the page's memory and is not stored by
us. Necessary authentication and consent cookies are separate from that
memory-only progress; they are used for sign-in and for session checks or
renewal (see section 10).

## 3. What we collect for accounts (age 14+)

Only the minimum data needed for accounts is processed, without marketing use.

| Category | Data | Necessity |
| --- | --- | --- |
| Social authentication | Provider, stable provider account id, email and email-verification flag | Distinguish/authenticate accounts and display the signed-in account; matching emails never automatically merge accounts |
| Sessions and connections | Session/account records, encrypted access and refresh tokens | Maintain login, explicit linking/unlinking, attempt provider revocation on deletion |
| Consent | Terms/processing-consent versions, time, self-declaration of age 14+ | Evidence of consent and the account age restriction |
| Game saves | Up to three slots: checkpoints, captures, careers/projects, locale, review, quiz exposure, learning feedback, source events and music settings | Save and restore progress |
| Rate limits | HMAC-transformed authentication/client request identifiers, counts and expiry values; per-account counters | Prevent abuse. HMAC transformation alone is not treated as proof of anonymisation |
| Recovery | Internal account id, signup/deletion operation, phase, retry time and processing cursor | Clean up interrupted signup and retry deletion; no email, token or password is added |

The account UI does not request social passwords, payment details, phone number, birth date or location. Personal names, avatars and ID tokens are discarded; the persisted name is `Codigdex Player`. Session IP/user-agent fields are cleared on creation/update. The Vercel-provided connection IP is nevertheless processed transiently to prevent abuse of authentication and account APIs. An HMAC of the rate-limit key incorporating it is persisted with counts in separate security records; the raw IP is not stored in these counters. Not all IP-related processing ends in memory.

Scopes are Google `openid email`, GitHub `user:email` and Kakao `account_email`. NAVER uses its console-configured basic identifier and required email without an additional profile scope. Operator QA confirmed all four connections. NAVER login review approval was verified from the 2026-12-28 approval email and applied-service console state. Fresh signup using the same NAVER account after deletion was also verified on 2026-12-30. Provider approval does not establish publication of this policy or completed operational readiness.

The operating plan limits error diagnostics to minimum technical information needed for reliability, security and recovery, prioritizing mail and AWS. Actual collection routes, stores, mail-delivery settings and periods remain unverified. Account code contains structured-event/failure-count logging, which does not establish live AWS error collection or email alerts. Before introducing collection, establish items, purposes, periods, processors and international handling; exclude tokens, cookies, passwords, whole requests/responses and inquiry bodies from diagnostic logs.

On 2026-12-26, a protected operator-only candidate passed actual Google signup, changed game-progress saving, login/restart restoration, deletion reauthentication and user-approved deletion. Verification found no remaining corresponding user, connection, session, profile, save, account-counter or signup/deletion recovery records; Codigdex was absent from the owner's Google linked-app search after deletion. This does not certify other providers or completed legal review of public policies.

Hosting/provider operational logs are a separate processing scope. On the verified Vercel Hobby plan, official documentation specifies a one-hour default runtime-log dashboard window. This does not guarantee final erasure of internal platform copies or other logs. **[PENDING: category-specific processing, internal retention, access and separate administrator-access recording/review. CloudTrail/alarm metadata reads are currently denied to the working IAM user.]** [Vercel runtime logs](https://vercel.com/docs/logs/runtime).

## 4. Children

Accounts are offered to users who self-declare age 14+. Social authentication confirms control of the social account, not a legal name, phone number or actual age. Under-14 registration is not offered; unsaved guest play remains available. **[PENDING: legally reviewed restriction, erasure and notification procedure if an under-14 account is discovered.]**

## 5. Retention and deletion

Account/game records are retained until account deletion. Server sessions expire 30 days after creation/update and may renew at most daily during use. Provider tokens remain encrypted while needed for a connection; internal copies are removed on unlink/deletion. Unlinking alone does not revoke the provider grant. **[PENDING: separate token-retention limit and legally required retention categories/bases.]**

Choose deletion in the signed-in account panel and confirm once to request deletion. There is no separate social reauthentication or deletion-specific cookie. The server validates the session, requested owner and browser request origin. Adding or individually unlinking sign-in methods retains its separate recent-login requirement. Codigdex does not receive social passwords.

The server makes a best-effort provider revocation attempt, marks the live profile deleted to block writes, removes save slots/account counters, auth user/connections/tokens/sessions, then physically removes the profile. Completion is shown only after internal cleanup succeeds. Provider revocation failure does not block internal deletion; remaining grants can be disconnected in provider settings.

A recorded interrupted deletion survives loss of the user's session. Automatic retry code has a daily schedule. **On 2026-12-26, the protected operator validation candidate contained the schedule definition and independent protected secrets, but the current public deployment had no active schedule definitions. Actual correctly authenticated scheduler dispatch, missed-run detection and alert receipt remain unverified; automatic operation is not claimed.** Work becomes eligible after one hour; each scheduled run processes at most twenty jobs and ten query pages. Unfinished/failed work remains for later runs and a manual operator path exists. Backlogs/outages can delay completion; no 24-hour guarantee is made. Ambiguous active signups are preserved for operator review. **[PENDING: operational activation, failure alerts/operator response and live recovery verification.]**

Rate counters have an expiry timestamp sixty seconds after the window ends; DynamoDB TTL deletion is asynchronous. Per-account counters are also purged on deletion. Recovery tasks/internal ids remain until cleanup and are removed on task completion or cursor advancement. Recovery records have no TTL that could discard unfinished work. IAM metadata reads reconfirmed enabled TTL, deletion protection and seven-day PITR on both tables on 2026-12-26; this does not prove physical erasure exactly at expiry.

Deletion does not erase every copy everywhere simultaneously. The backup target is a **rolling seven-day recovery window, not a weekly backup interval**. On 2026-12-25, under user authorization, PITR was enabled for Seoul tables `codigdex-auth` and `codigdex-saves` at 16:21 and 16:22 KST respectively; the console confirmed On and 7 days. Recovery history accumulates from activation, not retroactively for seven days. Other backups/platform copies have not been ruled out. Continue verifying costs, restore permissions and final erasure. Restore in isolation and select only saves belonging to currently active, verified owners, preventing deleted-account resurrection. No promise is made that every copy disappears within seven days. **[PENDING: actual backup/log retention, legal bases and restore exercises.]**

Support uses personal Gmail without blanket indefinite retention. The operating draft retains only minimum information needed while handling a request and erases it without delay when its purpose ends. Only ordinary inquiries with a remaining follow-up need may remain for up to 90 days after closure; erase earlier when unnecessary. Ninety days is neither a statutory period nor a guarantee of lawfulness. Separate lawful holds require a recorded basis, scope, end condition and review date, followed by erasure. Keep technical lessons only in a form that cannot identify individuals; this does not justify permanent raw messages/attachments. Erasure includes sent replies, trash, downloaded attachments and other copies. **[PENDING: inquiry-specific necessity/legal review and actual mailbox erasure verification. Inquiry status labels and a new-inquiry-candidate filter were applied on 2026-12-25; closure-based automatic erasure and existing-message deletion were not performed.]**

| Category | Retention/erasure rule | Outstanding verification |
| --- | --- | --- |
| Auth user, saves, consent evidence | While the account exists; removed during deletion | Separate statutory retention only with an established basis |
| Provider tokens/connections | Encrypted while needed; internal copies removed on unlink/deletion | Provider retention/revocation outcome |
| Server sessions | Valid for 30 days after creation/renewal; renewable during use; deleted on withdrawal | Expiry is distinct from physical erasure; TTL delay |
| Rate counters | Expiry at window end +60 seconds; asynchronous TTL; owner counters purged on deletion | Actual residual lifetime/access control |
| Recovery work | No TTL before completion; completed work removed; failed/ambiguous work reviewed | Live schedule/alerts |
| Inquiries/attachments | Erase at purpose end; necessary ordinary follow-up at most 90 days after closure | Legal basis and actual mailbox erasure |
| Backups/platform/security logs | Category-specific verified periods/erasure required; backup target rolling seven days | **[PENDING: verify actual periods and processor scope before publication]** |

Retention exceptions are off by default. Only a specific statutory obligation or individually established lawful basis/necessity permits narrowly scoped separate retention. Record basis, purpose, items, start, end condition and review date; erase when it ends. Possible disputes or security concerns do not justify blanket indefinite account/inquiry/log retention, and e-commerce record periods are not automatically applied to this free service. Actual obligations and dispute-evidence processing need individual legal review.

An old session or renewed consent cannot recreate a deleted profile. A later explicit signup creates a separate account with a new id and cannot restore deleted saves.

## 6. Importing old browser saves

Saves kept in your browser from earlier versions are uploaded only if you
explicitly ask, only into empty account slots, and are removed from the browser
only after the cloud copy is confirmed and the original is unchanged.

## 7. Sharing, processors and transfers

We do not sell personal information or use it for advertising. We do not ask for
marketing consent, do not record one, and do not send marketing messages. The
repository contains no analytics or marketing SDK. Vercel Web Analytics and Speed Insights were disabled on 2026-12-25; this does not establish the absence of all operational logs/provider processing.

The account store is AWS DynamoDB in Seoul (`ap-northeast-2`). Both tables' region, active status, seven-day PITR, TTL and deletion protection were reconfirmed on 2026-12-26. The access-restricted operator validation candidate actually ran Vercel functions in `icn1`. The public address still serves the older US `iad1` deployment without the new auth/save APIs; the validation candidate was not publicly promoted. A function region does not establish that hosting control-plane, log and social-provider processing is wholly domestic. Authentication uses the selected provider; withdrawal revocation sends a token only to its issuer.

**[PENDING: AWS, Vercel, Google Gmail and social-provider roles (processor/independent processing etc.), data, purposes, countries, recipients/contact details, transfer timing/method, retention, legal transfer basis and refusal method/consequences. Confirm contracts, settings and lawful notice/consent before publication.]**

Deleting your Codigdex account does not by itself erase data held elsewhere. The
social provider keeps its own account and its own records; the hosting and
sign-in platforms keep their own operational logs and any backups they take; and
a message you send to the support address stays in that mailbox's thread until
it is deleted there. Those are separate scopes with their own retention, and we
do not promise that they are erased at the same moment as your Codigdex data.
Being a separate scope does not make them someone else's responsibility alone:
where a platform processes data on our behalf, we still have to establish how it
handles that data and to fulfil our own deletion duties.
**[PENDING: for each of them — the items held, the retention period and the
deletion procedure — must be verified before publication.]**

## 8. Security

Requests are authenticated to their owner; HTTPS, protected cookies, encrypted provider tokens and scoped short-lived cloud credentials are used. Shared atomic request limits and body-size limits apply. Deletion validates the session, requested owner and browser request origin. Recovery processes only server-recorded targets and requires separate protected credentials. Passwords, tokens and provider response bodies are excluded from logs.

**[PENDING: verify live permissions, key rotation/decryption continuity, access records, incident response/notification and recovery alerts. Development tests establish neither these facts nor legal approval.]**

## 9. Your rights

You may request access, correction, deletion, restriction and withdrawal of consent. In-game deletion requires a signed-in session and one confirmation; signup also authenticates the social account. Neither verifies a legal name or age.

Send inquiries/rights requests to `codingnanyong@gmail.com`. A matching sender email alone is not proof of account ownership; use the signed-in account and linked social authentication where possible. Social passwords, provider tokens and unnecessary identity-document copies are never requested. If access is lost, first use another linked provider or the provider's account-recovery process. If unavailable, assess minimum additional verification and a safe delivery method individually; matching names, emails or game progress alone never authorizes disclosure or account transfer. Verify representatives' authority and the subject's intent only as necessary. At intake, establish the request-specific statutory deadline and explain outcomes, delay/restriction reasons and appeal routes. Request reconsideration through the contact address without limiting statutory remedies, mediation or litigation. **[PENDING: legal review and operational verification of category-specific deadlines, minimum verification and official remedy contacts.]**

## 10. Cookies

Essential httpOnly session cookies, ten-minute consent and OAuth-state cookies are used. The current deletion flow does not use separate reauthentication-preparation or deletion-proof cookies. The auth library validates OAuth state/nonce. Keeping abandoned OAuth state in cookies does not mean separate signup/deletion recovery records never exist.

These cookies are separate from guest progress. Advertising/marketing cookies are not intentionally set. Vercel Web Analytics and Speed Insights were reconfirmed disabled on 2026-12-26. This does not establish an absence of providers' own security/operational logs.

## 11. Changes

The operating draft proposes seven days' notice for general changes and thirty for materially adverse changes, through in-service notices and this document, with individual notice where needed. Necessary urgent security/legal responses may precede notice, followed promptly by reasons and impact.

Distinguish typo/editorial corrections from new collection, purposes or transfers requiring consent. Obtain legally sufficient explanations/consent before applying consent-dependent changes; notice is not a substitute. **[PENDING: legal review of notice periods/channels, individual notice and consent-change procedure. These are not effective commitments yet.]**

## Verification update, 2026-12-31 (unpublished draft)

Actual deletion of a QA account linked to all four providers left no corresponding internal user, connection, session, profile, save, counter or recovery records. Fresh signup with the same NAVER account began with one connection and no save slots. A remaining Google grant was separately removed with user approval; Kakao disconnection history and absence from GitHub authorized apps were also checked. This does not guarantee future provider revocation success or immediate erasure of all copies. Remaining operational/contractual publication facts are tracked in the [operating facts table](ACCOUNT_PUBLICATION_FACTS.md). This draft and the operator-only QA policies have not been published as public-service policies.
