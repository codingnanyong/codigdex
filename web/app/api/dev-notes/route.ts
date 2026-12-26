import { readDevelopmentNotes } from "@/lib/development-notes/readNotes";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const locale = new URL(request.url).searchParams.get("lang") === "en" ? "en" : "ko";
  return Response.json({ notes: await readDevelopmentNotes(locale) }, {
    headers: { "cache-control": "public, max-age=300" },
  });
}
