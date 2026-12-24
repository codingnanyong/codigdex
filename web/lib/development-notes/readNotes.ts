import "server-only";

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "yaml";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import type { DevelopmentNote } from "./types";
import { readReleaseNotes } from "./readReleaseNotes";

function validDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function parseDevelopmentNote(
  raw: string, week: string, today: string,
): DevelopmentNote | null {
  try {
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]+)$/.exec(raw);
    if (!match) return null;
    const metadata: unknown = parse(match[1]);
    if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) return null;
    const note = metadata as Record<string, unknown>;
    if (note.status !== "published" || !validDate(note.weekStart) ||
        note.weekStart !== week || new Date(`${week}T00:00:00Z`).getUTCDay() !== 1 ||
        !validDate(note.publishedAt) || note.weekStart > note.publishedAt ||
        note.publishedAt > today || typeof note.title !== "string" || !note.title.trim() ||
        typeof note.summary !== "string" || !note.summary.trim() || !match[2].trim()) {
      return null;
    }
    return {
      weekStart: note.weekStart, publishedAt: note.publishedAt,
      title: note.title.trim(), summary: note.summary.trim(), body: match[2].trim(),
    };
  } catch {
    return null;
  }
}

/** Only reviewed, dated entries from the requested maintained language are public. */
export async function readDevelopmentNotes(
  locale: Locale, now = new Date(),
): Promise<DevelopmentNote[]> {
  const directory = path.resolve(
    process.cwd(), "../docs", locale === "en" ? "eng" : "kor", "dev-notes",
  );
  let names: string[];
  try { names = await readdir(directory); }
  catch { return []; }
  const today = now.toISOString().slice(0, 10);
  const notes = await Promise.all(names.filter(name => /^\d{4}-\d{2}-\d{2}\.md$/.test(name))
    .map(async name => {
      try {
        return parseDevelopmentNote(
          await readFile(path.join(directory, name), "utf8"), name.slice(0, -3), today,
        );
      } catch { return null; }
    }));
  return notes.filter((note): note is DevelopmentNote => note !== null)
    .sort((a, b) => b.weekStart.localeCompare(a.weekStart));
}

export async function readPublishedDevelopmentNotes(locale: Locale, now = new Date()): Promise<DevelopmentNote[]> {
  const [archive, releases] = await Promise.all([readDevelopmentNotes(locale, now), readReleaseNotes(locale, now)]);
  return [...releases, ...archive].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) ||
    (a.source === b.source ? 0 : a.source === "github-release" ? -1 : 1) ||
    b.weekStart.localeCompare(a.weekStart));
}
