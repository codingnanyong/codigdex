import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { notFound } from "next/navigation";
import { legalDocument } from "@/lib/account/legalDocuments";
import { LegalCloseButton } from "@/components/account/LegalCloseButton";
import { LegalFrameEvents } from "@/components/account/LegalDocumentLinks";

export default async function LegalPage({ params, searchParams }: {
  params: Promise<{ kind: string }>;
  searchParams: Promise<{ lang?: string; embedded?: string }>;
}) {
  const { kind } = await params;
  if (kind !== "terms" && kind !== "privacy") notFound();
  const query = await searchParams;
  const locale = query.lang === "en" ? "en" : "ko";
  const embedded = query.embedded === "1";
  const document = await legalDocument(kind, locale);
  return <main className={`cloud-entry${embedded ? " legal-embedded" : ""}`}>
    <article className="cloud-entry-card legal-document">
      {embedded ? <LegalFrameEvents /> : <div className="legal-toolbar"><nav><Link href={`/?lang=${locale}`}>게임으로 / Game</Link>{" · "}
        <Link href={"/legal/" + kind + "?lang=ko"}>한국어</Link>{" · "}
        <Link href={"/legal/" + kind + "?lang=en"}>English</Link></nav>
        <LegalCloseButton locale={locale} /></div>}
      <h1>{kind === "terms" ? "이용약관 / Terms of Service" : "개인정보 처리방침 / Privacy Policy"}</h1>
      {document ? <>
        <p>{document.operatorName} · {document.contact} · {document.effectiveDate}</p>
        <ReactMarkdown skipHtml>{document.body}</ReactMarkdown>
      </> : <p role="status">문서 공개 준비 중입니다. 계정 저장은 문서 공개 후 제공됩니다. / This document is awaiting publication. Account saving will open after publication.</p>}
      {!embedded ? <footer className="legal-footer"><LegalCloseButton locale={locale} /></footer> : null}
    </article>
  </main>;
}
