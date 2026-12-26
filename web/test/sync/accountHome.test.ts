import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ providers: vi.fn(), legal: vi.fn() }));
vi.mock("@/lib/account/accountCredentials", () => ({ configuredSocialProviders: state.providers }));
vi.mock("@/lib/account/legalDocuments", () => ({ accountLegalReady: state.legal }));
vi.mock("@/components/account/CloudGame", () => ({ CloudGame: () => null }));
vi.mock("@/components/game/PhaserGame", () => ({ default: () => null }));
import Home from "@/app/page";

beforeEach(() => { vi.clearAllMocks(); state.legal.mockResolvedValue(true); });
afterEach(() => { vi.restoreAllMocks(); });

describe("home remains usable when account secrets are unavailable", () => {
  it("renders an account-unavailable guest gate and logs only a fixed event", async () => {
    state.providers.mockRejectedValue(new Error("private-secret-provider-response"));
    const logger = vi.spyOn(console, "warn").mockImplementation(() => {});
    const page = await Home({ searchParams: Promise.resolve({}) });
    expect(page.props.children.props).toMatchObject({
      legalReady: true, providers: [], accountAvailable: false,
    });
    expect(logger).toHaveBeenCalledExactlyOnceWith("codigdex.account.configuration_unavailable");
    expect(JSON.stringify(page)).not.toContain("private-secret");
  });

  it("does not retrieve any secrets while legal publication is pending", async () => {
    state.legal.mockResolvedValue(false);
    expect((await Home({ searchParams: Promise.resolve({}) })).props.children.props.providers).toEqual([]);
    expect(state.providers).not.toHaveBeenCalled();
  });
});
