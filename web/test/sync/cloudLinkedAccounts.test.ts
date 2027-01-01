// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FreshSessionRequiredError } from "@/lib/account/identity";
import { CloudLinkedAccounts } from "@/components/account/CloudLinkedAccounts";

const auth = vi.hoisted(() => ({ linkedAccounts: vi.fn(), unlink: vi.fn(), link: vi.fn(), signIn: vi.fn() }));
vi.mock("@/lib/account/identity", async importOriginal => ({ ...await importOriginal<typeof import("@/lib/account/identity")>(), browserCloudIdentity: async () => auth }));
let root: Root;
let host: HTMLDivElement;
const flush = vi.fn();
const deleteAccount = vi.fn();
const errors: unknown[] = [];

async function show({ ko = false, busy = false } = {}) {
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  await act(async () => root.render(createElement(CloudLinkedAccounts, {
    userId: "fixture-user", providers: ["google", "github"], ko, busy, flush, deleteAccount,
    run: async action => { try { await action(); } catch (error) { errors.push(error); } },
  })));
}
function button(label: string) {
  const result = [...host.querySelectorAll("button")].find(element =>
    (element.getAttribute("aria-label") ?? element.textContent) === label);
  if (!result) throw new Error("Missing button " + label);
  return result;
}
beforeEach(() => {
  vi.clearAllMocks();
  errors.splice(0);
  auth.linkedAccounts.mockResolvedValue([{ id: "google-row", providerId: "google" }]);
  flush.mockResolvedValue(undefined);
  window.confirm = vi.fn().mockReturnValue(true);
});
afterEach(async () => {
  await act(async () => root?.unmount());
  host?.remove();
  vi.restoreAllMocks();
});

describe("linked sign-in controls", () => {
  it("does not start final-link withdrawal while another action is busy", async () => {
    await show({ busy: true });
    expect(button("Unlink Google and delete account").disabled).toBe(true);
    await act(async () => button("Unlink Google and delete account").click());
    expect(deleteAccount).not.toHaveBeenCalled();
    expect(auth.unlink).not.toHaveBeenCalled();
  });

  it("refreshes stale last-link state before offering account withdrawal", async () => {
    auth.linkedAccounts.mockResolvedValueOnce([{ id: "google-row", providerId: "google" }])
      .mockResolvedValue([{ id: "google-row", providerId: "google" }, { id: "github-row", providerId: "github" }]);
    await show();
    await act(async () => button("Unlink Google and delete account").click());
    expect(deleteAccount).not.toHaveBeenCalled();
    expect(auth.unlink).not.toHaveBeenCalled();
    expect(host.textContent).toContain("Select again from the updated list");
    expect(button("Unlink Google")).toBeDefined();
  });

  it("shows Korean final-link and stale-session guidance", async () => {
    await show({ ko: true });
    expect(button("Google 연결 해제 및 탈퇴")).toBeDefined();
    expect(host.textContent).toContain("계정과 모든 모험 기록을 삭제");
    await act(async () => root.unmount()); host.remove();
    auth.linkedAccounts.mockResolvedValue([{ id: "google-row", providerId: "google" }, { id: "github-row", providerId: "github" }]);
    auth.unlink.mockRejectedValueOnce(new FreshSessionRequiredError());
    await show({ ko: true });
    await act(async () => button("GitHub 연결 해제").click());
    expect(host.textContent).toContain("연결을 해제하려면 다시 로그인해 주세요");
    await act(async () => button("GitHub 다시 로그인").click());
    expect(auth.signIn).toHaveBeenCalledExactlyOnceWith("github", "ko");
  });

  it("routes the final sign-in method to the account deletion confirmation", async () => {
    await show();
    expect(button("Unlink Google and delete account").disabled).toBe(false);
    expect(button("Link GitHub account").disabled).toBe(false);
    await act(async () => button("Unlink Google and delete account").click());
    expect(deleteAccount).toHaveBeenCalledExactlyOnceWith("Google");
    expect(auth.unlink).not.toHaveBeenCalled();
  });

  it("flushes before unlinking and refreshes the list after server acknowledgement", async () => {
    auth.linkedAccounts.mockResolvedValueOnce([
      { id: "google-row", providerId: "google" }, { id: "github-row", providerId: "github" },
    ]).mockResolvedValue([{ id: "google-row", providerId: "google" }]);
    const order: string[] = [];
    flush.mockImplementation(async () => { order.push("flush"); });
    auth.unlink.mockImplementation(async (id: string) => { order.push(id); });
    await show();
    await act(async () => button("Unlink GitHub").click());
    expect(order).toEqual(["flush", "github-row"]);
    expect(button("Unlink Google and delete account").disabled).toBe(false);
    expect(button("Link GitHub account")).toBeDefined();
    expect(window.confirm).toHaveBeenCalledOnce();
  });

  it("saves before linking a missing provider from its icon", async () => {
    const order: string[] = [];
    flush.mockImplementation(async () => { order.push("flush"); });
    auth.link.mockImplementation(async () => { order.push("link"); });
    await show();
    await act(async () => button("Link GitHub account").click());
    expect(order).toEqual(["flush", "link"]);
    expect(auth.link).toHaveBeenCalledExactlyOnceWith("github", "en");
    expect(auth.unlink).not.toHaveBeenCalled();
  });

  it("preserves links if the player cancels, flushing fails or the session is stale", async () => {
    auth.linkedAccounts.mockResolvedValue([
      { id: "google-row", providerId: "google" }, { id: "github-row", providerId: "github" },
    ]);
    await show();
    vi.mocked(window.confirm).mockReturnValueOnce(false);
    await act(async () => button("Unlink GitHub").click());
    expect(auth.unlink).not.toHaveBeenCalled();
    flush.mockRejectedValueOnce(new Error("pending progress"));
    await act(async () => button("Unlink GitHub").click());
    expect(auth.unlink).not.toHaveBeenCalled();
    auth.unlink.mockRejectedValueOnce(new Error("fresh session required"));
    await act(async () => button("Unlink GitHub").click());
    expect(button("Unlink GitHub")).toBeDefined();
    expect(errors).toHaveLength(2);
  });

  it("explains a stale session and offers sign-in without automatically unlinking", async () => {
    auth.linkedAccounts.mockResolvedValue([
      { id: "google-row", providerId: "google" }, { id: "github-row", providerId: "github" },
    ]);
    auth.unlink.mockRejectedValueOnce(new FreshSessionRequiredError());
    await show();
    await act(async () => button("Unlink GitHub").click());
    expect(host.textContent).toContain("Sign in again, then return");
    expect(errors).toHaveLength(0);
    await act(async () => button("GitHub sign in again").click());
    expect(auth.signIn).toHaveBeenCalledExactlyOnceWith("github", "en");
    expect(auth.unlink).toHaveBeenCalledTimes(1);
    expect(deleteAccount).not.toHaveBeenCalled();
  });

  it("offers a retry after the linked-account list fails", async () => {
    auth.linkedAccounts.mockRejectedValueOnce(new Error("offline"));
    await show();
    await act(async () => button("Retry loading linked accounts").click());
    expect(button("Unlink Google and delete account").disabled).toBe(false);
  });
});
