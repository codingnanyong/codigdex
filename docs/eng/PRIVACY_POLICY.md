---
status: published
version: "2026-12-26"
effectiveDate: "2026-12-26"
operatorName: "codingnanyong — operator-only QA"
contact: "codingnanyong@gmail.com"
---

# Codigdex operator-account test privacy notice

This notice concerns only the operator's own Google test account after Vercel project-owner authentication. It is not the final public-launch privacy policy. Contact: codingnanyong, codingnanyong@gmail.com. The test does not newly collect a public legal name or personal telephone number.

## Purpose and data

Verify actual Google signup/authentication, saving, reauthentication and deletion. Data includes the stable Google identifier, email and verification status, sessions, encrypted connection tokens, consent version/time and age-14+ self-declaration, internal user id and disposable game progress. Google scopes are openid and email. Names, avatars and ID tokens are not retained in the auth store; the display name is the fixed Codigdex Player string. Google passwords are neither collected nor stored.

Abuse prevention transiently processes the request IP and stores HMAC request-budget keys, counts and expiry values. It does not store the raw IP in those counters. Session IP/user-agent fields are cleared. Recovery work records internal ids, fixed stages, attempts/times and review flags. Ordinary logs exclude passwords, tokens and complete requests/responses. HMAC data is not asserted to be anonymous.

## Processing and copies

Authentication uses the operator's existing Google account. Vercel handles requests on a protected candidate with the function region icn1, Seoul. This does not confine global CDN, control-plane or providers' own processing to Korea. Account/save records use existing DynamoDB tables in AWS ap-northeast-2, Seoul; auth configuration uses Secrets Manager in that region. Google, Vercel and AWS have their own service records and contractual processing. This test does not inspect or erase every provider copy and does not replace public-launch international-transfer disclosures.

## Retention and cleanup

At test completion, verify account deletion and internal user, token, session, save, profile and recovery-record cleanup. Failed cleanup remains durable for retry; ambiguous active accounts are not automatically destroyed. Sessions last 30 days and may renew with use. Request counters carry an expiry 60 seconds after their window; DynamoDB physical TTL deletion is asynchronous. Both tables have a rolling seven-day continuous-recovery window. Withdrawal does not erase all platform/backup copies simultaneously. Restore verification excludes currently deleted owners.

If support mail is sent, the operator's existing Gmail handles it only as needed for response/rights purposes. Necessary follow-up after closure needs a reason and an end within 90 days; there is no blanket permanent retention. No separate inquiry email is needed for this functional test.

## Choice and rights

Declining means no test account is created; guest play without saving remains available. Essential authentication/consent/deletion cookies are used; advertising and behavioral analytics are not introduced. Use the contact above to exercise rights or stop the test/request erasure. Ownership is checked socially; passwords, MFA codes and unnecessary identity documents are not requested.
