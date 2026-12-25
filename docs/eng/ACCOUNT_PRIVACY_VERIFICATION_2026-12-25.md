> **Follow-up changes:** distinguish earlier verification records from current code; also read the final operating-decisions addendum.

# Account privacy verification (2026-12-25)

*Sibling report: [Korean](../kor/ACCOUNT_PRIVACY_VERIFICATION_2026-12-25.md).*

> **This is a record of a working day, not a release or a legal conclusion.**
> Nothing was merged into `main`, deployed, tagged, released or published on
> 2026-12-25. The legal documents stay `status: draft` with
> `effectiveDate: TBD`, and `NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED` is still
> unset, so account saving remains closed. No live OAuth sign-in and no live
> DynamoDB persistence check was performed in this task.

## Scope

| | |
|---|---|
| Date | 2026-12-25 (Asia/Seoul) |
| Branch | `feat/account-privacy-verification`, local, based on `d0fbc07d` |
| `develop` tip | `0a2daa5e` (unchanged today) |
| `main` tip | unchanged today |
| Owner of this report | Claude (documentation only) |
| Reviewer | Codex (owns the code change; reviewed this documentation and the corrections are reflected here) |
| Code under review | `packages/game-cloud/src/{store,dynamoStore}.ts`, `web/lib/account/{serverAuth,providerConfig}.ts` |
| Tests under review | `web/test/sync/{cloudAuthLifecycle,awsAccount,dynamoPrivacy}.test.ts` |

This report documents the **current working tree**. The code is Codex's change;
where this report describes behavior, it describes what the source files do as
read today, not a deployed or legally approved result. Codex reviewed this
documentation and its corrections are applied here.

## 1. Decisions this work is built on

Confirmed by the operator and now reflected in the drafts:

| Decision | Where it lands |
|---|---|
| Collect the minimum information the feature needs, and justify each item by purpose | `PRIVACY_POLICY.md` §3 (the table is now "why it is necessary", not just "purpose") |
| All inquiries and rights requests go to the personal address `codingnanyong@gmail.com` | `PRIVACY_POLICY.md` §1, §9; `TERMS_OF_SERVICE.md` §11 |
| Account data is deleted immediately on account deletion — no waiting period | `PRIVACY_POLICY.md` §5; `AWS_ACCOUNT_SYNC.md` "Deletion" |
| No marketing: no marketing consent, no marketing messages, no advertising use | `PRIVACY_POLICY.md` §7, §10 |

## 2. What the account feature now collects, and why each item is needed

Read from the source files listed above.

- **Email address, plus the provider's stable account identifier and its
  `emailVerified` flag.** The identifier is what actually keys the account; an
  email can change at the provider and is not a stable key
  ([OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect)
  — `sub` is stable, email is not). The verified flag is what the linking rules
  act on: NAVER never asserts a verified email, which is why it is the only
  entry in `trustedProviders` and why linking it needs an explicit, fresh-session
  request.
- **Encrypted provider access and refresh tokens.** Needed to keep the linked
  identity usable and, on deletion, to ask the provider to revoke its own grant.
  `encryptOAuthTokens: true`.
- **Essential session records, consent versions with their timestamp and the
  age-14+ declaration, and the game saves themselves.** Consent records are the
  proof of consent and the minimum-age gate; the saves are the purpose of the
  account.

What is **not** persisted:

| Not stored | How it is prevented |
|---|---|
| Personal display name and avatar | `mapProfileToUser` returns a placeholder, and the user `create.before` **and** `update.before` hooks overwrite `name` and `image` again, so a later profile sync cannot reintroduce them |
| App session IP address and user-agent | Session `create.before` and `update.before` hooks set `ipAddress: null` and `userAgent: null` |
| Provider ID token | Account `create.before` and `update.before` hooks set `idToken: null` |
| A pending link's email and user id in a database row | `storeStateStrategy: "cookie"` keeps the OAuth state in Better Auth's encrypted, httpOnly 10-minute cookie, so the library's state and nonce checks are unchanged and an abandoned attempt leaves no verification row |

