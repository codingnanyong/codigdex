---
status: draft
version: "2027-01-01.2"
effectiveDate: "2027-01-01"
operatorName: "codingnanyong"
contact: "codingnanyong@gmail.com"
---

# Codigdex Privacy Policy

## 1. Contact and choices

Individual developer codingnanyong operates Codigdex and handles privacy questions and rights requests at codingnanyong@gmail.com. Account features require a self-declaration of age 14 or older and required consent. Declining disables account saving; guest play without saving remains available.

Guest progress exists only in page memory and creates no account or permanent game save. Hosting/access processing and essential cookies needed to deliver and secure the website are separate.

## 2. Information received through social sign-in

Provider account identifiers, email and email-verification status from Google, NAVER, Kakao and GitHub support authentication, account distinction and membership management. Additional connections are explicit; matching emails do not automatically merge accounts. Codigdex does not request social passwords, telephone numbers, birth dates, location, friend lists or repository/code access. Names, avatars and ID tokens are not retained in the auth store; the fixed display name is Codigdex Player.

Requested scopes are Google openid/email, Kakao account_email and GitHub user:email. NAVER receives no additional scope in the request; account identifiers and required email follow its provider-console configuration. Providers' own processing is governed by their policies.

## 3. Information processed while using the service

The service also processes the following information beyond social sign-in details.

| Information | Purpose | Retention |
| --- | --- | --- |
| Internal account ID, connection records and encrypted access/refresh tokens | Manage sign-in connections and request authorization revocation | Relevant connection/tokens removed on unlinking or withdrawal |
| Sessions and essential authentication cookies | Maintain sign-in and authenticate requests | Sessions last 30 days and may renew during use; server sessions removed on sign-out/withdrawal |
| Consent version/time and age-14+ self-declaration | Establish consent and account conditions | While the account exists; removed with the internal profile on withdrawal |
| Up to three slots of progress, captures, careers, checkpoints, review, quizzes, learning feedback, language and music settings | Save and restore the game | Deleted on withdrawal |
| HMAC request-budget keys, counts and expiry values | Prevent abuse | Expiry 60 seconds after the request window; DynamoDB physical TTL deletion is asynchronous |
| Internal account ID, signup/deletion stages, attempts/times and processing cursors | Recover interrupted work | Removed when completed; unfinished/review-required work retained while needed for handling |

Request IPs are processed transiently to create abuse-prevention keys; raw IPs are not stored in those counters. Session IP/user-agent fields are cleared. HMAC processing is not asserted to make information anonymous. Ordinary error logs exclude passwords, tokens and complete requests/responses; structured operational information supports service stability and recovery.

## 4. Processing paths and external services

Vercel provides website hosting/functions. AWS DynamoDB stores account/game records, and AWS Secrets Manager holds authentication configuration. The function deployment region is Vercel icn1, Seoul. Account tables and Secrets Manager use AWS ap-northeast-2, Seoul. This does not confine Vercel's global CDN/control plane or providers' own processing to Korea.

The selected Google, NAVER, Kakao or GitHub provider participates in authentication. The operator receives support mail in Gmail. Cloud, authentication and mail providers' own service records and contractual copies differ from the account data managed by the operator. Global processing/retention follows the applicable service contracts and policies; not every copy is promised to remain in Korea or disappear immediately on withdrawal.

References: [Vercel privacy notice](https://vercel.com/legal/privacy-notice), [AWS privacy notice](https://aws.amazon.com/privacy/).


The recovery-monitoring configuration sends only fixed metric names, environment labels and aggregate counts to AWS CloudWatch in Seoul. Metrics can remain in reduced resolution for up to 455 days. SNS emails to the operating mailbox contain alarm status/time and AWS account/region metadata, not account records or request bodies.

To review personal-data access and respond to security incidents, the Seoul audit configuration records AWS access to the two account tables and regional management operations in private S3 storage. It can include the AWS principal, source IP, operation/time and identifying DynamoDB keys such as internal identifiers or email lookup values. These are not anonymous records. The configuration uses 365-day governance retention, current-version expiry eligibility at 366 days and noncurrent expiry after one day subject to the lock. Lifecycle deletion is asynchronous, and specially authorized administrators can bypass governance. Audit records are retained separately when a game account is deleted; account withdrawal does not promise their immediate erasure. Global IAM/global-endpoint STS auditing is outside this Seoul trail.

## 5. Deletion, backups and support

Individual unlinking removes the relevant connection and internal tokens while keeping game records. Removing the final sign-in method requires confirmation before deleting the account and all adventures. Withdrawal requests authorization revocation for each connected provider. If this fails, revoke access in provider settings. Provider accounts themselves are not deleted.

Interrupted internal deletion retains the work needed for retry/recovery and is not reported as successful before completion. Backups, hosting logs and provider records are not all deleted simultaneously. Both account tables have seven-day continuous-recovery retention configured. Deleting a PITR-enabled table itself can leave an AWS system backup for up to 35 days. Restores must avoid reactivating currently withdrawn accounts.

Support mail is retained while needed to respond and handle rights requests. Closed inquiries needing follow-up have a reason and are cleared within a maximum of 90 days; there is no blanket permanent retention. Material subject to separate statutory retention is handled separately under the applicable basis and period.

## 6. Rights and safeguards

Use the contact above for access, correction, erasure, processing restriction and consent withdrawal. Account ownership is checked with only necessary social authentication, without requesting social passwords, MFA codes or unnecessary identity documents. Account management also offers unlinking and withdrawal.

Safeguards include protected communication, least-privilege access, server-side owner checks and encrypted connection tokens. Essential authentication/consent cookies are used; advertising and behavioral analytics are not introduced. Material changes to processing purposes or data receive service notices and required consent steps.
