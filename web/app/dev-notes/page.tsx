import Link from "next/link";
import type { Metadata } from "next";
import { readPublishedDevelopmentNotes } from "@/lib/development-notes/readNotes";
import { DevelopmentNotesContent } from "@/components/development-notes/DevelopmentNotesContent";

type Props = { searchParams: Promise<{ lang?: string }> };

export const metadata: Metadata = {
  title: "Codigdex · 개발자 노트 / Developer notes",
  alternates: { canonical: "/dev-notes" },
};

export default async function DevelopmentNotes({ searchParams }: Props) {
  const locale = (await searchParams).lang === "en" ? "en" : "ko";
  const ko = locale === "ko";
  const notes = await readPublishedDevelopmentNotes(locale);
  return <main className="development-notes-page" lang={locale}>
    <nav aria-label={ko ? "개발 노트 메뉴" : "Development notes navigation"}>
      <Link href={`/?lang=${locale}`}>{ko ? "← 게임으로" : "← Back to game"}</Link>
      <div><Link href="/dev-notes?lang=ko" hrefLang="ko">한국어</Link>{" · "}
        <Link href="/dev-notes?lang=en" hrefLang="en">English</Link></div>
    </nav>
    <header>
      <p className="development-notes-eyebrow">CODIGDEX JOURNAL</p>
      <h1>{ko ? "개발자 노트" : "Developer notes"}</h1>
      <p>{ko ? "모험의 업데이트와 개발 소식을 기록합니다."
        : "Updates and development news from the adventure."}</p>
    </header>
    <DevelopmentNotesContent notes={notes} locale={locale} />
  </main>;
}
