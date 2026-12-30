// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
const state = vi.hoisted(() => ({ session: vi.fn(), fetch: vi.fn(), notify: vi.fn() }));
vi.mock("@/lib/account/cloudStorage", () => ({ CLOUD_ENABLED: true }));
vi.mock("@/lib/account/identity", () => ({ browserCloudIdentity: async () => ({ session: state.session }), notifyAccountChange: state.notify }));
vi.mock("@/lib/account/client", () => ({ getBrowserSupabase: () => null }));
import AuthCallback from "@/app/auth/callback/page";
let root: Root;
let host: HTMLDivElement;
beforeEach(() => {
  vi.clearAllMocks(); vi.stubGlobal("fetch", state.fetch);
  window.history.replaceState(null, "", "/auth/callback?lang=en&flow=delete");
  vi.spyOn(window.location, "replace").mockImplementation(() => {});
});
afterEach(async () => { await act(async () => root?.unmount()); host?.remove(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
it.each([null, { id: "owner" }])("a legacy deletion callback never deletes or asks for another confirmation: %s", async session => {
  state.session.mockResolvedValue(session);
  host = document.createElement("div"); document.body.append(host); root = createRoot(host);
  await act(async () => root.render(createElement(AuthCallback)));
  expect(state.fetch).not.toHaveBeenCalled(); expect(host.querySelector("button")).toBeNull();
  if (session) expect(window.location.replace).toHaveBeenCalledWith("/?lang=en");
  else expect(host.textContent).toContain("Account connection failed");
});
