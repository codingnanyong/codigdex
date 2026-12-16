"use client";

import { useEffect, useState } from "react";
import type Phaser from "phaser";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import { gameHelp } from "@/lib/help/content";
import { GO_HOME_REQUEST, goHome } from "@/lib/phaser/navigation";
import { GameDialog } from "./GameDialog";
import { GameIcon } from "./GameIcon";

export function GameHelp({ game, locale, scene }: { game: Phaser.Game; locale: Locale; scene: string }) {
  const [open, setOpen] = useState(false);
  const [exitScene, setExitScene] = useState<Phaser.Scene>();
  const ko = locale === "ko";
  const help = gameHelp(scene, locale);

  useEffect(() => {
    const request = (event: Event) => {
      const candidate = (event as CustomEvent<Phaser.Scene>).detail;
      if (candidate?.game === game && candidate.sys.isActive()) setExitScene(candidate);
    };
    window.addEventListener(GO_HOME_REQUEST, request);
    return () => window.removeEventListener(GO_HOME_REQUEST, request);
  }, [game]);

  return <>
    <button className="game-help-toggle" aria-haspopup="dialog" title={help.title} onClick={() => setOpen(true)}>
      <GameIcon name="help" /><span className="sr-only">{help.title}</span>
    </button>
    <a href={`/about?lang=${locale}`} target="_blank" rel="noopener noreferrer" title={ko ? "서비스 소개 (새 탭)" : "About (new tab)"}>
      <GameIcon name="about" /><span className="sr-only">{ko ? "서비스 소개 (새 탭)" : "About (new tab)"}</span>
    </a>
    {open ? <GameDialog game={game} title={help.title} closeLabel={ko ? "닫기" : "Close"} onClose={() => setOpen(false)}>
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
