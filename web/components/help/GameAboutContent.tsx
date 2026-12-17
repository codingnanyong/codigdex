import type { Locale } from "@codigdex/game-core/i18n/locale";
import { assetUrl } from "@/lib/assets";

/** Shared introduction for the in-game journal and direct about links. */
export function GameAboutContent({ locale }: { locale: Locale }) {
  const ko = locale === "ko";
  const steps = ko ? [
    ["탐험하기", "지도에서 학습 지점을 찾아 개념과 코드 예제를 살펴보세요."],
    ["문제 풀기", "버그 몬스터와 전투하며 배운 내용을 확인하세요. 힌트도 사용할 수 있어요."],
    ["도감 채우기", "기본 정답률 60%와 필수 판단 조건을 달성해 카드를 모으고 다음 길을 여세요."],
  ] : [
    ["Explore", "Find a learning point on the map and explore its concepts and code examples."],
    ["Solve", "Battle bug monsters to put your learning into practice. Hints are available."],
    ["Collect", "Meet the 60% answer target and required checks to collect cards and unlock new paths."],
  ];
  return <article className="about-journal" lang={locale}>
    <div className="about-journal-hero">
      <div className="about-journal-mark" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={assetUrl("icons/codigdex-main-icon.png")} width="88" height="88" alt="" />
      </div>
      <p className="journal-eyebrow">THE CODIGDEX FIELD GUIDE</p>
      <h3>{ko ? "배우고, 포획하고,\n나만의 도감을 완성하세요." : "Learn. Capture.\nBuild your own Codigdex."}</h3>
      <p>{ko ? "코딩 개념이 모험이 되는 픽셀 아트 학습 게임.\n회원가입 없이, 지금 이 브라우저에서 시작하세요."
        : "A pixel-art adventure through coding concepts.\nStart right here in your browser, without signing up."}</p>
      <div className="journal-tags"><span>{ko ? "코딩 학습" : "LEARN CODING"}</span>
        <span>{ko ? "몬스터 수집" : "COLLECT MONSTERS"}</span><span>한국어 · English</span></div>
    </div>
    <section className="journal-section" aria-labelledby="journal-adventure">
      <p className="journal-eyebrow">01 / THE ADVENTURE</p>
      <h3 id="journal-adventure">{ko ? "한 걸음씩, 나만의 성장" : "An adventure, one step at a time"}</h3>
      <ol className="journal-steps">{steps.map(([title, body], index) => <li key={title}>
        <span className="journal-step-number" aria-hidden="true">0{index + 1}</span>
        <div><h4>{title}</h4><p>{body}</p></div>
      </li>)}</ol>
    </section>
    <section className="journal-section" aria-labelledby="journal-notes">
      <p className="journal-eyebrow">02 / YOUR FIELD NOTES</p>
      <h3 id="journal-notes">{ko ? "틀려도 괜찮아요. 다시 배우면 되니까요." : "Every mistake is a chance to learn."}</h3>
      <p>{ko ? "틀린 문제는 오답 복습에서 다시 풀 수 있어요. 정답과 해설을 확인하고 자신만의 속도로 도전하세요. 복습은 포획·승급·보상 기록을 바꾸지 않습니다."
        : "Revisit questions in mistake practice, check answers and explanations, and try again at your own pace. Practice does not change captures, promotions or rewards."}</p>
      <aside className="journal-note">{ko ? "힌트는 공격 위력만 낮춥니다. 포획에 필요한 정답 수는 그대로예요."
        : "Hints lower attack strength. The number of correct answers needed to capture stays the same."}</aside>
    </section>
    <section className="journal-section" aria-labelledby="journal-saves">
      <p className="journal-eyebrow">03 / KEEP YOUR ADVENTURE</p>
      <h3 id="journal-saves">{ko ? "세 개의 저장 공간, 서로 다른 모험" : "Three saves. Three adventures."}</h3>
      <p>{ko ? "홈에서 이어하기를 누르고 저장 공간을 선택하세요. 직업·현재 지역·포획 수를 살펴보고 원하는 모험을 이어갈 수 있어요. 기존 기록은 저장 1에 그대로 남습니다."
        : "Choose Continue on the home screen, then select a save. Check your career, region and captures before returning. Your existing progress stays in save 1."}</p>
      <div className="journal-facts">
        <div><h4>{ko ? "이 브라우저에 저장" : "Saved in this browser"}</h4><p>{ko ? "진행은 자동 저장됩니다. 브라우저 데이터를 삭제하면 기록이 사라질 수 있어요."
          : "Progress saves automatically. Clearing browser data can remove your records."}</p></div>
        <div><h4>{ko ? "파일로 안전하게 보관" : "Keep a backup file"}</h4><p>{ko ? "계정 · 저장 메뉴에서 현재 저장 공간의 파일을 백업·복원할 수 있어요. 다른 기기로 자동 전송되지는 않습니다."
          : "Back up or restore the selected save from Account · Save. Records do not automatically transfer to another device."}</p></div>
      </div>
      <p className="journal-small">{ko ? "진행 중인 전투의 문항·입력은 새로고침 후 이어지지 않습니다. 진행 보호를 위해 게임은 한 탭에서 플레이하세요."
        : "Questions and typed answers in an unfinished battle do not resume after reloading. Play in one tab to protect your progress."}</p>
    </section>
    <section className="journal-section journal-support" aria-labelledby="journal-support">
      <div><p className="journal-eyebrow">04 / BEFORE YOU GO</p>
        <h3 id="journal-support">{ko ? "모험을 위한 작은 안내" : "A few notes for your journey"}</h3>
        <p>{ko ? "데스크톱 Chrome · Firefox에서 검증합니다. 휴대폰은 가로 화면을 권장해요. 조작이 헷갈리면 설정에서 조작 도움말을 열어보세요."
          : "Verified in desktop Chrome and Firefox. Landscape is recommended on phones. Open How to play in Settings whenever you need help."}</p>
      </div>
      <a href="https://github.com/codingnanyong/codigdex/issues" target="_blank" rel="noopener noreferrer">
        {ko ? "문의 · 오류 제보 ↗" : "Support · report a bug ↗"}</a>
      <p className="journal-small">{ko ? "사용한 브라우저와 재현 순서를 알려주세요. 공개 제보에는 개인정보나 저장 파일을 올리지 마세요."
        : "Include your browser and steps to reproduce. Keep personal information and save files out of public reports."}</p>
    </section>
  </article>;
}
