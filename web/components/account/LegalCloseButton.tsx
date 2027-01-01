"use client";

import { useRouter } from "next/navigation";

export function LegalCloseButton({ locale }: { locale: "ko" | "en" }) {
  const router = useRouter();
  return <button type="button" className="legal-close" onClick={() => {
    // Legal links open a separate tab. If the browser cannot close this tab
    // (for example a directly entered URL), offer the game as the fallback.
    window.close();
    window.setTimeout(() => router.replace(`/?lang=${locale}`), 150);
  }}><span aria-hidden="true">× </span>{locale === "ko" ? "닫기" : "Close"}</button>;
}
