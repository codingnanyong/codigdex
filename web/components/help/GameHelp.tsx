"use client";

import { useEffect, useState } from "react";
import type Phaser from "phaser";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import { gameHelp } from "@/lib/help/content";
import { GO_HOME_REQUEST, goHome } from "@/lib/phaser/navigation";
import { GameDialog } from "../shared/GameDialog";
import { GameAboutContent } from "./GameAboutContent";
import { SETTINGS_CONTENT_REQUEST, type SettingsContentRequest } from "@/lib/help/events";
import { DevelopmentNotesPanel } from "../development-notes/DevelopmentNotesPanel";

export function GameHelp({ game, locale }: { game: Phaser.Game; locale: Locale }) {
  const [content, setContent] = useState<SettingsContentRequest>();
  const [exitScene, setExitScene] = useState<Phaser.Scene>();
  const ko = locale === "ko";
  const help = gameHelp(content?.scene ?? "intro", locale);

  useEffect(() => {
    const request = (event: Event) => {
      const candidate = (event as CustomEvent<Phaser.Scene>).detail;
      if (candidate?.game === game && candidate.sys.isActive()) setExitScene(candidate);
    };
    window.addEventListener(GO_HOME_REQUEST, request);
    const showContent = (event: Event) => {
      const next = (event as CustomEvent<SettingsContentRequest>).detail;
      if (next?.game === game &&
          ["help", "about", "dev-notes"].includes(next.section)) setContent(next);
    };
    window.addEventListener(SETTINGS_CONTENT_REQUEST, showContent);
    return () => {
      window.removeEventListener(GO_HOME_REQUEST, request);
      window.removeEventListener(SETTINGS_CONTENT_REQUEST, showContent);
    };
  }, [game]);

  return <>
    {content?.section === "dev-notes" ? <GameDialog game={game}
      title={ko ? "주간 개발 노트" : "Weekly development notes"}
      className="development-notes-dialog"
      closeLabel={ko ? "설정으로 돌아가기" : "Back to settings"}
      onClose={() => setContent(undefined)}>
      <DevelopmentNotesPanel key={locale} locale={locale} />
    </GameDialog> : null}
    {content?.section === "about" ? <GameDialog game={game} title={ko ? "코딩덱스 모험 안내서" : "The Codigdex field guide"}
      className="game-about-dialog" closeLabel={ko ? "설정으로 돌아가기" : "Back to settings"}
      onClose={() => setContent(undefined)}><GameAboutContent locale={locale} /></GameDialog> : null}
    {content?.section === "help" ? <GameDialog game={game} title={help.title}
      closeLabel={ko ? "설정으로 돌아가기" : "Back to settings"} onClose={() => setContent(undefined)}>
      <h3>{help.context}</h3><p>{help.controls}</p>
      <h3>{ko ? "포획과 복습" : "Captures and practice"}</h3><p>{help.rules}</p>
      <h3>{ko ? "저장과 복귀" : "Saving and returning"}</h3><p>{help.save}</p>
    </GameDialog> : null}
    {exitScene ? <GameDialog game={game} title={ko ? "이번 전투를 끝내고 홈으로 갈까요?" : "End this battle and return home?"}
      closeLabel={ko ? "계속 풀기" : "Keep playing"} onClose={() => setExitScene(undefined)}
      confirm={{ label: ko ? "전투를 끝내고 홈으로" : "End battle and go home", action: () => goHome(exitScene) }}>
      <p>{ko ? "이번 전투의 문항 진행·작성 중인 답안·힌트는 사라집니다. 이미 저장된 포획 기록은 유지되며, 이탈로 새 보상을 받지는 않습니다."
        : "This battle's question progress, typed answer and hints will be lost. Previously saved captures remain. Leaving does not award new rewards."}</p>
    </GameDialog> : null}
  </>;
}
