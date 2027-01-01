"use client";

import { useEffect, useRef, useState } from "react";

export function LegalDocumentLinks({ locale, reading = false }: { locale: "ko" | "en"; reading?: boolean }) {
  const [kind, setKind] = useState<"terms" | "privacy">();
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const opener = useRef<HTMLElement>(null);
  const ko = locale === "ko";
  const title = kind === "terms" ? (ko ? "이용약관" : "Terms of Service") : (ko ? "개인정보 처리방침" : "Privacy Policy");
  useEffect(() => {
    if (!kind || !dialog.current) return;
    const element = dialog.current;
    element.showModal();
    element.querySelector<HTMLButtonElement>("[data-legal-close]")?.focus();
    const message = (event: MessageEvent) => {
      if (event.origin === window.location.origin && event.source === frame.current?.contentWindow &&
          event.data === "codigdex-close-legal") setKind(undefined);
    };
    window.addEventListener("message", message);
    return () => {
      window.removeEventListener("message", message);
      element.close();
      if (opener.current?.isConnected) opener.current.focus();
    };
  }, [kind]);
  return <>
    <p>{(["terms", "privacy"] as const).map((item, index) => <span key={item}>
      {index ? " · " : null}<a href={`/legal/${item}?lang=${locale}`} onClick={event => {
        event.preventDefault(); opener.current = event.currentTarget; setKind(item);
      }}>{item === "terms" ? (ko ? `이용약관${reading ? " 읽기" : ""}` : reading ? "Read the terms" : "Terms")
        : (ko ? `개인정보 처리방침${reading ? " 읽기" : ""}` : reading ? "Read the privacy policy" : "Privacy")}</a>
    </span>)}</p>
    {kind ? <dialog ref={dialog} className="source-dialog game-help-dialog legal-document-dialog" aria-label={title}
      onCancel={event => { event.preventDefault(); event.stopPropagation(); setKind(undefined); }}
      onKeyDown={event => event.stopPropagation()} onKeyUp={event => event.stopPropagation()}>
      <header className="game-dialog-heading"><h2>{title}</h2>
        <button type="button" className="game-dialog-close" aria-label={`${title} · ${ko ? "닫기" : "Close"}`}
          onClick={() => setKind(undefined)}>×</button></header>
      <iframe ref={frame} className="legal-document-frame" title={title}
        src={`/legal/${kind}?lang=${locale}&embedded=1`} />
      <footer className="game-dialog-actions"><button type="button" data-legal-close onClick={() => setKind(undefined)}>
        {ko ? "닫기" : "Close"}</button></footer>
    </dialog> : null}
  </>;
}

export function LegalFrameEvents() {
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.isComposing && !event.repeat) {
        window.parent.postMessage("codigdex-close-legal", window.location.origin);
      }
    };
    window.addEventListener("keydown", escape);
    document.documentElement.dataset.legalFrameReady = "true";
    return () => {
      window.removeEventListener("keydown", escape);
      delete document.documentElement.dataset.legalFrameReady;
    };
  }, []);
  return null;
}
