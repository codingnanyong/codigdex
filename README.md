<!-- markdownlint-disable MD033 MD041 -->
<p align="center">
  <img src="packages/game-assets/files/icons/codigdex-main-icon.png" width="120" alt="Codigdex 게임 아이콘">
</p>

<h1 align="center">Codigdex</h1>

<p align="center">버그 몬스터를 물리치고, 나만의 코딩 도감을 완성하는 픽셀 아트 교육 게임</p>
<p align="center"><b>한국어</b> · <a href="README.en.md">English</a></p>
<!-- markdownlint-enable MD033 MD041 -->

[![CI](https://github.com/codingnanyong/codigdex/actions/workflows/ci.yml/badge.svg)](https://github.com/codingnanyong/codigdex/actions/workflows/ci.yml)
[![PR policy](https://github.com/codingnanyong/codigdex/actions/workflows/pr-policy.yml/badge.svg)](https://github.com/codingnanyong/codigdex/actions/workflows/pr-policy.yml)
[![Claude Code Review](https://github.com/codingnanyong/codigdex/actions/workflows/claude-review.yml/badge.svg)](https://github.com/codingnanyong/codigdex/actions/workflows/claude-review.yml)
[![Live demo](https://img.shields.io/badge/demo-codigdex.vercel.app-black?logo=vercel&logoColor=white)](https://codigdex.vercel.app)
[![License](https://img.shields.io/github/license/codingnanyong/codigdex)](LICENSE)

## Codigdex란?

서버 구름 위 픽셀 마을 **코드빌(Codeville)** 에는 코드 속 개념이 버그 몬스터가 되어 돌아다닙니다. 막 첫 모험을 떠난 주니어 개발자가 되어 몬스터와 맞서고, 그 개념을 정말 이해했는지 증명해 나만의 도감 **Codigdex**를 채워 보세요.

읽고 넘어가는 공부 대신, 한 마리씩 잡아서 모으는 코딩 공부입니다.

![필드 가이드를 든 주니어 개발자와 버그 몬스터 지역](packages/game-assets/files/wallpapers/codigdex-field-guide-wallpaper-v3.png)

## 이렇게 플레이해요

1. **의뢰 받기** — 안내 NPC가 지역에 나타난 버그 몬스터를 알려 줍니다.
2. **문제 배틀** — 몬스터가 내는 코딩 문제를 풀어 공격합니다. 문제를 맞힐수록 몬스터가 약해져요.
3. **도감 등록** — 60% 이상 맞히면 몬스터를 포획해 도감에 카드로 남깁니다. 실패해도 잃는 건 없고, 다시 도전하면 그 단계의 문제 풀에서 다시 뽑습니다.
4. **다음 지역으로** — 한 단계를 잡으면 더 강한 몬스터가, 챕터를 끝내면 새 지역이 열립니다.

## 모험의 흐름

```text
튜토리얼 · 반복문의 숲
  → CH.01 Git · 기록의 들판
  → CH.02 Linux · 셸 동굴
  → 1차 전직: 웹 프론트엔드 · 백엔드 · DevOps · 데이터 엔지니어 · 데이터 분석가
  → 2차 전직: 두 직업을 잇는 하이브리드 직업
  → 구역 실습 + 최종 설계 프로젝트 → 3차 마스터 직업
```

모든 개발자가 알아야 할 Git과 Linux를 먼저 익힌 뒤, 원하는 직업을 골라 그 직업만의 지도를 탐험합니다. 직업마다 길을 안내하는 선배 NPC가 있고, 풀스택 엔지니어나 ML Developer 같은 상위 직업은 `???`로 가려진 채 여러분이 두 직업의 길을 모두 걸어오기를 기다립니다.

![주니어부터 3차 전직까지의 플레이어 캐릭터와 가이드 NPC](packages/game-assets/files/characters/career-path/career-character-guide-v2.png)

## 모으는 재미

- **몬스터 도감** — 반복문 버그부터 깃새싹, 커널 수호자, 오픈소스 도구 카드까지 모두 451종입니다. Git, Linux와 직업 전문 챕터에는 Lv.1에서 Lv.5로 진화하는 몬스터가 있습니다. 아직 포획하지 못한 몬스터는 `???`로 남아 있어요.
- **직업 도감** — 주니어 개발자부터 3차 마스터 직업까지 16종의 직업 심볼을 모읍니다. 최초 전직과 MASTER 시각을 기록하며, 3차는 2차 MASTER·구역 실습·최종 설계 프로젝트 완료가 필요합니다.

![주니어부터 3차 전직까지의 직업 심볼](packages/game-assets/files/career-emblems/career-emblem-archive-v1.png)

## 지금 플레이할 수 있는 것

- 튜토리얼, Git, Linux 공통 챕터의 몬스터 11종 수집
- 5개 1차 직업 전직과 직업별 전문 챕터(HTML/CSS, Docker, SQL 등) 배틀
- 5개 2차 직업의 지도·지역 25개·진화형 125종. 진화 단계마다 자기만의 한국어·영어 문제 풀이 있어 2차 범위만 1,243개입니다. Release Harbor 계열의 8·8·8·9·10 사다리(43개)를 빼면 단계마다 10개입니다.
- 2차 탐험: 직업별 지도 5개·지역 25개·진화형 125종. 초기 네 형태 포획이 구역 실습을 함께 저장합니다. 예제 25개와 3차 최종 프로젝트 5개, 수호자 25종·필수 설계 문항 75개도 제공합니다.
- 직무 돌발 의뢰: 오픈소스 도구 38개의 진화형 190종. 진화 단계마다 한국어·영어 문제 10개씩, 오픈소스 범위만 1,900개입니다. 기존 모습과 포획 ID는 최종형으로 보존하며, 다시 만날 때 다음 미포획 형태를 수집합니다.
- 오픈소스 노트: 돌발 의뢰에서 발견한 도구를 복습합니다. 오픈소스 탐험에 따로 들어가는 입구는 없습니다
- 몬스터 도감 451종과 직업 도감 16종
- 전체 문제 풀은 토픽 91개·단계 451개·한국어·영어 문제 4,688개입니다(2026-12-18 측정). 공통 챕터 3개(단계 11개)를 빼면 직업·오픈소스 범위는 토픽 88개·단계 440개입니다. 측정 방법과 근거는 [사이클 15 종료 보고서](docs/kor/SPRINT_15_CLOSEOUT_2026-12-19.md)에 있습니다.
- 설정에서 한국어·영어 전환

진행 상황은 웹에서는 브라우저에, 모바일 앱에서는 기기에 자동 저장됩니다. 돌발 의뢰와 발견 기록은 브라우저·기기마다 따로 남고, 포획한 카드는 일반 세이브에 함께 저장됩니다.

구역 실습·3차 확장을 포함한 위 내용은 웹에 배포되어 있습니다. 모바일 앱은 별도로 출시·검수하며, 아직 배포하지 않았습니다.

👉 **[codigdex.vercel.app](https://codigdex.vercel.app)에서 바로 플레이하기** · [게임 소개 보기](https://codigdex.vercel.app/about?lang=ko)

## 웹 버전의 편의 기능

회원가입 없이 브라우저에서 바로 시작할 수 있습니다.

- **도움말** — 게임 메뉴의 **조작 도움말**에서 지금 화면의 조작법과 포획·저장 규칙을 확인합니다.
- **안전한 전투 이탈** — 전투 중 **홈으로**를 누르면 먼저 확인합니다. **계속 풀기**를 고르면 풀던 문제와 입력한 답이 그대로 남습니다. 전투를 끝내면 그 전투의 진행은 사라지지만, 이미 저장된 포획 기록은 유지됩니다.
- **키보드 조작** — 도감과 직업 카드, 학습 지도, 직업 선택, 설정, 포획 결과를 Tab, Enter / Space, Esc로 조작할 수 있습니다.
- **백업과 복원** — 계정 메뉴의 **게임 기록 백업·복원**에서 진행을 파일로 보관하고 되돌립니다. 브라우저 데이터를 지우면 기록을 잃을 수 있으니 가끔 백업해 두세요.
- **저장 보호** — 손상되었거나 읽을 수 없는 저장 기록을 자동으로 덮어쓰지 않고, 원본을 내려받거나 복구할 방법을 안내합니다.
- **한 탭에서만 플레이** — 기록이 엇갈리지 않도록 한 번에 한 탭만 저장합니다. 다른 탭에서 이어 하려면 먼저 열린 게임 탭을 닫고 최신 기록을 불러오세요.
- **시작 복구** — 게임을 불러오지 못하면 빈 화면 대신 다시 시도와 새로고침을 안내합니다.

진행 중인 전투는 새로고침하면 이어지지 않습니다. 자세한 사용법과 한계는 [웹 학습·QA 가이드](docs/kor/WEB_LEARNING.md)에 있습니다.

## 플랫폼과 검증 현황

### 웹

현재 웹 릴리스는 2026-12-19(KST)에 `main`으로 병합한 `b6bc3b2`입니다. Vercel 배포가 성공했고, 자동 운영 스모크도 성공했으며, 운영 사이트에서 선별한 인수 테스트 12건이 모두 통과했습니다. 선별한 브라우저 인수(한국어·영어 × Chromium·Firefox)는 98건 통과입니다. 이는 전체 브라우저 매트릭스가 아니라 선별 실행입니다. 2026-12-16 `cc1ba18` 릴리스에서 실행한 164/164 인수 기록은 그 리비전의 과거 기록으로 남습니다. 실제 휴대폰의 iOS Safari와 Android Chrome은 아직 검수하지 않았습니다. 휴대폰에서는 가로 화면을 권장합니다. 근거와 링크는 [웹 가이드의 릴리스 기준선](docs/kor/WEB_LEARNING.md#릴리스-기준선)과 [사이클 15 종료 보고서](docs/kor/SPRINT_15_CLOSEOUT_2026-12-19.md)에 있습니다.

### 모바일 앱

모바일 앱은 스토어나 EAS로 배포하지 않았으므로, 지금은 웹으로 플레이하거나 앱을 직접 빌드해야 합니다. 시뮬레이터 검수는 커밋 `ddc1e73`의 첫 실행과 iOS 재검수를 거쳐 2026-10-29에 마쳤습니다.

| 플랫폼 | 기기 | 전체 네이티브 시나리오 실행 결과 |
| --- | --- | --- |
| Android | Pixel 8 · API 36 | 28/28 통과 |
| iOS | iPhone 18 Pro · iOS 27.0 | 첫 실행 27/28 통과, 실패한 Analytics 전직 경로는 버튼을 화면 가운데로 옮겨 탭하는 재검수에서 경로 전체 통과 |

자동 시나리오 28종과 수동 시작 상태 17종은 당시 10월 인수 기준입니다. 현행 소스는 자동 35종·수동 23종이며, 추가분은 기기 인수가 필요합니다. 자세한 내용은 [검수 기록](qa/home/native-simulator-acceptance.json)과 [인수인계 보고](qa/home/native-simulator-acceptance-handoff.txt)에 있습니다.

사이클 15에서는 iOS 시뮬레이터로 선별 시나리오 15종(앞선 9종 + 집중 6종)을 통과시켰습니다. 전체 네이티브 스위트 재실행도, 실기기 인수도 아닙니다. Android와 iOS 번들은 각각 오프라인 토픽 84개를 포함합니다.

아직 끝나지 않은 일:

- 실제 휴대폰 웹 브라우저(iOS Safari·Android Chrome) 검수
- 실제 기기에서의 IME·접근성 신규 검수
- 실제 DB·OAuth·클라우드 세이브 왕복 검수
- COD-258(로컬 세이브 귀속·병합), COD-259(온라인/오프라인 동기화): 환경 설계 이후로 연기
- 새 구역 실습·3차 프로젝트의 시뮬레이터·기기 인수(생성된 네이티브 시나리오 35개, 수동 시작점 23개)

## 로컬에서 실행하기

웹은 Next.js, Phaser, TypeScript로, 모바일 앱은 Expo와 React Native로 만들었습니다.

```bash
npm install
npm run dev --workspace @codigdex/web
```

브라우저에서 [http://localhost:3001](http://localhost:3001)을 엽니다. 테스트는 `npm run test`로 실행합니다.

모바일 앱은 Android 에뮬레이터를 준비한 뒤 `npm run mobile:qa:android`로, iOS 시뮬레이터(macOS와 Xcode 필요)를 준비한 뒤 `npm run mobile:qa:ios`로 실행합니다.

## 에이전트 작업 공간

이 저장소는 Claude와 Codex 두 에이전트가 함께 작업하고, 두 에이전트는 하나의 설정 트리를 공유합니다. 저장소 루트의 여덟 폴더가 에이전트 설정의 **유일한** 원본입니다.

| 폴더 | 내용 |
| --- | --- |
| `agents/` | 서브에이전트 정의 |
| `commands/` | 슬래시 커맨드 |
| `hooks/` | 훅 스크립트 |
| `output-styles/` | 출력 스타일 |
| `plugins/` | 플러그인 레지스트리 |
| `rules/` | 항상 적용되는 짧은 규칙 |
| `skills/` | 스킬 (폴더마다 `SKILL.md`) |
| `templates/` | 문서 템플릿 |

폴더 안의 모든 항목은 `shared-`(두 에이전트 공용), `claude-`(Claude 전용), `codex-`(Codex 전용) 중 하나로 시작합니다.

`npm run setup:agents`(`postinstall`에도 연결되어 있어 `npm install`만으로도 실행됩니다)는 `.claude/`, `.codex/`, `.agents/` 아래에 각 도구가 기대하는 위치에서 위 루트 폴더로 향하는 **디렉터리 링크**(POSIX는 심볼릭 링크, Windows는 junction)를 만듭니다. 이 링크 경로는 모두 git에서 무시되므로, 루트 폴더가 여전히 유일한 원본입니다. 링크 경로를 통해 파일을 고치거나 커밋하지 말고 루트 폴더를 수정하세요.

`.claude/settings.json`은 저장소가 추적하는 **유일한** Claude 전용 안전 설정입니다(권한 차단 목록, 보호 경로 훅과 상태줄 등록). `CLAUDE.md`는 `@AGENTS.md`를 가져오기만 하므로 규칙은 [AGENTS.md](AGENTS.md)에 적습니다.

설정을 바꾼 뒤에는 `npm run check:agents`로 링크·필수 파일·접두사·훅 동작을 검증하세요(CI도 같은 명령을 실행합니다). 작업을 넘길 때는 [templates/shared-handoff.md](templates/shared-handoff.md) 형식으로 인수인계 보고를 씁니다. 자세한 규칙은 [AGENTS.md](AGENTS.md)의 "Agent workspace layout"에 있습니다.

## 문서

- [웹 학습·QA 가이드](docs/kor/WEB_LEARNING.md) — 웹 기능 사용법, 저장 보호, 릴리스 검증 근거
- [게임 기획서](docs/kor/GAME_DESIGN.md) — 게임 규칙, 화면, 비주얼 가이드
- [직업 전직 Path 설계](docs/kor/CAREER_PATH_DESIGN.md) — 커리큘럼, 전직 조건, 저장 구조
- [Git 작업 흐름](docs/kor/GIT_WORKFLOW.md) — 브랜치 전략, PR·이슈 자동화
- [모노레포 아키텍처](docs/kor/MONOREPO_ARCHITECTURE.md) — web/mobile 앱과 공유 패키지 경계
- [계정 연동과 클라우드 세이브](docs/kor/ACCOUNT_LINKING_AND_CLOUD_SAVE.md) — Google·GitHub·Apple 로그인, Web/Mobile 저장 귀속·병합
- [기여 가이드](CONTRIBUTING.md) · [프로젝트 및 PR 정책](AGENTS.md)

## 기여

개인이 만들고 검토하는 프로젝트라 외부 Pull Request는 받지 않지만, 버그나 틀린 설명을 발견하면 Issue로 알려 주세요. 자세한 내용은 [기여 가이드](CONTRIBUTING.md)를 참고하세요.

## 라이선스

[MIT](LICENSE) © codingnanyong
