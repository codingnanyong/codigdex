import { getAuthTables } from "better-auth/db";
import { deriveIndexMap } from "@datar-platform/better-auth-dynamodb";
import providerIdentity from "@codigdex/game-cloud/auth-indexes";

export function accountIndexMap() {
  const indexes = deriveIndexMap(getAuthTables({ emailAndPassword: { enabled: false } }));
  // Append so existing by_userId remains in lookup1. lookup2 already exists
  // for sessions; no table scan or replacement is required.
  indexes.account = [...(indexes.account ?? []), providerIdentity];
  return indexes;
}
