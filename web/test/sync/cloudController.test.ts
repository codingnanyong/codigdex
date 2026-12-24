import { afterEach, describe, expect, it, vi } from "vitest";
import { CloudSaveController } from "@codigdex/game-account/cloud/controller";
import { CloudRequestError, type CloudRemote } from "@codigdex/game-account/cloud/remote";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { SAVE_STORAGE_KEYS } from "@codigdex/game-core/save/storage";
import type { CloudSlotSnapshot } from "@codigdex/game-core/save/cloud";

const controllers: CloudSaveController[] = [];
afterEach(() => { controllers.splice(0).forEach(controller => controller.stop()); });

function fixture(write = vi.fn<CloudRemote["write"]>()) {
  const remote = { write } as unknown as CloudRemote;
  const controller = new CloudSaveController(remote);
  controllers.push(controller);
  return { controller, write };
}

function saved(revision = 1): CloudSlotSnapshot {
  return { slot: 1, revision, updatedAt: "2026-12-23T00:00:00Z",
    payload: { version: 1, save: createEmptySave("ko"), records: {} } };
}

describe("cloud-authoritative in-memory game storage", () => {
  it("does not write a fetched save back or require local device storage", async () => {
    const { controller, write } = fixture();
    controller.seed([saved()]);
    await controller.flush();
    expect(write).not.toHaveBeenCalled();
    expect(controller.storage.getItem(SAVE_STORAGE_KEYS.current)).toContain('"locale":"ko"');
    expect(controller.snapshot()).toBe("saved");
  });

  it("keeps saving until the server acknowledges a revision", async () => {
    let acknowledge!: (snapshot: CloudSlotSnapshot) => void;
    const write = vi.fn<CloudRemote["write"]>(() => new Promise(resolve => { acknowledge = resolve; }));
    const { controller } = fixture(write);
    controller.storage.setItem(SAVE_STORAGE_KEYS.current, JSON.stringify(createEmptySave()));
    const pending = controller.flush();
    expect(controller.snapshot()).toBe("saving");
    expect(controller.hasUnsavedChanges()).toBe(true);
    acknowledge(saved());
    await pending;
    expect(controller.snapshot()).toBe("saved");
  });

  it("preserves changes made while a network save is in flight", async () => {
    let acknowledge!: (snapshot: CloudSlotSnapshot) => void;
    const write = vi.fn<CloudRemote["write"]>()
      .mockImplementationOnce(() => new Promise(resolve => { acknowledge = resolve; }))
      .mockResolvedValueOnce(saved(2));
    const { controller } = fixture(write);
    controller.storage.setItem(SAVE_STORAGE_KEYS.current, JSON.stringify(createEmptySave("ko")));
    const pending = controller.flush();
    controller.storage.setItem(SAVE_STORAGE_KEYS.current, JSON.stringify(createEmptySave("en")));
    acknowledge(saved());
    await pending;
    expect(write).toHaveBeenCalledTimes(2);
    expect(write.mock.calls[1][1]).toBe(1);
    expect(write.mock.calls[1][2].save.ui.locale).toBe("en");
    expect(controller.snapshot()).toBe("saved");
  });

  it("retains failed saves in memory and supports an explicit retry", async () => {
    const write = vi.fn<CloudRemote["write"]>().mockRejectedValueOnce(new Error("offline")).mockResolvedValueOnce(saved());
    const { controller } = fixture(write);
    controller.storage.setItem(SAVE_STORAGE_KEYS.current, JSON.stringify(createEmptySave("ko")));
    await controller.flush();
    expect(controller.snapshot()).toBe("error");
    expect(controller.hasUnsavedChanges()).toBe(true);
    await controller.flush();
    expect(controller.snapshot()).toBe("saved");
  });

  it("does not overwrite another device after a revision conflict", async () => {
    const write = vi.fn<CloudRemote["write"]>().mockRejectedValue(new CloudRequestError(409, "revision_conflict"));
    const { controller } = fixture(write);
    controller.seed([saved()]);
    controller.storage.setItem(SAVE_STORAGE_KEYS.current, JSON.stringify(createEmptySave("en")));
    await controller.flush();
    await controller.flush();
    expect(controller.snapshot()).toBe("conflict");
    expect(write).toHaveBeenCalledTimes(1);
  });

  it("cancels account ownership before an old request can resume queued writes", async () => {
    let acknowledge!: (snapshot: CloudSlotSnapshot) => void;
    const write = vi.fn<CloudRemote["write"]>(() => new Promise(resolve => { acknowledge = resolve; }));
    const { controller } = fixture(write);
    controller.storage.setItem(SAVE_STORAGE_KEYS.current, JSON.stringify(createEmptySave("ko")));
    const pending = controller.flush();
    controller.storage.setItem(SAVE_STORAGE_KEYS.current, JSON.stringify(createEmptySave("en")));
    controller.stop();
    acknowledge(saved());
    await pending;
    expect(write).toHaveBeenCalledTimes(1);
  });

  it("keeps guest trials temporary without invoking the cloud", async () => {
    const controller = new CloudSaveController();
    controllers.push(controller);
    controller.storage.setItem(SAVE_STORAGE_KEYS.current, JSON.stringify(createEmptySave()));
    await controller.flush();
    expect(controller.snapshot()).toBe("guest");
    expect(controller.hasUnsavedChanges()).toBe(false);
  });

  it.each([[409, "account_changed"], [401, "authentication_required"], [410, "account_deleted"]])(
    "stops all queued writes when account ownership is lost (%s)", async (status, code) => {
      const write = vi.fn<CloudRemote["write"]>().mockRejectedValue(new CloudRequestError(status, code));
      const { controller } = fixture(write);
      controller.storage.setItem(SAVE_STORAGE_KEYS.current, JSON.stringify(createEmptySave()));
      await controller.flush();
      expect(controller.snapshot()).toBe("account-changed");
      controller.storage.setItem(SAVE_STORAGE_KEYS.current, JSON.stringify(createEmptySave("en")));
      await controller.flush();
      expect(write).toHaveBeenCalledTimes(1);
    },
  );
});
