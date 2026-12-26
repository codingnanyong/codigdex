import "server-only";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import { createDynamoStore } from "@codigdex/game-cloud/dynamoStore";
import { createDynamoRecovery } from "@codigdex/game-cloud/recovery";
import type { ConsentVersions } from "@codigdex/game-core/save/cloud";
import { accountAwsConfig, requiredServerConfig } from "./awsRuntime";

export { requiredServerConfig } from "./awsRuntime";

let client: DynamoDBDocumentClient | undefined;

export function consentVersions(): ConsentVersions {
  return {
    terms: requiredServerConfig("NEXT_PUBLIC_TERMS_VERSION"),
    privacy: requiredServerConfig("NEXT_PUBLIC_PRIVACY_VERSION"),
  };
}

export function accountDatabase() {
  if (client) return client;
  client = DynamoDBDocumentClient.from(new DynamoDBClient(accountAwsConfig()), {
    marshallOptions: { removeUndefinedValues: true },
  });
  return client;
}

export function gameAccountStore() {
  return createDynamoStore(accountDatabase(),
    requiredServerConfig("CODIGDEX_SAVES_TABLE"), consentVersions());
}

export function accountRecoveryQueue() {
  return createDynamoRecovery(accountDatabase(), requiredServerConfig("CODIGDEX_SAVES_TABLE"));
}
