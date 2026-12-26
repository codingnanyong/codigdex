import "server-only";
import { fromIni } from "@aws-sdk/credential-providers";
import { awsCredentialsProvider } from "@vercel/functions/oidc";

export function requiredServerConfig(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error("Missing account server configuration: " + name);
  return value;
}

/** Production uses the project's short-lived OIDC role, never static AWS keys. */
export function accountAwsConfig() {
  if (process.env.NODE_TLS_REJECT_UNAUTHORIZED === "0") {
    throw new Error("Account services require TLS certificate verification");
  }
  if (process.env.VERCEL && process.env.VERCEL_ENV !== "production") {
    throw new Error("Production account resources require a production deployment");
  }
  return {
    region: process.env.AWS_REGION || "ap-northeast-2",
    credentials: process.env.VERCEL
      ? awsCredentialsProvider({ roleArn: requiredServerConfig("AWS_ROLE_ARN") })
      : fromIni({ profile: process.env.AWS_PROFILE || "codigdex" }),
  };
}
