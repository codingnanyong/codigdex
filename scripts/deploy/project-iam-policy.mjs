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
  const policy = mode === "--runtime" ? projectRuntimePolicy(account)
    : mode === "--vercel-trust" ? vercelProjectTrust(account, process.argv[4], process.argv[5])
    : projectIamPolicy(account, mode);
  console.log(JSON.stringify(policy));
}
