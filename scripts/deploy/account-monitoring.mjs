/** Reviewable infrastructure; importing/generating this never calls AWS. */
export function accountMonitoringTemplate() {
  const ref = name => ({ Ref: name });
  const sub = value => ({ "Fn::Sub": value });
  const dimensions = [{ Name: "Environment", Value: ref("Environment") }];
  const metric = name => ({ Namespace: { "Fn::If": ["Production", "Codigdex/AccountRecovery", "Codigdex/AccountRecoveryQA"] },
    MetricName: name, Dimensions: dimensions });
  const alarm = (name, properties) => ({ Type: "AWS::CloudWatch::Alarm", DependsOn: "AlertsTopicPolicy", Properties: {
    AlarmName: sub(`codigdex-account-recovery-\${Environment}-${name}`),
    AlarmActions: [ref("AlertsTopic")], OKActions: [ref("AlertsTopic")], ...properties,
  } });
  return {
    AWSTemplateFormatVersion: "2010-09-09",
    Description: "Codigdex recovery counts, unhealthy-run and missing-scheduler email alerts. No account records.",
    Parameters: {
      Environment: { Type: "String", AllowedValues: ["qa", "production"], Default: "qa" },
      NotificationEmail: { Type: "String", NoEcho: true, AllowedPattern: "[^@\\s]+@[^@\\s]+\\.[^@\\s]+" },
    },
    Conditions: { Production: { "Fn::Equals": [ref("Environment"), "production"] } },
    Resources: {
      AlertsTopic: { Type: "AWS::SNS::Topic", Properties: {
        TopicName: sub("codigdex-account-recovery-${Environment}"),
        Subscription: [{ Protocol: "email", Endpoint: ref("NotificationEmail") }],
      } },
      AlertsTopicPolicy: { Type: "AWS::SNS::TopicPolicy", Properties: {
        Topics: [ref("AlertsTopic")], PolicyDocument: { Version: "2012-10-17", Statement: [{
          Effect: "Allow", Principal: { Service: "cloudwatch.amazonaws.com" }, Action: "sns:Publish",
          Resource: ref("AlertsTopic"), Condition: { StringEquals: { "aws:SourceAccount": ref("AWS::AccountId") },
            ArnLike: { "aws:SourceArn": sub("arn:${AWS::Partition}:cloudwatch:${AWS::Region}:${AWS::AccountId}:alarm:codigdex-account-recovery-${Environment}-*") } },
        }] },
      } },
      UnhealthyRun: alarm("unhealthy", {
        AlarmDescription: "Recovery failed, deferred work, or monitoring delivery unavailable. Counts only.",
        ...metric("UnhealthyRun"), Statistic: "Maximum", Period: 300, EvaluationPeriods: 1,
        Threshold: 1, ComparisonOperator: "GreaterThanOrEqualToThreshold", TreatMissingData: "notBreaching",
      }),
      MissingScheduledRun: alarm("missing", {
        AlarmDescription: "No healthy scheduled recovery in 27 hourly periods. Multi-day alarms evaluate hourly; allow delivery jitter.",
        Metrics: [
          { Id: "healthy", MetricStat: { Metric: metric("ScheduledHealthy"), Period: 3600, Stat: "Sum" }, ReturnData: false },
          { Id: "heartbeat", Expression: "FILL(healthy, 0)", ReturnData: true },
        ],
        EvaluationPeriods: 27, DatapointsToAlarm: 27, Threshold: 1,
        ComparisonOperator: "LessThanThreshold", TreatMissingData: "breaching",
      }),
    },
    Outputs: { TopicArn: { Value: ref("AlertsTopic") } },
  };
}

/** CloudWatch PutMetricData has no resource ARN; constrain its namespace instead. */
export function recoveryMetricsPolicy(qaOnly = false) {
  return { Version: "2012-10-17", Statement: [{ Effect: "Allow", Action: ["cloudwatch:PutMetricData"],
    Resource: "*", Condition: { StringEquals: { "cloudwatch:namespace": qaOnly
      ? ["Codigdex/AccountRecoveryQA"] : ["Codigdex/AccountRecovery", "Codigdex/AccountRecoveryQA"],
      "aws:RequestedRegion": "ap-northeast-2" } },
  }] };
}

if (process.argv[1]?.endsWith("account-monitoring.mjs")) {
  console.log(JSON.stringify(process.argv.includes("--runtime-policy")
    ? recoveryMetricsPolicy(process.argv.includes("--qa-only")) : accountMonitoringTemplate(), null, 2));
}
