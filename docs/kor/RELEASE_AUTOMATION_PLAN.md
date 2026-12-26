# 릴리스 자동화 계획

**한국어** · [English](../eng/RELEASE_AUTOMATION_PLAN.md)

> **상태: 작업 브랜치에 구현됨, 아직 동작하지 않음 (2026-12-24).** 여기 적힌 자동화는 이제 `feat/release-automation-game-notes`에 코드로 존재하며, 로컬 모의 테스트와 로컬 운영 빌드로만 검증했습니다. `develop`과 `main`에는 없고, GitHub에 대해 실행된 적이 없으며, 이 작업에 대한 GitHub Actions CI 실행도 없고, 태그나 Release가 만들어진 적도, 워크플로를 수동 실행한 적도 없습니다. 운영 적용은 여전히 별도 승인이 필요합니다. 로컬 검사 일괄 실행과 독립 읽기 전용 검토는 끝났으며, 그 결과는 [`WORK_LOG_2026-12-24.md`](WORK_LOG_2026-12-24.md)에 기록했습니다. 기준선과 브랜치 전용 내용의 구분도 같은 문서에 있습니다.

## 목표

운영 배포가 성공하면 Git 태그와 GitHub Release가 **자동으로** 생성되어야 합니다. 일상적인 릴리스에서 태그 생성, Release 게시, 패키지 버전 올리기를 사람이 직접 하지 않아야 합니다. 실행 환경은 GitHub Actions입니다. 스킬이나 체크리스트만으로는 자동화로 보지 않습니다.

## 기준선 상태 (`develop`, `0a2daa5e`)

- `main`이 기본 브랜치이며, Vercel Git 배포가 켜진 유일한 브랜치입니다(`web/vercel.json`). `develop`은 통합 전용이고 스테이징 환경은 없습니다.
- 게시된 태그와 Release는 `v1.0.0`과 `v1.0.1`입니다. `develop`의 루트 `package.json`은 `1.0.1`입니다. 릴리스를 위해 패키지 버전을 사람이 올리지 않으며, 버전 기준은 태그입니다.
- `.github/workflows/web-smoke.yml`은 `deployment_status`와 `workflow_dispatch`에서 실행됩니다. 운영 배포일 때는 실행을 일으킨 해당 배포가 아니라, 가리키는 대상이 바뀌는 별칭 `https://codigdex.vercel.app`을 검사합니다.
- `.github/workflows/pr-policy.yml`에는 주석 처리된 릴리스 검증 예시만 있습니다.

구현 전에 공개 GitHub 배포 API에서 확인한 운영 배포 메타데이터:

| 필드 | 확인된 값 |
|---|---|
| 환경 | `Production` |
| 배포 및 상태 생성자 | `vercel[bot]` |
| `ref` | `main`이 **아니라** 전체 커밋 SHA이며 `sha`와 일치 |
| `performed_via_github_app` | 없거나 null이므로 `app.slug`에 의존할 수 없음 |
| `production_environment` | 환경이 `Production`인데도 `false`이므로 이 플래그는 신뢰하지 않음 |
| `environment_url` | 배포마다 고유하고 변하지 않음: `https://codigdex-<hash>-codingnanyongs-projects.vercel.app` |

## 흐름

```text
승인된 develop → main 병합
  → Vercel 운영 배포 성공
  → [읽기 전용] 배포와 상태를 검증하고, SHA가 main 이력에 있는지 확인
  → [읽기 전용] 해당 배포의 고유 URL을 스모크 테스트
  → [읽기 전용] 검증된 운영 대상을 작은 증명 아티팩트로 업로드
  → 별도의 기본 브랜치 워크플로가 그 스모크 실행의 성공 완료를 감지
  → [읽기 전용] 실행과 실제 배포를 다시 조회해 증명을 검증
  → [쓰기] 버전을 할당하고 배포된 SHA에 태그 생성
  → [쓰기] GitHub Release 게시
  → 게임 내 개발자 노트가 바로 그 Release를 읽음
```

스모크 워크플로는 쓰기 토큰을 전혀 갖지 않습니다. 게시는 보호된 기본 브랜치의 코드만 실행하는 두 번째 워크플로에서 이루어집니다.

Release에는 GitHub이 생성한 변경 내역, 배포된 SHA, 배포 URL, 검증 실행 URL을 담습니다. 플레이어가 게임에서 읽는 것도 같은 본문이므로, 게임 전용 사본을 따로 관리하지 않습니다.

