// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import type Phaser from "phaser";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createCloudRemote } from "@codigdex/game-account/cloud/remote";
import { CloudAccountPanel } from "@/components/account/CloudAccountPanel";

const state = vi.hoisted(() => ({
  stop: vi.fn(), notify: vi.fn(), fetch: vi.fn<typeof fetch>(),
  remote: undefined as ReturnType<typeof createCloudRemote> | undefined,
}));
vi.mock("@/components/account/CloudGame", () => ({
  useCloudGameAccount: () => ({
    identity: { id: "player-a" }, providers: ["google", "naver", "kakao", "github"], remote: state.remote,
    controller: { subscribe: () => () => {}, snapshot: () => "saved", stop: state.stop },
  }),
}));
vi.mock("@/lib/account/identity", () => ({ browserCloudIdentity: vi.fn(), notifyAccountChange: state.notify }));
vi.mock("@/components/account/CloudLinkedAccounts", () => ({ CloudLinkedAccounts: ({ deleteAccount }: { deleteAccount(provider: string): Promise<void> }) => createElement("button", { onClick: () => void deleteAccount("Google") }, "Remove final sign-in") }));
vi.mock("@/components/game/GameIcon", () => ({ GameIcon: () => null }));
let root: Root;
let host: HTMLDivElement;
beforeEach(() => {
  vi.clearAllMocks(); window.confirm = vi.fn().mockReturnValue(true);
  vi.spyOn(window.location, "replace").mockImplementation(() => {});
  state.remote = createCloudRemote("https://codigdex.example.invalid/api/cloud", { ownerId: "player-a", fetch: state.fetch });
  state.fetch.mockResolvedValue(Response.json({ success: true }));
});
afterEach(async () => { await act(async () => root?.unmount()); host?.remove(); vi.restoreAllMocks(); });
async function show() {
  host = document.createElement("div"); host.className = "game-shell"; document.body.append(host);
  const canvas = document.createElement("canvas"); host.append(canvas);
  const mount = document.createElement("div"); host.append(mount); root = createRoot(mount);
  await act(async () => root.render(createElement(CloudAccountPanel, {
    game: { canvas, input: { enabled: true }, scene: { getScenes: () => [] } } as unknown as Phaser.Game,
    locale: "en", open: true, onOpenChange() {},
  })));
  const deletion = host.querySelector("details")!;
  expect(deletion.open).toBe(false);
  await act(async () => deletion.querySelector("summary")!.click());
  expect(deletion.open).toBe(true);
  return [...host.querySelectorAll("button")].find(b => b.textContent === "Delete Codigdex account")!;
}
describe("single account deletion confirmation", () => {
  it("asks once then deletes through one owner-bound request without social reauthentication", async () => {
    const button = await show(); expect(state.fetch).not.toHaveBeenCalled();
    await act(async () => button.click());
    expect(window.confirm).toHaveBeenCalledExactlyOnceWith(expect.stringContaining("cannot be undone"));
    expect(state.fetch).toHaveBeenCalledExactlyOnceWith(expect.stringContaining("/v1/account"), expect.objectContaining({
      method: "DELETE", headers: expect.objectContaining({ "x-codigdex-owner": "player-a" }),
    }));
    expect(host.querySelector("select")).toBeNull(); expect(state.stop).toHaveBeenCalledOnce();
    expect(state.notify).toHaveBeenCalledOnce(); expect(window.location.replace).toHaveBeenCalledWith("/?lang=en");
  });
  it("requires one explicit confirmation for final-link deletion and cancellation sends nothing", async () => {
    window.confirm = vi.fn().mockReturnValue(false);
    await show();
    const final = [...host.querySelectorAll("button")].find(b => b.textContent === "Remove final sign-in")!;
    await act(async () => final.click());
    expect(window.confirm).toHaveBeenCalledExactlyOnceWith(expect.stringContaining("last sign-in method"));
    expect(state.fetch).not.toHaveBeenCalled();
    vi.mocked(window.confirm).mockReturnValue(true);
    await act(async () => final.click());
    expect(state.fetch).toHaveBeenCalledExactlyOnceWith(expect.stringContaining("/v1/account"), expect.objectContaining({ method: "DELETE" }));
    expect(window.confirm).toHaveBeenCalledTimes(2);
  });
  it("cancellation keeps the session and saves without any request", async () => {
    window.confirm = vi.fn().mockReturnValue(false);
    const button = await show(); await act(async () => button.click());
    expect(window.confirm).toHaveBeenCalledOnce(); expect(state.fetch).not.toHaveBeenCalled();
    expect(state.stop).not.toHaveBeenCalled(); expect(state.notify).not.toHaveBeenCalled();
    expect(window.location.replace).not.toHaveBeenCalled();
  });
  it.each([401, 409, 503])("does not claim successful deletion for response %s", async status => {
    state.fetch.mockResolvedValue(Response.json({ error: "unavailable" }, { status }));
    const button = await show(); await act(async () => button.click());
    expect(state.stop).not.toHaveBeenCalled(); expect(state.notify).not.toHaveBeenCalled();
    expect(window.location.replace).not.toHaveBeenCalled(); expect(host.textContent).toContain("Could not complete");
    expect(button.disabled).toBe(false);
  });
  it("disables repeat clicks while deletion is in flight", async () => {
    let finish!: (response: Response) => void;
    state.fetch.mockImplementation(() => new Promise(resolve => { finish = resolve; }));
    const button = await show(); await act(async () => button.click()); expect(button.disabled).toBe(true);
    await act(async () => button.click()); expect(window.confirm).toHaveBeenCalledOnce();
    await act(async () => finish(Response.json({ success: true }))); expect(state.fetch).toHaveBeenCalledOnce();
  });
});
