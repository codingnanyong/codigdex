// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import type Phaser from "phaser";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createCloudRemote } from "@codigdex/game-account/cloud/remote";
import { CloudAccountPanel } from "@/components/account/CloudAccountPanel";

const state = vi.hoisted(() => ({
  stop: vi.fn(), signOut: vi.fn(), notify: vi.fn(), fetch: vi.fn<typeof fetch>(),
  linkedAccounts: vi.fn(), reauthenticate: vi.fn(),
  remote: undefined as ReturnType<typeof createCloudRemote> | undefined,
}));
vi.mock("@/components/account/CloudGame", () => ({
  useCloudGameAccount: () => ({
    identity: { id: "player-a" }, providers: ["google"], remote: state.remote,
    controller: { subscribe: () => () => {}, snapshot: () => "saved", stop: state.stop },
  }),
}));
vi.mock("@/lib/account/identity", () => ({
  browserCloudIdentity: async () => ({ signOut: state.signOut,
    linkedAccounts: state.linkedAccounts, reauthenticate: state.reauthenticate }),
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
  state.linkedAccounts.mockResolvedValue([{ id: "google-id", providerId: "google" }]);
  state.reauthenticate.mockResolvedValue(undefined);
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
  const button = [...host.querySelectorAll("button")].find(element => element.textContent === "Delete Codigdex account");
  if (!button) throw new Error("Delete control missing");
  await act(async () => button.click());
}

describe("account deletion confirmation boundary", () => {
  it("requires explicit social reauthentication before any deletion request", async () => {
    await showAndDelete();
    expect(state.fetch).not.toHaveBeenCalled();
    expect(state.stop).not.toHaveBeenCalled();
    const verification = [...host.querySelectorAll("button")].find(button => button.textContent === "Verify and continue")!;
    await act(async () => verification.click());
    expect(state.reauthenticate).toHaveBeenCalledWith("google", "player-a", "en");
    expect(state.signOut).not.toHaveBeenCalled();
    expect(window.location.replace).not.toHaveBeenCalled();
  });

  it("keeps the account view when linked identities cannot be verified", async () => {
    state.linkedAccounts.mockRejectedValueOnce(new Error("private-backend-error"));
    await showAndDelete();
    expect(state.stop).not.toHaveBeenCalled();
    expect(state.notify).not.toHaveBeenCalled();
    expect(window.location.replace).not.toHaveBeenCalled();
    expect(host.textContent).toContain("Could not complete");
    expect(state.fetch).not.toHaveBeenCalled();
  });

  it("allows cancellation before leaving the game or sending deletion", async () => {
    await showAndDelete();
    const cancel = [...host.querySelectorAll("button")].find(button => button.textContent === "Cancel")!;
    await act(async () => cancel.click());
    expect(host.querySelector("select")).toBeNull();
    expect(state.reauthenticate).not.toHaveBeenCalled();
    expect(state.fetch).not.toHaveBeenCalled();
  });

  it("uses one selected identity to verify one account-wide deletion, without deleting during verification", async () => {
    state.linkedAccounts.mockResolvedValue(["google", "naver", "kakao", "github"].map(providerId => ({
      id: providerId + "-id", providerId,
    })));
    await showAndDelete();
    const select = host.querySelector("select")!;
    expect(select.options).toHaveLength(4);
    await act(async () => {
      select.value = "naver";
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });
    const verification = [...host.querySelectorAll("button")].filter(button => button.textContent === "Verify and continue");
    expect(verification).toHaveLength(1);
    await act(async () => verification[0].click());
    expect(state.reauthenticate).toHaveBeenCalledExactlyOnceWith("naver", "player-a", "en");
    expect(state.fetch).not.toHaveBeenCalled();
    expect(state.stop).not.toHaveBeenCalled();
  });
});
