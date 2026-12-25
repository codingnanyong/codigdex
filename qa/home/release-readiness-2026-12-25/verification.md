# 실제 검증 결과 — 2026-12-25~26 (KST)

이전 검토의 '확인 필요' 항목을 실제 AWS API·테스트용 데이터·배포 후보 HTTP·브라우저·운영 콘솔로 검증한 후속 결과입니다. 단위 테스트와 실제 운영 동작을 구분합니다.

![실제 검증 결과](verification-summary.png)

## 완료한 검증

| 대상 | 실제 수행 결과 |
| --- | --- |
| DynamoDB 인증·저장 | 실제 테이블에서 8건 통과: 사용자 인덱스, 세션 인증·폐기, 중복 사용자 방지, 3슬롯 저장·복원, 오래된 리비전 거부, 동시 수정 충돌 거부, 삭제 후 재생성 방지 |
| 삭제 실패 재처리 | 실제 테이블에서 4건 통과: 원자적 가입 준비, 요청 제한 한도, 의도적 삭제 중단의 작업 보존·쓰기 차단, 후속 재처리의 인증/저장/프로필/작업 정리 |
| 연속 백업·실제 복원 | 두 테이블 모두 `ENABLED`·7일. 인증/저장 각각 격리된 새 테이블로 PITR 복원→ACTIVE 확인→삭제 완료. 별도 최종 조회에서 임시 테이블 0개·운영 PITR 7일 유지 확인 |
| 운영 IAM | 실제 역할의 production 전용 Vercel 신뢰·두 인라인 정책이 소스와 일치. 추가 관리형 정책 없음. 권한 시뮬레이션에서 운영 DB/AWSCURRENT만 허용하고 다른 테이블·테이블 생성·이전 시크릿 버전은 거부 |
| 시크릿·로그 메타데이터 | 이름을 지정한 시크릿과 Google 자격 증명 쌍 존재. NAVER/Kakao/GitHub 쌍 없음. 서울 리전의 프로젝트명 CloudWatch 그룹 0개·shadow 포함 CloudTrail 트레일 0개 확인 |
| 현재 운영 라우트 | 실제 운영 `GET /api/auth/get-session`, 한·영 약관/방침 경로가 모두 404임을 재확인. 로컬 후보의 기능이 아직 배포되지 않음 |
| 배포 후보 HTTP | `cloud=aws`, 계정 공개=false 설정에서 실제 요청 13건 통과. 가입 준비 차단, 잘못된 Origin 차단, 복구 인증 거부·시크릿 용도 분리·잘못된 메서드·운영 의존성 부재 시 실패 차단 확인 |
| 실제 브라우저 | 한·영 로그인/가입 비활성, 게스트 진입→슬롯 선택→게임 시작→새로고침→재진입 시 3슬롯 모두 비어 있음 확인 |
| Vercel 텔레메트리 | 실제 Hobby 플랜, Tracing의 `No sampling rules configured`, Drains의 최초 구성/Pro 필요 화면 확인. 설정 변경 없음 |
| 문의 메일함 | Gmail API 재조회로 `Project/Codigdex/문의`와 네 하위 상태 라벨의 정확한 계층 확인. 메일 본문 조회·변경 없음. 라벨이 종결일/보존 근거/파기를 강제하지는 않음 |
| 회귀 검사 | 웹 122파일·1,128개 테스트, 린트, 수정 후 후보 프로덕션 빌드, game-cloud 및 도구 타입 검사, 스크립트 배치 검사 통과. 인프라 검사 9건 통과 |

인증/복구 기능 테스트는 무작위 QA 식별자로 만든 레코드에만 수행했고 정리를 확인했습니다. PITR 시험은 별도로 운영 백업을 런타임 역할이 접근할 수 없는 임시 테이블에 복원한 뒤 내용 조회 없이 삭제했으며, 운영 테이블은 변경하지 않았습니다. 복구 시험은 공용 큐 조회 함수를 사용하지 않고 정확한 QA 작업 키만 선택하므로 실제 사용자 작업이나 유지보수 커서를 소비하지 않았습니다. 제공자 비밀번호·토큰·운영 비밀은 출력·저장하지 않았습니다. 초기 AWS 자격 증명 실패는 샌드박스 DNS로 인한 토큰 갱신 실패였습니다. 네트워크 접근 후 실제 API 검증에 성공했으므로 '로컬 자격 증명 없음'이라는 초기 설명은 정정합니다.

