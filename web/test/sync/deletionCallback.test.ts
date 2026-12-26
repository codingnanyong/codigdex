// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
const state = vi.hoisted(() => ({ fetch: vi.fn<typeof fetch>(), notify: vi.fn() }));
vi.mock("@/lib/account/cloudStorage", () => ({ CLOUD_ENABLED: true }));
vi.mock("@/lib/account/identity", () => ({ browserCloudIdentity: vi.fn(), notifyAccountChange: state.notify }));
vi.mock("@/lib/account/client", () => ({ getBrowserSupabase: () => null }));
import AuthCallback from "@/app/auth/callback/page";
let root: Root;
let host: HTMLDivElement;
beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal("fetch", state.fetch);
  window.history.replaceState(null, "", "/auth/callback?lang=en&flow=delete");
  vi.spyOn(window.location, "replace").mockImplementation(() => {});
});
afterEach(async () => { await act(async () => root?.unmount()); host?.remove(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
async function show() {
  host = document.createElement("div"); document.body.append(host); root = createRoot(host);
  await act(async () => root.render(createElement(AuthCallback)));
}
describe("deletion confirmation after social reauthentication", () => {
  it("never deletes automatically when the provider returns", async () => {
    state.fetch.mockResolvedValueOnce(Response.json({ id: "owner", email: "fixture@example.invalid" }));
    await show();
    expect(host.textContent).toContain("confirm account deletion");
    expect(state.fetch).toHaveBeenCalledTimes(1);
    expect(state.notify).not.toHaveBeenCalled();
  });
  it("does not show deletion confirmation when the server rejects the proof", async () => {
    state.fetch.mockResolvedValueOnce(Response.json({ error: "reauthentication_required" }, { status: 403 }));
    await show();
    expect(host.querySelector("button")).toBeNull();
    expect(state.fetch).toHaveBeenCalledTimes(1);
  });
  it.each([200, 503])("requires a final click and handles deletion response %s", async status => {
    state.fetch.mockResolvedValueOnce(Response.json({ id: "owner" }))
      .mockResolvedValueOnce(Response.json(status === 200 ? { success: true } : { error: "unavailable" }, { status }));
    await show();
    await act(async () => host.querySelector("button")!.click());
    expect(state.fetch.mock.calls[1][1]).toMatchObject({ method: "DELETE", headers: expect.objectContaining({ "x-codigdex-owner": "owner" }) });
    if (status === 200) expect(window.location.replace).toHaveBeenCalledWith("/?lang=en");
    else {
      expect(window.location.replace).not.toHaveBeenCalled();
      expect(host.textContent).toContain("Recorded deletion work is retried automatically");
    }
  });
});
