import Link from "next/link";
import type { Metadata } from "next";
import { assetUrl } from "@/lib/assets";
import { GameAboutContent } from "@/components/help/GameAboutContent";

type AboutProps = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: AboutProps): Promise<Metadata> {
  const locale = (await searchParams).lang === "en" ? "en" : "ko";
  const title = locale === "ko" ? "Codigdex · 코딩을 배우고 수집하세요" : "Codigdex · Learn to code and collect";
  const description = locale === "ko"
    ? "문제를 풀고 버그 몬스터를 포획하는 웹 코딩 교육 게임입니다."
    : "Learn coding concepts, answer questions and capture bug monsters in your browser.";
  const url = `/about?lang=${locale}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: { ko: "/about?lang=ko", en: "/about?lang=en" } },
    openGraph: { title, description, url, type: "website", images: [assetUrl("icons/codigdex-main-icon.png")] },
  };
}

export default async function About({ searchParams }: AboutProps) {
  const locale = (await searchParams).lang === "en" ? "en" : "ko";
  const ko = locale === "ko";
  return <main className="about-page" lang={locale}>
    <nav aria-label={ko ? "언어 선택" : "Language"}>
      <Link href="/about?lang=ko" hrefLang="ko">한국어</Link> · <Link href="/about?lang=en" hrefLang="en">English</Link>
    </nav>
    <h1 className="sr-only">{ko ? "코딩덱스 모험 안내서" : "The Codigdex field guide"}</h1>
    <GameAboutContent locale={locale} />
    <Link className="about-start" href={`/?lang=${locale}`}>{ko ? "웹에서 플레이" : "Play on the web"}</Link>
  </main>;
}