로컬 API 검증의 실제 주체는 **루트 사용자**였습니다. 브라우저의 제한된 배포 사용자에서 발생한 권한 거부와 구분합니다. 일상 운영은 범위를 제한한 운영자 역할로 전환할 것을 권장하며, 이번에 자격 증명이나 IAM 정책을 변경하지 않았습니다. 시크릿 자동 회전은 꺼져 있습니다. 존재·길이 검사는 제공자 인증 성공이나 안전한 교체 절차의 검증을 대신하지 않습니다.

로그 조회 결과는 서울 리전·지정한 프로젝트명 범위입니다. 다른 그룹명/리전·CloudTrail 관리 이벤트 이력·다른 플랫폼 사본은 조사한 범위가 아니며, 존재하지 않는 그룹에 보존 기간이 설정됐다고 주장하지 않습니다.

복원 검사 첫 실행에서는 ACTIVE 전환 후 선택적 `RestoreSummary` 필드가 없어 검사 코드가 중단됐습니다. 임시 자원은 정리됐습니다. 진행 중 원본/복구 시점 메타데이터와 요청 성공·대상 ACTIVE를 확인하도록 검사를 보완한 뒤 두 테이블을 다시 시험해 모두 통과했습니다. 이는 물리 복원 가용성 확인이며 복원 항목의 의미적 무결성이나 탈퇴 계정 제외 재반영까지 검증한 결과는 아닙니다.

## 실제 시험에서 발견해 수정한 오류

DynamoDB에서 8개 요청을 동시에 보냈을 때 `TransactionCanceledException`의 `TransactionConflict`로 4개 요청이 서비스 오류로 끝났습니다. 제한 우회는 없지만 정상 요청도 실패하는 가용성 문제였습니다.

`packages/game-cloud/src/rateLimit.ts`를 수정하여 **명확하게 취소된 순수 트랜잭션 경합만** 지터를 둬 최대 4회 재시도합니다. 한도 초과·삭제된 계정의 조건부 실패는 재시도하지 않으며, 결과가 불명확한 네트워크 오류도 추가 재시도하지 않습니다. 한도가 사라지거나 삭제 계정 쓰기가 살아나지 않도록 유지했습니다. 수정 후 같은 실제 AWS 시험에서 모든 요청이 처리되고, 한도 3개 중 정확히 3개만 허용됐습니다.

인증 설정은 비밀번호 가입을 끄고 `encryptOAuthTokens: true`, 짧은 수명의 암호화 OAuth 상태 쿠키, 세션 DB 확인을 사용합니다. 이는 코드·회귀 검사 결과이며 실제 제공자 로그인 후 생성되는 운영 레코드를 조사한 결과는 아닙니다.

두 테이블의 7일 PITR 선언을 생성기와 `infra/aws/account-stack.json`에 함께 반영했습니다. 생성 결과와 테스트를 검증했으며 인프라 재배포는 하지 않았습니다.

## 실행해 확인한 미설정·접근 차단

| 항목 | 지금 확인한 사실 | 다음 검증에 필요한 조건 |
| --- | --- | --- |
| Google | 브랜딩의 홈페이지·약관·개인정보 URL 미입력. Audience/Clients 화면은 재시도해도 로딩 오류 | 페이지 접근 정상화, 사용 가능한 테스트/공개 설정과 자격 증명 확인 |
| NAVER | 개발 중 상태로 등록 멤버만 사용 가능. PC/모바일 서비스 URL·콜백은 소스와 일치 | 테스트 멤버로 검증 가능한 실제 배포, 공개 서비스 전 검수 |
| GitHub | 클라이언트 시크릿 없음. 홈페이지·콜백은 소스와 일치 | 운영자가 안전하게 생성·설정한 제공자 자격 증명 |
| Kakao | 개발자 상세가 비밀번호 로그인 화면에서 중단 | 운영자 본인의 개발자 계정 인증. 비밀번호를 채팅에 보내지 않음 |
| 운영 복구 예약 | Vercel 예약 목록 비어 있음. Production에 `CRON_SECRET`, `CODIGDEX_ACCOUNT_RECOVERY_SECRET` 없음 | 승인된 시크릿 설정·후보 배포·실제 예약 호출과 경보 검증. 로컬 HTTP/DB 복구 통과와 구분 |
| Vercel OIDC 실교환 | 역할·신뢰·정책·유효 권한은 API 검사/시뮬레이션 통과. 실제 Vercel 발급 토큰으로 역할을 맡는 과정은 미실행 | 승인된 운영 후보 배포 후 실제 역할 교환과 시크릿 접근 확인 |
| 운영 데이터 재반영 | 격리된 물리 복원 2건은 통과했으나 복원된 항목 내용은 조회하지 않았고 운영으로 재반영하지 않음 | 실제 장애 복구 시 현재 유효 계정 선별·탈퇴 계정 제외를 적용하고 논리적 재반영을 별도 검증 |
| 문의 파기 운영 | 네 상태 라벨의 계층은 맞지만 종결일·별도 보존 근거·90일 기한에 따른 파기는 강제되지 않음 | 종결 기록과 실제 목적별 파기 절차의 운영 확인. 수신일만으로 자동 삭제하지 않음 |
| 약관·처리 사실 | 본명 비공개 표기의 적법성·수탁자/이전·일부 로그 기간은 여전히 미확정 | 공식 해석/개별 법률 검토와 실제 처리 계약/설정 확인. 기술 검증으로 대체하지 않음 |

