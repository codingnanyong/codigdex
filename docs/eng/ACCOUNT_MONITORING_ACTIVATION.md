# Account recovery monitoring proposal — 2026-12-26

[한국어](../kor/ACCOUNT_MONITORING_ACTIVATION.md) · **English**

Owner: Codex, using the authorized documentation exception. The configuration below originated as a reviewable proposal; the dated activation evidence distinguishes applied resources from unverified delivery and public deployment.

## Approved activation — 2027-01-01

At 06:55–06:58 UTC, both Seoul stacks `codigdex-account-monitoring-qa` and `codigdex-account-monitoring-production` reached `CREATE_COMPLETE`. Both operating-email SNS subscriptions were confirmed. The runtime metric policy was applied to `codigdex-web-runtime`. The prepared operational-read and QA-publisher policies were attached to `codigdex-deployer` as customer-managed policies after the inline size quota prevented attachment; permissions were not broadened. Restricted-IAM reads confirmed four enabled alarms and one confirmed email subscription per topic. A synthetic QA `UnhealthyRun=1` metric caused an evaluated `ALARM` at 06:59:42 UTC, and its failure email was received and read in the operating Gmail account. This was not a forced alarm-state change. A QA zero metric then produced an evaluated `OK` at 07:04:42 UTC, and the matching recovery email was received and read. Real scheduler execution remains unverified. No user account, game save or production heartbeat was changed. Audit resources were excluded from this approval.

## Historical observations before activation

At 08:19 UTC on 2026-12-26, verified `codigdex-deployer` IAM metadata reads reconfirmed ACTIVE status, deletion protection, enabled TTL and seven-day PITR for both tables. CloudWatch alarm, CloudTrail trail, CloudWatch Logs and SNS listing were denied. Earlier root-browser observations of zero trails/alarms have a different principal/time and are not relabeled as successful current IAM checks.

At 08:22 UTC, a consistent COUNT query found no shared recovery work or next page. Unauthenticated GET, protected scheduled GET and separate manual POST requests to the existing protected QA deployment all stopped at deployment-protection HTTP 302. Redirects were not followed; values were not printed or saved. This proves neither worker success nor scheduler dispatch. No user account was deleted or game save overwritten.

## Proposed configuration

- `web/lib/account/recoveryMonitoring.ts` sends aggregate counts only after explicit activation. QA and production use separate namespaces; manual success cannot create a scheduler heartbeat. It uses the SDK's single-attempt setting and a 2.5-second abort signal. Delivery failure does not produce a healthy response.
- Outbound fields are fixed metric names, QA/production environment, completed/failed/deferred counts, unhealthy-run status and healthy-scheduled-run status. No email, internal account id, token, cookie or raw request/response is sent.
- `infra/aws/account-monitoring-stack.json` creates one SNS email topic, one unhealthy-run alarm and one missing-scheduler alarm per environment. The existing operating email is supplied during activation. Only this account's CloudWatch alarms for that environment may publish to the topic.
- `infra/aws/account-monitoring-runtime-policy.json` adds only `cloudwatch:PutMetricData` for namespaces `Codigdex/AccountRecovery` and `Codigdex/AccountRecoveryQA` to the existing Vercel OIDC role. It adds no data reads/deletion, secrets or IAM management. Resource is `*` because that API has no resource ARN; a namespace condition limits it.
- `scripts/deploy/account-monitoring.mjs` generates configuration without AWS calls; `--runtime-policy` generates the role policy. `infra/aws/account-monitoring-qa-publisher-policy.json` permits verification IAM publishing to the QA namespace only, never production. Operator IAM alarm/metric reads and QA metric publishing require separate approval.

The failure alarm detects unhealthy execution in five-minute periods. The missing-run alarm detects 27 hourly periods with no healthy scheduled run. Multi-day CloudWatch alarms evaluate hourly, so this is not a guarantee of notification exactly 27 hours later. Missing-run alarms may fire before the first execution. Actual initial dispatch and subsequent absence/recovery must be checked. [Alarm evaluation](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-evaluation.html).

## Transmission, retention and cost

Use AWS Seoul; the metric-publishing IAM policies also require `aws:RequestedRegion = ap-northeast-2`. CloudWatch progressively aggregates metrics and retains hourly data for up to 455 days; do not claim a configurable seven-day lifetime. No personal data belongs in metric names/dimensions. [Metric retention](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html).

SNS sends alarm name, time, state, aggregates and AWS account/region metadata to the operating mailbox, including a subscription-confirmation email. Review and erase alert mail when no longer needed after handling. Do not include inquiry bodies or use alerts as grounds for indefinite retention. Automatic mailbox erasure is not implemented.

The small QA/production configuration uses at most five custom metrics and two standard alarms each. Review an additional USD 5/month budget; actual Seoul rates, free-tier availability, volume and tax affect charges, and this is not a hard spending cap. The existing budget does not constitute approval for new services, recipients or permissions. [CloudWatch pricing](https://aws.amazon.com/cloudwatch/pricing/), [SNS pricing](https://aws.amazon.com/sns/pricing/).

## Verification after approval

1. Use administrator IAM to apply QA resources and least privilege without modifying user accounts/saves. Actually receive and confirm the SNS subscription email.
2. Use separate QA metrics to verify the unhealthy alarm transition and email delivery. Never inject synthetic healthy production metrics. Distinguish forced alarm-state delivery checks from actual failure evaluation.
3. Preserve deployment protection while verifying QA recovery GET/POST through approved authentication. Do not run arbitrary deletion checks if shared work exists.
4. Once public policies/provider conditions are ready, activate configuration in the final candidate and deploy. Record actual scheduler invocation, failure/missed-run detection, email receipt and healthy recovery; leave unverified items incomplete.

Public terms/privacy remain draft. Public operator contact, provider-specific contracts/countries/retention and separate access auditing are not resolved merely by creating aggregate alarms.