Requested scopes are the minimum per provider: Google `openid email` (with
`includeGrantedScopes: false`), GitHub `user:email`, Kakao `account_email`.
`includeGrantedScopes: false` only omits the incremental-authorization parameter
from the request; it is **not** a revocation, so a scope granted earlier may
still exist at the provider and appear in a returned token.
**NAVER's console permission items are still unconfirmed**, and NAVER keeps the
library default scope in code.

IP addresses can still be **processed transiently** while a request is served —
authentication, rate limiting — without being written to the account records.
Hosting and provider operational logs and backups are a separate storage and
processing scope with their own retention; both documents now say so instead of
implying our deletion covers them, and both also say that being a separate scope
does not remove the operator's own duties — how each processor handles that data
still has to be established, and the operator's deletion obligations still apply.

**Marketing.** The app does not intentionally collect marketing data and never
sets a marketing consent. A repository audit for analytics and marketing SDK
imports (`@vercel/analytics`, Sentry, PostHog, Mixpanel, Amplitude, GA/gtag,
Hotjar, Datadog, Firebase Analytics, Meta pixel) found **no match in source or
in the dependency lockfile**. Platform dashboard settings on the hosting and
provider side remain **UNVERIFIED**.

## 3. Deletion, stated accurately

A successful `DELETE /v1/account` response means the **internal cleanup** in
steps 2 to 4 completed. Step 1 is best effort and does not decide that result:

1. best-effort provider revocation is attempted for each linked identity;
2. the game profile is marked deleted, its consent values removed, and every
   save slot deleted (via a fully paginated `Query`);
3. Better Auth purges the auth user, its linked-account rows with their stored
   encrypted tokens, and all of its sessions;
4. `finalizeDeletion(userId)` — the user id is its only argument, no timestamp —
   **physically deletes** the `PROFILE` item with `DeleteItem`.

There is **no 24-hour tombstone TTL** any more; deletion does not wait on
DynamoDB's asynchronous expiry
([TTL docs](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html)).

Three things the documents now refuse to claim:

- **A failure is not a deletion.** Every internal step propagates its error; the
  API does not report a failed request as a completed deletion and there is no
  automatic background recovery. A repeated delete is allowed so the player can
  retry — but only while a valid sign-in and session remain.
- **A final-step failure can leave a marker.** Because step 4 runs after step 3,
  a failure there leaves a `PROFILE` item with `state = deleted` and no consent
  or game data, after the auth records are already gone. The account is unusable
  and cannot be recreated. At that point the player has no session left, so the
  user-side retry no longer applies and clearing that item needs operator
  follow-up — **which is not implemented.**
- **Deletion is not simultaneous erasure everywhere.** The provider's own
  records, platform logs and backups, and a Gmail support thread are separate
  scopes. The drafts no longer promise that they disappear at the same moment.

**Consent cannot resurrect an account.** `consent` is conditioned on
`#state = :active`, so it only updates an existing active profile; the trusted
`createProfile` path, conditioned on `attribute_not_exists(pk)`, is the only way
a profile is created, and it runs solely from the auth user-creation hook. An old
token therefore cannot bring back a deleted account. What stays possible is a new
explicit sign-up: it creates a separate account with a new internal identifier
and no link to the deleted identity or its saves.

**Sign-up failure is compensated, not atomic.** The auth user is inserted before
`user.create.after` runs, so if `createProfile` returns false or throws, the hook
rolls the user back with `internalAdapter.deleteUser`, fails the request with a
generic API error, and — if the rollback itself fails — logs the fixed event
`codigdex.account.signup_cleanup_incomplete`. An ambiguous write acknowledgement
or a persistent outage can still leave the two writes out of step; that residual
non-atomicity is not resolved.

**Session creation is gated twice.** `session.create.before` refuses unless an
`active` profile already exists, and `create.after` re-checks the profile and the
auth user, deleting the session row it just inserted if a deletion raced it.