다음 경우에는 **절대** 게시하지 않습니다: 배포 실패, 스모크 실패, 프리뷰 또는 기능 브랜치 배포, URL만 지정한 수동 검사, `develop` 병합. 이 경우들은 증명 아티팩트를 만들지 않으며, 검증된 증명이 없는 수신 워크플로 실행은 아무것도 쓰지 않고 멈춥니다.

## 요구 사항

**신뢰와 권한**

- 원본 배포와 상태를 직접 조회해 생성자, 환경, SHA, URL이 서로 맞는지 확인합니다. `ref`가 `main`이기를 기대하지 말고 `main`의 이력에 포함되는지 확인합니다.
- 스모크 워크플로에는 쓰기 권한이 어디에도 없습니다. `target`과 `smoke` 작업은 읽기 전용이며, `smoke`는 `contents: read`로 권한을 명시적으로 좁힙니다. `contents: write`는 별도 수신 워크플로의 게시 작업에만, 그것도 증명이 검증된 뒤에만 존재합니다.
- `GITHUB_TOKEN`을 우선 사용합니다. 필요성이 입증되지 않으면 기존 PAT 권한을 넓히거나 새 secret을 추가하지 않습니다.
- 쓰기 토큰이 있는 상태로 배포된 커밋의 코드를 실행하지 않습니다. 신뢰할 수 있는 워크플로 소스와 검증된 메타데이터만 사용합니다.
- 기존 프리뷰 신뢰 검사와 수동 스모크 실행은 유지하되, 둘 다 릴리스할 수 없게 합니다.

**멱등성과 순서**

- 같은 SHA의 성공 이벤트가 반복되어도 버전은 하나만 만듭니다.
- 태그만 만들고 중단된 실행은 재시도할 때 태그를 옮기지 않고 Release를 완성합니다.
- 기존 태그를 다른 SHA로 옮기지 않으며, 사람이 작성한 Release 내용이나 초안을 알림 없이 덮어쓰지 않습니다.
- 동시 배포, 그리고 오래되었거나 대체된 이벤트를 버전 할당 경쟁 없이 처리합니다.
- 이미 릴리스된 SHA로 롤백해도 기본적으로 새 버전을 만들지 않습니다.

## 구현된 결정 사항

| 항목 | 결정 |
|---|---|
| 버전 기준 | **기존 안정 태그.** `scripts/deploy/releases/versions.mjs`가 저장소의 `vMAJOR.MINOR.PATCH` 태그에서 버전을 할당하며, 프리릴리스와 형식 오류 태그는 무시합니다. `package.json` 버전 변경은 릴리스 과정에 포함되지 않습니다. |
| 기본 증가 방식 | **자동 patch 증가.** 최신 안정 태그에서 `nextPatch`로 올립니다. 안정 태그가 하나도 없을 때만 `v1.0.0`을 자동으로 만듭니다. |
| major/minor 선택 | **이 워크플로의 범위 밖.** 일상 경로는 patch 전용이며, 의도적인 메이저·마이너 버전은 이 자동화가 아니라 이후 검토될 정책이나 수동 태그로 정합니다. |
| 동시성 제어 | **게시 직렬화.** `publish` 작업은 `group: <repository>-production-release`에 `cancel-in-progress: false`, `queue: max`를 사용해 대기 중인 게시 실행이 버려지지 않게 합니다. 같은 SHA의 실행은 멱등이며, 대체되었거나 오래된 배포는 버전을 할당하지 않고 건너뜁니다. |
| 신뢰할 워크플로 소스 | **보호된 기본 브랜치, 그리고 별도 워크플로.** 스모크 워크플로의 `target` 작업이 `github.event.repository.default_branch`를 체크아웃해 전체 `source_sha`를 출력하고 `smoke`가 그 SHA를 체크아웃합니다. 배포 브랜치는 쓰지 않습니다. 게시는 아예 이 워크플로에 없습니다. `publish-release.yml`은 GitHub이 항상 기본 브랜치에서 실행하는 `workflow_run` 수신 워크플로이며, 두 작업 모두 고정된 `github.sha`를 체크아웃합니다. |
| 스모크 → 게시 인계 | **증명 아티팩트, 그리고 처음부터 다시 검증.** 성공한 운영 스모크가 작은 `verified-production-target` JSON(실행 ID, SHA, URL, 배포·상태 id)을 업로드합니다. 수신 워크플로는 그 내용을 그대로 믿지 않습니다. 실제 Actions 워크플로와 실행을 다시 조회하고, **내려받기 전에** 그 실행의 `head_sha`가 `main` 이력에 속하는지 증명하며, 크기가 제한된 해당 아티팩트 하나를 id로 정확히 가져온 뒤, 모든 필드를 실제 배포 API와 다시 대조합니다. |

