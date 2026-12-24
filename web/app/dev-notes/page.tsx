import Link from "next/link";
import type { Metadata } from "next";
import { readDevelopmentNotes } from "@/lib/development-notes/readNotes";
import { DevelopmentNotesContent } from "@/components/development-notes/DevelopmentNotesContent";

type Props = { searchParams: Promise<{ lang?: string }> };

export const metadata: Metadata = {
  title: "Codigdex · 주간 개발 노트 / Weekly development notes",
  alternates: { canonical: "/dev-notes" },
};

export default async function DevelopmentNotes({ searchParams }: Props) {
  const locale = (await searchParams).lang === "en" ? "en" : "ko";
  const ko = locale === "ko";
  const notes = await readDevelopmentNotes(locale);
  return <main className="development-notes-page" lang={locale}>
    <nav aria-label={ko ? "개발 노트 메뉴" : "Development notes navigation"}>
      <Link href={`/?lang=${locale}`}>{ko ? "← 게임으로" : "← Back to game"}</Link>
      <div><Link href="/dev-notes?lang=ko" hrefLang="ko">한국어</Link>{" · "}
        <Link href="/dev-notes?lang=en" hrefLang="en">English</Link></div>
    </nav>
    <header>
      <p className="development-notes-eyebrow">CODIGDEX JOURNAL</p>
      <h1>{ko ? "주간 개발 노트" : "Weekly development notes"}</h1>
      <p>{ko ? "모험이 어떻게 바뀌고 있는지, 한 주씩 기록합니다."
        : "A weekly journal of how the adventure is growing."}</p>
    </header>
    <DevelopmentNotesContent notes={notes} locale={locale} />
  </main>;
}
