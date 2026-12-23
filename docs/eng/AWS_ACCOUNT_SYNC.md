# AWS account sync

[한국어](../kor/AWS_ACCOUNT_SYNC.md) · **English**

Codigdex can store a signed-in player's adventures in AWS so the same progress
follows them across browsers and, later, the mobile app. This document
describes the architecture, the storage design, how saving behaves under
failure, and what still has to happen before the feature is turned on.

> **Status (2026-12-24): not enabled in production.** The code, the two
> DynamoDB tables, the deployer IAM user, the Vercel runtime role and the cost
> alert exist. The feature flag stays off until the legal documents are
> published and real OAuth sign-in is verified (see
> [Activation checklist](#activation-checklist)). Work is tracked in PR #292 /
> COD-626 on branch `feat/aws-account-sync`.
>
> **Operational checkpoint (2026-12-24):**
>
> - **Done:** Vercel production environment for the existing `codigdex` project
>   has `BETTER_AUTH_URL=https://codigdex.vercel.app`,
>   `AWS_REGION=ap-northeast-2`, `AWS_ROLE_ARN` (role `codigdex-web-runtime`),
>   `CODIGDEX_AUTH_TABLE=codigdex-auth`, `CODIGDEX_SAVES_TABLE=codigdex-saves`
>   and a generated `BETTER_AUTH_SECRET` stored as a sensitive value. Project
>   OIDC is enabled with the team issuer. The project default function region is
>   `icn1` (Seoul), confirmed by reading it back, and `web/vercel.json` pins
>   `regions: ["icn1"]` for future deployments. Operator display name
>   `codingnanyong` is confirmed in the legal drafts.
> - **Not done:** no new deployment has been made since these changes, so actual
>   per-function region and the Vercel-to-AWS OIDC role exchange are unverified.
>   `NEXT_PUBLIC_CLOUD_SAVE_MODE`, `NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED` and the
>   document versions are not set. No social app credentials exist yet; the
>   Google Cloud project `codigdex` exists with branding setup pending, and no
>   real Google/NAVER/Kakao/GitHub sign-in has been verified.
> - **Code only, not deployed:** unlinking a single sign-in method and
>   best-effort provider permission revocation on account deletion are
>   implemented and covered by local tests (see
>   [Verification so far](#verification-so-far)). No provider revocation
>   endpoint has been called with real app credentials.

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
AWS ap-northeast-2, DynamoDB on-demand
  ├─ codigdex-auth    Better Auth records (pinned community adapter 0.3.0)
  └─ codigdex-saves   consent profile + three versioned save slots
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
| `web/lib/account/*` | Server auth, AWS client, consent intent, legal gating, browser identity |
| `web/components/account/CloudGame.tsx`, `CloudAccountPanel.tsx` | Sign-in/consent gate and in-game account panel |

## Sign-in and identity

- Providers: **Google, NAVER, Kakao, GitHub**
  (`packages/game-account/src/cloud/identity.ts`). A provider appears only when
  both `<PROVIDER>_CLIENT_ID` and `<PROVIDER>_CLIENT_SECRET` are set
  (`web/lib/account/providerConfig.ts`).
- **No email/password signup and no mail server.** `emailAndPassword` is
  disabled.
- **No implicit merging.** Account linking uses
  `disableImplicitLinking: true` and `allowDifferentEmails: true`. Signing in
  with a provider whose email matches an existing user does **not** attach it to
  that user. Linking happens only from the account panel, under the currently
  signed-in user, and the server rejects `/link-social` unless that session was
  created within the last 15 minutes. Linking also requires a fresh consent
  intent.
- New users are stored with the name `Codigdex Player` and no image; the
  provider's display name and avatar are not kept. The email the provider
  returns is stored by Better Auth and shown in the account panel.
- OAuth tokens returned by providers are stored encrypted
  (`encryptOAuthTokens: true`).
- Sessions last 30 days and are refreshed daily; the cookie cache is disabled so
  every check reads the session record. Cookies use the `codigdex` prefix,
  `httpOnly`, `SameSite=Lax`, and `Secure` on HTTPS.
- The server refuses to start without HTTPS (except `localhost`) or with a
  `BETTER_AUTH_SECRET` shorter than 32 characters.

### Consent gate

1. The player confirms age 14+, the terms and the privacy notice in
   `CloudGame.tsx`.
2. `POST /api/cloud/intent` (same origin, JSON only) checks that the legal
   documents are published and the submitted versions match, then sets a
   10-minute HS256-signed `legal_intent` cookie containing only the versions and
   `minimumAgeConfirmed: true` (`web/lib/account/consentIntent.ts`).
3. Better Auth rejects `/sign-in/social` and `/link-social` without a valid
   intent, and the user-creation hook refuses to create a user without one.
4. After a user is created, the consent versions, timestamp and `minimumAge: 14`
   are written to the profile item. If a stored consent is older than the
   current versions, the gate asks again and records it with
   `PUT /v1/account/consent`.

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
| `USER#<userId>` | `PROFILE` | `state` (`active`/`deleted`), `consent {terms, privacy}`, `consentedAt`, `minimumAge` (14), `deletedAt`, `expiresAt` |
| `USER#<userId>` | `SLOT#1`…`SLOT#3` | `slot`, `revision`, `updatedAt`, `payload` |

All reads use strongly consistent `GetItem`/`Query`. The template enables TTL
on `expiresAt`, used only for deletion tombstones.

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
2. It then marks the profile `state = deleted`, removes the stored consent, and
   deletes every slot item.
3. Better Auth deletes the user, its sessions and its linked identity (account)
   rows, which include the stored encrypted OAuth tokens.
4. `afterDelete` sets `expiresAt` on the tombstone to 24 hours later.

While the tombstone exists, session creation for that user id is refused and
every API call except a repeated delete returns `410 account_deleted`, so old
sessions or tokens cannot recreate data. A repeated delete is allowed so a
partial failure can be retried. Signing in again later creates a new user with
a new random id.

### Provider permission revocation (best effort)

`web/lib/account/providerRevocation.ts` handles each linked identity in
parallel:

| Provider | Token used | Request | Counted as revoked when |
| --- | --- | --- | --- |
| Google | Stored refresh token (else access token), decrypted on the server | `POST https://oauth2.googleapis.com/revoke`, token in the form body | HTTP success |
| NAVER | Valid access token from Better Auth `getAccessToken` (refreshed if about to expire) | `POST https://nid.naver.com/oauth2.0/token` with `grant_type=delete` and the app credentials | Response `result` is `success` with no error |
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
| IAM user `codigdex-deployer` (CLI profile `codigdex`) | Operator table management and local development | Manage and read/write `codigdex-*` tables only, plus `sts:GetCallerIdentity` |
| IAM role `codigdex-web-runtime` | Vercel production functions | Item-level access to `codigdex-auth` and `codigdex-saves` only |

- Policies come from `scripts/deploy/project-iam-policy.mjs`: the default output
  is the deployer policy, `--runtime` the runtime policy, and
  `--vercel-trust <owner> <project>` the trust policy.
- The trust policy accepts only the Vercel OIDC subject
  `owner:codingnanyongs-projects:project:codigdex:environment:production`.
  Preview and development deployments cannot assume it.
- **No static IAM keys exist for the runtime.** On Vercel,
  `web/lib/account/database.ts` exchanges the deployment's OIDC token for the
  role in `AWS_ROLE_ARN`; locally it reads the `codigdex` profile.
- Public documents use placeholders such as
  `arn:aws:iam::<ACCOUNT_ID>:role/codigdex-web-runtime`. Real account IDs,
  ARNs, secrets and operational records must never be committed.

### Tables and the CloudFormation template

The live tables were created **directly with the AWS CLI** from
`node scripts/deploy/account-table-definitions.mjs --print-definitions`.
`infra/aws/account-stack.json` (written with `--write-template`, compared with
`--check`) is **not** a deployed CloudFormation stack. Using it with the existing
tables requires a CloudFormation resource import first; creating a stack from it
as-is would collide with the existing table names. The template keeps
`DeletionPolicy: Retain`.

## Configuration

Variables from `web/.env.example`. Secrets go in Vercel environment settings or a
local untracked `.env.local`, never in the repository.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_CLOUD_SAVE_MODE` | `aws` enables account mode; anything else keeps the previous `localStorage` behavior |
| `BETTER_AUTH_URL` | Public HTTPS origin (for example `https://codigdex.vercel.app`) |
| `BETTER_AUTH_SECRET` | ≥ 32 random characters; signs sessions and the consent intent, and encrypts OAuth tokens |
| `AWS_REGION` | `ap-northeast-2` |
| `AWS_PROFILE` | Local only; defaults to `codigdex` |
| `AWS_ROLE_ARN` | Vercel only; the runtime role ARN |
| `CODIGDEX_AUTH_TABLE`, `CODIGDEX_SAVES_TABLE` | `codigdex-auth`, `codigdex-saves` |
| `GOOGLE_`/`NAVER_`/`KAKAO_`/`GITHUB_` `CLIENT_ID`, `CLIENT_SECRET` | Social app credentials |
| `NEXT_PUBLIC_TERMS_VERSION`, `NEXT_PUBLIC_PRIVACY_VERSION` | Must equal the `version` of the published documents |
| `NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED` | `true` only after publication |

Rotating `BETTER_AUTH_SECRET` invalidates existing sessions and makes stored
encrypted OAuth tokens unreadable; plan it as a deliberate operation.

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
support address `codingnanyong@gmail.com` in provider app registrations. The
Google OAuth client belongs in the separate Google Cloud project `codigdex`.

### Legal publication gate

`web/lib/account/legalDocuments.ts` serves `docs/{eng,kor}/TERMS_OF_SERVICE.md`
and `PRIVACY_POLICY.md` and treats account saving as ready only when all of the
following hold:

- `NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED=true`;
- all four files have frontmatter `status: published`, a `YYYY-MM-DD`
  `version`, an `effectiveDate` that is not in the future, and non-empty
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

These are functional checks with no network access. They are **not** live OAuth
validation: no provider revocation endpoint has been called with real app
credentials, and refresh behavior against real providers is unverified.

## Activation checklist

1. Confirm the effective date and the missing facts listed in the legal drafts
   (`operatorName` is confirmed as `codingnanyong`); complete legal review of
   both languages.
2. Register the four OAuth apps with the callback URLs above; set client IDs and
   secrets in Vercel **production**.
3. ~~Set `BETTER_AUTH_URL`, a new `BETTER_AUTH_SECRET`, `AWS_ROLE_ARN`, table
   names and region in Vercel production~~ (done 2026-12-24). Still to set: the
   document versions.
4. Confirm the live tables' TTL settings (`__ba_ttl`, `expiresAt`) and decide on
   point-in-time recovery; record the decision.
5. After the next deployment, verify that functions actually run in `icn1` and
   that the OIDC role exchange to AWS works; confirm the subprocessors list,
   international transfer and log retention for the privacy policy.
6. Publish all four legal files (`status: published`, matching `version`,
   real `effectiveDate`) and set `NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED=true`.
7. Set `NEXT_PUBLIC_CLOUD_SAVE_MODE=aws` and verify on production, per provider:
   sign-in, explicit linking, unlinking, reload persistence, cross-browser load,
   conflict, browser-save import, sign-out and deletion.
8. With real app credentials, confirm per provider that deletion actually
   removes the permission at the provider (including after a token refresh),
   and that a failed revocation leaves only the provider-only warning while
   Codigdex data is still deleted.
9. Confirm the budget email still reaches the operator contact.
