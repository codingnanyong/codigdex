# 사이클 15 종료 보고서 (2026-12-19)

*관련 보고서: [English](../eng/SPRINT_15_CLOSEOUT_2026-12-19.md). 아래 실행들의 원본 QA 리포트는 `qa-results/` 아래의 git-ignore 대상 로컬 결과물이라 커밋되지 않고 저장소에서 내려받을 수도 없습니다. 인용할 때는 아래의 공개 CI·PR·배포 링크를 쓰세요. 커밋된 퀴즈 감사 기록은 [`qa/home/quiz-progression-release-handoff.json`](../../qa/home/quiz-progression-release-handoff.json)입니다.*

## 범위

| | |
|---|---|
| 사이클 | 15, 2026-12-14 ~ 2026-12-20 (Asia/Seoul), Codigdex 프로젝트 한정 |
| 릴리스 | `main`의 `b6bc3b2`(`b6bc3b2866757a612da807db582fa035d1203d55`), 2026-12-19 00:04 KST 병합 |
| Pull Request | 기능 [#251](https://github.com/codingnanyong/codigdex/pull/251) → 릴리스 [#252](https://github.com/codingnanyong/codigdex/pull/252) |
| 검증 트리 | `25f8dda0f9fbb457da0c548abe1b4d6d40864814` |
| 소스 / 콘텐츠 커밋 | `10a254fb`(소스), `6a257c5d`(퀴즈 콘텐츠, 앞선 PR [#250](https://github.com/codingnanyong/codigdex/pull/250)으로 릴리스됨) |
| 구현 담당 | Codex |
| 본 보고서 작성 | Claude (문서 작업 전용) |
| 본 보고서 검토 | Codex (읽기 전용) |

## 결과 요약

사이클 15 보안·QA 작업(COD-590, COD-591, COD-592, COD-593)이 `main`에 반영되어 운영에 배포되었습니다. Vercel 배포가 성공했고, 릴리스 SHA에서 자동 운영 스모크가 성공했으며, 선별한 운영 인수도 통과했습니다. 의존성 감사는 28건에서 0건이 되었습니다. 퀴즈 진행 감사 결과, 직전 단계의 문제 풀을 통째로 재사용하는 인접 2차 단계는 더 이상 없습니다.

**이 릴리스의 범위.** 진행 콘텐츠 자체는 사이클 앞부분에 이미 배포되었습니다. 광범위한 콘텐츠 릴리스 PR [#247](https://github.com/codingnanyong/codigdex/pull/247)이 `41eb87f7`로, 근거 후속 릴리스 PR [#250](https://github.com/codingnanyong/codigdex/pull/250)이 `6a257c5d`로 반영되었고, 감사가 측정한 콘텐츠 소스가 `6a257c5d`입니다. PR #251이 건드린 파일은 7개(CI 워크플로, 루트·웹 `package.json`, `package-lock.json`, 진행 감사, 인수 스펙, iOS Pod 잠금)이며, 콘텐츠 개편을 작성한 PR이 아닙니다.

아래 내용은 모두 명시한 리비전과 실행 시점에 대한 기록입니다. 이후 리비전은 해당 리비전의 CI·배포 근거로 판단하세요.

## 검증 결과

| 검사 | 결과 |
|---|---|
| [기능 CI](https://github.com/codingnanyong/codigdex/actions/runs/50312866781) | 성공 |
| [릴리스 CI](https://github.com/codingnanyong/codigdex/actions/runs/50317485973) | PR #252 직전의 `develop`에서 성공 |
| 단위 테스트 | 1,099건 통과 |
| 웹 E2E (CI) | 288건 통과 |
| 기능 단위 웹 QA (CI) | 11건 통과 |
| 선별 브라우저 인수(한·영 × Chromium·Firefox) | 98건 통과, 실패 0·건너뜀 0·불안정 0 |
| 선별 iOS 시뮬레이터 인수 | 15건 통과(앞선 9건 + 집중 6건), 실패 0·건너뜀 0 |
| 운영 인수 | 12건 통과, 실패 0·건너뜀 0·불안정 0 |
| [운영 스모크](https://github.com/codingnanyong/codigdex/actions/runs/50322420285) | `b6bc3b2`에서 성공(자동 실행) |
| [Vercel 배포](https://vercel.com/codingnanyongs-projects/codigdex/8FBJYo3gcq9y6Yct7yC6kJRmi67T) | 성공 |
| 의존성 감사(`check:dependencies`) | 하드닝 이전 28건(moderate 17, high 7, critical 4) → 0건 |
| 타입체크·린트·`check:agents`·웹 빌드 | 통과 |
| 네이티브 번들(Expo SDK 57) | Android·iOS `expo export` 통과, 각 번들에 압축된 오프라인 퀴즈 토픽 84개 포함 |
| iOS fingerprint·디버그 빌드 | 통과, 최종 Pod 잠금 포함 |

브라우저·iOS 시뮬레이터·운영 실행은 모두 **선별** 스위트입니다. 건수는 고정된 목표치가 아니라 각 실행이 매칭한 스펙에서 나옵니다.

`--audit-level=high`는 `npm audit`이 0이 아닌 코드로 종료되는 기준일 뿐, 권고 건수를 거르지 않습니다. 28이라는 수치는 하드닝 이전 소스의 심각도 전체 합계이며, 이를 사이클 첫날로 못 박을 측정 근거는 없습니다.

## 퀴즈 진행 감사

콘텐츠 커밋 `6a257c5d`를 기준선 `7fa5d1c5`(PR #240)와 비교해 측정했으며, 양쪽에 같은 정규화(NFC, 공백 축약, 트림, 두 로케일 모두)를 적용했습니다.

| 측정 항목 | 이전 | 이후 |
|---|---|---|
| 검사한 인접 2차 단계 쌍 | 100 | 100 |
| 직전 단계 문제 풀을 전부 재사용한 쌍 | 96 | 0 |

릴리스 시점의 측정된 콘텐츠:

| 범위 | 토픽 계열 | 단계 | 한·영 문항 |
|---|---|---|---|
| 공통(튜토리얼·Git·Linux) | 3 | 11 | 220 |
| 1차 직업 | 20 | 100 | 1,000 |
| 2차 직업 | 25 | 125 | 1,243 |
| 3차(최종 프로젝트) | 5 | 25 | 325 |
| 오픈소스 도구 | 38 | 190 | 1,900 |
| **합계** | **91** | **451** | **4,688** |

공통 챕터 3개를 빼면 직업·오픈소스 범위는 토픽 계열 88개·단계 440개입니다. 2차 단계는 단계마다 10문항이지만 Release Harbor 계열 5단계만 8/8/8/9/10(43문항)이므로, 2차 수치를 전부 10문항으로 읽으면 안 됩니다. 3차 마일스톤은 13문항으로, 필수 설계 판단 3문항과 작성된 `master-*` 레슨의 보조 문항 10개로 구성됩니다.

이 감사는 `npm run qa:quiz`로 재현할 수 있고, CI는 결과를 `qa-results/quiz-progression-audit.json`에 기록해 기존 `feature-qa-results` 아티팩트와 함께 업로드합니다. 계열별 수치는 감사 출력의 `coverage` 블록에서 가져왔으며 [`qa/home/quiz-progression-release-handoff.json`](../../qa/home/quiz-progression-release-handoff.json)에 기록되어 있습니다.

프롬프트 완전 일치와 어휘적 유사 점수는 선별 지표입니다. 의미적 고유성, 난이도 상승, 교육 효과를 입증하지 않습니다.

## 이슈 정리

출처: Linear의 Codigdex 사이클 15 조회(team COD의 Codigdex 프로젝트 한정이며 팀 전체 사이클이 아님). 2026-12-19에 Codex가 확인했습니다.

원래 사이클 범위는 18건이며 모두 Done입니다.

| 구분 | 이슈 |
|---|---|
| 저장 충돌 보호·키보드 조작(PR #227·#228) | COD-530, COD-512, COD-536 |
| 웹 MVP(PR #230·#231) | COD-582, COD-583, COD-548, COD-543, COD-514, COD-537 |
| 콘텐츠·저장소 정리·근거 후속(PR #234 ~ #250) | COD-586, COD-587, COD-588, COD-589, COD-594 |
| 보안·QA 작업(PR #251·#252) | COD-590, COD-591, COD-592, COD-593 |

[COD-597](https://linear.app/codingnanyong/issue/COD-597) — 이번 한·영 문서 종료 작업 — 은 범위가 정해진 뒤 요청되어 19번째 이슈로 사이클에 들어왔습니다. 분모는 이슈가 생기는 즉시 늘어나므로 다음과 같습니다.

| 스냅샷 | 사이클 전체 | 완료 | 비율 |
|---|---|---|---|
| 병합 이전, 2026-12-19 (COD-597 In Progress) | 19 | 18 | 94.736842% |
| 이 문서 PR이 검토·병합된 뒤 | 19 | 19 | 100% |

COD-597은 이 PR로 닫히므로, 18/19는 고정된 상태가 아니라 날짜가 찍힌 스냅샷으로 다루세요. [COD-596](https://linear.app/codingnanyong/issue/COD-596) — 범위 지정 의존성 override 제거 — 은 계속 Backlog이며 사이클 15 바깥입니다. 그때까지 루트 `package.json`의 `overrides` 블록은 그대로 둡니다.

## 주장하지 않는 것

- **전체** 네이티브 스위트는 실행하지 않았습니다. 이번 사이클의 네이티브 범위는 선별한 iOS 시뮬레이터 시나리오 15종이며, 현행 소스에는 생성 흐름 35개·수동 시작점 23개가 있습니다(`qa/home/cases.json`). 2026년 10월 전체 스위트 결과는 흐름 28개·시작점 17개이던 커밋 `ddc1e73`에 대해서만 유효합니다.
- **실기기 인수**는 없습니다. 실제 하드웨어에서의 IME·터치 편의성·접근성 점검과 실제 휴대폰의 iOS Safari·Android Chrome 검수(COD-534)는 계속 보류입니다.
- **스토어·EAS 릴리스**는 없습니다. `expo export`는 JavaScript와 참조 에셋을 번들링할 뿐 APK·IPA를 만들지 않으며, 네이티브 모듈 링크·앱 시작·실제 화면 레이아웃에 대해서는 아무것도 말해 주지 않습니다.
- **계정·클라우드 동기화 인수**는 없습니다. COD-258(로컬 세이브 귀속·병합)과 COD-259(온라인/오프라인 동기화)는 환경 설계 전까지 연기 상태입니다.
- **학습 효과**는 주장하지 않습니다. 여기 있는 어떤 수치도 플레이어가 더 잘 배우는지를 측정하지 않습니다.

## 후속 항목

| 항목 | 상태 |
|---|---|
| COD-597 한·영 문서 종료 작업 | 이 문서 PR이 검토·병합되면 닫힙니다. In Progress는 위의 날짜가 찍힌 병합 이전 스냅샷에만 해당하며, 상태의 기준은 [COD-597](https://linear.app/codingnanyong/issue/COD-597)입니다 |
| COD-596 범위 지정 의존성 override 제거 | Backlog, 사이클 바깥 |
| COD-534 실제 휴대폰 브라우저 인수 | Backlog |
| 신규 구역 실습·3차 프로젝트의 기기 인수(생성 흐름 35개, 수동 시작점 23개) | 보류 |
| COD-258 / COD-259 계정 귀속·동기화 | 연기 |