**Provider revocation stays best effort.** A missing or unrefreshable token, a
provider outage, or an unconfirmed response leaves the grant in place; the player
may have to disconnect Codigdex in the provider's own settings. Only the
provider name is logged, with no user id, token or response body.

## 4. Verification scope

### Passed locally (2026-12-25)

| Check | Result |
|---|---|
| `web` unit and integration tests | 1071 passed |
| `mobile` tests | 178 passed |
| Account browser checks | 9 passed |
| Targeted re-run: authentication, credentials, account API | 46 passed |
| `web/test/sync/dynamoPrivacy.test.ts` (DynamoDB command shapes) | 6 passed |
| Production build (`NODE_TLS_REJECT_UNAUTHORIZED=1`) | passed |
| Root typecheck, lint, `npm run check:agents`, `npm run check:scripts` | passed |
| Script write gate | passed; `--allow-test-writes` not used |

The process this work inherited starts with `NODE_TLS_REJECT_UNAUTHORIZED=0`,
which the account runtime refuses outright. The initial targeted tests and the
static checks inherited that `0`; the **final** full `web` and `mobile` suites,
the final account browser checks, and the successful production build were
subsequently run with `NODE_TLS_REJECT_UNAUTHORIZED=1`. The earlier runs and the
static checks therefore establish nothing about live OAuth verification, and the
local preview server stays legal-gated throughout — none of this is live
OAuth/TLS validation.

**Code review.** Claude's review of the change raised two blocking findings;
both were fixed, and the follow-up review reported **no blocking findings**. One
further QA-only note was also applied to `scripts/deploy/verify-aws-account.mjs`:
it now mirrors the adapter's `atomicUniqueness: true` and tracks an unexpected
duplicate row for cleanup. That script is QA tooling; no application code was
changed for it. It also creates its profile through the trusted `createProfile`
path and asserts that consent and writes are blocked after a purge — but **it
was not executed against live AWS in this task**, so none of it is a live-write
verification.

### What these checks are not

The lifecycle tests run real Better Auth against an **in-memory adapter**, and
the Dynamo tests assert command shapes against an **injected `send` stub**. Both
are clearly isolated doubles: they prove the code's intent, not live DynamoDB or
live OAuth behavior.

Not performed in this task, and therefore **UNVERIFIED**:

- Real production OAuth sign-in, callback, linking or revocation with any
  provider. Local provider credential pairs are absent, and the legal documents
  are drafts with the publication flag false, so account mode cannot even start.
- Live DynamoDB persistence, TTL configuration, backups and log retention. The
  SDK metadata attempt in this environment failed with
  `CredentialsProviderError` — the `codigdex` local profile could not be loaded.
- Anything implied by `qa/home/aws-secrets-manager-handoff.json`. That file is a
  **historical handoff record from earlier work, not a new verification.**

No production data or secret value was read. No key rotation, IAM change or real
user change was made.

## 5. Remaining launch blockers

