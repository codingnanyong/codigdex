import Link from "next/link";
import type { Metadata } from "next";
import { assetUrl } from "@/lib/assets";
import { gameHelp } from "@/lib/help/content";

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
  const help = gameHelp("intro", locale);
  const steps = ko ? ["학습 지점에서 개념을 읽어요", "버그 몬스터와 문제를 풀어요", "포획한 카드를 도감에 모아요"]
    : ["Read a concept at a learning point", "Answer questions in a bug battle", "Collect captured cards in your Codigdex"];
  return <main className="about-page" lang={locale}>
    <nav aria-label={ko ? "언어 선택" : "Language"}><Link href="/about?lang=ko" hrefLang="ko">한국어</Link> · <Link href="/about?lang=en" hrefLang="en">English</Link></nav>
    {/* Existing first-party art; no engine or writable game registry on this page. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={assetUrl("icons/codigdex-main-icon.png")} width="96" height="96" alt="" />
    <p className="about-eyebrow">CODIGDEX · WEB</p>
    <h1>{ko ? "코딩을 배우고, 나만의 도감을 채우세요." : "Learn to code. Build your own Codigdex."}</h1>
    <p>{ko ? "문제를 풀어 버그 몬스터를 포획하는 픽셀 아트 코딩 교육 게임입니다. 회원가입 없이 브라우저에서 시작하세요."
      : "A pixel-art coding game: answer questions, capture bug monsters and collect cards. Start in your browser without signing up."}</p>
    <Link className="about-start" href={`/?lang=${locale}`}>{ko ? "웹에서 플레이" : "Play on the web"}</Link>
    <h2>{ko ? "이렇게 플레이해요" : "How it works"}</h2>
    <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
    <h2>{ko ? "포획과 성장" : "Capture and grow"}</h2><p>{help.rules}</p>
    <h2>{ko ? "진행은 어디에 저장되나요?" : "Where is progress saved?"}</h2><p>{help.save}</p>
    <h2>{ko ? "지원 환경" : "Supported environment"}</h2>
    <p>{ko ? "한국어·영어, 최신 데스크톱 Chrome·Firefox를 기준으로 검증합니다. 모바일에서는 가로 화면을 권장하며, 기기별 브라우저·인앱 환경은 동작이 다를 수 있습니다. 안전한 저장 기능이 없는 환경은 일반 브라우저에서 다시 열어주세요."
      : "Available in Korean and English, verified in current desktop Chrome and Firefox. Landscape is recommended on phones. Mobile and in-app browsers may behave differently. Open in a regular supported browser if safe saving is unavailable."}</p>
    <h2>{ko ? "문의와 오류 제보" : "Support and bug reports"}</h2>
    <p><a href="https://github.com/codingnanyong/codigdex/issues" target="_blank" rel="noopener noreferrer">{ko ? "GitHub에서 문의하기 (새 탭)" : "Contact us on GitHub (new tab)"}</a></p>
    <p>{ko ? "사용한 브라우저·언어·문제가 생긴 화면과 재현 순서를 알려주세요. 공개 제보에 개인 정보나 저장 파일을 올리지 마세요."
      : "Include your browser, language, affected screen and steps to reproduce. Keep personal information and save files out of public reports."}</p>
    <Link className="about-start" href={`/?lang=${locale}`}>{ko ? "게임 시작하기" : "Start playing"}</Link>
  </main>;
}
