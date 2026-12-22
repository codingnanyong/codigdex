# Git 브랜치 전략

**한국어** · [English](../eng/GIT_WORKFLOW.md)

<!-- 이 문서는 repo-template 표준 정책입니다. 프로젝트 고유의 예외(예: 바이너리
파일 커밋 규칙, 릴리스 태깅 규칙)가 있다면 이 문서에 이어서 추가하세요. -->

## 브랜치 흐름

```text
feat/<slug> ── push ──> Linear 이슈 + GitHub 미러 이슈
                              │ 자동 Draft PR
                              ▼
                           develop
                              │ PR
                              ▼
                            main
```

`develop`과 `main`에 대한 직접 push는 지양하고, 항상 Pull Request를 통해 반영합니다.

## 브랜치 이름

- 기본 형식: `feat/<slug>`
- 예시: `feat/add-login-page`
- 기존 Linear 이슈를 재사용할 때: `feat/cod-<linear-id>-<slug>`
- 하나의 브랜치는 하나의 작업 단위(=하나의 Linear 이슈)에 대응합니다.

## Pull Request 규칙

- `feat/*` → `develop`
  - 최초 push 시 자동화(`prepare-feature-pr.yml`)가 Linear/GitHub 이슈 쌍과 Draft PR을 생성합니다.
  - PR 제목에는 관련 Linear 이슈 번호가 포함됩니다(예: `COD-41`).
  - PR 본문에는 `Closes COD-41`과 GitHub 미러 이슈의 `Closes #번호`가 포함됩니다.
- `develop` → `main`
  - 검토가 끝난 변경을 모아서 반영합니다.
  - 릴리스 태깅/버전 관리가 필요한 프로젝트는 `pr-policy.yml`의 `validate-release` 예시를 참고해 활성화하세요.

## Linear 연동

- 각 이슈는 Linear `COD` 팀에 등록되고, GitHub에 미러 이슈로 연결됩니다.
- GitHub 브랜치/PR과 Linear 이슈는 서로 참조하여 추적성을 유지합니다.
- 자동화가 실패하면 Actions의 `Prepare feature PR`을 같은 브랜치로 다시 실행합니다. 이슈 생성은 저장소와 브랜치 조합을 기준으로 재사용됩니다.

## 새 저장소 자동화 설정 체크리스트

이 프로젝트를 템플릿으로 사용하는 새 저장소에서는 다음 항목을 한 번만 설정합니다.

1. `develop` 브랜치를 만들고 기본 PR 대상으로 사용합니다.
2. Claude GitHub App을 설치합니다.
3. Actions secrets에 `CLAUDE_CODE_OAUTH_TOKEN`(또는 `ANTHROPIC_API_KEY`), `SLACK_WEBHOOK_URL`, `LINEAR_API_KEY`, `GH_PAT`을 등록합니다.
4. `GH_PAT`은 해당 저장소의 Contents 읽기, Issues 쓰기, Pull requests 쓰기 권한을 가진 fine-grained PAT를 사용합니다.
5. Actions variables에 `LINEAR_PROJECT_SLUG`, `LINEAR_PROJECT_NAME`을 등록합니다.
6. `develop`과 `main`의 브랜치 보호 규칙에서 `validate-flow`, `review` 검사를 요구하도록 설정합니다.

설정 후에는 `feat/<slug>` push 시 Linear/GitHub 이슈 쌍과 Draft PR 생성, PR 정책 검사, 리뷰, merge 알림이 자동으로 실행됩니다.

## Linear → Notion 스프린트 진행률 동기화

`.github/workflows/sync-sprint-progress.yml`은 15분마다, 그리고 기능 PR이 `develop`에 병합된 직후 현재 Linear 사이클과 Codigdex 프로젝트가 겹치는 이슈를 집계해 Notion Sprint Tracker를 갱신합니다. 취소되지 않은 이슈 중 완료 이슈의 비율을 `Completion %`로 계산하고 `Status`, `Last Synced`, `Sync Status`도 함께 반영합니다.