이전 프로토타입은 루트 `package.json` 버전을 사람이 올려야 했습니다. 자동화 요구 사항이 이 조건을 대체했으며, 구현된 흐름은 패키지 버전을 건드리지 않습니다.

## 구현 위치

| 경로 | 역할 |
|---|---|
| `scripts/deploy/releases/deployment.mjs` | 읽기 전용 검증: 저장소 신원, `vercel[bot]` 생성자, `Production` 환경, `ref`와 일치하는 40자리 16진수 `sha`, 이벤트·API id 일치, 변하지 않는 `codigdex-<hash>-codingnanyongs-projects.vercel.app` URL, `compareCommits`를 통한 `main` 이력 확인, 대체된 배포를 걸러내는 재조회. 수동·동일 저장소 프리뷰 스모크 대상도 여기서 정하며, 두 경로 모두 게시할 수 없습니다. |
| `scripts/deploy/releases/versions.mjs` | 안정 버전 파싱·정렬과 patch 할당. |
| `scripts/deploy/releases/publish.mjs` | 유일한 쓰기 지점: 메타데이터가 동일한 성공 스모크를 요구하고, 같은 SHA의 기존 Release를 재사용하며, 태그만 만들어진 부분 실패를 ref를 옮기지 않고 이어서 완성하고, `createRef`로 태그를 예약하며, 사람이 만든 태그를 채택하거나 초안·프리릴리스를 덮어쓰지 않고, 롤백과 대체된 이력을 건너뜁니다. |
| `scripts/deploy/releases/notes.mjs` | 하나뿐인 이중 언어 Release 본문 작성: GitHub 생성 변경 내역에 버전, 커밋, 검증한 배포 링크, 스모크 실행 링크를 덧붙입니다. |
| `scripts/deploy/releases/smoke-proof.mjs` | 두 워크플로 사이의 신뢰 경계. `inspectSmokeRun()`이 실제 `web-smoke.yml` 워크플로와 실행을 다시 조회해 워크플로 id, `.github/workflows/web-smoke.yml` 경로, `deployment_status` 이벤트, 완료·성공 결론, 40자리 16진수 `head_sha`, 저장소와 head 저장소가 모두 `codingnanyong/codigdex`인지 확인합니다. 그런 다음 아티팩트를 건드리기 *전에* `main` 이력을 확인하고, 만료되지 않고 비어 있지 않으며 64KB 이하인 `verified-production-target` 하나만 받아들입니다. `verifySmokeProof()`는 그 검사를 다시 수행해 증명의 `kind`, `runId`, `sha`를 실제 실행에 묶은 뒤 `deployment.mjs`로 배포를 재검증합니다. `publishAfterSmoke()`는 한 번 더 재검증한 뒤에야 기존 게시 로직을 호출합니다. |
| `.github/workflows/web-smoke.yml` | 처음부터 끝까지 읽기 전용: `target`(신뢰할 수 있는 기본 브랜치 체크아웃) → `smoke`(고정된 고유 URL, `contents: read` 명시) → 성공 시 운영 대상 JSON을 증명 아티팩트로 업로드. 게시 작업은 없습니다. |
| `.github/workflows/publish-release.yml` | **Web deployment smoke**를 듣는 별도 `workflow_run` 수신 워크플로. `completed` 유형이며 성공한 `deployment_status` 실행만 통과시킵니다. `proof`는 읽기 전용 검증 작업이고, 아티팩트 파일은 파싱 전에 심볼릭 링크가 아닌 16KB 이하의 일반 JSON 파일인지 확인합니다. `publish`는 `proof`가 적격이라고 판단할 때만 실행되며, `contents: write`를 가진 유일한 작업이고, 고정된 `github.sha`를 체크아웃하며, `run:` 단계가 없고, `group: <repository>-production-release`로 직렬화됩니다. |
| `web/lib/development-notes/readReleaseNotes.ts` | 게시된 안정 Release를 토큰 없이 공개 API에서 읽습니다. 요청 타임아웃은 2초, 서버 캐시는 300초이며, 초안·프리릴리스 여부, 태그 형식, 본문 크기, 날짜, 정식 `html_url`을 검증합니다. |
| `web/lib/development-notes/readNotes.ts` | Release 노트와 정리된 마크다운 보관본을 합치며, 보관본은 대체 수단으로 남습니다. |