Vercel 공식 문서의 Hobby 런타임 로그 보관은 1시간입니다. 이는 서비스별 런타임 로그 범위의 문서상 기준이며, AWS·메일·다른 시스템 사본의 최대 보유 기간을 확인한 결과가 아닙니다. Tracing 보관과도 구분해야 합니다. [Runtime Logs](https://vercel.com/docs/logs/runtime), [Tracing 변경 안내](https://vercel.com/changelog/vercel-tracing-is-now-generally-available)

브라우저에서 게스트 저장 화면의 일반 '자동 저장/기존 기록' 안내도 관찰했습니다. 실제로 새로고침 후 기록이 사라지는 것은 검증했지만, 메모리 내 체험 저장임을 더 명확히 표현하는 후속 문구 개선 여지가 있습니다.

## 재현 명령

- 실제 AWS 계정 검사: `NODE_TLS_REJECT_UNAUTHORIZED=1 node --import tsx scripts/deploy/verify-aws-account.mjs --allow-test-writes`
- 실제 AWS 복구 검사: `NODE_TLS_REJECT_UNAUTHORIZED=1 node --import tsx scripts/deploy/verify-aws-recovery.mjs --allow-test-writes` (`--diagnostics`는 오류 이름/취소 코드만 추가 출력)
- 인프라 일치 검사: `npm run check:aws`
- 후보 빌드: `NEXT_PUBLIC_CLOUD_SAVE_MODE=aws NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED=false NODE_TLS_REJECT_UNAUTHORIZED=1 npm run build:web -- --webpack`

HTTP 검사는 일회성 독립 시크릿을 메모리에만 넣은 로컬 서버에서 수행했습니다. 요청별 결과는 [candidate-http-results.json](candidate-http-results.json), 구조화된 전체 증거는 [verification-results.json](verification-results.json), [실제 역할](runtime-role-results.json), [권한 시뮬레이션](policy-simulation-results.json), [시크릿/로그 메타데이터](runtime-metadata-results.json), [복원/최종 정리](restore-results.json)에 있습니다. 실제 화면 캡처는 대화의 도구 출력에 있습니다.

## Handoff

- Owner: Codex.
- Reviewer: Claude 읽기 전용 리뷰를 다시 시도했으나 미로그인으로 수행 불가. 독립 승인·법률 승인 없음.
- Scope: 실제 검증과 검증 중 발견된 경합 오류·백업 선언 누락 수정. 제공자 자격 증명 생성·공개 설정 변경·배포는 수행하지 않음.
- Changed files: `scripts/deploy/account-table-definitions.mjs`, `infra/aws/account-stack.json`, `scripts/deploy/project-iam-policy.test.mjs`, `scripts/deploy/verify-aws-recovery.mjs`, `packages/game-cloud/src/rateLimit.ts`, `web/test/sync/accountRateLimit.test.ts`, `docs/kor/AWS_ACCOUNT_SYNC.md`, `docs/eng/AWS_ACCOUNT_SYNC.md`, 이 디렉터리의 후속 보고서·검사 결과·이미지.
- Generated assets: 검증 요약 SVG/PNG. 게임 에셋 변경 없음.
- Checks run: 위 완료 표 참조. QA 레코드 제거·공용 큐 미소비·임시 복원 테이블 0개·운영 PITR 유지 확인.
- Remaining risks: 실제 제공자 OAuth·운영 예약·운영으로의 논리적 복구·공개 법률 조건은 위 조건 충족 후 실행 가능. 계정 공개 판정은 여전히 보류. 계정 차단·메모리 게스트 후보는 실제 동작을 확인함.
