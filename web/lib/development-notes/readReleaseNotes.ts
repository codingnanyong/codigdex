import "server-only";

import type { Locale } from "@codigdex/game-core/i18n/locale";
import type { DevelopmentNote } from "./types";

const repository = "codingnanyong/codigdex";
const releaseApi = `https://api.github.com/repos/${repository}/releases?per_page=20`;

export function parseReleaseNote(value: unknown, locale: Locale, now: Date): DevelopmentNote | null {
  if (!value || typeof value !== "object") return null;
  const release = value as Record<string, unknown>;
  if (release.draft !== false || release.prerelease !== false ||
      !Number.isSafeInteger(release.id) || Number(release.id) <= 0 ||
      typeof release.tag_name !== "string" || release.tag_name.length > 64 ||
      !/^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(release.tag_name) ||
      typeof release.body !== "string" || !release.body.trim() || release.body.length > 100_000 ||
      typeof release.published_at !== "string" ||
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/.test(release.published_at)) return null;
  const date = new Date(release.published_at);
  if (!Number.isFinite(date.getTime()) || date > now ||
      date.toISOString().slice(0, 10) !== release.published_at.slice(0, 10)) return null;
  const url = `https://github.com/${repository}/releases/tag/${release.tag_name}`;
  if (release.html_url !== url) return null;
  const monday = new Date(date);
  monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay() + 6) % 7);
  const title = typeof release.name === "string" && release.name.trim()
    ? release.name.trim().slice(0, 200) : `Codigdex ${release.tag_name}`;
  return {
    id: `release:${release.id}`, source: "github-release", version: release.tag_name, url,
    weekStart: monday.toISOString().slice(0, 10), publishedAt: date.toISOString().slice(0, 10),
    title, summary: locale === "ko" ? "GitHub Release에 게시된 업데이트입니다."
      : "An update published in GitHub Releases.", body: release.body.trim(),
  };
}

/** Public, shared server cache: no GitHub credential enters the game or browser. */
export async function readReleaseNotes(locale: Locale, now = new Date()): Promise<DevelopmentNote[]> {
  try {
    const response = await fetch(releaseApi, {
      headers: { accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
      next: { revalidate: 300 }, redirect: "error", signal: AbortSignal.timeout(2000),
    });
    if (!response.ok) return [];
    const releases: unknown = await response.json();
    if (!Array.isArray(releases)) return [];
    const seen = new Set<string>();
    return releases.slice(0, 20).flatMap(release => {
      const note = parseReleaseNote(release, locale, now);
      if (!note || seen.has(note.version!)) return [];
      seen.add(note.version!);
      return [note];
    });
  } catch { return []; }
}