게임 쪽 렌더링은 같은 Release 본문을 쓰고 HTML은 건너뛰며 원본 Release로 링크합니다. 이 연동이 배포된 뒤에는 이후 Release 게시가 재배포 없이 게임에 반영됩니다.

## 테스트

모의(mock)만 사용하며, 실제 태그나 Release를 만들지 않습니다.

- `scripts/deploy/releases/release.test.mjs`와 `workflow.test.mjs` — Node 테스트 18개. 버전 규칙, `production_environment`가 false인 검증된 운영 배포 경로, 수동·프리뷰 실행이 게시하지 않음, 신뢰할 수 없는 메타데이터와 가변 URL, API 응답 순서와 무관하게 더 새로운 상태로 대체된 성공, 스모크 실패와 메타데이터 불일치, 대체된 배포와 롤백, 태그만 만들어진 경우의 재개, 사람이 만든 Release와 초안, 예약 충돌, 기본 브랜치 후속 실행이 증명을 실제 스모크 SHA에 묶는 것, 위조된 증명과 프리뷰 SHA가 거부되는 것(프리뷰는 아티팩트를 내려받기 전에), 증명이 없는 실행이 아무것도 쓰지 않고 건너뛰는 것, 작업 권한과 체크아웃 연결을 다룹니다. `ci.yml`에 `node --test scripts/deploy/releases/*.test.mjs`로 연결했습니다.
- `web/test/sync/releaseNotes.test.ts`와 `web/test/sync/developmentNotes.test.ts` — Release 파싱과 거부 규칙, 렌더링, 그리고 Release 공급이 불가능할 때의 보관본 대체 동작.

## 남은 단계

1. 독립 검토가 제기한 설정 확인 두 가지는 모두 **해결되었고**, 병합을 막는 사항은 없습니다. 저장소 API가 `default_branch: main`을 보고하여 `smoke-proof.mjs`와 `deployment.mjs`가 상수로 둔 값과 일치하고, 현행 공식 [Actions 동시성 문서](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)가 `queue: max`를 명시합니다(대기 실행 최대 100개, `cancel-in-progress: false`와 함께).
2. 일반 Linear/GitHub 흐름으로 PR을 연 뒤, 검토를 거쳐 `develop`에 통합합니다. 브랜치는 로컬에 있고 푸시되지 않았으므로, 아직 이 작업의 GitHub Actions 실행은 전혀 없습니다.
3. 운영 적용은 **별도 승인**을 받습니다. `main`에 병합하면 배포가 실행되고, 그때 자동화가 처음으로 실제 태그와 Release를 게시하게 됩니다. 현재 안정 태그 기준으로 `nextPatch`를 로컬에서 시험 계산하면 `v1.0.2`가 나오며, 태그를 만들지는 않았습니다.

## 범위 밖

Linear 이슈는 `develop` 병합 시 Done이 됩니다. Notion 스프린트 진행률과 상태는 그 병합 시점과 15분마다 동기화됩니다. 둘 다 `main` 배포를 기록하지 않으며, 동기화가 Notion 본문을 다시 쓰지도 않습니다. 이 계획은 Linear나 Notion에 배포 추적을 추가하지 않습니다.

## 핸드오프

- Owner: Claude (문서 전용)
- Reviewer: Codex (읽기 전용)
- 범위: `feat/release-automation-game-notes`의 구현에 맞춰 이 계획서를 갱신. 코드, 워크플로, 패키지, 설정 변경 없음
- 변경 파일: `docs/eng`와 `docs/kor` 각각의 `RELEASE_AUTOMATION_PLAN.md`, `WORK_LOG_2026-12-24.md`, 그리고 `GIT_WORKFLOW.md`의 링크
- 생성된 에셋: 없음
- Claude 문서 검토: 위에 경로로 인용한 작업 트리 파일과 이 계획서를 대조함. Claude는 자체 자동 검사를 실행하지 않았고, 소유자의 로컬 로그만 인용함
- 통합 상태: `develop`의 `0a2daa5e`를 기반으로 한 로컬 기능 브랜치. 푸시되지 않았고 `develop`·`main`에 통합되지 않았으며 GitHub Actions CI 실행도 없음
- 독립 검토: 읽기 전용으로 완료. 신뢰·아티팩트·경쟁 조건에서 차단 사항 없음. 제기된 설정 항목 두 가지는 검증을 마쳐 남은 차단 사항이 없음
- 남은 작업: 통합, 그리고 별도 승인이 필요한 운영 적용