저장소마다 한 번만 다음 항목을 설정합니다.

1. 읽기 및 콘텐츠 수정 권한을 가진 Notion 내부 통합을 만들고 Sprint Tracker 데이터 소스를 통합에 공유합니다.
2. 통합 토큰을 Actions secret `NOTION_API_KEY`로 등록합니다.
3. Actions variables에 `LINEAR_TEAM_KEY`, `LINEAR_WORKSPACE_SLUG`, `NOTION_SPRINT_DATA_SOURCE_ID`를 등록합니다. `LINEAR_PROJECT_NAME`과 `LINEAR_PROJECT_SLUG`는 기능 PR 자동화와 함께 사용합니다.
4. **Sync Linear sprint progress to Notion** 워크플로를 한 번 수동 실행해 연결을 확인합니다. `NOTION_API_KEY`가 없으면 원격 갱신만 안전하게 건너뛰고 계산 테스트는 계속 실행합니다.

Sprint Tracker의 각 행에는 Linear 사이클 URL을 `Linear Cycle`, 프로젝트 URL을 `Linear Project` 속성에 입력해야 합니다. 두 URL의 조합으로 같은 팀 사이클을 사용하는 여러 프로젝트를 구분합니다.

## 주간 스프린트 리포트

`.github/workflows/weekly-sprint-report.yml`은 Notion **Weekly Sprint Reports** 페이지 아래에 ISO 주차마다 리포트를 하나씩 작성합니다. Codigdex 외의 프로젝트를 포함해 Sprint Tracker에서 `In Progress`이거나 이번 주에 끝나는 모든 행이 대상입니다. 건수·이슈 목록·위험은 스크립트가 계산하고, Claude는 총평, 다음 주 초점의 이유, 회고 초안만 씁니다.

리포트 기준 시각은 일요일 18:00(KST)입니다. GitHub 예약 실행은 몇 시간씩 늦거나 누락되는 일이 잦아 10:07·12:07·14:07·16:07·18:00·19:37·21:17·22:47에 예약합니다. 18:00 전에 시작했거나 Agent & Skill Registry 행에 18:00 이후의 정상 실행이 이미 있으면 바로 종료합니다. 자정을 넘겨 시작된 시도도 월요일 정오 전까지는 지난주 리포트를 씁니다. 이때는 Linear가 미완료 이슈를 다음 사이클로 이미 옮긴 뒤이므로 저장된 완료율을 사용합니다. Linear나 Claude를 쓸 수 없으면 확인된 내용만 게시하고 행을 `경고`로 남기며, 다음 시도에서 리포트를 교체합니다. 따라서 실패가 계속되면 같은 페이지를 한 주에 여러 번 다시 쓰며, 이는 의도한 동작입니다.

위의 동기화 설정에 더해 다음 항목을 설정합니다.

1. Notion 통합에 **Weekly Sprint Reports**와 **Agent & Skill Registry**를 공유하고 콘텐츠 입력 권한을 추가합니다.
2. Actions variables에 `NOTION_SPRINT_REPORTS_PAGE_ID`와 `NOTION_SPRINT_REPORT_REGISTRY_PAGE_ID`(이 리포트의 Registry 행)를 등록합니다.
3. `CLAUDE_CODE_OAUTH_TOKEN`을 유지합니다. `LINEAR_API_KEY`는 Sprint Tracker에 있는 모든 프로젝트를 읽을 수 있어야 합니다.
4. 워크플로가 `main`에 반영되면 **Weekly sprint report**를 아무것도 쓰지 않는 `preview`로 먼저 수동 실행한 뒤 `publish`로 실행합니다.

이 저장소의 Actions 로그는 공개됩니다. 스크립트 출력은 건수와 상태 코드로 제한하고 스프린트 이름, 이슈 제목, API 응답을 출력하지 않습니다.

## GitKraken 에이전트 연동

