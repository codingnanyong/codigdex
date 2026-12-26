import { fromIni } from "@aws-sdk/credential-providers";
import { STSClient, GetCallerIdentityCommand } from "@aws-sdk/client-sts";

const expectedPrincipal = "arn:aws:iam::611913894051:user/codigdex-deployer";

export function assertVerificationIdentity(arn) {
  if (arn !== expectedPrincipal) {
    throw new Error("AWS verification requires the codigdex-deployer IAM user; root and other identities are refused.");
  }
}

/** Verify identity before constructing a data client or sending any data request. */
export async function verificationAwsConfig() {
  if (process.env.NODE_TLS_REJECT_UNAUTHORIZED === "0") {
    throw new Error("AWS verification requires TLS certificate verification");
  }
  const config = {
    region: "ap-northeast-2",
    credentials: fromIni({ profile: process.env.AWS_PROFILE || "codigdex-deployer" }),
  };
  const client = new STSClient(config);
  try {
    const identity = await client.send(new GetCallerIdentityCommand({}));
    assertVerificationIdentity(identity.Arn);
  } finally { client.destroy(); }
  return config;
}
