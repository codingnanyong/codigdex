# 모노레포 아키텍처

**한국어** · [English](../eng/MONOREPO_ARCHITECTURE.md)

Codigdex는 하나의 저장소 안에서 패키지마다 소유 범위를 나눠 관리합니다. 네트워크로
연결된 마이크로서비스가 아니라 모듈형 모놀리식 구조입니다. web과 mobile은 동일하게
결정적인 게임 규칙과 콘텐츠를 사용해야 하지만, 렌더링과 디바이스 연동 방식은 서로
다르기 때문입니다.

```text
codigdex/
├─ web/                       Next.js + Phaser 웹 애플리케이션
├─ mobile/                    Expo(SDK 57) + React Native 애플리케이션
└─ packages/
   ├─ game-account/           공유 계정 상태와 제공자 목록
   ├─ game-assets/            아트 원본 파일 + 생성된 에셋 키 매니페스트
   ├─ game-core/              규칙, 도메인 타입, 세이브 스키마/마이그레이션
   ├─ game-content/           몬스터, 챕터, 직업, 돌발 의뢰 규칙
   ├─ game-i18n/              번역된 UI 메시지 카탈로그
   └─ quiz-content/           필요할 때 불러오는 한·영 퀴즈 팩
```

## 의존성 방향

```text
web ────────┐
mobile ─────┼──> game-account ──> game-content, game-core
            ├──> quiz-content ──> game-content, game-core
            ├──> game-content ──> game-core
            ├──> game-i18n ─────> game-core
            ├───────────────────> game-core
            └───────────────────> game-assets
```

- `game-core`는 플랫폼 중립을 유지해야 하며, 다른 워크스페이스를 import할 수 없습니다.
- `game-content`는 `game-core`만 import할 수 있습니다.
- `game-i18n`은 `game-core`의 로케일 계약만 import할 수 있습니다.
- `quiz-content`는 `game-core`와 `game-content`만 import할 수 있습니다.
- `game-account`는 `game-core`와 `game-content`, 그리고 React만 import할 수 있습니다.
- `game-assets`는 다른 워크스페이스를 import할 수 없습니다.
- `game-content` 내부의 2차 직업 지형 데이터는 `domain/secondaryTerrain/` 아래
  직업별 파일(`platform-engineer`, `fullstack-engineer`, `ml-developer`,
  `mlops-engineer`, `analytics-engineer`)로 나뉘어 있습니다.
  `domain/secondaryTerrainGeometry.ts`가 이를 모아 공개 API를 그대로 유지하므로
  사용하는 쪽은 바뀌지 않습니다.

## 에셋

아트는 `packages/game-assets/files/`에 두고 **에셋 키**(해당 폴더 기준 상대 경로,
예: `monsters/ch01.git/sprout-lv1.png`)로 참조합니다. 공유 패키지는 에셋 키만
저장하고 `/assets/...` URL이나 번들러 import는 절대 저장하지 않으므로, 각 클라이언트가
에셋을 어떻게 제공할지 스스로 결정할 수 있습니다. `check:boundaries`는 공유 패키지에
들어온 URL 형태의 에셋 경로를 거부합니다.

- **web**은 `dev`와 `build` 전에 `web/scripts/assets/sync-assets.mjs`를 실행해 파일을
  git에서 무시되는 `web/public/assets/`로 복사하고, `web/lib/assets.ts`의
  `assetUrl()`로 키를 해석합니다.
- **mobile**은 Metro가 동적 `require()` 호출을 해석하지 못하므로
  `mobile/scripts/assets/generate-asset-map.mjs`를 실행합니다. 이 스크립트는
  `packages/game-assets/src/manifest.generated.ts`에서 키 목록을 읽어 네이티브
  게임이 그리는 아트만 추린 뒤 키마다 정적 `require()`를 만들고, 저장소에 커밋되는
  `mobile/src/assets.generated.ts`로 출력합니다. `mobile/src/assets.ts`의
  `mobileAssetSource()`가 그 맵으로 키를 해석합니다. 번들러를 띄우는 모바일
  스크립트(`start`, `android`, `ios`, `export:android`,
  `export:ios`)는 모두
  실행 전에 이 맵을 다시 생성하고, 모바일 `typecheck`는 생성기를 `--check`로
  돌려 커밋된 맵이 낡았으면 실패합니다.
