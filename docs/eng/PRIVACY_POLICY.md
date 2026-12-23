---
status: draft
version: "2026-12-23"
effectiveDate: "TBD"
operatorName: "codingnanyong"
contact: "codingnanyong@gmail.com"
---

# Codigdex Privacy Policy (draft)

[한국어](../kor/PRIVACY_POLICY.md) · **English**

> **DRAFT — not in effect.** This policy has not been legally reviewed or
> published. Items marked **[PENDING]** — effective date, verification of the
> actual Vercel deployment region, subprocessors, international transfer, log
> retention and legally required retention — must be confirmed before
> publication. It is meant to be checked
> against the Personal Information Protection Act (PIPA), including Articles
> 22-2 and 30 (see privacy.go.kr and law.go.kr). Account saving stays disabled
> while this document is a draft.

## 1. Controller and contact

Personal information controller: **codingnanyong** (operator). Privacy contact
and requests: `codingnanyong@gmail.com`. **[PENDING: designated privacy officer
and any other identifying details required by law — legal review required.]**

## 2. Guests

Guest play (all ages) does not create a new account and does not persist game
progress: guest progress stays only in the page's memory and is not stored by
us. Necessary authentication and consent cookies are separate from that
memory-only progress; they are used for sign-in and for session checks or
renewal (see section 10).

## 3. What we collect for accounts (age 14+)

| Category | Items | Purpose |
| --- | --- | --- |
| Sign-in | Social provider name and account identifier, the email address the provider returns | Authentication and showing which account is signed in |
| Session and linking | Session records, including session metadata (IP address and browser user-agent, stored when available), linked-account records, provider OAuth tokens (stored encrypted) | Keeping you signed in, authentication and session security, supporting linking and unlinking you request, and attempting to withdraw provider permission when you delete your account |
| Consent | Terms and privacy versions agreed, time of consent, your age-14+ declaration | Proof of consent and minimum-age gating |
| Game data | Up to three save slots: checkpoint, captures, careers/projects, locale, plus review, quiz exposure, learning feedback, source events and music preferences | Saving and restoring your progress across devices |

- A new account's display name is the fixed value "Codigdex Player" with no
  profile image; we do not keep the provider's name or avatar.
- Account forms do not ask for passwords, payment details, phone number, date of
  birth or location. We only record an age-14+ confirmation, not your age.
- When a session is created, the sign-in system stores the request's IP address
  and browser user-agent in the session record when they are available (or
  leaves them empty otherwise). This metadata is used for authentication and
  session security and is deleted with the session records.
- Separately, hosting and sign-in providers may record their own operational
  logs (such as IP address, request time and browser information).
  **[PENDING: exact log items and retention per actual Vercel and AWS
  settings.]**

## 4. Children

Account storage is for players aged 14 and over, confirmed by self-declaration
before sign-in. Account registration for players under 14 is not provided in
this phase; younger players can use the guest trial, which stores nothing.

## 5. Retention and deletion

- Game data and account records are kept until you delete your account.
- Server sessions have a 30-day lifetime. While you keep using the service, an
  eligible session is renewed at most once a day, which extends its expiry; a
  session that is not used expires 30 days after it was last created or
  renewed. **[PENDING: retention of provider tokens beyond account deletion is
  not separately defined.]**
- When you unlink a sign-in method, we delete that linked-account record and
  its stored tokens. Your other records and game data are kept. Unlinking does
  not withdraw the permission you gave the provider.
- When you delete your account (a recent sign-in is required), we first try to
  withdraw the permission you gave each linked provider by sending the stored
  token to that provider's revocation service. We then mark the account deleted
  and remove its save slots, and delete its user, session and linked-account
  records, including the stored tokens. A short-lived deletion marker then
  expires about one day later; physical removal by the database's expiry
  feature is asynchronous. If a step fails, the remaining records are cleaned up
  by operator follow-up.
- Withdrawing provider permission is best effort and is **not guaranteed**. If
  the provider is unavailable, a token has expired or cannot be refreshed, or
  the provider does not confirm it, the permission may remain; your Codigdex
  data is deleted regardless. In that case, disconnect Codigdex in the
  provider's settings. Our server records only which provider was not
  confirmed, without your account identifier or tokens.
- **[PENDING: any retention required by law.]**

## 6. Importing old browser saves

Saves kept in your browser from earlier versions are uploaded only if you
explicitly ask, only into empty account slots, and are removed from the browser
only after the cloud copy is confirmed and the original is unchanged.

## 7. Sharing, processors and transfers

We do not sell personal information or use it for advertising. Data is stored in
Amazon Web Services DynamoDB in the Seoul region (`ap-northeast-2`), and the
website runs on Vercel. Vercel functions are configured to run in the Seoul
region (`icn1`) from the next deployment; this has not yet been verified on an
actual deployment. This setting covers function execution only and does not by
itself mean that all Vercel processing — such as content delivery, logs or
support — stays in Korea. Sign-in goes through the provider you choose, and
when you delete your account, the stored token is sent only to the provider it
came from, to withdraw its permission.
**[PENDING: verification of the actual function region after deployment, final
subprocessor list, whether any processing or transfer occurs outside Korea, log
retention, and the required disclosures or consent — legal review required.]**

## 8. Security

Access is limited to authenticated requests for your own account, provider
tokens are encrypted, connections use HTTPS, and cloud access uses narrowly
scoped roles without long-lived runtime keys.

## 9. Your rights

You may request access to, correction of, deletion of, or suspension of
processing of your personal information, and withdraw consent. You can delete
your account in the in-game account panel, or send any request to
`codingnanyong@gmail.com`. **[PENDING: response time frame, identity
verification and remedy/complaint channels.]**

## 10. Cookies

We use necessary, httpOnly authentication cookies for sign-in and for session
checks or renewal (a session check while signed in can refresh them), and a
short-lived consent cookie during sign-in. These cookies are distinct from
guest progress, which stays only in page memory. No advertising or tracking cookies are set by
the account feature. **[PENDING: confirm analytics settings.]**

## 11. Changes

When this policy changes, we update its version and ask for consent again before
further account saving. **[PENDING: notice method and period.]**
