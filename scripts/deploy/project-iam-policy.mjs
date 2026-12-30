/** Deployment credentials are restricted to this project's DynamoDB tables. */
export function projectIamPolicy(accountId, region = "ap-northeast-2") {
  if (!/^\d{12}$/.test(accountId) || !/^[a-z]{2}-[a-z]+-\d$/.test(region)) {
    throw new Error("Invalid AWS account or region");
  }
  const table = "arn:aws:dynamodb:" + region + ":" + accountId + ":table/codigdex-*";
  return {
    Version: "2012-10-17",
    Statement: [
      {
        Sid: "ProjectDatabaseManagement",
        Effect: "Allow",
        Action: [
          "dynamodb:CreateTable", "dynamodb:DescribeTable", "dynamodb:UpdateTable",
          "dynamodb:UpdateTimeToLive", "dynamodb:DescribeTimeToLive",
          "dynamodb:TagResource", "dynamodb:ListTagsOfResource",
          "dynamodb:DescribeContinuousBackups", "dynamodb:UpdateContinuousBackups",
          "dynamodb:GetItem", "dynamodb:PutItem", "dynamodb:UpdateItem",
          "dynamodb:DeleteItem", "dynamodb:Query",
          "dynamodb:BatchGetItem", "dynamodb:BatchWriteItem",
          "dynamodb:ConditionCheckItem",
        ],
        Resource: [table, table + "/index/*"],
      },
      {
        Sid: "OwnIdentity",
        Effect: "Allow",
        Action: ["sts:GetCallerIdentity"],
        Resource: "*",
      },
    ],
  };
}

export function projectRuntimePolicy(accountId, region = "ap-northeast-2") {
  projectIamPolicy(accountId, region);
  const prefix = "arn:aws:dynamodb:" + region + ":" + accountId + ":table/";
  return {
    Version: "2012-10-17",
    Statement: [{
      Effect: "Allow",
      Action: [
        "dynamodb:DescribeTable", "dynamodb:GetItem", "dynamodb:PutItem",
        "dynamodb:UpdateItem", "dynamodb:DeleteItem", "dynamodb:Query",
        "dynamodb:BatchGetItem", "dynamodb:BatchWriteItem", "dynamodb:ConditionCheckItem",
      ],
      Resource: ["codigdex-auth", "codigdex-saves"].flatMap(name =>
        [prefix + name, prefix + name + "/index/*"]),
    }],
  };
}

/** Add separately to the production OIDC role; no listing, writes, or other secrets. */
export function projectAccountSecretPolicy(accountId, secretArn, region = "ap-northeast-2") {
  projectIamPolicy(accountId, region);
  const prefix = `arn:aws:secretsmanager:${region}:${accountId}:secret:codigdex/production/account-`;
  if (typeof secretArn !== "string" || !secretArn.startsWith(prefix) ||
      !/^[A-Za-z0-9]{6}$/.test(secretArn.slice(prefix.length))) {
    throw new Error("An exact Codigdex production account secret ARN is required");
  }
  return {
    Version: "2012-10-17",
    Statement: [{
      Sid: "ReadProductionAccountSecret",
      Effect: "Allow",
      Action: ["secretsmanager:GetSecretValue"],
      Resource: [secretArn],
      Condition: { StringEquals: { "secretsmanager:VersionStage": "AWSCURRENT" } },
    }],
  };
}

/** Operator permissions for one named secret; never grants IAM or deletion. */
export function projectAccountSecretMaintenancePolicy(accountId, region = "ap-northeast-2") {
  projectIamPolicy(accountId, region);
  const name = "codigdex/production/account";
  const resource = `arn:aws:secretsmanager:${region}:${accountId}:secret:${name}-??????`;
  return {
    Version: "2012-10-17",
    Statement: [
      {
        Sid: "CreateNamedAccountSecret",
        Effect: "Allow",
        Action: ["secretsmanager:CreateSecret"],
        Resource: [resource],
        Condition: { StringEquals: { "secretsmanager:Name": name } },
      },
      {
        Sid: "MaintainNamedAccountSecret",
        Effect: "Allow",
        Action: [
          "secretsmanager:DescribeSecret", "secretsmanager:PutSecretValue",
          "secretsmanager:TagResource",
        ],
        Resource: [resource],
      },
    ],
  };
}

