import { afterEach, describe, expect, it, vi } from "vitest";
import { CloudSaveController, MemoryGameStorage } from "@codigdex/game-account/cloud/controller";
import type { CloudRemote } from "@codigdex/game-account/cloud/remote";
import { SAVE_STORAGE_KEYS } from "@codigdex/game-core/save/storage";
import { createEmptySave } from "@codigdex/game-core/save/schema";
import { migrateBrowserSaves } from "../../lib/account/migrateBrowserSaves";
import type { CloudSlotSnapshot } from "@codigdex/game-core/save/cloud";

const controllers: CloudSaveController[] = [];
afterEach(() => { controllers.splice(0).forEach(controller => controller.stop()); });
function fixture() {
  const browser = new MemoryGameStorage();
  const write = vi.fn<CloudRemote["write"]>(async (slot, revision, payload) => ({
    slot, revision: (revision ?? 0) + 1, updatedAt: "2026-12-23T00:00:00Z", payload,
  }));
  const controller = new CloudSaveController({ write } as unknown as CloudRemote);
  controllers.push(controller);
  return { browser, write, controller };
}

describe("explicit browser-to-AWS migration", () => {
  it("imports three slots, checkpoint, projects and review records before deleting the originals", async () => {
    const { browser, write, controller } = fixture();
    const save = createEmptySave("en");
    save.ui.checkpointId = "tutorial";
    save.progress.projects = [{ id: "p1", completedAt: "2026-12-23T00:00:00Z" }];
    const review = JSON.stringify({ version: 1, entries: [] });
    for (const prefix of ["", "codigdex:slot:2:", "codigdex:slot:3:"]) {
      browser.setItem(prefix + SAVE_STORAGE_KEYS.current, JSON.stringify(save));
      browser.setItem(prefix + "codigdex:review:v1", review);
    }
    browser.setItem("CognitoIdentityServiceProvider.session", "authentication");
    expect(await migrateBrowserSaves(controller, browser)).toBe(3);
    expect(write).toHaveBeenCalledTimes(3);
    expect(write.mock.calls[0][2].save.progress.projects).toEqual(save.progress.projects);
    expect(write.mock.calls[0][2].save.ui.checkpointId).toBe("tutorial");
    expect(write.mock.calls[0][2].records["codigdex:review:v1"]).toBe(review);
    expect(browser.getItem(SAVE_STORAGE_KEYS.current)).toBeNull();
    expect(browser.getItem("CognitoIdentityServiceProvider.session")).toBe("authentication");
  });

  it("preserves browser originals if AWS fails to confirm the import", async () => {
    const { browser, write, controller } = fixture();
    const raw = JSON.stringify(createEmptySave());
    browser.setItem(SAVE_STORAGE_KEYS.current, raw);
    write.mockRejectedValueOnce(new Error("offline"));
    await expect(migrateBrowserSaves(controller, browser)).rejects.toThrow("not confirmed");
    expect(browser.getItem(SAVE_STORAGE_KEYS.current)).toBe(raw);
  });

  it("does not replace occupied cloud slots or delete a browser copy changed during import", async () => {
    const { browser, write, controller } = fixture();
    const save = createEmptySave("ko");
    const snapshot: CloudSlotSnapshot = {
      slot: 2, revision: 3, updatedAt: "2026-12-23T00:00:00Z",
      payload: { version: 1, save, records: {} },
    };
    controller.seed([snapshot]);
    browser.setItem(SAVE_STORAGE_KEYS.current, JSON.stringify(save));
    browser.setItem("codigdex:slot:2:" + SAVE_STORAGE_KEYS.current, JSON.stringify(save));
    write.mockImplementationOnce(async (slot, _revision, payload) => {
      browser.setItem(SAVE_STORAGE_KEYS.current, JSON.stringify(createEmptySave("en")));
      return { slot, revision: 1, updatedAt: snapshot.updatedAt, payload };
    });
    expect(await migrateBrowserSaves(controller, browser)).toBe(1);
    expect(write).toHaveBeenCalledTimes(1);
    expect(browser.getItem(SAVE_STORAGE_KEYS.current)).toContain('"locale":"en"');
    expect(browser.getItem("codigdex:slot:2:" + SAVE_STORAGE_KEYS.current)).not.toBeNull();
  });

  it("leaves malformed original data protected and unchanged", async () => {
    const { browser, write, controller } = fixture();
    browser.setItem(SAVE_STORAGE_KEYS.current, "{broken");
    expect(await migrateBrowserSaves(controller, browser)).toBe(0);
    expect(write).not.toHaveBeenCalled();
    expect(browser.getItem(SAVE_STORAGE_KEYS.current)).toBe("{broken");
  });

  it.each(["before", "during"])("preserves browser originals when account saving stops %s import", async stage => {
    const { browser, write, controller } = fixture();
    const raw = JSON.stringify(createEmptySave());
    browser.setItem(SAVE_STORAGE_KEYS.current, raw);
    if (stage === "before") controller.stop();
    else write.mockImplementationOnce(async (slot, _revision, payload) => {
      controller.stop();
      return { slot, revision: 1, updatedAt: "2026-12-23T00:00:00Z", payload };
    });
    await expect(migrateBrowserSaves(controller, browser)).rejects.toThrow();
    expect(browser.getItem(SAVE_STORAGE_KEYS.current)).toBe(raw);
  });
});
