import "server-only";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import { fromIni } from "@aws-sdk/credential-providers";
import { awsCredentialsProvider } from "@vercel/functions/oidc";
import { createDynamoStore } from "@codigdex/game-cloud/dynamoStore";
import type { ConsentVersions } from "@codigdex/game-core/save/cloud";

let client: DynamoDBDocumentClient | undefined;

export function requiredServerConfig(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error("Missing account server configuration: " + name);
  return value;
}

export function consentVersions(): ConsentVersions {
  return {
    terms: requiredServerConfig("NEXT_PUBLIC_TERMS_VERSION"),
    privacy: requiredServerConfig("NEXT_PUBLIC_PRIVACY_VERSION"),
  };
}

export function accountDatabase() {
  if (client) return client;
  const credentials = process.env.VERCEL
    ? awsCredentialsProvider({ roleArn: requiredServerConfig("AWS_ROLE_ARN") })
    : fromIni({ profile: process.env.AWS_PROFILE || "codigdex" });
  client = DynamoDBDocumentClient.from(new DynamoDBClient({
    region: process.env.AWS_REGION || "ap-northeast-2", credentials,
  }), { marshallOptions: { removeUndefinedValues: true } });
  return client;
}

export function gameAccountStore() {
  return createDynamoStore(accountDatabase(),
    requiredServerConfig("CODIGDEX_SAVES_TABLE"), consentVersions());
}