/** Administrator-reviewed inspection only; generating this never grants access. */
export function projectOperationsReadPolicy(accountId, region = "ap-northeast-2") {
  // Reuse input validation; this pure helper never constructs an AWS client.
  projectIamPolicy(accountId, region);
  if (region !== "ap-northeast-2") throw new Error("Operations inspection is limited to Seoul");
  const regional = { StringEquals: { "aws:RequestedRegion": region } };
  return {
    Version: "2012-10-17",
    Statement: [
      {
        Sid: "ReadWholeAccountBudget",
        Effect: "Allow", Action: ["budgets:ViewBudget"],
        Resource: [`arn:aws:budgets::${accountId}:budget/codigdex-account-monthly-40usd`],
      },
      {
        Sid: "ReadWholeAccountCosts",
        Effect: "Allow", Action: ["ce:GetCostAndUsage", "ce:GetCostForecast"], Resource: "*",
      },
      {
        Sid: "ReadSeoulOperationalMetadata",
        Effect: "Allow",
        Action: ["cloudtrail:DescribeTrails", "cloudtrail:ListEventDataStores",
          "cloudwatch:DescribeAlarms", "cloudwatch:GetMetricData", "logs:DescribeLogGroups", "sns:ListTopics"],
        Resource: "*", Condition: regional,
      },
      {
        Sid: "ReadProjectAlarmHistory",
        Effect: "Allow", Action: ["cloudwatch:DescribeAlarmHistory"],
        Resource: [`arn:aws:cloudwatch:${region}:${accountId}:alarm:codigdex-account-recovery-*`],
        Condition: regional,
      },
      {
        Sid: "ReadProjectNotificationStatus",
        Effect: "Allow", Action: ["sns:GetTopicAttributes", "sns:ListSubscriptionsByTopic"],
        Resource: ["qa", "production"].map(environment =>
          `arn:aws:sns:${region}:${accountId}:codigdex-account-recovery-${environment}`),
        Condition: regional,
      },
      {
        Sid: "ReadSeoulTrailConfiguration",
        Effect: "Allow", Action: ["cloudtrail:GetTrailStatus", "cloudtrail:GetEventSelectors"],
        Resource: [`arn:aws:cloudtrail:${region}:${accountId}:trail/*`], Condition: regional,
      },
    ],
  };
}

export function vercelProjectTrust(accountId, owner, project) {
  projectIamPolicy(accountId);
  if (![owner, project].every(value => /^[a-z0-9-]{1,80}$/.test(value))) {
    throw new Error("Invalid Vercel owner or project");
  }
  const issuer = "oidc.vercel.com/" + owner;
  return {
    Version: "2012-10-17",
    Statement: [{
      Effect: "Allow",
      Principal: { Federated: "arn:aws:iam::" + accountId + ":oidc-provider/" + issuer },
      Action: "sts:AssumeRoleWithWebIdentity",
      Condition: { StringEquals: {
        [issuer + ":aud"]: "https://vercel.com/" + owner,
        [issuer + ":sub"]: "owner:" + owner + ":project:" + project + ":environment:production",
      } },
    }],
  };
}

if (process.argv[1]?.endsWith("project-iam-policy.mjs") && process.argv[2]) {
  const account = process.argv[2];
  const mode = process.argv[3];
  const policy = mode === "--operations-read" ? projectOperationsReadPolicy(account)
    : mode === "--runtime" ? projectRuntimePolicy(account)
    : mode === "--account-secret-maintenance" ? projectAccountSecretMaintenancePolicy(account)
    : mode === "--account-secret" ? projectAccountSecretPolicy(account, process.argv[4])
    : mode === "--vercel-trust" ? vercelProjectTrust(account, process.argv[4], process.argv[5])
    : projectIamPolicy(account, mode);
  console.log(JSON.stringify(policy));
}
