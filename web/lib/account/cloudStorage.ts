import type { CloudSaveController } from "@codigdex/game-account/cloud/controller";

export const CLOUD_ENABLED = process.env.NEXT_PUBLIC_CLOUD_SAVE_MODE === "aws";

let current: CloudSaveController | undefined;

export function installCloudStorage(controller: CloudSaveController) {
  if (current && current !== controller) current.stop();
  current = controller;
}

export function gameRootStorage(): Storage {
  if (CLOUD_ENABLED) {
    if (!current) throw new Error("Cloud account is not ready");
    return current.storage;
  }
  return window.localStorage;
}

export async function flushCloudStorage(): Promise<boolean> {
  if (!current) return !CLOUD_ENABLED;
  await current.flush();
  return !current.hasUnsavedChanges();
}

export function cloudStorageIsSaved(): boolean {
  return !current?.hasUnsavedChanges();
}
