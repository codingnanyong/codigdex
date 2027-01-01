# Account access audit proposal — 2026-12-31

[한국어](../kor/ACCOUNT_AUDIT_ACTIVATION.md) · **English**

Owner: Codex, using the user's exception for this release's documentation. This is a proposal. The audit stack has only an unexecuted change set; audit logging and retention lock have not been activated. No audit IAM permissions were added.

## Separate operator approval — 2027-01-01

The operator explicitly approved the disclosed Seoul audit configuration, 365-day governance retention and additional usage costs. The template remains unapplied pending independent review of the exact plan and live validation. Approval is not evidence of delivered or validated logs.

## Scope and recorded information

Administrator inspection found no Seoul CloudTrail trails or Lake event data stores. `infra/aws/account-audit-stack.json` prepares a private S3 bucket and one CloudTrail trail in Seoul. Resources are conditional on `ap-northeast-2`; a stack in another region creates none. The single-Region trail records Seoul regional management events and data events for exactly `codigdex-auth` and `codigdex-saves`; it excludes stream polling and global-service events (`IncludeGlobalServiceEvents: false`). A Seoul single-Region trail does not deliver global IAM or global-endpoint STS events. Global audit coverage requires a separate decision on Region scope, retention and cost; it is not part of this proposal. It does not enable Lake, Insights or CloudWatch Logs delivery. [CloudTrail global-service event delivery](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#global-service-events).

CloudTrail records the AWS principal, time, source IP, operation and request metadata. DynamoDB's non-key values are omitted/redacted, but **keys can contain internal identifiers or email lookup values**. These records are not anonymous. They do not identify the end user behind every application request or replace an assessment of required access-record fields. The template does not collect application request bodies or grant the application access to audit objects. [DynamoDB record format](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/understanding-ddb-log-entries.html).

## Protection and proposed retention

The bucket blocks public access, requires TLS, uses S3 encryption and owner-enforced ownership, and enables versioning. Only CloudTrail for this exact trail/account is granted object delivery. Log-file validation is enabled. There is no new IAM user, credential or application log-reader grant.

The proposal uses a **365-day governance retention lock**, followed by current-version expiration eligibility at 366 days. Noncurrent versions become eligible after one day, subject to their retention lock; this avoids adding a second year merely because lifecycle expiration creates a delete marker. Lifecycle processing is asynchronous. Governance can be bypassed by a specially authorized administrator, so it is not absolute immutability. No bypass permission is granted by this template. Confirm the actual legal basis, minimum period, access/review procedure and public notice before activation. [Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html).

The bucket, policy and trail are retained on stack deletion/replacement. **Deleting the stack does not stop logging or charges.** For an approved shutdown, explicitly stop the retained trail, preserve records for the required period, and verify eventual lifecycle deletion. Do not bypass a lock or purge records without separate authorization.

## Cost and activation evidence

At the checked published rate, data-event delivery is USD 0.10 per 100,000 events, plus S3 storage/requests and tax. The first management-event copy is free; duplicate management trails can incur charges. These costs share the whole AWS USD 40 monthly target with recovery monitoring and other services. There is no hard cap. Verify event volume and actual pricing/headroom before applying. [CloudTrail pricing](https://aws.amazon.com/cloudtrail/pricing/).

The previously prepared, unexecuted change set `audit-reviewed-20270101` used the old template and must not be executed. The newly prepared exact change set is documented below. Its source match and three Seoul-only additions were verified, and independent review of that exported plan is pending. Neither the old nor the new plan has been executed. After approval and independent review, deploy only in Seoul. Verify actual bucket region, public-access block, encryption, ownership, lock, lifecycle, trail selectors/status and delivery errors. Make a separately approved disposable-table-row verification, and inspect real delivered objects for both read/write access without storing their sensitive contents in the repository. Check digest validation and restricted access. Record the operator's review procedure. Schema lint and `npm run check:operations` alone do not prove any of this or authorize public accounts.

## Exact unexecuted change set — 2027-01-01

The new plan is `audit-seoul-828b24ae-20270101`, change-set ID `25476056-c8a2-4b51-8c0c-6b796ffd141c`. AWS reported `CREATE_COMPLETE` / `AVAILABLE`. Its original template compared equal as parsed JSON to reviewed source commit `828b24ae3a92f9cb58a5dc4d41dcaf6cfedbfe63`; SHA256 is `b6efc338cb3d31cdda491b4cce973e7c22823e5e9ffba73b927e5d0abd3964b7`. It has no parameters, transforms or IAM capabilities. Its complete changes are Add `AuditBucket` (`AWS::S3::Bucket`), Add `AuditBucketPolicy` (`AWS::S3::BucketPolicy`), and Add `AccountAuditTrail` (`AWS::CloudTrail::Trail`). No other changes are present. Global events and multi-region delivery are false. The stack is still `REVIEW_IN_PROGRESS`; the plan has not been executed. The previous `audit-reviewed-20270101` must never be used.

Fresh administrator reads found no existing Seoul trails and no bucket using the target fixed name. The whole-account budget has no filters, limit USD 40, calculated spend USD 0.113 and forecast USD 0.104; this is not a cap. Runtime metric and both user managed-policy JSON documents matched the approved source. IAM simulation did not allow `s3:BypassGovernanceRetention` for either `codigdex-web-runtime` or `codigdex-deployer`. The root administrator can bypass governance; no absolute immutability is claimed.

The source template/tests have a [completed independent review](https://github.com/codingnanyong/codigdex/pull/305#issuecomment-8276866205). Review this exact exported plan against that source before execution; the match/hash and three additions above are the live AWS preflight evidence, not a claim that a reviewer accessed AWS or that any logs arrived.

For an explicitly approved shutdown, run `aws cloudtrail stop-logging`, then `aws cloudtrail delete-trail` for the retained named trail, and preserve S3 versions until their lock ends before checking lifecycle erasure. These are future shutdown instructions, not commands to execute during activation. After stack deletion, fixed retained names require resource import into a replacement stack; do not blindly re-create the resources.
