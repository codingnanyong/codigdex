import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const files = vi.hoisted(() => ({ list: vi.fn(), read: vi.fn() }));
vi.mock("node:fs/promises", () => ({ readdir: files.list, readFile: files.read }));
import { parseDevelopmentNote, readDevelopmentNotes, readPublishedDevelopmentNotes } from "@/lib/development-notes/readNotes";

const entry = (week = "2026-12-21", date = "2026-12-24", status = "published") =>
  `---\nstatus: ${status}\nweekStart: "${week}"\npublishedAt: "${date}"\ntitle: "Weekly changes"\nsummary: "Reviewed changes only"\n---\n## Improvements\nA real change.\n`;
beforeEach(() => { vi.resetAllMocks(); });
afterEach(() => { vi.unstubAllGlobals(); });

describe("public weekly development notes", () => {
  it("excludes drafts, future or invalid dates, mismatched weeks and malformed frontmatter", () => {
    expect(parseDevelopmentNote(entry(), "2026-12-21", "2026-12-24")?.title)
      .toBe("Weekly changes");
    for (const raw of [
      entry("2026-12-21", "2026-12-25"), entry("2026-12-21", "2026-12-24", "draft"),
      entry("2026-12-22"), entry("2026-02-30"), entry().replace('title: "Weekly changes"', 'title: ""'),
      entry().replace('publishedAt: "2026-12-24"', "publishedAt: 123"), "unstructured text",
    ]) expect(parseDevelopmentNote(raw, "2026-12-21", "2026-12-24")).toBeNull();
  });

  it("reads only dated files in one language and sorts the newest week first", async () => {
    files.list.mockResolvedValue(["2026-12-14.md", "2026-12-21.md", "private.txt", "../secret.md"]);
    files.read.mockImplementation(async (filename: string) => filename.endsWith("2026-12-14.md")
      ? entry("2026-12-14", "2026-12-19") : entry());
    const result = await readDevelopmentNotes("ko", new Date("2026-12-24T00:00:00Z"));
    expect(result.map(note => note.weekStart)).toEqual(["2026-12-21", "2026-12-14"]);
    expect(files.read).toHaveBeenCalledTimes(2);
    expect(String(files.list.mock.calls[0][0]).replaceAll("\\", "/")).toMatch(/\/docs\/kor\/dev-notes$/);
    expect(result[0]).not.toHaveProperty("status");
  });

  it("returns an empty archive for missing content and ignores a single unreadable note", async () => {
    files.list.mockRejectedValueOnce(new Error("missing directory"));
    expect(await readDevelopmentNotes("en")).toEqual([]);
    files.list.mockResolvedValue(["2026-12-21.md"]);
    files.read.mockRejectedValue(new Error("unreadable file"));
    expect(await readDevelopmentNotes("en")).toEqual([]);
  });

  it("keeps curated notes readable when the Release feed is unavailable", async () => {
    files.list.mockResolvedValue(["2026-12-21.md"]); files.read.mockResolvedValue(entry());
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    expect((await readPublishedDevelopmentNotes("ko", new Date("2026-12-24T12:00:00Z"))).map(note => note.title))
      .toEqual(["Weekly changes"]);
  });
});