- 아트를 추가·이름 변경·삭제한 뒤에는
  `npm run generate --workspace @codigdex/game-assets`를 실행합니다. 매니페스트가
  낡은 상태면 `typecheck`가 실패합니다.
- 렌더링, 내비게이션, 입력, 오디오, 분석, 영속성 어댑터는 앱이 담당합니다. 공유
  패키지는 Phaser, React, Next.js, Expo, `window`, `document`, 특정 디바이스 저장소
  API를 import해서는 안 됩니다.
- 새 패키지는 코드가 안정적인 공개 계약을 갖추고 소비자가 둘 이상일 때만 만듭니다.
  기능 전용 UI는 해당 앱 안에 둡니다.

## 퀴즈 콘텐츠 파이프라인

퀴즈 문항은 사람이 읽을 수 있는 TypeScript로 작성하고, 전달용 산출물은 생성해서
git에서 무시합니다. 검토하고 커밋하는 대상은 작성본뿐입니다.

- **작성 원본:** 토픽마다 디렉터리 하나로
  `packages/quiz-content/src/sources/progression/topics/<id>/index.ts`에 두고,
  `sources/progression/sourceRegistry.ts`의 `AUTHORED_TOPIC_LOADERS`에 등록합니다.
  현재 작성된 토픽은 84개이며, 오픈소스 도구 전체와 `master-*` 5개 경로 전부,
  1차·2차 계열 대부분을 포함합니다.
- **레지스트리 바깥의 유지보수 소스.** 측정된 토픽 계열 91개 중 7개는 생성된
  레지스트리에서 오지 않고, 각각 손으로 관리하는 원본이 따로 있습니다.

  | 계열 | 원본 |
  | --- | --- |
  | 튜토리얼·Git·Linux | `packs/tutorial.ts`, `packs/git.ts`, `packs/linux.ts`가 `sources/git/`·`sources/linux/`의 단계별 풀을 사용 |
  | React·Network(1차 직업) | `packs/career.ts`가 `sources/career/`를 사용 |
  | `platform-release-ferry`(Release Harbor) | `sources/progression/releaseHarbor.ts`. `loadProgressionLesson()`이 레벨마다 선택지를 회전시킵니다 |
  | `platform-signal-owl`(Signal Lighthouse) | `sources/progression/signalLighthouse/` |

  `loader.ts`는 진행 토픽이 있으면 그쪽으로, 없으면 챕터별 팩으로 보내고,
  `progression/index.ts`는 `TOPIC_LOADERS`에 닿기 전에 위 두 플랫폼 키를 따로
  처리합니다.
- **마스터 마일스톤은 작성본이며 대체 풀이 아닙니다.** `sources/master.ts`는
  마일스톤마다 필수 설계 판단 3문항(25개 마일스톤 전체로 75문항)을 유지하고,
  작성된 `master-*` 진행 레슨의 보조 문항 10개를 덧붙여 매니페스트의 마일스톤당
  13문항을 만듭니다.
- **생성되는 전달물:** `npm run generate:quizzes`
  (`scripts/content/generate-quiz-packs.mts`)가 `scripts/content/topic-validation.mts`로
  작성된 토픽을 모두 검증한 뒤, 압축된 페이로드와 로더 레지스트리를 생성합니다.

  | 산출물 | 사용처 |
  | --- | --- |
  | `sources/progression/packed/<id>.ts` | 번들러가 import하는 압축 문자열 |
  | `sources/progression/packed/<id>.quiz` | 네이티브 `require()` 대상 에셋 |
  | `sources/progression/registry.ts` | 기본 토픽 로더 |
  | `sources/progression/registry.native.ts` | Metro가 이 형제 파일을 선택해 압축 문자열이 Hermes에 포함되지 않게 하며, `nativeDelivery.ts`의 `configureNativeQuizDelivery()`에 위임합니다 |
  | `mobile/src/generated/quizAssets.ts` | `.quiz` 에셋마다 정적 `require()` |

  다섯 경로 모두 git에서 무시되므로, 새로 clone한 환경에는 생성 전까지 아무것도
  없습니다. `postinstall`·`pretest`·`pretypecheck`가 모두 `generate:quizzes`를
  실행하므로 `npm ci`, `npm test`, `npm run typecheck`는 먼저 재생성합니다.
  등록이 사라진 토픽의 packed 파일이 남아 있으면 생성기가 실패합니다.
- **최신 상태 게이트:** `npm run check:quizzes`는 같은 생성기를 `--check`로
  실행합니다. 아무것도 쓰지 않고, 작성된 토픽의 결과와 다른 첫 산출물에서
  실패합니다.
