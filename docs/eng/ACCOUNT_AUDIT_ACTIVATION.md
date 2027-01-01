# Account access audit proposal — 2026-12-31

## Separate operator approval — 2027-01-01

The operator explicitly approved the disclosed Seoul audit configuration, 365-day governance retention and additional usage costs. The template remains unapplied pending independent review and live validation. Approval is not evidence of delivered or validated logs.

[한국어](../kor/ACCOUNT_AUDIT_ACTIVATION.md) · **English**

Owner: Codex, using the user's exception for this release's documentation. This is a proposal. No stack, logging, retention lock or additional permissions have been applied.

## Scope and recorded information

Administrator inspection found no Seoul CloudTrail trails or Lake event data stores. `infra/aws/account-audit-stack.json` prepares a private S3 bucket and one CloudTrail trail in Seoul. Resources are conditional on `ap-northeast-2`; a stack in another region creates none. The trail includes management events, global-service events and data events for exactly `codigdex-auth` and `codigdex-saves`. Stream polling is excluded. It does not enable Lake, Insights or CloudWatch Logs delivery.

CloudTrail records the AWS principal, time, source IP, operation and request metadata. DynamoDB's non-key values are omitted/redacted, but **keys can contain internal identifiers or email lookup values**. These records are not anonymous. They do not identify the end user behind every application request or replace an assessment of required access-record fields. The template does not collect application request bodies or grant the application access to audit objects. [DynamoDB record format](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/understanding-ddb-log-entries.html).

## Protection and proposed retention

The bucket blocks public access, requires TLS, uses S3 encryption and owner-enforced ownership, and enables versioning. Only CloudTrail for this exact trail/account is granted object delivery. Log-file validation is enabled. There is no new IAM user, credential or application log-reader grant.

The proposal uses a **365-day governance retention lock**, followed by current-version expiration eligibility at 366 days. Noncurrent versions become eligible after one day, subject to their retention lock; this avoids adding a second year merely because lifecycle expiration creates a delete marker. Lifecycle processing is asynchronous. Governance can be bypassed by a specially authorized administrator, so it is not absolute immutability. No bypass permission is granted by this template. Confirm the actual legal basis, minimum period, access/review procedure and public notice before activation. [Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html).

The bucket, policy and trail are retained on stack deletion/replacement. **Deleting the stack does not stop logging or charges.** For an approved shutdown, explicitly stop the retained trail, preserve records for the required period, and verify eventual lifecycle deletion. Do not bypass a lock or purge records without separate authorization.

## Cost and activation evidence

At the checked published rate, data-event delivery is USD 0.10 per 100,000 events, plus S3 storage/requests and tax. The first management-event copy is free; duplicate management trails can incur charges. These costs share the whole AWS USD 40 monthly target with recovery monitoring and other services. There is no hard cap. Verify event volume and actual pricing/headroom before applying. [CloudTrail pricing](https://aws.amazon.com/cloudtrail/pricing/).

After approval and independent review, deploy only in Seoul. Verify actual bucket region, public-access block, encryption, ownership, lock, lifecycle, trail selectors/status and delivery errors. Make a separately approved disposable-table-row verification, and inspect real delivered objects for both read/write access without storing their sensitive contents in the repository. Check digest validation and restricted access. Record the operator's review procedure. Schema lint and `npm run check:operations` alone do not prove any of this or authorize public accounts.
