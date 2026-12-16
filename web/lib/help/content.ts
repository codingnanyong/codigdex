import type { Locale } from "@codigdex/game-core/i18n/locale";

export function gameHelp(scene: string, locale: Locale) {
  const ko = locale === "ko";
  const battle = scene === "code-battle";
  const dex = scene === "codigdex";
  const result = scene === "capture-quiz";
  return {
    title: ko ? "조작 도움말" : "How to play",
    context: battle
      ? (ko ? "전투 · 문제 풀기" : "Battle · answer questions")
      : dex ? (ko ? "도감 · 카드 살펴보기" : "Codigdex · explore cards")
      : result ? (ko ? "포획 결과" : "Capture result")
      : (ko ? "학습과 탐험" : "Learning and exploration"),
    controls: battle
      ? (ko ? "문제를 읽고 답을 선택하거나 입력한 뒤 제출하세요. 피드백을 확인하고 다음 문제로 이동합니다. 입력 중에는 한글 조합을 마친 뒤 제출하세요."
        : "Read the question, choose or type an answer, then submit. Read the feedback before continuing. Finish composing text before submitting.")
      : dex ? (ko ? "Tab / Shift+Tab으로 보이는 카드와 버튼을 선택하고 Enter / Space로 엽니다. ▲ / ▼로 목록을 넘깁니다. 상세를 닫으면 열었던 카드로 돌아갑니다."
        : "Use Tab / Shift+Tab to reach visible cards and buttons, then Enter / Space to open. Use ▲ / ▼ to scroll. Closing a detail returns focus to its card.")
      : result ? (ko ? "Tab으로 다음 행동을 선택하고 Enter / Space로 실행하세요. 결과를 여러 번 눌러도 보상이 중복 지급되지 않습니다."
        : "Use Tab to choose an action and Enter / Space to activate it. Repeated result actions do not award duplicate rewards.")
      : (ko ? "Enter / Space로 시작하고 방향키 / WASD로 이동하세요. 지도에서 학습 지점을 선택합니다. 화면의 버튼은 마우스나 터치로도 사용할 수 있습니다."
        : "Start with Enter / Space and move with arrows / WASD. Choose a learning point on the map. Screen buttons also support mouse and touch."),
    rules: ko
      ? "학습 후 문제를 풀어 기본 정답률 60%를 넘기면 포획할 수 있습니다. 필수 설계 판단 문항은 별도로 통과해야 합니다. 힌트는 공격 위력을 낮추지만 필요한 정답 수는 바꾸지 않습니다. 오답 복습은 포획·승급·보상을 변경하지 않습니다."
      : "Reach the basic 60% correct-answer threshold to capture a monster. Required design checks must also pass. Hints lower attack strength, not the correct-answer target. Mistake practice does not change captures, promotions or rewards.",
    save: ko
      ? "진행은 이 브라우저에 저장됩니다. 계정 메뉴에서 파일 백업·복원을 사용하세요. 다른 기기에 자동으로 옮겨지지 않으며 브라우저 데이터를 삭제하면 기록을 잃을 수 있습니다. 진행 중 전투의 문항·입력은 새로고침 후 이어지지 않습니다. 한 탭에서만 플레이하세요."
      : "Progress stays in this browser. Use file backup / restore in the account menu. Progress does not automatically move to another device and clearing browser data can remove it. Questions and typed answers in an unfinished battle do not resume after a reload. Play in one tab at a time.",
  };
}
