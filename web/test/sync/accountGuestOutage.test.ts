// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => {
  vi.stubEnv("NEXT_PUBLIC_CLOUD_SAVE_MODE", "aws");
  return { identity: vi.fn() };
});
vi.mock("@/lib/account/identity", () => ({ browserCloudIdentity: state.identity }));
vi.mock("@/lib/account/legalConfig", () => ({ cloudLegal: { published: true } }));
import { CloudGame } from "@/components/account/CloudGame";
import { gameRootStorage } from "@/lib/account/cloudStorage";

let root: Root | undefined;
let host: HTMLDivElement | undefined;
afterEach(async () => {
  await act(async () => root?.unmount());
  host?.remove();
  localStorage.clear();
  vi.clearAllMocks();
  vi.unstubAllEnvs();
});

describe("guest trial during a managed-secret outage", () => {
  it("starts an in-memory trial without contacting identity or touching existing browser saves", async () => {
    localStorage.setItem("codigdex:save:v3", "existing-browser-save");
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    await act(async () => root!.render(createElement(CloudGame, {
      legalReady: true, providers: [], accountAvailable: false, locale: "en",
    }, createElement("div", { "data-testid": "guest" }, "Guest game"))));
    expect(host.textContent).toContain("Account services are temporarily unavailable");
    expect(host.querySelectorAll('input[type="checkbox"]')).toHaveLength(0);
    const guest = [...host.querySelectorAll("button")].find(button =>
      button.textContent?.includes("Play without saving"));
    expect(guest).toBeDefined();
    await act(async () => guest!.click());
    expect(host.textContent).toBe("Guest game");
    expect(state.identity).not.toHaveBeenCalled();
    const storage = gameRootStorage();
    expect(storage).not.toBe(localStorage);
    storage.setItem("codigdex:save:v3", "temporary-guest-save");
    expect(storage.getItem("codigdex:save:v3")).toBe("temporary-guest-save");
    expect(localStorage.getItem("codigdex:save:v3")).toBe("existing-browser-save");
  });
});
