# AWS 계정 동기화

**한국어** · [English](../eng/AWS_ACCOUNT_SYNC.md)

Codigdex는 로그인한 플레이어의 모험을 AWS에 저장해, 같은 진행 상황이 여러
브라우저와 이후 모바일 앱에서도 이어지도록 할 수 있습니다. 이 문서는 아키텍처,
저장 설계, 실패 시 저장 동작, 그리고 기능을 켜기 전에 남은 작업을 설명합니다.

> **상태 (2026-12-24): 프로덕션에서 활성화되지 않음.** 코드, DynamoDB 테이블
> 두 개, 계정 비밀, 배포용 IAM 사용자, Vercel 런타임 역할, 비용 알림은 존재합니다. 법률 문서가
> 게시되고 실제 OAuth 로그인이 검증될 때까지 기능 플래그는 꺼진 상태로 유지됩니다
> ([활성화 체크리스트](#활성화-체크리스트) 참고). 작업은 브랜치
> `feat/aws-account-sync`의 PR #292 / COD-626에서 추적합니다.
>
> **운영 체크포인트 (2026-12-24):**
>
> - **완료:** 기존 `codigdex` 프로젝트의 Vercel 프로덕션 환경에
>   `BETTER_AUTH_URL=https://codigdex.vercel.app`, `AWS_REGION=ap-northeast-2`,
>   `AWS_ROLE_ARN`(역할 `codigdex-web-runtime`), `CODIGDEX_AUTH_TABLE=codigdex-auth`,
>   `CODIGDEX_SAVES_TABLE=codigdex-saves`, 암호화된 참조
>   `CODIGDEX_ACCOUNT_SECRET_ARN`, 그리고 기존 배포를 위해 바꾸지 않고 유지한 이전의
>   민감 값 `BETTER_AUTH_SECRET`이 설정되어 있습니다. 프로젝트 OIDC는 팀 발급자로 켜져
>   있습니다. 프로젝트 기본 함수 리전은 `icn1`(서울)이며 다시 읽어 확인했고,
>   `web/vercel.json`은 이후 배포를 위해 `regions: ["icn1"]`로 고정합니다. 운영자
>   표시 이름 `codingnanyong`은 법률 초안에 확정되었습니다.
> - **완료:** AWS 비밀 `codigdex/production/account`가 서울 리전에 있으며 새
>   `BETTER_AUTH_SECRET`과 Google 자격 증명 쌍을 담고 있습니다. 범위를 제한한 비밀 정책도
>   연결되었습니다. [프로비저닝 기록](#프로비저닝-기록-2026-12-24)을 참고하세요.
> - **완료:** Google Cloud 프로젝트 `codigdex`에 Google 웹 클라이언트 `Codigdex Web`이
>   있습니다.
> - **미완료:** 이 변경 이후 새 배포는 없었으므로 실제 함수별 리전, Vercel→AWS OIDC 역할
>   교환, 배포된 함수의 비밀 읽기는 검증되지 않았습니다. `NEXT_PUBLIC_CLOUD_SAVE_MODE`,
>   `NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED`, 문서 버전은 설정되지 않았습니다. 사용자가
>   NAVER와 GitHub 앱을 만들었지만 자격 증명은 AWS 비밀에 없습니다. Kakao 앱은 아직
>   만들지 않았습니다([제공자 앱 상태](#제공자-앱-상태-2026-12-24) 참고). 어떤 제공자의
>   실제 로그인도 검증되지 않았습니다.
> - **`develop` 대상 PR #292에 구현됨, 프로덕션에 배포되거나 활성화되지 않음:** 첫 화면에서
>   로그인과 회원가입을 분리한 변경([첫 화면](#첫-화면-로그인-또는-회원가입) 참고), AWS Secrets
>   Manager에서 계정 자격 증명을 읽는 앱 코드, Kakao 요청을 `account_email`로 제한한 변경.
>   모두 로컬에서 확인했습니다. 공개 계정 기능은 계속 꺼져 있습니다. 첫 화면 작업에서 외부
>   변경은 하지 않았으며 기존 인증 키와 모든 자격 증명은 그대로입니다.
> - **코드만 완료, 배포 안 됨:** 로그인 수단 하나의 연결 해제와 계정 삭제 시 최선
>   노력 방식의 제공자 권한 철회가 구현되었고 로컬 테스트로 확인했습니다
>   ([지금까지의 검증](#지금까지의-검증) 참고). 실제 앱 자격 증명으로 제공자 철회
>   엔드포인트를 호출한 적은 없습니다.

## 배경

이 작업 전에는 실제 진행 상황이 브라우저 `localStorage`에만 있었습니다. 이
프로젝트는 **Supabase 서비스를 사용한 적이 없습니다.** `web/.env.example`의
`NEXT_PUBLIC_SUPABASE_*`와 `web/lib/account/client.ts`는 계정 동기화와 무관한
선택적 스캐폴딩입니다.

## 아키텍처

```text
브라우저 (Next.js 페이지 + Phaser)
  │  게임은 MemoryGameStorage를 읽고 씀 (브라우저에 영구 저장 없음)
  │  세션 쿠키 (httpOnly) ──────────────────┐
  ▼                                          │
Vercel (Next.js, Node.js 런타임, icn1)       │
  ├─ /api/auth/[...all]     Better Auth 1.7.31 (소셜 로그인, 세션)
  ├─ /api/cloud/intent      서명된 동의 의도 쿠키
  └─ /api/cloud/v1/[...path] 계정 API (동의, 저장, 삭제)
        │  Vercel OIDC로 AWS 자격 증명 획득 → 역할 codigdex-web-runtime
        ▼
AWS ap-northeast-2
  ├─ DynamoDB codigdex-auth    Better Auth 레코드 (고정된 커뮤니티 어댑터 0.3.0)
  ├─ DynamoDB codigdex-saves   동의 프로필 + 버전 관리되는 저장 슬롯 3개
  └─ Secrets Manager codigdex/production/account   인증 키 + 소셜 앱
                               자격 증명 (프로비저닝됨, 배포에서 읽은 적은
                               아직 없음)
```

- **인증:** Better Auth `1.7.31`, `@datar-platform/better-auth-dynamodb`
  `0.3.0`(버전 고정된 커뮤니티 어댑터), `@better-auth/expo`, `bearer` 플러그인.
  설정은 `web/lib/account/serverAuth.ts`에 있습니다.
- **저장소:** `ap-northeast-2`의 DynamoDB 테이블 두 개, 온디맨드 과금, 삭제
  보호 켜짐, 태그 `Project=codigdex`.
- **사용하지 않음:** Cognito, Lambda, API Gateway. 어느 것도 배포하지 않았습니다.
  `packages/game-cloud/src/api.ts`의 `ApiEvent`는 전송 방식과 무관한 요청 형태일
  뿐이며, Next.js 라우트가 각 요청을 이 형태로 변환합니다.

### 패키지 경계

| 모듈 | 역할 |
| --- | --- |
| `packages/game-core/src/save/cloud.ts` | 이식 가능한 저장 봉투, 슬롯 ID, 크기 제한, 검증 |
| `packages/game-cloud/src/api.ts` | 이미 인증된 사용자 ID를 받는 계정 API 규칙 |
| `packages/game-cloud/src/store.ts`, `dynamoStore.ts` | `AccountStore` 계약과 DynamoDB 구현 |
| `packages/game-account/src/cloud/remote.ts` | 계정 API용 HTTP 클라이언트(쿠키 또는 bearer) |
| `packages/game-account/src/cloud/controller.ts` | 메모리 게임 저장소, 변경 추적, 리비전 기반 쓰기 |
| `web/lib/account/*` | 서버 인증, AWS 클라이언트, 계정 비밀 로딩, 동의 의도, 법률 게이트, 브라우저 식별 |
| `web/components/account/CloudGame.tsx`, `AccountEntry.tsx`, `CloudAccountPanel.tsx` | 계정 게이트, 첫 화면(로그인·회원가입·동의·게스트), 게임 내 계정 패널 |

## 로그인과 식별

- 제공자: **Google, NAVER, Kakao, GitHub**
  (`packages/game-account/src/cloud/identity.ts`). `<PROVIDER>_CLIENT_ID`와
  `<PROVIDER>_CLIENT_SECRET`이 모두 설정된 제공자만 표시됩니다
  (`web/lib/account/providerConfig.ts`). 쌍의 한쪽만 있으면 해당 제공자만 숨기는 것이
  아니라 계정 구성 전체가 무효가 됩니다. 브라우저에는 제공자 이름만 전달됩니다.
- **이메일/비밀번호 가입과 메일 서버는 없습니다.** `emailAndPassword`는 꺼져 있습니다.
- **암묵적 병합은 없습니다.** 계정 연결은 `disableImplicitLinking: true`,
  `allowDifferentEmails: true`를 사용합니다. 기존 사용자와 이메일이 같은 제공자로
  로그인해도 그 사용자에 연결되지 **않습니다.** 연결은 현재 로그인한 사용자로 계정
  패널에서만 이루어지며, 서버는 해당 세션이 최근 15분 이내에 생성되지 않았다면
  `/link-social`을 거부합니다. 연결에도 새로운 동의 의도가 필요합니다.
- **기존 계정에 NAVER 추가(PR #292에 구현됨, 배포 안 됨).** 설치된 Better Auth는 NAVER 이메일을
  항상 미확인으로 처리하고 신뢰 목록에 없는 제공자의 연결을 거부하므로, `trustedProviders`에
  `naver` 하나만 넣었습니다. 이 신뢰는 위에서 설명한 명시적 연결, 즉 최근 세션과 동의 의도를
  갖춘 연결에만 적용됩니다. 이메일이 같다는 이유로 계정을 병합하지는 않으며, 그런 병합은
  `disableImplicitLinking`이 계속 거부합니다. 모의 NAVER 응답을 사용한 로컬 테스트로
  확인했고([지금까지의 검증](#지금까지의-검증) 참고), 실제 NAVER 연결은 검증되지 않았습니다.
- 새 사용자는 이름 `Codigdex Player`, 이미지 없음으로 저장되며 제공자의 표시
  이름과 아바타는 보관하지 않습니다. 제공자가 반환한 이메일은 Better Auth가 저장하고
  계정 패널에 표시합니다. Kakao에는 `account_email`만 요청하고 닉네임과 프로필 이미지는
  요청하지 않으며, Kakao가 이메일을 반환하지 않으면 로그인이 실패합니다.
- 제공자가 반환한 OAuth 토큰은 암호화해 저장합니다(`encryptOAuthTokens: true`).
- 세션은 30일 유지되고 매일 갱신됩니다. 쿠키 캐시는 꺼져 있어 매 확인마다 세션
  레코드를 읽습니다. 쿠키는 `codigdex` 접두사, `httpOnly`, `SameSite=Lax`, HTTPS에서
  `Secure`를 사용합니다.
- HTTPS가 아니거나(`localhost`와 `127.0.0.1` 제외) `BETTER_AUTH_SECRET`이 32자 미만이면
  계정 인증을 사용할 수 없습니다.

### 첫 화면: 로그인 또는 회원가입

> **PR #292에 구현됨, 배포 안 됨 (2026-12-24).** 이 절과 아래 동의 게이트는 모의 제공자
> 응답을 사용한 로컬 테스트로 확인했습니다. 실제 제공자 로그인이나 회원가입은 검증되지
> 않았고, 공개 계정 기능은 꺼져 있습니다.

계정 모드가 켜져 있으면 게임을 불러오기 전 첫 화면에서 다음을 따로 고릅니다.

- **로그인**은 이미 계정이 있는 플레이어용입니다. 제공자를 고르면 되고 회원가입 양식은
  거치지 않습니다.
- **회원가입**은 계정을 만듭니다. 플레이어가 먼저 만 14세 이상, 이용약관, 개인정보
  처리방침을 확인한 뒤에만 제공자로 이동합니다. 플레이어 본인의 확인이며, 관리자가 계정을
  승인하는 절차는 없습니다.
- **저장 없이 체험하기**는 계속 제공합니다([게스트 체험](#게스트-체험) 참고).

로그인만으로 실수로 계정이 만들어지지 않습니다. 모든 제공자에 `disableImplicitSignUp`을
설정하고, 클라이언트는 확인을 마친 회원가입에서만 `requestSignUp: true`를 보냅니다. 따라서
Codigdex 계정이 없는 제공자 신원으로 **로그인**을 눌러도 새 사용자는 생성되지 않습니다. 이때
플레이어는 `/auth/callback`으로 돌아와 연결 실패 안내와 회원가입 링크를 보게 됩니다.

첫 화면에서 한국어와 영어를 전환할 수 있습니다. 선택한 언어는 성공과 실패 모두
`/auth/callback`까지, 그리고 게임으로 돌아올 때까지 유지됩니다. 다만 상태 값이 없는 경우처럼 어떤
로그인 요청인지 확인할 수 없는 콜백에는 Better Auth의 기본 오류 페이지가 표시됩니다. 로그인 수단 연결에 실패하면
회원가입을 권하지 않고 기존 계정으로 돌아가도록 안내합니다. 제공자 페이지에서 브라우저의 뒤로
가기를 눌러 브라우저가 첫 화면을 복원하면, 세션을 다시 확인하고 버튼을 다시 사용할 수 있게
합니다.

마지막으로 동의한 뒤 이용약관이나 개인정보 처리방침의 버전이 바뀌었다면, 기존 플레이어도
다시 동의해야 저장을 불러올 수 있습니다.

### 동의 게이트

1. 회원가입할 때 플레이어가 `AccountEntry.tsx`에서 만 14세 이상, 이용약관, 개인정보 처리방침을 확인합니다.
2. `POST /api/cloud/intent`(같은 출처, JSON 전용)가 법률 문서 게시 여부와 제출된
   버전 일치를 확인한 뒤, 버전과 `minimumAgeConfirmed: true`만 담은 10분짜리 HS256
   서명 `legal_intent` 쿠키를 설정합니다(`web/lib/account/consentIntent.ts`).
   서명과 검증에는 세션과 같은 `BETTER_AUTH_SECRET`을 사용합니다.
3. 회원가입 요청과 `/link-social`에는 유효한 의도가 필요하고, 사용자 생성 훅도 의도
   없이는 사용자를 만들지 않습니다. 기존 계정 로그인은 이 양식을 거치지 않습니다.
4. 사용자 생성 후 동의 버전, 시각, `minimumAge: 14`가 프로필 항목에 기록됩니다.
   저장된 동의가 현재 버전보다 오래되면 게이트가 다시 묻고
   `PUT /v1/account/consent`로 기록합니다.

만 14세 이상 확인만 기록하며 생년월일은 수집하지 않습니다.

### 게스트 체험

"저장 없이 체험하기"는 모든 연령에 열려 있습니다. 원격 저장소 없이 같은 메모리
저장소를 쓰므로 아무것도 영구 저장되지 않고 페이지를 닫으면 진행 상황이 사라집니다.
게스트 진행 상황은 계정으로 이어지지 않습니다.

## 계정 API

모든 라우트는 `/api/cloud/v1` 아래에 있고 Node.js 런타임에서 실행되며 캐시되지
않습니다. `web/app/api/cloud/v1/[...path]/route.ts`는 다음 순서로 확인합니다.

1. Better Auth로 **실제 세션 검증**. bearer 요청은 쿠키 세션으로 대체되지 않도록
   쿠키를 제거합니다.
2. **계정 전환 헤더.** `x-codigdex-owner`가 세션 사용자 ID와 다르면
   `409 account_changed`. 이 헤더는 다른 탭이나 기기에서 계정이 바뀐 것을 감지할
   뿐이며 인증을 **보완할 뿐 대체하지 않습니다.**
3. 쿠키 인증된 비 GET 요청의 **Origin 확인**.
4. **법률 게이트:** `accountLegalReady()`를 통과하지 못하면 모든 `PUT`은
   `503 legal_not_published`를 반환합니다.

| 메서드와 경로 | 동작 |
| --- | --- |
| `GET /v1/account` | 저장된 동의와 현재 필요한 버전 |
| `PUT /v1/account/consent` | 동의 기록. 본문은 필요한 버전과 `minimumAgeConfirmed: true`와 일치해야 함 |
| `GET /v1/saves` | 존재하는 모든 슬롯(현재 동의 필요) |
| `PUT /v1/saves/{1,2,3}` | 리비전 확인 쓰기(아래 참고) |
| `DELETE /v1/account` | 최선 노력 방식의 제공자 권한 철회 후 Better Auth를 통한 계정·저장 삭제([삭제](#삭제) 참고) |

예상치 못한 실패는 제한된 `503 temporarily_unavailable`을 반환하며 요청 본문을
되돌려 보내지 않습니다. 서버는 HTTP 메서드만 담은 고정 이벤트 이름만 기록합니다.

## DynamoDB 설계

### `codigdex-auth`

고정된 Better Auth 스키마(이메일/비밀번호 비활성)로부터
`scripts/deploy/account-table-definitions.mjs`가 어댑터 자체의 `buildTableDefinition`을
사용해 생성합니다. Better Auth의 user, session, account(연결된 신원), verification
레코드를 담습니다. 어댑터는 `atomicUniqueness: true`, `unsafeAllowScan: false`로
동작하며 어떤 IAM 정책도 `Scan`을 허용하지 않습니다. 생성된 템플릿은 `__ba_ttl`에
TTL을 켭니다.

### `codigdex-saves`

| `pk` | `sk` | 속성 |
| --- | --- | --- |
| `USER#<userId>` | `PROFILE` | `state`(`active`/`deleted`), `consent {terms, privacy}`, `consentedAt`, `minimumAge`(14), `deletedAt`, `expiresAt` |
| `USER#<userId>` | `SLOT#1`…`SLOT#3` | `slot`, `revision`, `updatedAt`, `payload` |

모든 읽기는 강한 일관성의 `GetItem`/`Query`를 사용합니다. 템플릿은 삭제 툼스톤에만
쓰이는 `expiresAt`에 TTL을 켭니다.

### 저장 봉투와 버전 관리

`packages/game-core/src/save/cloud.ts`에 정의됩니다.

- `payload = { version: 1, save: <StoredGameStateV3>, records: {...} }`. 다른 최상위
  키는 거부되므로 OAuth 토큰이나 기기 메타데이터를 끼워 넣을 수 없습니다.
- `save`는 슬롯의 전체 게임 상태(이어하기 체크포인트, 포획, 커리어/프로젝트, 로케일 포함)를 담습니다.
- `records`는 허용 목록의 보조 키만 담습니다: 복습, 퀴즈 노출, 학습 피드백, 음악,
  소스 이벤트(`v1`, `v1:*`, `v2`). 각각 최대 128 KiB의 JSON 문자열이어야 합니다.
- 슬롯 페이로드는 최대 320 KiB이며, 이 크기에 1 KiB를 더한 것보다 큰 요청 본문은
  게임 API에 전달되기 전에 `413`을 반환합니다. `web/lib/account/requestBody.ts`는
  너무 큰 `Content-Length`를 먼저 거부하고, 실제로 스트리밍된 바이트도 세므로 청크
  전송이나 길이를 적게 표시한 요청도 한도를 넘는 순간 취소됩니다.
- `version`으로 봉투가 발전할 수 있고, 게임 상태 스키마는 `save` 안에서 자체
  마이그레이션을 유지합니다.

### 비교 후 교체(CAS) 쓰기

각 `PUT /v1/saves/{slot}`은 `expectedRevision`(새 슬롯이면 `null`)을 보냅니다.
`dynamoStore.ts`는 `TransactWriteItems` 하나를 실행합니다.

- 프로필이 `active`이고 **현재** 동의 버전을 보유하는지 확인하는 `ConditionCheck`
- `revision = expected + 1`로 슬롯을 쓰는 `Put`. 조건은 `attribute_not_exists(pk)`(새
  슬롯) 또는 `revision = :expected`

조건이 실패하면 `409 revision_conflict`를 반환합니다. 프로필 확인이 같은 트랜잭션에
있으므로 삭제되었거나 동의하지 않은 계정은 유효한 토큰이 남아 있어도 쓸 수 없습니다.

## 클라이언트 저장 동작

`CloudSaveController`는 모든 런타임 진행 상황을 메모리에 둡니다. 진행 상황, 리비전
기준값, 계정 백업은 브라우저 저장소에 쓰지 않으며 쿠키만 저장됩니다. 로그인한
계정의 기준은 AWS입니다.

- **불러오기:** 세션과 동의 확인 후 모든 슬롯을 가져와 메모리에 채웁니다. 불러오기가
  실패하면 오류를 표시하고, 클라우드를 덮어쓸 수 있는 빈 데이터로 **진행하지 않습니다.**
- **쓰기:** 슬롯의 저장 또는 보조 레코드가 바뀌면 그 슬롯이 변경됨으로 표시되고,
  마지막 변경 500 ms 뒤, 탭이 숨겨질 때, 브라우저가 다시 온라인이 될 때 플러시합니다.
  쓰기 진행 중의 변경은 다음 쓰기에 반영됩니다.
- 계정 패널의 **상태:** `saved`, `pending`, `saving`, `error`, `conflict`,
  `account-changed`, `guest`. 저장되지 않은 변경이 있는 상태로 페이지를 닫으면
  브라우저의 이탈 경고가 표시됩니다.

| 실패 | 결과 |
| --- | --- |
| 네트워크 또는 5xx | `error`. 진행 상황은 메모리에 남고 "지금 저장", 온라인 복귀, 탭 숨김으로 재시도 |
| `409` 리비전 충돌 | `conflict`. 해당 슬롯 쓰기 중단. 플레이어가 "최신 계정 저장 불러오기"를 선택하면 확인 후 이 페이지의 미저장 변경을 버림 |
| `401`, `410`, `account_changed` | `account-changed`. 컨트롤러가 멈추고 페이지를 새로고침해야 함 |
| 다른 탭/기기에서 세션 전환 | 30초 세션 확인, 포커스, `BroadcastChannel`로 감지. 위와 같음 |

로그아웃, 제공자 연결과 연결 해제는 먼저 플러시하며, 미저장 변경이 남아 있으면
진행하지 않습니다.

## 이전 브라우저 저장 이전

`web/lib/account/migrateBrowserSaves.ts`는 플레이어가 "이전 브라우저 저장 가져오고
삭제"를 누를 때**만** 실행됩니다.

1. 모든 클라우드 저장이 먼저 확인된 상태(`saved`, 대기 없음)여야 합니다.
2. **빈** 계정 슬롯만 채우며 사용 중인 슬롯은 건너뛰고 덮어쓰지 않습니다. 브라우저
   슬롯은 저장이 `ready` 또는 `migrated`로 로드될 때만 사용합니다.
3. 저장과 허용된 보조 레코드를 메모리로 복사해 AWS로 플러시합니다.
4. AWS가 쓰기를 확인한 뒤에만, 그리고 바이트가 복사한 것과 정확히 같을 때만 각
   브라우저 키를 삭제합니다.

## 삭제

`DELETE /v1/account`는 Better Auth `deleteUser`를 호출하며, 세션이 최근 15분 이내에
생성되지 않았다면 요청을 거부합니다. 이 확인은 어떤 훅보다 먼저 실행되므로 오래된
세션으로는 제공자 호출도 게임 데이터 삭제도 일어나지 않습니다.

1. `beforeDelete`가 사용자 본인의 연결된 신원을 조회해 각 제공자 권한 철회를
   시도합니다(아래 참고). 그 결과는 다음 단계를 막지 않습니다.
2. 이어서 프로필을 `state = deleted`로 표시하고 저장된 동의를 지우며 모든 슬롯 항목을
   삭제합니다.
3. Better Auth가 사용자, 세션, 연결된 신원(account) 행을 삭제하며, 여기에 암호화된
   OAuth 토큰이 포함됩니다.
4. `afterDelete`가 툼스톤의 `expiresAt`을 24시간 뒤로 설정합니다.

툼스톤이 있는 동안 해당 사용자 ID의 세션 생성은 거부되고, 반복 삭제를 제외한 모든
API 호출은 `410 account_deleted`를 반환하므로 이전 세션이나 토큰으로 데이터를 다시
만들 수 없습니다. 부분 실패를 재시도할 수 있도록 반복 삭제는 허용됩니다. 나중에 다시
로그인하면 새 무작위 ID의 새 사용자가 생성됩니다.

### 제공자 권한 철회 (최선 노력)

`web/lib/account/providerRevocation.ts`는 연결된 신원을 병렬로 처리합니다.

| 제공자 | 사용하는 토큰 | 요청 | 철회로 간주하는 조건 |
| --- | --- | --- | --- |
| Google | 저장된 리프레시 토큰(없으면 액세스 토큰)을 서버에서 복호화 | `POST https://oauth2.googleapis.com/revoke`, 토큰은 폼 본문에 | HTTP 성공 |
| NAVER | Better Auth `getAccessToken`으로 얻은 유효한 액세스 토큰(만료 직전이면 갱신) | `grant_type=delete`와 앱 자격 증명으로 `POST https://nid.naver.com/oauth2.0/token` | 응답 `result`가 `success`이고 오류 없음 |
| Kakao | NAVER와 같음 | `POST https://kapi.kakao.com/v1/user/unlink`(로그아웃이 아닌 연결 끊기) | 응답에 사용자 ID가 있음 |
| GitHub | NAVER와 같음 | Basic 앱 자격 증명으로 `DELETE https://api.github.com/applications/<client_id>/grant` | `204` |

- URL은 고정된 HTTPS 엔드포인트이며 토큰은 URL에 넣지 않습니다. 리디렉션은 거부하고,
  각 철회 요청에는 5초 제한 시간이 있습니다.
- 제공자의 응답이 확인해 줄 때만 철회된 것으로 봅니다. 토큰이 없거나, 리프레시 토큰이
  만료·무효이거나, 앱 자격 증명이 없거나, 네트워크 오류·시간 초과·예상하지 못한 응답이면
  해당 제공자는 `manual_disconnect_required`로 남습니다.
- 완료되지 않은 제공자마다 서버는 제공자 이름만 담은 고정 이벤트
  `codigdex.account.provider_revocation_incomplete`만 기록합니다. 사용자 ID, 토큰,
  응답 본문, 오류 메시지는 기록하지 않습니다.
- 어느 경우든 Codigdex 자체 기록은 삭제됩니다. 플레이어에게 제공자별 결과를 보여 주지는
  않으며, 삭제 전에 계정 패널이 철회를 시도한다는 것과 제공자 장애나 토큰 만료로 완료되지
  않으면 해당 제공자 설정에서 Codigdex 연결을 해제해야 한다는 것을 안내합니다.

따라서 철회는 **보장되지 않습니다.** 일부 제공자 권한은 플레이어가 제공자에서 직접
해제할 때까지 남아 있을 수 있습니다.

## 로그인 수단 연결 해제

계정 패널은 연결된 로그인 수단을 보여 줍니다
(`web/components/account/CloudLinkedAccounts.tsx`). 연결 해제는 해당 연결된 신원의
데이터베이스 행 ID로 Better Auth `unlinkAccount`를 호출합니다.

- Codigdex의 로컬 로그인 연결, 즉 연결된 신원 행과 저장된 암호화 토큰만 제거합니다.
  게임 저장, 동의, 사용자 ID는 그대로입니다.
- 제공자 측 권한은 철회하지 **않습니다.** 확인 대화 상자가 이를 안내하며, 플레이어는
  제공자 설정에서 Codigdex 연결을 해제할 수 있습니다.
- 서버는 최근 15분 이내에 생성된 세션을 요구하고, 로그인한 사용자 소유의 신원만
  받으며, 마지막으로 남은 신원은 제거하지 않습니다. 패널도 수단이 하나만 남으면 연결
  해제를 비활성화합니다.
- 연결 해제나 연결 전에 패널은 대기 중인 저장을 플러시하고 미저장 변경이 남아 있으면
  멈춥니다. 연결 해제가 실패하면(예: 오래된 세션) 연결된 수단은 그대로 남고 오류가
  표시됩니다.

## 향후 네이티브 클라이언트

준비만 되었고 출시되지 **않았습니다.** 서버는 Better Auth Expo 플러그인을 켜고
`codigdex://` 스킴을 신뢰하며 bearer 토큰을 받습니다. `createCloudRemote`는
`accessToken` 콜백을 받으면 쿠키를 보내지 않습니다. **모바일 계정 UI는 구현되지
않았고** Expo 앱은 기존 로컬 동작을 유지합니다.

## 자격 증명과 소유

| 신원 | 사용처 | 접근 |
| --- | --- | --- |
| IAM 사용자 `codigdex-deployer`(CLI 프로필 `codigdex`) | 운영자의 테이블·계정 비밀 관리와 로컬 개발 | `codigdex-*` 테이블 관리·읽기/쓰기. 계정 비밀 하나의 생성·메타데이터 조회·쓰기·태그 지정(값 읽기는 불가). `sts:GetCallerIdentity` |
| IAM 역할 `codigdex-web-runtime` | Vercel 프로덕션 함수 | `codigdex-auth`, `codigdex-saves` 항목 수준 접근. 계정 비밀 하나의 현재 버전 읽기 |

- 정책은 `scripts/deploy/project-iam-policy.mjs`에서 생성합니다. 스크립트는 JSON만
  출력하며, 권한이 있는 운영자가 직접 연결해야 합니다.

  | 옵션 | 정책 |
  | --- | --- |
  | (기본) | 배포자, DynamoDB |
  | `--runtime` | 런타임 역할, DynamoDB |
  | `--account-secret <SECRET_ARN>` | 런타임 역할, 계정 비밀 읽기 |
  | `--account-secret-maintenance` | 배포자, 계정 비밀 유지 관리 |
  | `--vercel-trust <owner> <project>` | 런타임 역할 신뢰 |

- 신뢰 정책은 Vercel OIDC 주체
  `owner:codingnanyongs-projects:project:codigdex:environment:production`만 허용하므로
  프리뷰와 개발 배포는 허용 대상이 아닙니다. 2026-12-24에 실제 정책을 읽어 이 범위가
  그대로임을 확인했습니다. 배포된 함수의 실제 역할 교환은 검증되지 않았습니다.
- 배포자 사용자는 콘솔에도 접근할 수 있습니다. 사용자가 직접 비밀번호를 재설정했고 IAM
  사용자 로그인에 성공했다고 알렸습니다. IAM 콘솔에는 MFA와 함께 활성화된 상태로
  표시됩니다.
- **런타임용 정적 IAM 키는 없습니다.** Vercel에서는 `web/lib/account/awsRuntime.ts`가
  DynamoDB와 Secrets Manager 모두에 대해 배포의 OIDC 토큰을 `AWS_ROLE_ARN`의 역할로
  교환하고, 로컬에서는 `codigdex` 프로필을 읽습니다. 프로덕션이 아닌 Vercel 배포와 TLS
  인증서 검증이 꺼진 환경은 거부합니다.
- 공개 문서는 `arn:aws:iam::<ACCOUNT_ID>:role/codigdex-web-runtime` 같은 자리
  표시자를 사용합니다. 실제 계정 ID, ARN, 비밀 값, 운영 기록은 절대 커밋하지 않습니다.

### 계정 비밀 (AWS Secrets Manager)

`web/lib/account/accountCredentials.ts`에 구현되어 있습니다. **비밀, 관련 정책, Vercel
참조는 프로비저닝했지만 이를 사용하는 코드는 배포하지 않았습니다.**

| 항목 | 현재 | 목표 |
| --- | --- | --- |
| `BETTER_AUTH_SECRET` | 새 키는 Secrets Manager에 있고, 이와 다른 이전 키가 Vercel 프로덕션에 남아 있음 | Secrets Manager에만 저장 |
| 소셜 앱 자격 증명 | Google 쌍은 Secrets Manager에 있음. NAVER와 GitHub는 앱만 생성되고 쌍은 병합 안 됨. Kakao 앱은 생성 안 됨 | Secrets Manager에만 저장 |
| Vercel 프로덕션 설정 | URL, 리전, 역할 ARN, 테이블 이름, `CODIGDEX_ACCOUNT_SECRET_ARN`, 이전 비밀 값 | 비밀 값만 없앤 같은 설정 |
| 역할 권한 | DynamoDB 테이블 두 개와 비밀 하나만 읽는 별도 정책 | 변경 없음 |

**참조.** 프로덕션에는 `CODIGDEX_ACCOUNT_SECRET_ARN`이 필요합니다. 값은
`ap-northeast-2`에 있는 `codigdex/production/account` 비밀의 정확한 ARN이며, 마지막
여섯 글자는 AWS가 붙입니다.

```text
arn:aws:secretsmanager:ap-northeast-2:<ACCOUNT_ID>:secret:codigdex/production/account-<SUFFIX>
```

이름이 다르거나, ARN이 불완전하거나, 리전이 `AWS_REGION`과 다르면 거부합니다.
프로덕션은 환경 변수에 비밀 값이 남아 있어도 절대 그 값으로 대체하지 않습니다. 격리된
로컬 개발과 테스트는 ARN이 없을 때 로컬 환경 값을 쓸 수 있습니다. 프로덕션이 아닌 Vercel
배포는 프로덕션 계정 리소스를 불러올 수 없습니다.

**내용.** 비어 있지 않은 문자열로만 이루어진 JSON 객체입니다. `BETTER_AUTH_SECRET`(32자
이상)과 완전한 제공자 쌍 하나 이상이 필요합니다. 허용되는 쌍은 `GOOGLE_`, `NAVER_`,
`KAKAO_`, `GITHUB_`에 각각 `CLIENT_ID`와 `CLIENT_SECRET`을 붙인 것입니다. 구성한 제공자만
넣으며, 알 수 없는 필드, 빈 값, 한쪽만 있는 쌍이 있으면 비밀 전체가 무효입니다. 아래는
자리 표시자입니다.

```json
{
  "BETTER_AUTH_SECRET": "<BETTER_AUTH_SECRET>",
  "GOOGLE_CLIENT_ID": "<GOOGLE_CLIENT_ID>",
  "GOOGLE_CLIENT_SECRET": "<GOOGLE_CLIENT_SECRET>"
}
```

**권한.** 별도의 인라인 정책 두 개가 연결되어 있으며, 원래의 DynamoDB 정책은 그대로입니다.

```bash
# CodigdexReadAccountSecret, 역할 codigdex-web-runtime에 연결
node scripts/deploy/project-iam-policy.mjs <ACCOUNT_ID> --account-secret <SECRET_ARN>
# CodigdexAccountSecretMaintenance, 사용자 codigdex-deployer에 연결
node scripts/deploy/project-iam-policy.mjs <ACCOUNT_ID> --account-secret-maintenance
```

- **런타임 읽기:** 정확히 그 ARN의 `AWSCURRENT` 버전에 대한
  `secretsmanager:GetSecretValue`만 허용합니다.
- **운영자 유지 관리:** `CreateSecret`은 정확한 이름 `codigdex/production/account`에만,
  `DescribeSecret`, `PutSecretValue`, `TagResource`는 그 이름 뒤에 정확히 여섯 글자가
  붙은 비밀(`-??????`)에만 허용합니다. `GetSecretValue`, `ListSecrets`, 삭제, IAM 권한은
  부여하지 않습니다.

따라서 배포자의 Secrets Manager 콘솔에서 목록과 값 보기를 사용하지 못할 수 있으며, 이는
의도한 설계입니다. 범위 안의 작업은 SDK로 동작합니다. 이 제한은 정책 내용에 근거한
것이며, 접근 거부를 확인하는 시험은 실행하지 않았습니다.

`PutSecretValue`는 JSON 문서 전체를 교체합니다. 제공자를 추가하려면
`BETTER_AUTH_SECRET`과 기존의 모든 쌍을 바꾸지 않고 다시 써야 하는데, 배포자는 이 값을
다시 읽을 수 없습니다. 다음 제공자를 추가하기 전에 운영자가 현재 값을 어떻게 제공할지
정해야 합니다. 문서를 채우려고 새 키를 만들어서는 안 됩니다.

비밀은 AWS 관리형 `aws/secretsmanager` 키를 사용합니다. 사용자 지정 KMS 키를 쓰려면
와일드카드가 아닌 정확한 해당 키에 대한 권한을 별도로 검토해야 합니다. 비밀 읽기를
CloudTrail로 감사할 수 있는지는 계정의 실제 로깅 구성에 달려 있으며, 아직 확인하지
않았습니다.

**런타임 동작.**

- 비밀은 런타임에만 프로덕션 OIDC 역할로 읽습니다. 홈 페이지는 동적으로 렌더링되므로
  빌드 중에는 읽지 않습니다. 법률 문서가 게시되지 않은 동안에는 홈 페이지도 읽지 않습니다.
- 서버 인스턴스마다 동시 요청은 한 번의 읽기를 공유하고, 유효한 결과는 5분간
  재사용합니다. 그 뒤에는 새로 읽어야 하며, 실패해도 오래된 값이나 환경 변수로 대체하지
  않습니다.
- 멈춘 OIDC 교환을 포함한 전체 조회에 5초 제한 시간이 있습니다.
- 새로 읽은 값이 같으면 기존 인증 인스턴스를 유지합니다. 계정 삭제처럼 이미 진행 중인
  작업은 시작할 때의 구성으로 끝납니다.

**비밀을 사용할 수 없을 때.** 오류는 비밀 값이나 AWS 세부 정보가 없는 고정 메시지로
바뀌고 계정 API는 `503`을 반환합니다. 홈 페이지는
`codigdex.account.configuration_unavailable`만 기록하고 "저장 없이 체험하기"를 계속
제공합니다. 이 체험은 메모리만 사용하고 계정 요청이나 쓰기를 하지 않으며, 기존 브라우저
저장은 그대로 둡니다.

#### 프로비저닝 기록 (2026-12-24)

- **루트 사용:** 루트 자격은 승인된 초기 설정, 즉 위의 인라인 정책 두 개를 연결하는
  데만 사용했습니다. 이후의 AWS API 작업은 `codigdex` 프로필로 했으며, 비밀도 이
  프로필로 생성하고 초기화했습니다.
- **이전이 아닌 새 키:** 기존 Vercel 값은 표시할 수 없었고 복구 가능한 로컬 사본도 찾지
  못했습니다. 운영자는 AWS용 초기 `BETTER_AUTH_SECRET`을 **새로** 만드는 것을 명시적으로
  승인했습니다. 암호학적으로 안전한 무작위 48바이트를 base64url로 인코딩한 값이며 Vercel
  키와 다릅니다.
- **Google:** 웹 클라이언트의 ID와 비밀 값을 AWS 비밀로 옮겼으며 소스, 로그, 채팅에는
  없습니다. 내려받은 자격 증명 파일 하나는 아래의 메타데이터 확인 후 삭제했습니다.
- **확인:** `DescribeSecret`에서 `AWSCURRENT` 버전이 정확히 하나임을 확인했습니다. 쓰기
  직후의 첫 조회에는 반영이 늦었고, 값을 다시 쓰지 않은 채 이후 조회에서 확인했습니다. 값
  자체를 `GetSecretValue`로 다시 읽지는 않았습니다.
- **기존 데이터:** `DescribeTable`이 보고한 `codigdex-auth`의 대략적인 항목 수는
  0입니다. 이는 사용자나 토큰이 없다는 증거가 **아니며**, 인증 행은 읽지 않았습니다.
- **변경 없음:** 배포, 법률 플래그, 계정 모드는 바꾸지 않았습니다. 이전 Vercel 키는 이전
  배포를 위해 유지합니다.

**전환 전:** 새 키 선택, 기존 데이터, 롤백 호환성을 검토합니다. 이전 키로 암호화한 토큰은
새 키로 복호화할 수 없습니다.

#### Vercel 비밀에서 이전하기

이미 사용자가 있는 환경에도 적용되는 일반 절차입니다. 현재 환경에서는 3단계(CloudTrail
확인 제외)와 4단계를 마쳤고, 2단계는 Google만 마쳤습니다. NAVER와 GitHub는 앱은 있지만
자격 증명이 비밀에 없습니다. 1단계는 승인된 새 키로
대신했으며 기존 데이터 확인이 남아 있습니다. 5단계와 6단계는 수행하지 않았습니다. 외부
변경마다 운영자 승인이 필요합니다.

1. **기존 `BETTER_AUTH_SECRET`을 바이트 단위까지 그대로 유지합니다.** 이 키는 저장된 OAuth
   토큰을 암호화하고 세션과 동의 의도를 서명합니다. Vercel이 민감 값을 보여 주지 않고 다른
   사본도 없다면, 실제 사용자와 토큰이 없음을 확인한 뒤 운영자의 명시적 승인을 받아 키를
   교체해야 합니다. 잃어버린 키로 암호화한 데이터는 새 키를 설정해도 복구할 수 없습니다.
2. 제공자 앱을 만들고 자격 증명을 AWS 비밀에 직접 입력합니다. 채팅, 소스 파일, 로그를
   거쳐 복사하지 않습니다. 완전한 제공자 쌍이 하나 이상 있어야 비밀이 유효합니다.
3. 범위를 제한한 정책을 생성해 연결하고, 암호화 키와 CloudTrail 구성을 확인합니다.
4. Vercel 프로덕션에 `CODIGDEX_ACCOUNT_SECRET_ARN`을 설정합니다.
5. 승인을 받고 남은 법률·제공자 게이트를 충족한 뒤에만 배포합니다. 이어서 실제 OIDC 교환,
   비밀 조회, 동의, 로그인을 검증합니다.
6. 검증이 성공한 뒤에만 기존 Vercel 비밀을 제거합니다. 환경 변수를 읽는 이전 배포로
   롤백하려면 이 값이 필요하며, 키를 교체했다면 그런 롤백은 새 키로 기록한 데이터와
   호환되지 않습니다.

#### 교체

자동으로 교체되는 값은 없습니다. 소셜 클라이언트 비밀 값과 `BETTER_AUTH_SECRET` 모두
마찬가지입니다.

- **제공자 자격 증명:** 새 `AWSCURRENT` 버전은 활성 인스턴스마다 5분 이내에 반영됩니다.
  제공자가 허용한다면 그때까지 이전 자격 증명을 유효하게 유지합니다. 만료되면 캐시된 값을
  다시 쓰지 않을 뿐, 유휴 프로세스의 메모리에서 지워진다는 보장은 없습니다.
- **`BETTER_AUTH_SECRET`:** 바꾸면 세션과 동의 의도가 무효화되고 저장된 암호화 OAuth
  토큰을 읽을 수 없습니다. 일상적인 버전 갱신으로 처리하지 말고 명시적인 이전 또는 교체
  계획을 세워야 합니다.

### 테이블과 CloudFormation 템플릿

실제 테이블은 `node scripts/deploy/account-table-definitions.mjs --print-definitions`
결과로 **AWS CLI에서 직접** 생성했습니다. `infra/aws/account-stack.json`
(`--write-template`로 작성, `--check`로 비교)은 배포된 CloudFormation 스택이
**아닙니다.** 기존 테이블과 함께 쓰려면 먼저 CloudFormation 리소스 가져오기가 필요하며,
그대로 스택을 만들면 기존 테이블 이름과 충돌합니다. 템플릿은 `DeletionPolicy: Retain`을 유지합니다.

## 구성

`web/.env.example`의 변수입니다. 프로덕션 비밀 값은 AWS Secrets Manager에 두고, Vercel에는
참조와 비밀이 아닌 설정만 둡니다. 로컬 개발 값은 추적되지 않는 `.env.local`에 둡니다. 비밀
값은 절대 커밋하지 않습니다.

| 변수 | 용도 |
| --- | --- |
| `NEXT_PUBLIC_CLOUD_SAVE_MODE` | `aws`면 계정 모드, 그 외에는 기존 `localStorage` 동작 유지 |
| `BETTER_AUTH_URL` | 공개 HTTPS 출처(예: `https://codigdex.vercel.app`) |
| `CODIGDEX_ACCOUNT_SECRET_ARN` | 프로덕션 필수. 계정 비밀의 정확한 ARN. 격리된 로컬 개발에서는 비워 둠 |
| `BETTER_AUTH_SECRET` | 프로덕션에서는 비밀 JSON 필드, 로컬에서만 환경 값. 32자 이상 무작위 값. 세션과 동의 의도를 서명하고 OAuth 토큰을 암호화 |
| `AWS_REGION` | `ap-northeast-2` |
| `AWS_PROFILE` | 로컬 전용. 기본값 `codigdex` |
| `AWS_ROLE_ARN` | Vercel 전용. 런타임 역할 ARN |
| `CODIGDEX_AUTH_TABLE`, `CODIGDEX_SAVES_TABLE` | `codigdex-auth`, `codigdex-saves` |
| `GOOGLE_`/`NAVER_`/`KAKAO_`/`GITHUB_` `CLIENT_ID`, `CLIENT_SECRET` | 소셜 앱 자격 증명. 프로덕션에서는 비밀 JSON 필드, 로컬에서만 환경 값 |
| `NEXT_PUBLIC_TERMS_VERSION`, `NEXT_PUBLIC_PRIVACY_VERSION` | 게시된 문서의 `version`과 같아야 함 |
| `NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED` | 게시 후에만 `true` |

비밀 값을 바꾸기 전에 [교체](#교체)를 확인하세요.

### OAuth 콜백 URL

Better Auth는 기본 경로에서 제공자 콜백을 제공합니다.

```text
<BETTER_AUTH_URL>/api/auth/callback/google
<BETTER_AUTH_URL>/api/auth/callback/naver
<BETTER_AUTH_URL>/api/auth/callback/kakao
<BETTER_AUTH_URL>/api/auth/callback/github
```

프로덕션 출처로 각 제공자 콘솔에 정확히 이 주소를 등록합니다. 로그인 후 브라우저는
`/auth/callback`으로 돌아옵니다. 제공자 앱 등록에는 확인된 공개 지원 주소
`codingnanyong@gmail.com`을 사용합니다.

Google 클라이언트는 등록했습니다. 별도의 Google Cloud 프로젝트 `codigdex`에 있는 웹
애플리케이션 `Codigdex Web`입니다. 리디렉션 URI는
`https://codigdex.vercel.app/api/auth/callback/google` 하나뿐이고 JavaScript 원본은
없습니다.

#### 제공자 앱 상태 (2026-12-24)

AWS에 저장된 자격 증명은 Google뿐입니다. 이후 사용자가 NAVER와 GitHub 앱을 만들었습니다.
전체 과정이 연결된 제공자는 아직 없으며 실제 로그인도 검증되지 않았습니다.

| 제공자 | 앱 | 상태 |
| --- | --- | --- |
| Google | 생성됨. 자격 증명은 AWS 비밀에 있음 | 대상은 외부(External), 게시 상태는 테스트(Testing), 테스트 사용자 0명. 실제 로그인은 검증 안 됨 |
| NAVER | 사용자가 생성함. 자격 증명은 AWS 비밀에 없음 | 개발 중 상태: NAVER가 앱을 승인하기 전에는 등록된 멤버만 로그인할 수 있음. 준비한 설정: 필수 프로필 항목은 이메일뿐(제공자 사용자 ID는 기본 제공), PC 웹과 모바일 웹, 서비스 URL `https://codigdex.vercel.app`. 실제 로그인은 검증 안 됨 |
| GitHub | 사용자가 생성함. 자격 증명은 AWS 비밀에 없음 | 준비한 설정: 홈페이지 `https://codigdex.vercel.app`, 와일드카드 일치와 기기 흐름은 끔, "Expire user access tokens"는 켬. 실제 로그인은 검증 안 됨 |
| Kakao | 생성 안 됨. 양식 준비됨 | 개발자 콘솔 로그인은 확인됨. 새 앱 양식을 채웠지만 제출하지 않음 |

- **Google:** 앱은 `openid`, `email`, `profile`만 요청합니다. 기본 신원 범위에 대한 Google의
  예외에 따라, 이 범위만 요청할 때는 사용자를 테스트 사용자 목록에 넣을 필요가 없습니다
  ([Manage App Audience](https://support.google.com/cloud/answer/15549945)).
- **NAVER 검수:** 앱이 개발 중 상태이므로 일반 사용자는 아직 NAVER로 로그인할 수 없습니다. 검수
  승인은 받지 않았습니다. NAVER 로그인을 일반에 공개하기 전에 NAVER 검수 승인을 받아야 하고,
  테스터나 멤버로 미리 등록하지 않은 계정의 로그인이 성공해야 합니다. 등록된 멤버의 로그인
  성공은 일반 사용자가 로그인할 수 있다는 증거가 아닙니다.
- **NAVER와 GitHub:** 생성된 앱에 등록된 콜백 URL은 확인했습니다. 로그인을 시험했다는 뜻은
  아닙니다. 표의 나머지 설정은 앱을 만들기 전에 준비한 값이므로 실제 앱과 일치하는지 확인해야
  합니다. 이 작업에서 GitHub 클라이언트 비밀 값은 생성하지 않았습니다. 현재 인증 키를 보존하면서
  새 자격 증명을 기존 AWS 비밀에 병합하는 작업은 아직 남아 있으며 실행 시점의 사용자 승인이
  필요합니다.
- **GitHub 토큰:** 설치된 Better Auth는 만료되는 GitHub 토큰을 갱신할 수 있습니다. 실제
  GitHub에서는 시험하지 않았습니다.
- **Kakao:** 이메일 동의 항목을 요청하려면 개인 개발자 비즈 앱 전환이 필요할 수 있습니다.
  이는 가능성 있는 선행 조건이며 아직 콘솔에서 확인해야 합니다. 앱 생성에는 사용자 승인이
  필요합니다.

### 법률 게시 게이트

`web/lib/account/legalDocuments.ts`는 `docs/{eng,kor}/TERMS_OF_SERVICE.md`와
`PRIVACY_POLICY.md`를 제공하며, 다음이 모두 충족될 때만 계정 저장을 준비 완료로 봅니다.

- `NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED=true`
- 네 파일 모두 frontmatter에 `status: published`, `YYYY-MM-DD` 형식 `version`,
  미래가 아닌 `effectiveDate`, 비어 있지 않은 `operatorName`과 `contact`
- 각 문서의 버전이 두 언어 모두에서 대응하는 `NEXT_PUBLIC_*_VERSION`과 일치

현재 초안은 `status: draft`이므로 로그인, 동의, 저장은 닫혀 있습니다.

## 비용 알림

`scripts/deploy/cost-budget.mjs`(`--account-id`, `--email`)는
`codigdex-account-monthly-40usd` AWS Budgets 요청을 생성합니다.

- **범위:** 이 테이블만이 아니라 AWS 계정 전체.
- **한도:** 달력 월 기준 USD 40, 세금·크레딧·환불·할인·지원·구독을 포함한 비혼합 비용.
- **알림:** **실제** 비용이 한도의 100%를 넘으면 확인된 운영자 연락처로 이메일 1회.

이는 알림일 뿐이며 AWS는 발동 시 리소스를 중지하거나 차단하지 **않습니다.** 청구
데이터는 몇 시간 늦게 도착할 수 있어 이메일 전에 USD 40을 넘을 수 있습니다. 이전의
50,000원 상당 예산은 교체·삭제되었고 USD 40이 유일한 한도입니다.

## 지금까지의 검증

격리된 실제 AWS QA 실행으로 인증, 저장, 동시 쓰기, 삭제를 다루는 8개 시나리오를
확인했고 이후 테스트 레코드를 제거했습니다. 단위 테스트와 이 QA 실행은 실제 소셜
로그인 검증이 **아닙니다.** 실제 Google, NAVER, Kakao, GitHub 로그인, 콜백, 연결은
테스트하지 않았습니다.

`web/test/sync/`의 로컬 테스트는 계정 생애 주기도 다룹니다.

- 모의 `fetch`로 확인한 네 가지 철회 호출의 요청 형태
- 크기 제한 요청 본문 리더와 라우트의 `413`
- 연결 계정 패널(마지막 수단 보호, 연결 해제 전 플러시, 실패 시 연결 유지)
- 암호화된 픽스처 토큰과 격리된 메모리 어댑터에서 실행한 실제 Better Auth: 연결 해제
  시 소유권·마지막 수단 확인, 연결 해제와 삭제의 최근 세션 게이트, Google 철회 후 인증
  레코드 제거, 제공자에 연결할 수 없을 때도 삭제가 계속되는지 여부

계정 비밀은 모의 AWS 응답을 사용한 로컬 테스트로 공유 읽기, 캐시 만료, 조회 제한 시간,
잘못된 구성 거부, 정확한 IAM 정책, 관리형 키를 사용한 동의 서명, 장애 중 게스트 플레이를
확인합니다. 2026-12-24에 단위·통합 테스트 128개와 브라우저 확인이 로컬에서 통과했고,
일부러 잘못된 ARN을 넣은 빌드도 성공해 빌드가 비밀을 읽지 않음을 확인했습니다. 이 실행은
Kakao 범위 변경 전의 결과이며, 변경 후에는 인증·자격 증명·게시를 다루는 테스트 파일 세
개(33개 테스트)가 통과했습니다. 그중 하나는 실제 Better Auth 제공자로 Kakao 인증 URL을
만들어 범위가 `account_email`뿐임을 확인합니다.

로그인과 회원가입을 분리한 뒤에는 2026-12-24에 계정 테스트(파일 22개, 테스트 140개)와 타입
검사, 관련 파일 린트가 로컬에서 통과했습니다. 그중 두 테스트는 모의 GitHub 엔드포인트와
메모리 어댑터로 실제 Better Auth 콜백을 실행해, 일반 로그인은 미가입 신원의 사용자를 만들지
않고 확인을 마친 회원가입은 사용자를 만들고 동의를 기록하는지 확인합니다. 다른 테스트는 모든
확인 항목이 필수인지, 일반 로그인이 동의를 준비하지 않는지 확인합니다.

NAVER 연결과 언어 관련 변경 뒤에는 2026-12-24에 계정 테스트(파일 22개, 테스트 144개)가 로컬에서
다시 통과했습니다. 그중 두 테스트는 모의 NAVER 엔드포인트와 메모리 어댑터로 실제 Better Auth
콜백을 실행합니다. 최근 세션에서 명시적으로 연결하면 이메일이 미확인이어도 로그인한 사용자에
NAVER가 추가되고, 기존 사용자와 같은 이메일로 NAVER 회원가입을 시도하면 거부되며 아무것도
병합되지 않는지 확인합니다. 다른 테스트는 로그인과 회원가입이 콜백에 언어를 전달하는지, 브라우저
뒤로 가기 후 첫 화면이 복구되는지 확인합니다.

이와 별도로 실제 비밀은 메타데이터로만 확인했고, 실제 역할 신뢰 정책을 읽었습니다
([프로비저닝 기록](#프로비저닝-기록-2026-12-24) 참고).

로컬 테스트는 모의 서비스를 사용한 기능 확인입니다. 실제 OAuth나 Secrets Manager 검증이
**아닙니다.** 실제 앱 자격 증명으로 제공자 철회 엔드포인트를 호출한 적이 없고, 실제
제공자에 대한 토큰 갱신 동작은 검증되지 않았으며, Vercel 역할로 실제 계정 비밀을 읽은 적도
없습니다. 보안 감사나 인증도 아닙니다.

## 활성화 체크리스트

1. 시행일과 법률 초안에 표시된 미확정 사실을 확정하고(`operatorName`은 `codingnanyong`으로
   확정됨) 두 언어의 법률 검토를 완료합니다.
2. 위 콜백 URL로 OAuth 앱 네 개를 등록합니다. ~~Google Cloud 프로젝트, OAuth 브랜딩, 웹
   클라이언트를 만들고 자격 증명을 AWS에 저장하고 Google 대상을 확인하고, NAVER와 GitHub
   앱을 생성하고 콜백 URL을 확인~~(2026-12-24 완료). 남은 항목: NAVER와 GitHub 앱의 나머지 설정을 확인하고,
   공개 활성화 전에 필요한 NAVER 검수 승인을 받고, 작업마다
   실행 시점의 승인을 받아 두 앱의 자격 증명을 AWS 비밀에 병합하고, Kakao 이메일에 비즈 앱
   전환이 필요한지 확인한 뒤 앱을 생성합니다
   ([제공자 앱 상태](#제공자-앱-상태-2026-12-24) 참고). 클라이언트 ID와 비밀 값은
   Vercel이 아니라 AWS 계정 비밀에 직접 넣으며, 그 전에 비밀의 기존 값을 어떻게 제공할지
   정합니다([계정 비밀](#계정-비밀-aws-secrets-manager) 참고).
3. ~~Vercel 프로덕션에 `BETTER_AUTH_URL`, `AWS_ROLE_ARN`, 테이블 이름, 리전을 설정하고,
   계정 비밀을 생성하고, 정책을 연결하고, `CODIGDEX_ACCOUNT_SECRET_ARN`을
   설정합니다~~(2026-12-24 완료). 남은 항목: 새 키 선택·기존 데이터·롤백 호환성 검토,
   문서 버전 설정.
4. 실제 테이블의 TTL 설정(`__ba_ttl`, `expiresAt`)을 확인하고, 시점 복구 여부를 결정하고,
   CloudTrail이 비밀 읽기를 기록하는지와 로그 보관 기간을 확인해 결정 사항을 기록합니다.
5. 통합과 릴리스를 별개의 단계로 진행합니다.
   - **통합:** 검사가 통과한 뒤 PR #292를 `develop`에 병합합니다. `develop`은 통합 브랜치이며
     스테이징 환경이 아닙니다(스테이징 환경은 없습니다). `develop`에 병합해도 프로덕션에
     배포되지 않습니다.
   - **프로덕션 릴리스:** 이후 별도의 승인을 받은 경우에만 `develop`을 `main`에 병합합니다.
     프로덕션에 자동으로 배포되는 브랜치는 `main`뿐입니다.

   프로덕션 릴리스 후 함수가 실제로 `icn1`에서 실행되는지와 AWS로의 OIDC 역할 교환이
   동작하는지 검증하고, 개인정보 처리방침을 위해 수탁자 목록, 국외 이전, 로그 보관
   기간을 확인합니다. 앱은 계정 모드가 켜진 뒤에만 계정 비밀을 읽으므로 비밀 조회는
   7단계에서 검증합니다.
6. 법률 파일 네 개를 모두 게시하고(`status: published`, 일치하는 `version`, 실제
   `effectiveDate`) `NEXT_PUBLIC_ACCOUNT_LEGAL_PUBLISHED=true`를 설정합니다.
7. `NEXT_PUBLIC_CLOUD_SAVE_MODE=aws`를 설정하고 프로덕션에서 OIDC 역할로 계정 비밀을
   읽는지 확인한 뒤, 제공자별로 동의를 거친 회원가입, 회원가입 양식 없는 기존 계정 로그인,
   미가입 신원으로 로그인할 때 계정이 생성되지 않는지, 버전 변경 후 재동의, 명시적 연결, 연결 해제, 새로고침 유지, 다른
   브라우저 불러오기, 충돌, 브라우저 저장 가져오기, 로그아웃, 삭제를 검증합니다. NAVER
   로그인은 검수 승인을 받고, 테스터나 멤버로 미리 등록하지 않은 계정의 로그인이 성공하기
   전에는 일반에 공개하지 않습니다. 이 단계의 검증이 성공하고 롤백 필요성을 검토한 뒤에만 기존 Vercel `BETTER_AUTH_SECRET`을
   제거합니다.
8. 실제 앱 자격 증명으로 제공자별로 삭제가 제공자 측 권한을 실제로 제거하는지(토큰
   갱신 이후 포함), 그리고 철회가 실패하면 제공자 이름만 담은 경고만 남고 Codigdex
   데이터는 그대로 삭제되는지 확인합니다.
9. 예산 이메일이 여전히 운영자 연락처에 도착하는지 확인합니다.