이 저장소는 두 에이전트 모두에 GitKraken CLI를 등록합니다. 구성은 서로 독립적인 두 부분, 즉 읽기 전용 MCP 서버와 세션 활동 관찰 훅으로 나뉩니다. 한쪽이 동작한다고 다른 쪽이 동작하는 것은 아니므로 각각 따로 확인해야 합니다.

### MCP 서버

- `.mcp.json`(Claude Code)과 `.codex/config.toml`(Codex)이 모두 `hooks/shared-gitkraken.mjs mcp`를 실행하는 `gitkraken` stdio 서버를 등록합니다.
- 런처는 CLI를 `--readonly --no-telemetry`로 실행하므로 MCP 도구는 저장소·PR·이슈 상태를 읽기만 하고 쓰기는 하지 않습니다.
- 종료 시 런처는 `SIGINT`/`SIGTERM`을 CLI로 전달하고 2초 후 `SIGKILL`로 승격하므로, 응답하지 않는 자식 프로세스도 반드시 정리됩니다.
- 실행 파일 탐색 순서: `PATH`의 `gk` → (macOS 한정) VS Code 또는 Cursor에 포함된 GitLens CLI → GitKraken Desktop. `GK_EXECUTABLE`을 지정하면 탐색을 모두 무시하고 그 경로를 사용합니다. 찾지 못하면 GitKraken CLI를 설치하거나, CLI를 함께 제공하는 GitLens / GitKraken Desktop을 설치하세요.

### 세션 활동 훅

- `.claude/settings.json`과 `.codex/hooks.json`이 같은 런처를 세션 및 도구 생명주기 이벤트에서 `hook claude-code` / `hook codex`로 등록합니다.
- 관찰 훅은 4초 제한이 걸려 있고, stdout은 버려지며, 실패해도 작업을 막지 않습니다. 활동을 보고할 뿐이며 원격 권한 승인기가 아니므로 도구 호출을 승인하거나 거부할 수 없습니다.
- 프로젝트 훅은 자동으로 신뢰되지 **않습니다**. Codex용 훅을 설치한 뒤 Codex Settings → Hooks에서 확인하거나 Codex CLI에서 `/hooks`를 실행해 신뢰하고, 새 세션을 시작해야 적용됩니다. 신뢰 절차를 우회하지 말고, 등록되어 있다는 사실만으로 신뢰가 활성화되었다거나 GitLens/GitKraken UI에서 실제 동작을 확인했다고 간주하지 마세요.

### 확인 방법

- `npm run check:gitkraken`은 탐색된 실행 파일 경로를 출력합니다. 탐색만 확인하며 인증이나 실제 활동은 확인하지 않고, 로컬 설치가 필요하므로 개발자가 선택적으로 실행하는 검사이며 CI에서는 실행하지 **않습니다**.
- `npm run check:agents`는 CI에서 실행**됩니다**. `scripts/agents/check-agent-gitkraken.mjs`를 모의 환경으로 실행하므로 `gk`가 설치되지 않아도 통과하며, `scripts/agents/check-agent-setup.mjs`가 필수 파일과 등록 상태를 확인합니다.
- 전송 계층 자체는 런처를 직접 구동해 확인합니다. MCP `initialize` → `tools/list` → `git_status` `tools/call` 순서로 호출하면 stdio 전송만 검증되며, 활동 훅이 신뢰·실행 중인지는 알 수 없습니다.

### 요구 사항과 한계

- 등록 명령은 POSIX `sh`와 `git`을 사용합니다. macOS에서 확인했고, Linux는 `PATH`의 `gk` 또는 `GK_EXECUTABLE`이 필요하며, Windows는 검증되지 않았습니다.
- 세션 이벤트에는 프롬프트, 도구 인자, 로컬 경로가 포함될 수 있으며 같은 기기의 GitKraken 애플리케이션으로 전달됩니다. 모든 실행에 `--no-telemetry`를 전달합니다.

자세한 정책과 절차는 [AGENTS.md](../../AGENTS.md#pr--issue-policy)를 참고하세요.
