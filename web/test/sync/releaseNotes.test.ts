import { afterEach, describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
vi.mock("server-only", () => ({}));
import { parseReleaseNote, readReleaseNotes } from "@/lib/development-notes/readReleaseNotes";
import { DevelopmentNotesContent } from "@/components/development-notes/DevelopmentNotesContent";

const now = new Date("2026-12-24T12:00:00Z");
const release = {
  id: 42, tag_name: "v1.0.2", name: "Codigdex v1.0.2", draft: false, prerelease: false,
  published_at: "2026-12-24T10:00:00Z", body: "## 변경 사항 / Changes\n\n* Searchable Codigdex (#287)",
  html_url: "https://github.com/codingnanyong/codigdex/releases/tag/v1.0.2",
};
afterEach(() => { vi.unstubAllGlobals(); });

describe("GitHub release developer notes", () => {
  it("shows the exact published body with stable ID/version and localized summary", () => {
    const ko = parseReleaseNote(release, "ko", now)!;
    expect(ko).toMatchObject({ id: "release:42", version: "v1.0.2", weekStart: "2026-12-21", body: release.body, source: "github-release" });
    expect(ko.summary).not.toEqual(parseReleaseNote(release, "en", now)!.summary);
  });

  it("excludes drafts, prereleases, future/invalid dates and off-repository links", () => {
    for (const change of [{ draft: true }, { prerelease: true }, { tag_name: "v1.0.3-rc.1" },
      { tag_name: "v01.0.2" }, { id: -1 }, { body: "" }, { body: "x".repeat(100_001) },
      { published_at: "2026-12-25T00:00:00Z" }, { published_at: "2026-02-30T00:00:00Z" },
      { html_url: "https://evil.test/release" }]) {
      expect(parseReleaseNote({ ...release, ...change }, "ko", now)).toBeNull();
    }
  });

  it("uses cached public server fetch with no token, preserves distinct releases in one week", async () => {
    const fetcher = vi.fn().mockResolvedValue(Response.json([release, release, {
      ...release, id: 43, tag_name: "v1.0.3", html_url: release.html_url.replace("v1.0.2", "v1.0.3"),
    }]));
    vi.stubGlobal("fetch", fetcher);
    const notes = await readReleaseNotes("ko", now);
    expect(notes.map(note => note.id)).toEqual(["release:42", "release:43"]);
    expect(fetcher).toHaveBeenCalledWith("https://api.github.com/repos/codingnanyong/codigdex/releases?per_page=20", expect.objectContaining({
      next: { revalidate: 300 }, redirect: "error",
    }));
    expect(fetcher.mock.calls[0][1].headers).not.toHaveProperty("authorization");
  });

  it("fails softly on GitHub errors, invalid payloads, rate limits and timeouts", async () => {
    const fetcher = vi.fn(); vi.stubGlobal("fetch", fetcher);
    fetcher.mockRejectedValueOnce(new Error("timeout")); expect(await readReleaseNotes("en", now)).toEqual([]);
    fetcher.mockResolvedValueOnce(new Response("limited", { status: 403 })); expect(await readReleaseNotes("en", now)).toEqual([]);
    fetcher.mockResolvedValueOnce(Response.json({ error: "not a list" })); expect(await readReleaseNotes("en", now)).toEqual([]);
  });

  it("renders release text safely without raw HTML, images or script links", () => {
    const note = parseReleaseNote({ ...release, body: '<script>alert(1)</script>\n\n[bad](javascript:alert(1))\n\n![image](https://evil.test/x)' }, "ko", now)!;
    const html = renderToStaticMarkup(createElement(DevelopmentNotesContent, { notes: [note], locale: "ko" }));
    expect(html).toContain("릴리스 v1.0.2"); expect(html).toContain("GitHub Release 원문");
    expect(html).not.toMatch(/<script|<img|href="javascript:/);
  });
});