- **진행 감사:** `npm run qa:quiz`
  (`scripts/qa/quiz-progression-audit.mts` → `web/lib/learning/progressionAudit.ts`)는
  한·영 프롬프트 완전 중복, 메타데이터 커버리지, 어휘적 유사 후보를 JSON 리포트로
  출력합니다. 이는 선별 지표일 뿐 난이도나 학습 효과의 증거가 아닙니다.
- **의존성 감사:** `npm run check:dependencies`는
  `npm audit --audit-level=high`입니다.
- **CI에서**(`.github/workflows/ci.yml`)는 다음 묶음이 병렬로 실행됩니다. `checks`
  (감사, 타입, 린트, 단위 테스트, 웹 빌드), `mobile-bundles`, `e2e`(Playwright
  테스트를 5개로 분할), `feature-journeys`입니다. 필수 검사는 `test`이며, 모든 묶음이
  성공해야 통과하고 성공하지 못한 묶음의 이름을 표시합니다.
- **CI 아티팩트:** `checks`는 `qa:quiz` 출력을
  `qa-results/quiz-progression-audit.json`에 기록해 `quiz-progression-audit`로
  업로드합니다. 각 분할은 `e2e-results-<n>`(스크린샷과 재시도한 테스트의 Playwright
  trace)을, `feature-journeys`는 `feature-qa-results`를 업로드합니다. 모두
  `if: always()`입니다.

## 모바일 구현

