import ReactMarkdown from "react-markdown";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import type { DevelopmentNote } from "@/lib/development-notes/types";

export function DevelopmentNotesContent({ notes, locale }: {
  notes: readonly DevelopmentNote[];
  locale: Locale;
}) {
  const ko = locale === "ko";
  if (!notes.length) return <p role="status">{ko
    ? "공개된 개발 노트가 아직 없습니다." : "No development notes have been published yet."}</p>;
  return <ol className="development-notes-list" lang={locale}>
    {notes.map((note, index) => <li key={note.id ?? note.weekStart}>
      <details open={index === 0}>
        <summary>
          <span className="development-note-week">{note.source === "github-release"
            ? `${ko ? "릴리스" : "Release"} ${note.version}`
            : <>{ko ? "시작 주" : "Week of"}{" "}<time dateTime={note.weekStart}>{note.weekStart}</time></>}
          </span>
          <strong>{note.title}</strong>
        </summary>
        <article>
          <p className="development-note-summary">{note.summary}</p>
          <p className="development-note-date">{ko ? "작성일" : "Written"}{" "}
            <time dateTime={note.publishedAt}>{note.publishedAt}</time>
          </p>
          {note.source === "github-release" && note.url && <p>
            <a href={note.url} target="_blank" rel="noreferrer">{ko ? "GitHub Release 원문" : "Original GitHub Release"}</a>
          </p>}
          <ReactMarkdown skipHtml allowedElements={[
            "h2", "h3", "h4", "p", "ul", "ol", "li", "strong", "em",
            "code", "pre", "blockquote", "a", "hr", "br",
          ]} components={{
            a: ({ href, children }) => <a href={href} target="_blank" rel="noreferrer">
              {children}
            </a>,
          }}>{note.body}</ReactMarkdown>
        </article>
      </details>
    </li>)}
  </ol>;
}