1. **Legal review and publication of all four documents.** Effective date, the
   operator's legal identity details, and any legally required retention are
   still `[PENDING]` and must not be invented
   ([PIPA](https://www.law.go.kr/LSW/lsInfoP.do?lsId=011357) — minimisation and
   erasure, with its exceptions still to be checked against this service).
2. **Provider console confirmation.** NAVER permission items; Google's consent
   screen after `profile` was dropped from the request; Kakao app creation and
   whether its email permission needs a business-app conversion; NAVER review
   approval before public sign-in.
3. **Live persistence facts.** Table TTL settings, point-in-time recovery
   decision, CloudTrail coverage of secret reads, and platform log retention —
   the privacy policy cannot state retention until these are read from the real
   account.
4. **Operator follow-up for a failed final cleanup.** No procedure, monitoring or
   retry exists for a leftover `state = deleted` marker.
5. **Identity verification for email requests.** The personal support address can
   receive rights requests, but the method for confirming the requester is the
   account holder — without ever asking for a social password or token — is not
   defined yet.
6. **Unused TTL declaration.** `infra/aws/account-stack.json` still enables TTL on
   `expiresAt` for `codigdex-saves`, an attribute deletion no longer writes.
   Remove it or record why it stays.
7. **Residual non-atomicity on sign-up.** The user-insert and profile-write pair
   is compensated by a rollback, not atomic. An ambiguous write acknowledgement
   or a persistent outage can still leave them out of step, and nothing detects
   or repairs that today.

## 6. Next steps

- Walk the console items in blocker 2 with the operator present, one at a time.
- Read the live table and logging configuration (blocker 3) and write the
  retention text only from what is actually read.
- Decide and document the operator follow-up in blocker 4 before publication,
  since the privacy policy currently has to describe it as missing.

## References

- Google, [OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect)
  — `sub` is the stable identifier; email is not.
- AWS, [DynamoDB Time to Live](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html)
  — TTL deletion is asynchronous, which is why deletion no longer relies on it.
- [Personal Information Protection Act](https://www.law.go.kr/LSW/lsInfoP.do?lsId=011357)
  — minimisation and erasure duties; the exceptions have not yet been checked
  against this service.


## 2026-12-25 follow-up operating decisions and security code — not deployed

This follow-up adopts individual operation, social authentication/reauthentication, automatic failed-deletion retry and draft seven-day general/thirty-day materially adverse change or closure notices. The user expressly authorized Codex to edit documentation for this task. Earlier verification counts remain historical and are not evidence for this new change.

- Local `web/vercel.json` schedules `GET /api/internal/account-recovery` at `0 18 * * *` (UTC, nominally 03:00 KST). Hobby daily execution may be imprecise. A separate protected `CRON_SECRET` of at least 32 characters authenticates scheduling; manual POST uses `CODIGDEX_ACCOUNT_RECOVERY_SECRET`. Deployment, live execution and alert integration remain unverified. Scheduled runs process at most twenty jobs and ten query pages, with one-hour eligibility/retry delay; no completion deadline is guaranteed.
- `POST /api/cloud/reauth` accepts only the current authenticated owner and a linked provider. The OAuth callback grants five-minute deletion proof only to a new session for the same account/provider. A final user delete click is still required; direct `/delete-user` calls also enforce proof. This confirms social-account control, not legal name/age. Provider SSO may avoid another password entry.
- Signup profile/recovery phase commits are transactional. Signed deletion cookies, HMAC rate identifiers/counts and internal-id recovery records exist and must be explained in the privacy policy. TTL timestamps do not mean immediate physical removal. The saves-table `expiresAt` TTL now expires rate counters, so the earlier unused-TTL finding no longer applies to follow-up code.
- Seven-day backups remain a proposal, with retention versus execution interval unresolved. No live AWS backup configuration changed. Before enabling, assess deletion reapplication and final residual retention.
- Indefinite personal-Gmail inquiry retention is the operator's wish, with legal basis, purpose-specific necessity/period and rights/erasure procedures unresolved. It is not published as a legally approved policy.
- Required operator identity, processors/international handling, log/backup retention, provider review/scopes, incident response, legal rights deadlines and asset licenses remain to be verified. Documents containing unresolved `[미정]`, `[PENDING]`, `TBD` or `TODO` fail publication checks even if metadata says published. Terms/privacy remain `draft` with effective date `TBD`.

This section is the current local-code/decision addendum; earlier implementation gaps describe their earlier snapshot. No legal approval, live OAuth/AWS verification, deployment or publication is claimed.

References: [PIPA Article 21](https://www.law.go.kr/LSW/lsLinkProc.do?joNo=002100&lsClsCd=L&lsNm=개인정보보호법&mode=11), [Vercel scheduled authentication](https://vercel.com/docs/schedules/cron-jobs/manage-cron-jobs), [DynamoDB PITR](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery_Howitworks.html).