`mobile/`은 워크스페이스 패키지를 직접 사용하는 Expo SDK 57 애플리케이션입니다
(React Native 0.86, React 19). 진입점은 `App.tsx`이며, 네이티브 게임
`NativeGame`을 렌더링합니다 — 순수 React Native 뷰와 공유 월페이퍼를 그리는
[React Native Skia](https://shopify.github.io/react-native-skia/) 캔버스로
만들어졌습니다. 자세한 내용은 `mobile/README.md`를 참고하세요.

- **내비게이션**은 `mobile/src/game/NativeGame.tsx`의 메모리 내 라우트 상태
  머신이며, 타입은 `mobile/src/game/navigation/navigation.ts`의 `MobileRoute`입니다.
  파일 기반 라우팅이 아닙니다. `NativeGame.tsx`는 `mobile/src/game/` 최상위의 라우터
  진입점으로 남고, 화면과 보조 모듈은 그 아래에 책임별로 묶여 있습니다 —
  `navigation/`(라우트 타입과 라우트 규칙만), `battle/`(배틀 흐름과 결과, 그리고
  내비게이션이 import하는 `BattleContext`·`BattleResult` 타입), `career/`,
  `world/`, `dex/`, `learning/`(네이티브 퀴즈 전달과 레슨 훅),
  `openSource/`(돌발 의뢰 조우와 노트), `home/`, `settings/`, 그리고 공통 스타일
  기본값을 담은 `shared/`입니다. 진행 조건은 모바일 쪽에서 다시 내보내지 않고
  `@codigdex/game-content/domain/gameProgress`에서 바로 가져옵니다. 별도 스타일
  모듈은 `shared/styles.ts`와 (도감 목록·몬스터 상세가 함께 쓰는)
  `dex/styles.ts` 둘뿐이며, 나머지 화면은 각 파일 안에 `StyleSheet.create`를
  비공개로 둡니다. 테스트는 검증 대상 코드 옆에 둡니다 — 기능 테스트는 각 폴더
  안에, 진행 통합 테스트는 `SaveProvider` 옆의
  `mobile/src/state/progression.test.ts`에 있습니다. QA 화면은
  `mobile/src/qa/`에 그대로 있습니다.
- **Phaser는 재사용하지 않습니다.** 모바일 화면은 순수 React Native
  컴포넌트이며, 이 워크스페이스에는 WebView도 Phaser 의존성도 없습니다.
  웹의 씬 클래스는 `web/`에 그대로 둡니다. 두 클라이언트가 동일하게 동작해야 하는
  로직은 씬을 이식하지 말고 `game-core`나 `game-content`에 둡니다.
- **사용 중인 공유 패키지:** 세이브 스키마·마이그레이션·로케일 계약·배틀 규칙은
  `game-core`, 챕터·직업·진행 조건·돌발 의뢰 세션·QA 시작 상태는 `game-content`,
  배틀 화면의 `loadQuizPack()`은 `quiz-content`, UI 메시지는 `game-i18n`, 계정 상태는
  `game-account`, 아트는 생성된 `require()` 맵을 통해 `game-assets`를 사용합니다.
- **영속성**은 `@react-native-async-storage/async-storage`를 `mobile/src/storage/`
  에서 공유 `SaveStorage` 계약에 연결한 구조입니다. `load()`는
  `codigdex:save:v3` → `:v2` → `:v1` 순서로 읽고, `game-core`의 `parseSave()`가
  v1·v2 데이터를 `StoredGameStateV3`로 마이그레이션하며, 마이그레이션된 결과는
  다시 v3 키에 기록됩니다. 손상된 값은 다음 키로 넘어갑니다. 저장소 읽기 실패는
  빈 세이브로 취급하지 않습니다. 앱이 재시도를 안내하고 로드가 끝날 때까지 로컬
  변경을 받지 않습니다. 쓰기는 v3 키에만 순서대로 이뤄지고, 쓰기에 실패하면 재시도
  안내가 표시됩니다.
- **돌발 의뢰 기록**은 세이브와 분리해 모험·기기별로
  `codigdex:source-events:v1:<첫 튜토리얼 포획 시각>`에 저장하며, 읽기 재시도와
  순차적·재시도 가능한 쓰기 방식도 세이브와 같습니다. 포획한 도구 카드는 일반
  세이브 v3 포획 기록입니다.
- **QA 데이터는 격리됩니다.** QA는 `__DEV__`와 `EXPO_PUBLIC_QA=1`이 모두 필요하므로
  릴리스 번들에서는 절대 켜지지 않습니다. 세이브와 의뢰 기록 모두 수동 QA는
  `qa-sprint04:`, 자동 QA는 `qa-home-e2e:` 키 네임스페이스를 사용합니다.
- **네이티브 프로젝트가 저장소에 커밋됩니다.** `android/`와 `ios/`는 커밋된 소스
  트리이며, 빌드 산출물·Pods·로컬 IDE 상태만 git에서 무시됩니다. `app.json`은
  `"orientation": "default"`를 사용하므로 두 플랫폼 모두 회전합니다. iOS는
  `EXExpoAppSceneDelegate`로 UIScene 라이프사이클을 사용하며,
  `mobile/scripts/checks/check-native.mjs`가 이 설정들을 정적으로 검사합니다.
- **서체**는 Galmuri14 픽셀 폰트입니다(`mobile/src/ui/theme.ts`).
  `mobile/src/ui/PixelFontGate.tsx`가 게임 렌더링 전에 `expo-font`로 불러옵니다.
- **릴리스 상태:** EAS, APK/IPA, 스토어 릴리스는 하지 않았습니다. 네이티브 시뮬레이터
  인수 결과는 `qa/home/native-simulator-acceptance.json`에 기록되어 있습니다
  ([네이티브 QA](#네이티브-qa) 참고).

## 명령어

저장소 루트에서 실행합니다.

```bash
npm ci
npm run check:boundaries
npm run typecheck
npm run lint
npm test
npm run build:web
```

`typecheck`와 `test`는 모바일을 포함한 모든 워크스페이스로 퍼집니다. 모바일만
확인하려면 다음을 실행합니다.

```bash
npm run typecheck --workspace @codigdex/mobile   # 에셋 맵 --check 후 tsc --noEmit
npm test --workspace @codigdex/mobile            # vitest run
npm run generate:assets --workspace @codigdex/mobile
npm run export:android --workspace @codigdex/mobile
npm run export:ios --workspace @codigdex/mobile
```

이 프로젝트는 네이티브 개발/빌드 워크플로(`expo run`,
`expo start --dev-client`)로 구성되어 있습니다. 먼저 네이티브 개발 빌드를
빌드·설치한 뒤 Metro를 띄웁니다.

```bash
npm run android --workspace @codigdex/mobile   # 빌드·설치 후 Android에서 실행
npm run ios --workspace @codigdex/mobile       # 빌드·설치 후 iOS에서 실행

npm run start --workspace @codigdex/mobile     # expo start --dev-client
```

`start`, `android`, `ios`는 모두 Expo를 띄우기 전에 에셋 맵을
다시 생성하므로, 아트가 바뀌어도 `generate:assets`를 따로 실행할 필요가
없습니다.

### 네이티브 QA

`npm ci` 후 기기를 부팅하고 QA 빌드를 시작합니다. Android는 Android 에뮬레이터,
iOS는 macOS의 Xcode 시뮬레이터가 필요합니다.

```bash
npm run mobile:qa:android
npm run mobile:qa:ios
npm run qa:home -- --platform android --feature all   # 자동 플로; Maestro CLI 2.11+ 필요
```

당시 10월 인수의 수동 QA 시작 상태는 17개, 네이티브 자동 시나리오는 28개였습니다.
현행 소스는 수동 23개·자동 35개이며 추가분은 시뮬레이터·기기 인수가 필요합니다.
커밋 `ddc1e73` 기준 인수 결과이며, 2026-10-29(KST)에 완료했습니다.

| 플랫폼 | 기기 | 첫 전체 실행 | 결과 |
| --- | --- | --- | --- |
| Android | Pixel_8 · API 36 | 28/28 통과 | 28개 시나리오 모두 인수 |
| iOS | iPhone 18 Pro · iOS 27.0 | 27/28 통과, 1개 실패 | Analytics 전직 경로가 버튼 중앙 탭으로 전체 재검증을 통과해 28개 모두 인수 |

재검증을 위해 게임 코드를 바꾸지는 않았습니다. 이 실행은 `7a332d2`의 진행 가드보다
먼저 이뤄졌습니다. 실기기 IME·접근성 인수, 실제 DB·OAuth·클라우드 왕복, EAS와 스토어
릴리스는 계속 보류 상태입니다. COD-258과 COD-259는 환경 설계 전까지 연기되었습니다.

`export:android`와 `export:ios`는 모바일의 번들러 단계 점검입니다. 둘 다 에셋 맵을
다시 생성한 뒤 한 플랫폼에 대해 `expo export`를 실행하며, 결과물은
`.tmp-expo-export/` 아래 각자의 디렉터리에 들어갑니다.

| 스크립트 | 실행되는 명령 | 산출물 |
| --- | --- | --- |
| `export:android` | `expo export --platform android --output-dir .tmp-expo-export/android` | `_expo/static/js/android/entry-*.hbc` |
| `export:ios` | `expo export --platform ios --output-dir .tmp-expo-export/ios` | `_expo/static/js/ios/entry-*.hbc` |

각 명령은 해당 플랫폼의 Metro 번들과 Hermes 바이트코드를 만들며, `typecheck`와
Vitest가 검사하지 못하는 문제 — 해석되지 않는 `require()`, Metro가 따라가지 못하는
공유 패키지 import, 한쪽 플랫폼만 타는 조건부 import — 를 잡아냅니다.
`expo export`는 JavaScript와 그것이 참조하는 에셋(압축된 `.quiz` 토픽 84개 포함)을
번들링하지만 APK·IPA는 만들지 않습니다. 네이티브 빌드를 하지 않으므로 둘 다
Android SDK 없이 실행되고 `export:ios`도 macOS 호스트나 Xcode, CocoaPods 설치가
필요 없습니다. 그만큼 통과가 보장하는 범위도 제한됩니다. 해당 플랫폼에서 JS·에셋
그래프가 해석되고 Hermes가 바이트코드를 받아들인다는 사실만 말해 줄 뿐, 네이티브 모듈 링크,
매니페스트·엔타이틀먼트·권한 설정, 앱 시작, 실제 화면에서의 레이아웃에 대해서는
아무것도 검증하지 않습니다. 따라서 네이티브 개발 빌드(`expo run:android`,
`expo run:ios`)나 에뮬레이터·시뮬레이터·실기기 확인을 **대체하지 않습니다**.

두 출력 디렉터리가 서로 분리되어 있어 실행 순서에 상관없이 서로의 번들을 덮어쓰지
않습니다. Expo CLI가 실행할 때마다 자신의 출력 디렉터리를 먼저 교체하므로 수동으로
미리 비울 필요는 없습니다. 실행이 끝나면 생성된 번들이 그대로 남지만,
`.tmp-expo-export/` 전체가 git에서 무시됩니다. `.github/workflows/ci.yml`은
별도의 `mobile-bundles` 잡에서 `npm run build:mobile`을 실행합니다.
이 명령은 `mobile/scripts/checks/check-native.mjs`, **두 export** 연속 실행,
`mobile/scripts/checks/check-bundle.mjs` 용량 예산 검사 순서로 진행되므로, iOS 실행은 Android 실행이 데워 둔 Metro 변환 캐시를
재사용합니다.

Vercel에서는 Root Directory를 `web`으로 설정합니다. 웹 애플리케이션이 그 디렉터리
바깥의 워크스페이스 패키지를 import하므로 **Include source files outside of the Root
Directory in the Build Step** 옵션을 켠 상태로 유지하세요. 웹 패키지의 `prebuild`
스크립트가 `@codigdex/game-assets`를 먼저 동기화하기 때문에 기본
`npm run build` 명령으로 충분합니다.

## 구역 실습과 최종 프로젝트

`promotionWorkshops.ts`에 한영 예제와 참고 자료 25개를 둡니다.
`secondaryExploration.ts`가 지도 5개와 지역별 진화 계열 25개를 정의합니다.
각 계열의 초기 네 형태 포획이 구역 실습 기록을 함께 저장하여 전체 100개를
완성합니다. 이제 2차 단계 125개는 각자 작성된 문제 풀을 사용합니다. 이 범위에서
한·영 문항은 1,243개이며, Release Harbor 계열의 8/8/8/9/10 사다리(43문항)를 빼면
단계마다 10문항입니다. 직전 단계의 풀을 통째로 재사용하는 단계는 없습니다.
`masterChapters.ts`는 5개 마일스톤짜리 최종 프로젝트 5개를 추가하고,
`quiz-content/sources/master.ts`는 마일스톤마다 필수 설계 판단 3문항(전체 75문항)을
유지한 뒤 작성된 `master-*` 레슨의 보조 문항 10개를 덧붙여 마일스톤당 13문항,
3차 범위 전체 325문항을 만듭니다. 공유 추첨·배틀 리듀서는 필수 설계 판단을 항상
포함하고 모두 맞혀야 통과시킵니다.

저장 v3에 선택적 `progress.projects`(`id`, `completedAt`)를 추가합니다. 구버전에
값이 없으면 초기 진화형 포획으로 중단된 저장을 복구하고, 해당 포획도 없으면
실습 미완료로 봅니다. 기존 포획은 유지합니다. 스키마·파서·생성·병합·Web
레지스트리 스냅샷·모바일 저장 큐가 알 수 없는 ID까지 보존합니다. `gameProgress.ts`가
입장 조건과 최종 프로젝트 완료를 판정하고, 명시적 확정으로 3차 직업을 장착합니다.
현재 소스는 몬스터 451종·수동 QA 시작점 23개·생성된 네이티브 흐름 35개입니다
(`qa/home/cases.json`).
앞선 10월 인수 기록은 구버전의 과거 결과입니다. 웹에서는 이 확장이 이미
릴리스되었습니다. 콘텐츠는 `6a257c5d`로 반영되었고 현재 릴리스는 `b6bc3b2`입니다.
네이티브에서는 사이클 15에 선별한 iOS 시뮬레이터 시나리오 15종이 통과했으며,
현행 전체 스위트·실기기 인수와 네이티브 스토어·EAS 배포는 별개로 남아 있습니다.

오픈소스 의뢰 기록은 수락 시 선택적 `stageId`를 고정합니다. 한 의뢰에서 진화형
하나를 포획하고 원래 직무로 돌아가며, 다음 만남에서 다음 미포획 형태를 제시합니다.
다섯 형태는 `monsters/open-source/<family>/<tool>/`에 두고 기존 최종형의 바이트는
유지합니다. 모바일 wallpaper 키는 640×360 파생 이미지로 연결하고 번들 검사는
실제 import 파일 크기를 측정합니다. `scripts/assets/art/generate-dex-art-archive.mts`가
451종 모음집과 현재 도감 자산의 해시 감사를 생성합니다.

`web-smoke.yml`은 운영 및 같은 저장소 PR의 Preview 배포 이벤트를 지원합니다.
배포 이벤트의 테스트와 스크립트는 기본 브랜치에서 가져옵니다. 보호된 Preview는
승인된 저장소 비밀값 `VERCEL_AUTOMATION_BYPASS_SECRET`과 Vercel 공식 자동화 헤더,
브라우저 쿠키로 접근합니다. 프로젝트의 정확한 origin만 허용하고 외부 리다이렉트를
차단하며 인증 실행의 trace를 끕니다. 유효한 자격 증명이 없으면 설정 안내와 함께
실패합니다. 실제 인증 Preview 검증은 남아 있습니다.
[Vercel 자동화 접근 문서](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation)를 참고하세요.
