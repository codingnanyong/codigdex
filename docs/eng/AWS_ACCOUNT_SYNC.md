> **Follow-up changes:** distinguish earlier verification records from current code; also read the final operating-decisions addendum.

# AWS account sync

[한국어](../kor/AWS_ACCOUNT_SYNC.md) · **English**

Codigdex can store a signed-in player's adventures in AWS so the same progress
follows them across browsers and, later, the mobile app. This document
describes the architecture, the storage design, how saving behaves under
failure, and what still has to happen before the feature is turned on.

> **Status (2026-12-24): not enabled in production.** The code, the two
> DynamoDB tables, the account secret, the deployer IAM user, the Vercel runtime
> role and the cost alert exist. The feature flag stays off until the legal documents are
> published and real OAuth sign-in is verified (see
> [Activation checklist](#activation-checklist)). Work is tracked in PR #292 /
> COD-626 on branch `feat/aws-account-sync`.
>
> **Operational checkpoint (2026-12-24):**
>
> - **Done:** Vercel production environment for the existing `codigdex` project
>   has `BETTER_AUTH_URL=https://codigdex.vercel.app`,
>   `AWS_REGION=ap-northeast-2`, `AWS_ROLE_ARN` (role `codigdex-web-runtime`),
>   `CODIGDEX_AUTH_TABLE=codigdex-auth`, `CODIGDEX_SAVES_TABLE=codigdex-saves`,
>   the encrypted reference `CODIGDEX_ACCOUNT_SECRET_ARN`, and the older
>   sensitive `BETTER_AUTH_SECRET`, kept unchanged for the existing deployment.
>   Project OIDC is enabled with the team issuer. The project default function region is
>   `icn1` (Seoul), confirmed by reading it back, and `web/vercel.json` pins
>   `regions: ["icn1"]` for future deployments. Operator display name
>   `codingnanyong` is confirmed in the legal drafts.
> - **Done:** the AWS secret `codigdex/production/account` exists in Seoul and
>   holds a new `BETTER_AUTH_SECRET` and the Google credential pair. The scoped
>   secret policies are attached. See
>   [Provisioning record](#provisioning-record-2026-12-24).
> - **Done:** the Google web client `Codigdex Web` exists in the Google Cloud
>   project `codigdex`.
> - **Not done:** no new deployment has been made since these changes, so actual
>   per-function region, the Vercel-to-AWS OIDC role exchange and reading the
>   secret from a deployed function are unverified.
>   `NEXT_PUBLIC_CLOUD_SAVE_MODE`, `NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED` and the
>   document versions are not set. The user has created the NAVER and GitHub apps,
>   but their credentials are not in the AWS secret. The Kakao app has since
>   been created, and real Google sign-in was verified on the protected QA
>   deployment (see [Provider app status](#provider-app-status-2026-12-24)). Real
>   sign-in with the other three is unverified.
> - **Implemented in PR #292 for `develop`; not deployed or enabled in
>   production:** separate sign-in and sign-up on the first screen (see
>   [First screen](#first-screen-sign-in-or-sign-up)), the app code that reads
>   account credentials from AWS Secrets Manager, and the change that limits the
>   Kakao request to `account_email`. These were checked locally. Public accounts
>   stay off. The first-screen work made no external changes; the existing auth
>   key and all credentials are unchanged.
> - **Code only, not deployed:** unlinking a single sign-in method and
>   best-effort provider permission revocation on account deletion are
>   implemented and covered by local tests (see
>   [Verification so far](#verification-so-far)). No provider revocation
>   endpoint has been called with real app credentials.
> - **Code only, not deployed (2026-12-25):** the data-minimisation changes —
>   explicit minimum scopes, discarded ID tokens, session records without IP or
>   user-agent, profile creation separated from consent renewal, and deletion
>   that physically removes the profile with no TTL tombstone. See
>   [Privacy hardening checks (2026-12-25)](#privacy-hardening-checks-2026-12-25)
>   and the paired report
>   [`ACCOUNT_PRIVACY_VERIFICATION_2026-12-25.md`](ACCOUNT_PRIVACY_VERIFICATION_2026-12-25.md).

## Background

Before this work, real progress lived only in browser `localStorage`. The
project has **never used a Supabase service**; `NEXT_PUBLIC_SUPABASE_*` in
`web/.env.example` and `web/lib/account/client.ts` are unrelated optional
scaffolding and play no part in account sync.

## Architecture

```text
Browser (Next.js page + Phaser)
  │  game reads/writes a MemoryGameStorage (no persistent browser save)
  │  session cookie (httpOnly) ─────────────┐
  ▼                                          │
Vercel (Next.js, Node.js runtime, icn1)      │
  ├─ /api/auth/[...all]     Better Auth 1.7.31 (social sign-in, sessions)
  ├─ /api/cloud/intent      signed consent-intent cookie
  └─ /api/cloud/v1/[...path] account API (consent, saves, deletion)
        │  AWS credentials via Vercel OIDC → role codigdex-web-runtime
        ▼
AWS ap-northeast-2
  ├─ DynamoDB codigdex-auth    Better Auth records (pinned community adapter 0.3.0)
  ├─ DynamoDB codigdex-saves   consent profile + three versioned save slots
  └─ Secrets Manager codigdex/production/account   auth key + social app
                               credentials (provisioned; not yet read by a
                               deployment)
```

- **Auth:** Better Auth `1.7.31` with `@datar-platform/better-auth-dynamodb`
  `0.3.0` (pinned community adapter), `@better-auth/expo` and the `bearer`
  plugin. Configuration is in `web/lib/account/serverAuth.ts`.
- **Storage:** two DynamoDB tables in `ap-northeast-2`, on-demand billing,
  deletion protection on, tagged `Project=codigdex`.
- **Not used:** Cognito, Lambda and API Gateway. None were deployed. The
  `ApiEvent` shape in `packages/game-cloud/src/api.ts` is only a transport-neutral
  request shape; the Next.js route adapts each request into it.

### Package boundaries

| Module | Role |
| --- | --- |
| `packages/game-core/src/save/cloud.ts` | Portable save envelope, slot ids, size limits, validation |
| `packages/game-cloud/src/api.ts` | Account API rules, given an already-authenticated user id |
| `packages/game-cloud/src/store.ts`, `dynamoStore.ts` | `AccountStore` contract and its DynamoDB implementation |
| `packages/game-account/src/cloud/remote.ts` | HTTP client for the account API (cookie or bearer) |
| `packages/game-account/src/cloud/controller.ts` | In-memory game storage, dirty tracking, revisioned writes |
| `web/lib/account/*` | Server auth, AWS client, account secret loading, consent intent, legal gating, browser identity |
| `web/components/account/CloudGame.tsx`, `AccountEntry.tsx`, `CloudAccountPanel.tsx` | Account gate, first screen (sign-in, sign-up, consent, guest) and in-game account panel |

## Sign-in and identity

- Providers: **Google, NAVER, Kakao, GitHub**
  (`packages/game-account/src/cloud/identity.ts`). A provider appears only when
  both `<PROVIDER>_CLIENT_ID` and `<PROVIDER>_CLIENT_SECRET` are configured
  (`web/lib/account/providerConfig.ts`). Half a pair makes the whole account
  configuration invalid instead of hiding that provider. Only provider names
  reach the browser.
- **No email/password signup and no mail server.** `emailAndPassword` is
  disabled.
- **No implicit merging.** Account linking uses
  `disableImplicitLinking: true` and `allowDifferentEmails: true`. Signing in
  with a provider whose email matches an existing user does **not** attach it to
  that user. Linking happens only from the account panel, under the currently
  signed-in user, and the server rejects `/link-social` unless that session was
  created within the last 15 minutes. Linking also requires a fresh consent
  intent.
- **Adding NAVER to an existing account (implemented in PR #292, not deployed).**
  The installed Better Auth always treats a NAVER email as unverified and refuses
  to link such a provider unless it is trusted, so `trustedProviders` lists
  `naver` and nothing else. That trust applies only to the explicit linking
  described above, with its fresh session and consent intent. It never merges
  accounts by email: `disableImplicitLinking` still refuses that. This is
  covered by local tests with mocked NAVER responses (see
  [Verification so far](#verification-so-far)); linking with real NAVER is
  unverified.
- **Minimum scopes per provider** (`web/lib/account/providerConfig.ts`). Each
  configured provider sets `disableImplicitSignUp`, replacing the
  library default with an explicit scope list: Google `openid email` (with
  `includeGrantedScopes: false`, which only omits the incremental-authorization
  parameter from the request — it asks Google not to fold earlier grants into
  this authorization, but it revokes nothing, so a scope granted earlier may
  still be present at the provider and in a returned token), GitHub `user:email`,
  Kakao `account_email`. Nickname, avatar
  and any write permission are never requested. Sign-in fails if a provider
  returns no email. NAVER is sent no `scope`; its console settings decide
  what is collected (email as the only required item, checked 2026-12-25).
- Users are stored with the name `Codigdex Player` and no image, on **create and
  on update**: `mapProfileToUser` returns the placeholder, and the user
  `create.before` and `update.before` hooks overwrite `name` and `image` again,
  so a later profile sync cannot reintroduce the provider's display name or
  avatar. The email the provider returns, and Better Auth's `emailVerified` flag
  for it, are stored and the email is shown in the account panel.
- **ID tokens are not stored.** The account `create.before` and `update.before`
  hooks set `idToken: null`, so the identity token's claims never reach the
  table. Access and refresh tokens are stored encrypted
  (`encryptOAuthTokens: true`).
- **Session records carry no IP address or user-agent.** The session
  `create.before` and `update.before` hooks set `ipAddress: null` and
  `userAgent: null`. An IP can still be seen transiently while a request is
  served (authentication, platform rate limiting) and by the hosting and provider
  logs, which are separate from these records.
- **Session creation is gated on an active profile, before and after the
  insert.** `create.before` returns `false` unless the user already has a
  profile in `active` state, and `create.after` re-checks both that profile and
  the auth user; if a deletion raced the insert, it deletes the session row that
  was just written and fails the request with `401`.
- **Pending OAuth state lives in a cookie, not a table row.**
  `storeStateStrategy: "cookie"` keeps the sign-in/link state in Better Auth's
  own encrypted, httpOnly, 10-minute cookie, so the library's state and nonce
  checks are unchanged while an abandoned link attempt no longer leaves a
  verification row holding an email address and user id.
- Better Auth's own logger is replaced with one that emits only the fixed event
  `codigdex.account.auth_event` and a level, because upstream OAuth errors can
  contain response bodies or tokens.
- Sessions last 30 days and are refreshed daily; the cookie cache is disabled so
  every check reads the session record. Cookies use the `codigdex` prefix,
  `httpOnly`, `SameSite=Lax`, and `Secure` on HTTPS.
- Account authentication is unavailable without HTTPS (except `localhost` and
  `127.0.0.1`) or with a `BETTER_AUTH_SECRET` shorter than 32 characters.

### First screen: sign in or sign up

> **Implemented in PR #292, not deployed (2026-12-24).** Local tests cover this
> section and the consent gate below with simulated provider responses. No real
> provider sign-in or sign-up has been verified, and public accounts are off.

When account mode is on, the first screen offers separate choices before the
game loads:

- **Sign in** is for players who already have an account. They choose a provider
  and skip the sign-up form.
- **Sign up** creates an account. The player confirms age 14+, the terms and the
  privacy notice first, and only then goes to the provider. This is the player's
  own confirmation; no administrator approves accounts.
- **Play without saving** stays available (see [Guest trial](#guest-trial)).

Signing in never creates an account by accident. Every provider sets
`disableImplicitSignUp`, and the client sends `requestSignUp: true` only for a
confirmed sign-up. A provider identity with no Codigdex account therefore gets
no new user from **Sign in**: the player lands on `/auth/callback`, which shows
that the connection failed and links to sign-up.

The first screen has a Korean/English switch. The chosen language is carried to
`/auth/callback` on both success and failure, and back to the game. The exception
is a callback whose sign-in request can no longer be identified (for example, a
missing state value): Better Auth then shows its own generic error page. A failed
linking attempt asks the player to return to their existing account instead of
suggesting sign-up. If the player presses the browser's Back button on the
provider page and the browser restores the first screen, the session is checked
again and the buttons work again.

If the terms or privacy version has changed since the player last agreed, a
returning player must agree again before their saves load.

### Consent gate

1. When signing up, the player confirms age 14+, the terms and the privacy
   notice in `AccountEntry.tsx`.
2. `POST /api/cloud/intent` (same origin, JSON only) checks that the legal
   documents are published and the submitted versions match, then sets a
   10-minute HS256-signed `legal_intent` cookie containing only the versions and
   `minimumAgeConfirmed: true` (`web/lib/account/consentIntent.ts`). It is signed
   and verified with the same `BETTER_AUTH_SECRET` as sessions.
3. A sign-up request and `/link-social` need a valid intent, and the
   user-creation hook refuses to create a user without one. Signing in to an
   existing account does not go through this form.
4. After a user is created, the trusted `user.create.after` hook calls
   `createProfile`, which writes the consent versions, timestamp and
   `minimumAge: 14` under `attribute_not_exists(pk)` — it is the only path that
   creates a profile. If a stored consent is older than the current versions, the
   gate asks again and records it with `PUT /v1/account/consent`, which calls
   `consent`; that command is conditioned on `#state = :active`, so it updates an
   existing active profile and can never create one or revive a deleted one.
5. If `createProfile` returns false or throws, the same hook compensates: the
   auth user was already inserted before the hook ran, so it is rolled back with
   `internalAdapter.deleteUser` and the request fails with a generic API error.
   If the rollback itself fails, the server logs the fixed event
   `codigdex.account.signup_cleanup_incomplete`. This is compensation, not
   atomicity: an ambiguous write acknowledgement or a persistent outage can still
   leave the two writes out of step.

Only an age-14+ confirmation is recorded; no birth date is collected.

### Guest trial

"Play without saving" is open to all ages. It uses the same in-memory storage
with no remote, so nothing is persisted and progress disappears when the page
closes. Guest progress does not carry over into an account.

## Account API

All routes are under `/api/cloud/v1`, run on the Node.js runtime, and are never
cached. `web/app/api/cloud/v1/[...path]/route.ts` performs these checks in order:

1. **Real session verification** with Better Auth. A bearer request has its
   cookies stripped so it cannot fall back to a cookie session.
2. **Account-switch header.** `x-codigdex-owner` must equal the session's user
   id, otherwise `409 account_changed`. This header only detects that another
   tab or device switched accounts; it **supplements and never replaces**
   authentication.
3. **Origin check** for cookie-authenticated non-GET requests.
4. **Legal gate:** every `PUT` returns `503 legal_not_published` unless
   `accountLegalReady()` passes.

| Method & path | Behavior |
| --- | --- |
| `GET /v1/account` | Stored consent and the currently required versions |
| `PUT /v1/account/consent` | Records consent; body must match the required versions and `minimumAgeConfirmed: true` |
| `GET /v1/saves` | All existing slots (requires current consent) |
| `PUT /v1/saves/{1,2,3}` | Revision-checked write (see below) |
| `DELETE /v1/account` | Best-effort provider revocation, then account and save deletion via Better Auth (see [Deletion](#deletion)) |

Unexpected failures return a bounded `503 temporarily_unavailable` and never
echo the request body; the server logs only a fixed event name with the HTTP
method.

## DynamoDB design

### `codigdex-auth`

Generated from the pinned Better Auth schema (email/password disabled) by
`scripts/deploy/account-table-definitions.mjs`, using the adapter's own
`buildTableDefinition`. It holds Better Auth's user, session, account (linked
identity) and verification records. The adapter runs with
`atomicUniqueness: true` and `unsafeAllowScan: false`; no IAM policy grants
`Scan`. The generated template enables TTL on `__ba_ttl`.

### `codigdex-saves`

| `pk` | `sk` | Attributes |
| --- | --- | --- |
| `USER#<userId>` | `PROFILE` | `state` (`active`/`deleted`), `consent {terms, privacy}`, `consentedAt`, `minimumAge` (14), `deletedAt` |
| `USER#<userId>` | `SLOT#1`…`SLOT#3` | `slot`, `revision`, `updatedAt`, `payload` |

All reads use strongly consistent `GetItem`/`Query`, and `Query` follows
`LastEvaluatedKey` to the end so a paginated account is fully covered. Deletion
marks the profile and then **physically deletes** it; account deletion writes no
TTL attribute and does not wait on DynamoDB's asynchronous expiry
([TTL docs](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html)).
The `expiresAt` TTL declared on this table is now used for shared rate counters.
Recovery jobs do not expire. **[PENDING: verify the live TTL configuration and
actual platform retention; do not remove this counter TTL as unused.]**

### Save envelope and versioning

Defined in `packages/game-core/src/save/cloud.ts`:

- `payload = { version: 1, save: <StoredGameStateV3>, records: {...} }`. Any
  other top-level key is rejected, so OAuth tokens or device metadata cannot be
  smuggled in.
- `save` holds the slot's whole game state, including the continue checkpoint,
  captures, careers/projects and locale.
- `records` holds only allow-listed auxiliary keys: review, quiz exposure,
  learning feedback, music, and source events (`v1`, `v1:*`, `v2`). Each must be
  a JSON string of at most 128 KiB.
- A slot payload is at most 320 KiB; request bodies above that plus 1 KiB return
  `413` before the game API receives them. `web/lib/account/requestBody.ts`
  rejects an oversized `Content-Length` up front and also counts the bytes
  actually streamed, so a chunked or understated request is cancelled once it
  passes the limit.
- `version` lets the envelope evolve; the game-state schema keeps its own
  migrations inside `save`.

### Compare-and-swap writes

Each `PUT /v1/saves/{slot}` sends `expectedRevision` (`null` for a new slot).
`dynamoStore.ts` runs one `TransactWriteItems`:

- a `ConditionCheck` that the profile is `active` and holds the **current**
  consent versions, and
- a `Put` of the slot with `revision = expected + 1`, conditioned on
  `attribute_not_exists(pk)` (new slot) or `revision = :expected`.

A failed condition returns `409 revision_conflict`. Because the profile check is
in the same transaction, a deleted or unconsented account cannot write even with
a still-valid token.

## Client save behavior

`CloudSaveController` keeps all runtime progress in memory. No progress,
revision baseline or account backup is written to browser storage; only cookies
are stored. AWS is authoritative for signed-in accounts.

- **Load:** after the session and consent check, all slots are fetched and
  seeded into memory. If loading fails, the game shows an error and does **not**
  continue with empty data that could overwrite the cloud.
- **Write:** any change to a slot's save or auxiliary records marks that slot
  dirty; a flush runs 500 ms after the last change, and also when the tab is
  hidden or the browser comes back online. Changes made while a write is in
  flight are written next.
- **Status** shown in the account panel: `saved`, `pending`, `saving`, `error`,
  `conflict`, `account-changed`, or `guest`. Closing the page with unsaved
  changes triggers the browser's leave warning.

| Failure | Result |
| --- | --- |
| Network or 5xx | `error`; progress stays in memory; retried by "Save now", going online, or hiding the tab |
| `409` revision conflict | `conflict`; that slot stops writing; the player chooses "Load latest account save", which discards this page's unsaved changes after confirmation |
| `401`, `410`, or `account_changed` | `account-changed`; the controller stops and the page must be reloaded |
| Session switched in another tab/device | Detected by a 30-second session check, on focus, and through a `BroadcastChannel`; same as above |

Sign-out, provider linking and unlinking first flush and refuse to continue
while unsaved changes remain.

## Migrating old browser saves

`web/lib/account/migrateBrowserSaves.ts` runs **only** when the player presses
"Import and remove old browser saves":

1. All cloud saves must already be confirmed (`saved`, nothing pending).
2. Only **empty** account slots are filled; occupied slots are skipped and never
   overwritten. A browser slot is used only if its save loads as `ready` or
   `migrated`.
3. The save and its allow-listed auxiliary records are copied into memory and
   flushed to AWS.
4. Only after AWS confirms the write does it delete each browser key, and only if
   its bytes are still exactly the ones that were copied.

## Deletion

`DELETE /v1/account` calls Better Auth `deleteUser`, which rejects the request
unless the session was created within the last 15 minutes. That check runs
before any hook, so a stale session triggers neither provider calls nor
game-data deletion.

1. `beforeDelete` lists the user's own linked identities and attempts to revoke
   each provider permission (see below). The outcome never blocks the next step.
2. Still in `beforeDelete`, `deleteAccount` marks the profile `state = deleted`,
   sets `deletedAt` and removes `consent`, `consentedAt` and `minimumAge`, then
   deletes every slot item found by a fully paginated `Query`. The marker update
   is conditioned on `attribute_exists(pk)`; a conditional failure is swallowed,
   so a second, delayed deletion cannot recreate an already purged profile.
3. Better Auth deletes the user, its sessions and its linked identity (account)
   rows, which include the stored encrypted OAuth tokens.
4. `afterDelete` calls `finalizeDeletion(userId)` — the user id is its only
   argument, with no timestamp — which **physically deletes** the
   `PROFILE` item with `DeleteItem`, conditioned on
   `attribute_not_exists(pk) OR #state = :deleted`. No TTL is set and no
   24-hour tombstone is left behind. This is safe because consent can no longer
   create a profile (see [Consent gate](#consent-gate)), so removing the marker
   cannot resurrect the account.

Between steps 2 and 4 the marker is what refuses session creation for that user
id and makes every API call except a repeated delete return
`410 account_deleted`, so old sessions or tokens cannot recreate data. A repeated
delete is allowed so a partial failure can be retried — but only while a valid
session still exists, which is no longer the case once step 3 has run. Signing
up again later creates a new user with a new random id; the deleted identity
itself is never revived.

**Failure is not success.** "Success" means the internal cleanup in steps 2 to 4
completed; step 1's provider revocation is best effort and its outcome does not
change the result. Every internal step propagates its error: a failed slot purge
makes `DELETE /v1/account` fail, and a failed `finalizeDeletion` makes it fail
even though Better Auth has already removed the user, sessions and tokens. The
API never reports such a request as a completed deletion. Durable recovery and
an authenticated daily scheduler are now implemented locally; until deployed
and verified they must not be described as operational. The residue may be a `PROFILE` item with
`state = deleted` and no consent or game data — the account is unusable and
cannot be recreated. Because the auth records are already gone at that point,
the player cannot retry the delete. Recorded jobs allow scheduled or manual
operator recovery without a user session. **[PENDING: deploy/verify the scheduler,
protected secrets, alerting and operator follow-up. See the final addendum.]**

### Provider permission revocation (best effort)

`web/lib/account/providerRevocation.ts` handles each linked identity in
parallel:

| Provider | Token used | Request | Counted as revoked when |
| --- | --- | --- | --- |
| Google | Stored refresh token (else access token), decrypted on the server | `POST https://oauth2.googleapis.com/revoke`, token in the form body | HTTP success |
| NAVER | Valid access token from Better Auth `getAccessToken` (refreshed if about to expire) | `POST https://nid.naver.com/oauth2.0/revoke` with `token`, `token_type_hint=access_token` and the app credentials | HTTP `200` (empty body) |
| Kakao | Same as NAVER | `POST https://kapi.kakao.com/v1/user/unlink` (unlink, not logout) | Response returns the user id |
| GitHub | Same as NAVER | `DELETE https://api.github.com/applications/<client_id>/grant` with Basic app credentials | `204` |

- URLs are fixed HTTPS endpoints; tokens are never placed in a URL. Redirects
  are refused, and each revocation request has a 5-second timeout.
- A provider is reported as revoked only when its response confirms it.
  A missing token, an expired or invalid refresh token, missing app
  credentials, a network error, a timeout or an unexpected response all leave
  that provider as `manual_disconnect_required`.
- For each incomplete provider the server logs only the fixed event
  `codigdex.account.provider_revocation_incomplete` with the provider name — no
  user id, token, response body or error message.
- Codigdex's own records are deleted either way. The player is not shown a
  per-provider result; before deletion, the account panel says revocation is
  attempted and that, if a provider is unavailable or a token has expired, the
  player should disconnect Codigdex in that provider's settings.

So revocation is **not guaranteed**: some provider permissions can remain until
the player removes them at the provider.

## Unlinking a sign-in method

The account panel lists the linked sign-in methods
(`web/components/account/CloudLinkedAccounts.tsx`). Unlinking calls Better Auth
`unlinkAccount` with the database row id of that linked identity.

- It removes only Codigdex's local sign-in connection — the linked identity row
  and its stored encrypted tokens. Game saves, consent and the user id are
  unchanged.
- It does **not** revoke the permission at the provider; the confirmation dialog
  says so, and the player can disconnect Codigdex in the provider's settings.
- The server requires a session created within the last 15 minutes, accepts
  only an identity owned by the signed-in user, and refuses to remove the last
  remaining one. The panel also disables unlinking when only one method is
  left.
- Before unlinking or linking, the panel flushes pending saves and stops if
  unsaved changes remain. If unlinking fails (for example, a stale session),
  the linked methods stay as they were and an error is shown.

## Future native client

Prepared but **not** shipped: the server enables the Better Auth Expo plugin,
trusts the `codigdex://` scheme, and accepts bearer tokens. `createCloudRemote`
accepts an `accessToken` callback and then sends no cookies. **The mobile account
UI is not implemented**; the Expo app keeps its existing local behavior.

## Credentials and ownership

| Identity | Used by | Access |
| --- | --- | --- |
| IAM user `codigdex-deployer` (default CLI profile `codigdex-deployer`; legacy alias `codigdex`) | Operator table and account secret maintenance, local development | Manage and read/write `codigdex-*` tables; create, describe, write and tag the one account secret, but not read its value; `sts:GetCallerIdentity` |
| IAM role `codigdex-web-runtime` | Vercel production functions | Item-level access to `codigdex-auth` and `codigdex-saves`; read the current version of the one account secret |

- Policies come from `scripts/deploy/project-iam-policy.mjs`. The script only
  prints JSON; an authorized operator must attach it.

  | Option | Policy |
  | --- | --- |
  | (default) | Deployer, DynamoDB |
  | `--runtime` | Runtime role, DynamoDB |
  | `--account-secret <SECRET_ARN>` | Runtime role, read the account secret |
  | `--account-secret-maintenance` | Deployer, maintain the account secret |
  | `--vercel-trust <owner> <project>` | Runtime role trust |

- The trust policy accepts only the Vercel OIDC subject
  `owner:codingnanyongs-projects:project:codigdex:environment:production`, so it
  does not admit preview or development deployments. The live policy was read on
  2026-12-24 and still has this scope; an actual role exchange from a deployed
  function is unverified.
- The deployer user also has console access. The user has personally reset its
  password and reported a successful IAM user sign-in. The IAM console shows it
  as enabled with MFA.
- **No static IAM keys exist for the runtime.** On Vercel,
  `web/lib/account/awsRuntime.ts` exchanges the deployment's OIDC token for the
  role in `AWS_ROLE_ARN`, for both DynamoDB and Secrets Manager; locally it reads
  the `codigdex` profile. It refuses non-production Vercel deployments and
  disabled TLS certificate verification.
- Public documents use placeholders such as
  `arn:aws:iam::<ACCOUNT_ID>:role/codigdex-web-runtime`. Real account IDs,
  ARNs, secrets and operational records must never be committed.

### Account secret (AWS Secrets Manager)

Implemented in `web/lib/account/accountCredentials.ts`. **The secret, its
policies and the Vercel reference are provisioned; the code that uses them is not
deployed.**

| Item | Current | Target |
| --- | --- | --- |
| `BETTER_AUTH_SECRET` | New key in Secrets Manager; the older, different key is still in Vercel production | Secrets Manager only |
| Social app credentials | Google pair in Secrets Manager; NAVER, Kakao and GitHub apps exist but their pairs are not merged | Secrets Manager only |
| Vercel production settings | URL, region, role ARN, table names, `CODIGDEX_ACCOUNT_SECRET_ARN`, plus the old secret | The same without any secret values |
| Role permissions | Two DynamoDB tables plus the separate one-secret read policy | No change |

**Reference.** Production requires `CODIGDEX_ACCOUNT_SECRET_ARN`, the exact ARN
of the secret named `codigdex/production/account` in `ap-northeast-2`. AWS adds
the six-character suffix:

```text
arn:aws:secretsmanager:ap-northeast-2:<ACCOUNT_ID>:secret:codigdex/production/account-<SUFFIX>
```

A different name, a partial ARN or a region other than `AWS_REGION` is rejected.
Production never falls back to secret values in environment variables, even if
they are still set there. Isolated local development and tests may use local
environment values when no ARN is set. Non-production Vercel deployments cannot
load production account resources.

**Contents.** A JSON object of non-empty strings. `BETTER_AUTH_SECRET` (at least
32 characters) and at least one complete provider pair are required. The allowed
pairs are `GOOGLE_`, `NAVER_`, `KAKAO_` and `GITHUB_` with `CLIENT_ID` and
`CLIENT_SECRET`. Include only configured providers; unknown fields, empty values
and partial pairs make the whole secret invalid. Placeholders only:

```json
{
  "BETTER_AUTH_SECRET": "<BETTER_AUTH_SECRET>",
  "GOOGLE_CLIENT_ID": "<GOOGLE_CLIENT_ID>",
  "GOOGLE_CLIENT_SECRET": "<GOOGLE_CLIENT_SECRET>"
}
```

**Permissions.** Two separate inline policies are attached; the original DynamoDB
policies are unchanged.

```bash
# CodigdexReadAccountSecret, on role codigdex-web-runtime
node scripts/deploy/project-iam-policy.mjs <ACCOUNT_ID> --account-secret <SECRET_ARN>
# CodigdexAccountSecretMaintenance, on user codigdex-deployer
node scripts/deploy/project-iam-policy.mjs <ACCOUNT_ID> --account-secret-maintenance
```

- **Runtime read:** only `secretsmanager:GetSecretValue`, on the exact ARN, for
  the `AWSCURRENT` version.
- **Operator maintenance:** `CreateSecret` only for the exact name
  `codigdex/production/account`, and `DescribeSecret`, `PutSecretValue` and
  `TagResource` only on that name with exactly six suffix characters
  (`-??????`). It grants no `GetSecretValue`, `ListSecrets`, deletion or IAM
  permission.

By design, the deployer's Secrets Manager console list and value views may
therefore be unavailable; the scoped operations work through the SDK. These
limits come from the policy text; no denied-access probes were run.

`PutSecretValue` replaces the whole JSON document. Adding a provider means
writing `BETTER_AUTH_SECRET` and every existing pair again, unchanged, and the
deployer cannot read them back. Decide how the operator will supply the current
values before adding the next provider; never generate a new key just to
complete the document.

The secret uses the AWS-managed `aws/secretsmanager` key. A custom KMS key would
need separately reviewed permissions for that exact key, never a wildcard grant.
Whether secret reads can be audited in CloudTrail depends on the account's actual
logging configuration, which has not been checked yet.

**Runtime behavior.**

- The secret is read only at runtime, through the production OIDC role. The home
  page is rendered dynamically, so a build never reads it. While the legal
  documents are unpublished, the home page does not read it either.
- Within each server instance, concurrent requests share one read and a valid
  result is reused for 5 minutes. After that a fresh read is required; if it
  fails, there is no stale or environment-variable fallback.
- The whole retrieval, including a stalled OIDC exchange, has a 5-second
  deadline.
- If a refresh returns identical values, the existing auth instance is kept.
  Operations already in progress, such as account deletion, finish with the
  configuration they started with.

**When the secret is unavailable.** Errors are replaced with fixed messages that
contain no secret values or AWS details, and the account APIs return `503`. The
home page logs only `codigdex.account.configuration_unavailable` and still offers
"Play without saving": memory only, with no account requests or writes, and
existing browser saves left untouched.

#### Provisioning record (2026-12-24)

- **Root use:** the root identity was used only for the authorized bootstrap that
  attached the two inline policies above. Later AWS API work used the
  `codigdex` profile, which created and initialized the secret.
- **New key, not a migration:** the existing Vercel value could not be revealed
  and no recoverable local copy was found. The operator explicitly approved a
  **new** initial `BETTER_AUTH_SECRET` for AWS: 48 cryptographically random bytes,
  base64url-encoded. It differs from the Vercel key.
- **Google:** the web client's ID and secret were transferred to the AWS secret
  and are not in source, logs or chat. The one downloaded credential file was
  deleted after the metadata check below.
- **Check:** `DescribeSecret` shows exactly one `AWSCURRENT` version. The first
  read right after the write lagged; a later read succeeded without rewriting the
  value. The value itself was not read back with `GetSecretValue`.
- **Existing data:** `DescribeTable` reported an approximate item count of 0 for
  `codigdex-auth`. This is **not** proof that no users or tokens exist; no auth
  rows were read.
- **Unchanged:** no deployment, legal flag or account mode change was made. The
  old Vercel key stays for the old deployment.

**Before cutover:** review the new-key choice, existing data and rollback
compatibility. Tokens encrypted with the old key cannot be decrypted with the new
one.

#### Migrating from the Vercel secret

This is the general procedure, including for an installation that already has
users. Here, steps 3 (except the CloudTrail check) and 4 are done, and step 2 is
complete for Google only: the NAVER and GitHub apps exist, but their credentials
are not in the secret. Step 1 used an approved new key instead, with its data
check still open. Steps 5 and 6 are not done. Each external change needs
operator authorization.

1. **Keep the existing `BETTER_AUTH_SECRET` byte for byte.** It encrypts stored
   OAuth tokens and signs sessions and consent intents. If Vercel will not reveal
   the sensitive value and no other copy exists, replacing the key needs explicit
   operator approval, after confirming that no real users or tokens exist. Data
   encrypted with a lost key cannot be recovered by setting a new one.
2. Create the provider apps and enter their credentials directly into the AWS
   secret. Never copy them through chat, source files or logs. The secret is not
   valid until it has at least one complete provider pair.
3. Generate and attach the scoped policies, and check the encryption key and
   CloudTrail configuration.
4. Set `CODIGDEX_ACCOUNT_SECRET_ARN` in Vercel production.
5. Deploy only after authorization and once the pending legal and provider gates
   are met. Then verify the live OIDC exchange, secret retrieval, consent and
   sign-in.
6. Remove the old Vercel secret only after that verification succeeds. An earlier
   deployment that reads environment variables still needs it for a rollback, and
   such a rollback is not compatible with data written under a replaced key.

#### Rotation

Nothing rotates automatically: not the social client secrets, and not
`BETTER_AUTH_SECRET`.

- **Provider credentials:** a new `AWSCURRENT` version is picked up within
  5 minutes by each active instance. Where the provider allows it, keep the old
  credential valid until then. Expiry stops reuse of the cached value; it does
  not guarantee that an idle process erases it from memory.
- **`BETTER_AUTH_SECRET`:** changing it invalidates sessions and consent intents
  and makes stored encrypted OAuth tokens unreadable. It needs an explicit
  migration or rotation plan, never a routine version update.

### Tables and the CloudFormation template

The live tables were created **directly with the AWS CLI** from
`node scripts/deploy/account-table-definitions.mjs --print-definitions`.
`infra/aws/account-stack.json` (written with `--write-template`, compared with
`--check`) is **not** a deployed CloudFormation stack. Using it with the existing
tables requires a CloudFormation resource import first; creating a stack from it
as-is would collide with the existing table names. The template keeps
`DeletionPolicy: Retain`.

## Configuration

Variables from `web/.env.example`. Production secret values belong in AWS Secrets
Manager; Vercel holds only the reference and non-secret settings. Local
development values go in an untracked `.env.local`. Never commit secrets.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_CLOUD_SAVE_MODE` | `aws` enables account mode; anything else keeps the previous `localStorage` behavior |
| `BETTER_AUTH_URL` | Public HTTPS origin (for example `https://codigdex.vercel.app`) |
| `CODIGDEX_ACCOUNT_SECRET_ARN` | Required in production; exact ARN of the account secret. Leave empty for isolated local development |
| `BETTER_AUTH_SECRET` | Secret JSON field in production, environment value only locally. ≥ 32 random characters; signs sessions and the consent intent, and encrypts OAuth tokens |
| `AWS_REGION` | `ap-northeast-2` |
| `AWS_PROFILE` | Local only; defaults to `codigdex` |
| `AWS_ROLE_ARN` | Vercel only; the runtime role ARN |
| `CODIGDEX_AUTH_TABLE`, `CODIGDEX_SAVES_TABLE` | `codigdex-auth`, `codigdex-saves` |
| `GOOGLE_`/`NAVER_`/`KAKAO_`/`GITHUB_` `CLIENT_ID`, `CLIENT_SECRET` | Social app credentials; secret JSON fields in production, environment values only locally |
| `NEXT_PUBLIC_TERMS_VERSION`, `NEXT_PUBLIC_PRIVACY_VERSION` | Must equal the `version` of the published documents |
| `NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED` | `true` only after publication |

See [Rotation](#rotation) before changing any secret value.

### OAuth callback URLs

Better Auth serves provider callbacks at its default base path:

```text
<BETTER_AUTH_URL>/api/auth/callback/google
<BETTER_AUTH_URL>/api/auth/callback/naver
<BETTER_AUTH_URL>/api/auth/callback/kakao
<BETTER_AUTH_URL>/api/auth/callback/github
```

Register exactly these in each provider console, using the production origin.
After sign-in the browser returns to `/auth/callback`. Use the confirmed public
support address `codingnanyong@gmail.com` in provider app registrations.

The Google client is registered: web application `Codigdex Web` in the separate
Google Cloud project `codigdex`. Its only redirect URI is
`https://codigdex.vercel.app/api/auth/callback/google`, and it has no JavaScript
origins.

#### Provider app status (2026-12-24)

Only Google's credentials are stored in AWS. The user has since created the NAVER
and GitHub apps. No provider is connected end to end, and no real sign-in has
been verified.

| Provider | App | State |
| --- | --- | --- |
| Google | Created; credentials in the AWS secret | Audience is External, publishing status Testing. Sign-up, return sign-in, save restore and deletion verified with a real account on protected QA (2026-12-26) |
| NAVER | Created; credentials not in the AWS secret | In development mode: only registered members can sign in until NAVER approves the app. Email is the only required item. Production and QA callbacks registered for PC web and mobile web (2026-12-26). Real sign-in unverified |
| GitHub | Created; client secret not generated yet | Production and QA callbacks registered (2026-12-26). Wildcard matching and device flow off, token expiration on. Real sign-in unverified |
| Kakao | Created; credentials not in the AWS secret | Converted to a personal-developer business app; production and QA callbacks registered (2026-12-26). When last checked, login was off and email consent was not configured. Real sign-in unverified |

- **Google:** the app code now requests only `openid` and `email` (`profile` was
  dropped, and `include_granted_scopes` is off). Under Google's exception for
  basic identity scopes, users do not need to be on the test-user list for these
  scopes alone
  ([Manage App Audience](https://support.google.com/cloud/answer/15549945)). The
  stable per-user key is the OpenID `sub` claim; an email address can change and
  is not a stable identifier
  ([OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect)).
  **[PENDING: the scopes still listed on the consent screen in the Google Cloud
  console have not been re-checked since `profile` was dropped from the
  request.]**
- **NAVER review:** the app is in development mode, so members of the public
  cannot sign in with NAVER yet. No review approval has been obtained. Before
  NAVER sign-in is opened to the public, NAVER must approve the review, and an
  account that was not pre-registered as a tester or member must sign in
  successfully. A registered member's sign-in does not prove public access.
- **NAVER and GitHub:** the callback URLs registered in the created apps have
  been checked; this is not a sign-in test. The table lists the other settings as
  prepared before creation, so check the apps against them. This work did not
  generate a GitHub client secret. Merging the new credentials into the existing
  AWS secret, while preserving the current auth key, is still pending and needs
  the user's approval at the time of the action.
- **GitHub tokens:** the installed Better Auth can refresh expiring GitHub
  tokens; this is untested against real GitHub.
- **Kakao:** the app was converted to a personal-developer business app, so the
  email consent item can now be configured (2026-12-26). When last checked,
  required email consent and login activation had not been saved.

### Legal publication gate

`web/lib/account/legalDocuments.ts` serves `docs/{eng,kor}/TERMS_OF_SERVICE.md`
and `PRIVACY_POLICY.md` and treats account saving as ready only when all of the
following hold:

- `NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED=true`;
- all four files have frontmatter `status: published`, a `YYYY-MM-DD`
  `version` (add a revision such as `YYYY-MM-DD.2` when the content changes on
  the same day), an `effectiveDate` that is not in the future, and non-empty
  `operatorName` and `contact`;
- each document's version equals the matching `NEXT_PUBLIC_*_VERSION` in both
  languages.

The current drafts use `status: draft`, so sign-in, consent and saving stay
closed.

## Cost alert

`scripts/deploy/cost-budget.mjs` (`--account-id`, `--email`) generates the AWS
Budgets request for `codigdex-account-monthly-40usd`:

- **Scope:** the whole AWS account, not only these tables.
- **Limit:** USD 40 per calendar month, unblended cost including tax, credits,
  refunds, discounts, support and subscriptions.
- **Alert:** one email when **actual** cost exceeds 100% of the limit, sent to a
  verified operator contact.

This is a notification only; AWS does **not** stop or block resources when it
fires, and billing data can arrive hours late, so spend can exceed USD 40 before
the email. An earlier budget set to a 50,000 KRW equivalent was replaced and
removed; USD 40 is the only limit.

## Verification so far

An isolated real-AWS QA run exercised eight scenarios covering authentication,
storage, concurrent writes and deletion, and removed its test records afterwards.
Unit tests and that QA run are **not** real social sign-in verification: no real
Google, NAVER, Kakao or GitHub sign-in, callback or linking has been tested.

Local tests under `web/test/sync/` also cover the account lifecycle:

- request shapes for the four revocation calls, with a mocked `fetch`;
- the bounded request-body reader and the route's `413`;
- the linked-account panel (final-method guard, flush before unlink, failures
  keep links);
- real Better Auth running on an isolated in-memory adapter with encrypted
  fixture tokens: ownership and last-method checks on unlink, the fresh-session
  gate on unlink and deletion, Google revocation followed by purge of auth rows,
  and deletion continuing when a provider is unreachable.

For the account secret, local tests with simulated AWS responses cover shared
reads, cache expiry, the retrieval deadline, rejected configurations, the exact
IAM policy, consent signing with the managed key, and guest play during an
outage. On 2026-12-24 the unit and integration tests (128) and browser checks
passed locally, and a build succeeded with a deliberately invalid ARN, which
confirms that building does not read the secret. That run predates the
Kakao scope change; after it, the three focused authentication, credential and
publication test files passed (33 tests). One of them builds the Kakao
authorization URL with the real Better Auth provider and checks that
`account_email` is the only scope.

After sign-in and sign-up were separated, the account tests passed locally on
2026-12-24 (22 files, 140 tests), along with the type check and a focused lint.
Two of them run real Better Auth callbacks with mocked GitHub endpoints and an
in-memory adapter: ordinary sign-in creates no user for an unregistered identity,
and a confirmed sign-up creates the user and records consent. Other tests check
that every confirmation is required and that ordinary sign-in prepares no
consent.

After the NAVER linking and language changes, the account tests passed locally
again on 2026-12-24 (22 files, 144 tests). Two of them run real Better Auth
callbacks with mocked NAVER endpoints and an in-memory adapter: explicit linking
from a fresh session adds NAVER to the signed-in user despite the unverified
email, while a NAVER sign-up with the same email as an existing user is refused
and nothing is merged. Others check that sign-in and sign-up pass the language to
the callback and that the first screen recovers after browser Back.

### Privacy hardening checks (2026-12-25)

After the minimisation changes above (scopes, discarded ID tokens, session
records without IP or user-agent, separated profile creation, and deletion
without a TTL tombstone), the following passed locally:

| Check | Result |
| --- | --- |
| `web` unit and integration tests | 1071 passed |
| `mobile` tests | 178 passed |
| Account browser checks | 9 passed |
| Targeted re-run: authentication, credentials and account API | 46 passed |
| `web/test/sync/dynamoPrivacy.test.ts` — DynamoDB command shapes | 6 passed |
| Production build (`NODE_TLS_REJECT_UNAUTHORIZED=1`) | passed |
| Root typecheck, lint, `npm run check:agents`, `npm run check:scripts` | passed |

`dynamoPrivacy.test.ts` asserts the exact commands the store sends to an
injected `send` stub: `createProfile` under `attribute_not_exists(pk)` versus
`consent` under `#state = :active`; the paginated slot purge followed by a
`DeleteItem` of `PROFILE` with no `expiresAt` anywhere in the captured calls; a
delayed second delete that does not recreate a removed profile; the
`ConditionCheck` on an active, currently-consented profile inside the save
transaction; and failures propagating instead of reporting a successful
deletion.

These remain **functional checks against isolated doubles.** An in-memory Better
Auth adapter and a stubbed DynamoDB `send` prove the code's intent, not live
DynamoDB or live OAuth behavior. A local attempt to read AWS metadata during
this work failed with `CredentialsProviderError` (the `codigdex` profile could
not be loaded in this environment), so live TTL settings, backups and log
retention are still **UNVERIFIED**. The provider status captured in
`qa/home/aws-secrets-manager-handoff.json` is a historical handoff record from
earlier work, not a new verification. No production data or secret value was
read, and no key rotation, IAM change or real user change was made.

The process this work inherited starts with `NODE_TLS_REJECT_UNAUTHORIZED=0`,
which the account runtime refuses outright. The initial targeted tests and the
static checks inherited that `0`; the **final** full `web` and `mobile` suites,
the final account browser checks, and the successful production build were
subsequently run with `NODE_TLS_REJECT_UNAUTHORIZED=1`. The earlier runs and the
static checks therefore establish nothing about live OAuth verification, and the
local preview server stays legal-gated throughout — none of this is live
OAuth/TLS validation.

Separately, the real secret was checked by metadata only, and the live role trust
policy was read (see [Provisioning record](#provisioning-record-2026-12-24)).

The local tests are functional checks against simulated services. They are **not** live OAuth
or Secrets Manager validation: no provider revocation endpoint has been called
with real app credentials, refresh behavior against real providers is unverified,
and no real account secret has been read through the Vercel role. They are not a
security audit or certification.

## Activation checklist

1. Confirm the effective date and the missing facts listed in the legal drafts
   (`operatorName` is confirmed as `codingnanyong`); complete legal review of
   both languages.
2. Register the four OAuth apps with the callback URLs above. ~~Create the Google
   Cloud project, OAuth branding and web client, and store its credentials in
   AWS; confirm the Google audience; create the NAVER and GitHub apps and check
   their callback URLs~~ (done
   2026-12-24). Still to do: check the other NAVER and GitHub app settings;
   obtain NAVER review approval, required before public activation; with
   approval at the time of each action, merge their credentials into the AWS
   secret; check whether Kakao email needs a business-app conversion, and create
   that app (see
   [Provider app status](#provider-app-status-2026-12-24)). Put client IDs and
   secrets directly in the AWS account secret, not in Vercel, and first settle
   how to supply its existing values (see
   [Account secret](#account-secret-aws-secrets-manager)).
3. ~~Set `BETTER_AUTH_URL`, `AWS_ROLE_ARN`, table names and region in Vercel
   production; create the account secret, attach its policies and set
   `CODIGDEX_ACCOUNT_SECRET_ARN`~~ (done 2026-12-24). Still to do: review the
   new-key choice, existing data and rollback compatibility, and set the document
   versions.
4. Confirm the live tables' TTL settings — `__ba_ttl` on `codigdex-auth` (still
   used for session and verification expiry) and `expiresAt` on
   `codigdex-saves`, now used by shared rate counters — decide on point-in-time
   recovery, and check whether CloudTrail records secret reads and how long its
   logs are kept; record the decisions. The privacy drafts cannot state log,
   backup or recovery retention until this is done.
5. Integrate, then release, as two separate steps:
   - **Integration:** merge PR #292 into `develop` after its checks pass.
     `develop` is an integration branch, not a staging environment (none exists),
     and merging into it does not deploy to production.
   - **Production release:** later, and only with separate authorization, merge
     `develop` into `main`, the only branch that deploys to production
     automatically.

   After the production release, verify that functions actually run in `icn1` and
   that the OIDC role exchange to AWS works; confirm the subprocessors list,
   international transfer and log retention for the privacy policy. The app
   reads the account secret only once account mode is on, so verify that in
   step 7.
6. Publish all four legal files (`status: published`, matching `version`,
   real `effectiveDate`) and set `NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED=true`.
7. Set `NEXT_PUBLIC_CLOUD_SAVE_MODE=aws` and verify on production that the account
   secret is read through the OIDC role, then per provider: sign-up with consent,
   returning sign-in without the sign-up form, no account created when an
   unregistered identity signs in, consent again after a version change, explicit linking, unlinking, reload persistence, cross-browser load, conflict,
   browser-save import, sign-out and deletion. Do not open NAVER sign-in to the
   public until its review is approved and an account not pre-registered as a
   tester or member has signed in successfully. Remove the old Vercel
   `BETTER_AUTH_SECRET` only after this succeeds and rollback needs are
   considered.
8. With real app credentials, confirm per provider that deletion actually
   removes the permission at the provider (including after a token refresh),
   and that a failed revocation leaves only the provider-only warning while
   Codigdex data is still deleted.
9. Confirm the budget email still reaches the operator contact.


## 2026-12-25 follow-up operating decisions and security code — not deployed

This follow-up adopts individual operation, social authentication/reauthentication, automatic failed-deletion retry and draft seven-day general/thirty-day materially adverse change or closure notices. The user expressly authorized Codex to edit documentation for this task. Earlier verification counts remain historical and are not evidence for this new change.

- Local `web/vercel.json` schedules `GET /api/internal/account-recovery` at `0 18 * * *` (UTC, nominally 03:00 KST). Hobby daily execution may be imprecise. A separate protected `CRON_SECRET` of at least 32 characters authenticates scheduling; manual POST uses `CODIGDEX_ACCOUNT_RECOVERY_SECRET`. Deployment, live execution and alert integration remain unverified. Scheduled runs process at most twenty jobs and ten query pages, with one-hour eligibility/retry delay; no completion deadline is guaranteed.
- `POST /api/cloud/reauth` accepts only the current authenticated owner and a linked provider. The OAuth callback grants five-minute deletion proof only to a new session for the same account/provider. A final user delete click is still required; direct `/delete-user` calls also enforce proof. This confirms social-account control, not legal name/age. Provider SSO may avoid another password entry.
- Signup profile/recovery phase commits are transactional. Signed deletion cookies, HMAC rate identifiers/counts and internal-id recovery records exist and must be explained in the privacy policy. TTL timestamps do not mean immediate physical removal. The saves-table `expiresAt` TTL now expires rate counters, so the earlier unused-TTL finding no longer applies to follow-up code.
- The backup target is now a rolling seven-day recovery window, not weekly execution. No live AWS configuration changed. Follow the [operations guide](ACCOUNT_OPERATIONS.md) for isolated restoration, current-active-owner selection and final residual-retention verification.
- The personal-Gmail inquiry draft now erases at purpose end, allowing only necessary ordinary follow-up for up to 90 days after closure. Separate statutory holds require a basis, scope and end condition. Ninety days is not statutory; actual mailbox erasure and legal review remain outstanding.
- Required operator identity, processors/international handling, log/backup retention, provider review/scopes, incident response, legal rights deadlines and asset licenses remain to be verified. Documents containing unresolved `[미정]`, `[PENDING]`, `TBD` or `TODO` fail publication checks even if metadata says published. Terms/privacy remain `draft` with effective date `TBD`.

This section is the current local-code/decision addendum; earlier implementation gaps describe their earlier snapshot. No legal approval, live OAuth/AWS verification, deployment or publication is claimed.

References: [PIPA Article 21](https://www.law.go.kr/LSW/lsLinkProc.do?joNo=002100&lsClsCd=L&lsNm=개인정보보호법&mode=11), [Vercel scheduled authentication](https://vercel.com/docs/schedules/cron-jobs/manage-cron-jobs), [DynamoDB PITR](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery_Howitworks.html).

### Recommendation follow-up

Signup/renewed-consent screens now summarize items, purposes, periods and refusal consequences. Both languages of the terms, policy and [operations guide](ACCOUNT_OPERATIONS.md) cover inquiry erasure, rights, incidents, safe restoration, appeals/closure and content-rights verification. See `qa/home/oauth-aws-live-verification-2026-12-25.json` for latest live evidence and `qa/home/account-policy-completion-handoff.json` for this change's checks/limits. Draft changes do not establish applied operations, legal approval or completed execution.

### 2026-12-25 operational activation follow-up

After user authorization, both tables were confirmed PITR On with a 7-day recovery period. Gmail inquiry labels now nest under `Project/Codigdex/문의`, with a new-candidate intake filter. Automatic erasure remains unimplemented; no dedicated VPC connection was configured. See `qa/home/account-operations-activation-2026-12-25.json` and the [operations guide](ACCOUNT_OPERATIONS.md) for current scope/limits. Earlier not-enabled statements describe pre-change history.

### 2026-12-25 live AWS and release-candidate verification

Using the TLS-verified `codigdex` login profile, eight real DB checks in `scripts/deploy/verify-aws-account.mjs --allow-test-writes` and four isolated recovery/rate checks in `scripts/deploy/verify-aws-recovery.mjs --allow-test-writes` passed. Only QA records were created/removed; shared recovery work was not consumed. Initial credential failure was sandbox DNS preventing login-token refresh, not an absent profile; network access resolved it.

Live concurrent requests exposed TransactionConflict failures. Pure definite conflict cancellations now receive at most four bounded jittered retries; conditional failures and ambiguous network acknowledgements do not. Reverification admitted exactly three of eight concurrent requests for max=3. Both tables were reconfirmed PITR On/7 days through the API, and the generator plus `infra/aws/account-stack.json` now declare this. Infrastructure was not redeployed.

The cloud=aws/legal-publication=false candidate passed thirteen real HTTP checks plus Korean/English browser account blocking and guest start→reload→empty-slot reset. Vercel Tracing has no sampling rules and Drains is unconfigured. Actual provider OAuth, deployed scheduling and lawful publication remain blocked by specific settings/authentication requirements. Local API access subsequently verified the production-only runtime trust and exact inline policies against source; effective-policy simulation allowed production DB/AWSCURRENT and denied unrelated tables, table creation and older secret versions. The real Vercel OIDC token exchange remains untested. Seoul has no project-named CloudWatch groups or trails (including shadow trails); other names/regions and management event history were not assessed. The named secret contains Google credentials but not NAVER/Kakao/GitHub pairs; values were never output or persisted. The local verification principal was root, so daily operations should move to a scoped role without changing credentials as part of this test. Full evidence and limits: `qa/home/release-readiness-2026-12-25/verification-results.json` and `verification.md`.


On 2026-12-26 KST, both production tables were physically restored from PITR into isolated QA targets outside the runtime-role resource scope. Both reached ACTIVE and were deleted. Final API checks found zero temporary restore tables and confirmed production PITR still enabled for seven days. Restored item contents were not read, production tables were not changed, and logical replay with active-owner/deleted-account filtering was not tested. See `qa/home/release-readiness-2026-12-25/restore-results.json`.


### 2026-12-26 authorized account-disabled release follow-up

The user approved normal PR/merge deployment with account access closed, plus two independent recovery secrets and the daily schedule. Account changes were isolated from an unrelated existing release-automation commit. The isolated candidate passed 1,122 tests, lint, agent checks and the aws/legal=false Webpack build. Eight real-DB QA replay-safety checks passed with cleanup, including deletion races and missing auth/profile exclusion. The drill uses QA snapshots, not real restored customer data or a general production replay tool. Production now has cloud=aws, legal-publication=false and draft version identifiers; Vercel Node is aligned to 22.x. The recovery secrets are Sensitive Production variables with an operator copy in the existing named AWS account secret; auth-key/provider values were preserved. No IAM access was expanded. AWS reauthentication selected root, so the least-privilege operator recommendation remains. Deployment, OIDC and actual scheduler results will be recorded separately; these setting changes alone are not deployment evidence.


The user subsequently prohibited root use. Cached root login credentials were removed. The three live verification scripts now default to the separate `codigdex-deployer` profile and verify its exact IAM principal with STS before constructing a data client; root, other accounts/users and assumed roles are refused. `AWS_PROFILE` may select a profile but cannot bypass this identity check. Ten infrastructure tests pass. IAM-login errors are being diagnosed; no further root data operations are permitted.


The remote Claude review identified a shared-budget availability issue and insufficient recovery diagnostics. The follow-up adds per-client quotas using transient Vercel connection IP inputs before the global cost ceiling and an authenticated-owner reauth budget. Fixed-enum recovery failure events include only job kind/phase/step, never ids or exception contents; this does not establish email alert delivery. Updated candidate checks: 122 files / 1,127 web tests, lint, all typechecks and aws/legal=false Webpack build passed. Fresh remote CI/review is required for the follow-up commit.
