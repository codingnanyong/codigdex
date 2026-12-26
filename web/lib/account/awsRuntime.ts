import "server-only";
import { fromIni } from "@aws-sdk/credential-providers";
import { STSClient, GetCallerIdentityCommand } from "@aws-sdk/client-sts";
import { awsCredentialsProvider } from "@vercel/functions/oidc";

export function requiredServerConfig(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error("Missing account server configuration: " + name);
  return value;
}

function localCredentials(region: string) {
  const source = fromIni({ profile: process.env.AWS_PROFILE || "codigdex-deployer" });
  let verifiedKey: string | undefined;
  return async () => {
    const credentials = await source();
    if (!credentials?.accessKeyId) throw new Error("Local AWS credentials are unavailable");
    if (credentials.accessKeyId !== verifiedKey) {
      const client = new STSClient({ region, credentials });
      try {
        const identity = await client.send(new GetCallerIdentityCommand({}));
        if (!identity.Arn || identity.Arn.endsWith(":root")) {
          throw new Error("Local account services refuse root AWS credentials");
        }
        verifiedKey = credentials.accessKeyId;
      } finally { client.destroy(); }
    }
    return credentials;
  };
}

/** Production uses the project's short-lived OIDC role, never static AWS keys. */
export function accountAwsConfig() {
  if (process.env.NODE_TLS_REJECT_UNAUTHORIZED === "0") {
    throw new Error("Account services require TLS certificate verification");
  }
  if (process.env.VERCEL && process.env.VERCEL_ENV !== "production") {
    throw new Error("Production account resources require a production deployment");
  }
  const region = process.env.AWS_REGION || "ap-northeast-2";
  return {
    region,
    credentials: process.env.VERCEL
      ? awsCredentialsProvider({ roleArn: requiredServerConfig("AWS_ROLE_ARN") })
      : localCredentials(region),
  };
}
