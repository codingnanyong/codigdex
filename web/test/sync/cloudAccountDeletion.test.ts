// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import type Phaser from "phaser";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createCloudRemote } from "@codigdex/game-account/cloud/remote";
import { CloudAccountPanel } from "@/components/account/CloudAccountPanel";

const state = vi.hoisted(() => ({
  stop: vi.fn(), signOut: vi.fn(), notify: vi.fn(), fetch: vi.fn<typeof fetch>(),
  remote: undefined as ReturnType<typeof createCloudRemote> | undefined,
}));
vi.mock("@/components/account/CloudGame", () => ({
  useCloudGameAccount: () => ({
    identity: { id: "player-a" }, providers: ["google"], remote: state.remote,
    controller: { subscribe: () => () => {}, snapshot: () => "saved", stop: state.stop },
  }),
}));
vi.mock("@/lib/account/identity", () => ({
  browserCloudIdentity: async () => ({ signOut: state.signOut }),
  notifyAccountChange: state.notify,
}));
vi.mock("@/components/account/CloudLinkedAccounts", () => ({ CloudLinkedAccounts: () => null }));
vi.mock("@/components/game/GameIcon", () => ({ GameIcon: () => null }));
let root: Root;
let host: HTMLDivElement;

beforeEach(() => {
  vi.clearAllMocks();
  window.confirm = vi.fn().mockReturnValue(true);
  vi.spyOn(window.location, "replace").mockImplementation(() => {});
  state.remote = createCloudRemote("https://codigdex.example.invalid/api/cloud", {
    ownerId: "player-a", fetch: state.fetch,
  });
  state.signOut.mockRejectedValue(new Error("session already deleted"));
});
afterEach(async () => {
  await act(async () => root?.unmount());
  host?.remove();
  vi.restoreAllMocks();
});

async function showAndDelete() {
  host = document.createElement("div");
  host.className = "game-shell";
  document.body.append(host);
  const canvas = document.createElement("canvas");
  host.append(canvas);
  const mount = document.createElement("div");
  host.append(mount);
  root = createRoot(mount);
  await act(async () => root.render(createElement(CloudAccountPanel, {
    game: { canvas } as Phaser.Game, locale: "en", open: true, onOpenChange() {},
  })));
  const button = [...host.querySelectorAll("button")].find(element => element.textContent === "Delete account and saves");
  if (!button) throw new Error("Delete control missing");
  await act(async () => button.click());
}

describe("account deletion confirmation boundary", () => {
  it("finishes a confirmed deletion without a redundant failing sign-out", async () => {
    state.fetch.mockResolvedValue(Response.json({ success: true }));
    await showAndDelete();
    expect(state.stop).toHaveBeenCalledOnce();
    expect(state.notify).toHaveBeenCalledOnce();
    expect(window.location.replace).toHaveBeenCalledWith("/");
    expect(state.signOut).not.toHaveBeenCalled();
    expect(host.textContent).not.toContain("Could not complete");
  });

  it.each([400, 401, 403, 503])("keeps the account view and reports refusal HTTP %s", async status => {
    state.fetch.mockResolvedValue(Response.json({ error: "session_not_fresh" }, { status }));
    await showAndDelete();
    expect(state.stop).not.toHaveBeenCalled();
    expect(state.notify).not.toHaveBeenCalled();
    expect(window.location.replace).not.toHaveBeenCalled();
    expect(host.textContent).toContain("Could not complete");
  });

  it("leaves a deleted account even if cross-tab notifications are unavailable", async () => {
    state.fetch.mockResolvedValue(Response.json({ success: true }));
    state.notify.mockImplementationOnce(() => { throw new Error("BroadcastChannel unavailable"); });
    await showAndDelete();
    expect(window.location.replace).toHaveBeenCalledWith("/");
    expect(host.textContent).not.toContain("Could not complete");
  });
});
