"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import type { DevelopmentNote } from "@/lib/development-notes/types";
import { DevelopmentNotesContent } from "./DevelopmentNotesContent";

type State = { status: "loading" } | { status: "error" }
  | { status: "ready"; notes: DevelopmentNote[] };

/** Mounted inside the game dialog, so reading never navigates away from progress. */
export function DevelopmentNotesPanel({ locale }: { locale: Locale }) {
  const [state, setState] = useState<State>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const ko = locale === "ko";
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    void fetch(`/api/dev-notes?lang=${locale}`, { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error("Development notes unavailable");
        const body: { notes: DevelopmentNote[] } = await response.json();
        if (!Array.isArray(body.notes)) throw new Error("Invalid development notes");
        if (active) setState({ status: "ready", notes: body.notes });
      })
      .catch(() => { if (active) setState({ status: "error" }); });
    return () => { active = false; controller.abort(); };
  }, [locale, attempt]);

  if (state.status === "loading") return <p role="status">{ko
    ? "개발 노트를 불러오고 있습니다…" : "Loading development notes…"}</p>;
  if (state.status === "error") return <>
    <p role="alert">{ko ? "개발 노트를 불러오지 못했습니다." : "Could not load development notes."}</p>
    <button onClick={() => { setState({ status: "loading" }); setAttempt(value => value + 1); }}>
      {ko ? "다시 시도" : "Retry"}
    </button>
  </>;
  return <DevelopmentNotesContent notes={state.notes} locale={locale} />;
}
