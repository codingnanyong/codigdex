import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "API 계약과 호환성: 제약을 통합하고 실행·검증 계획을 고른다.",
    "API contracts and compatibility: Combine constraints into an action and verification plan."
  ],
  "example": "GET /orders/{id}\n200: {id: string, total: number}\nvalidate requests + responses; preserve old clients during migration",
  "questions": [
    {
      "prompt": [
        "여러 클라이언트가 total:number를 쓴다. 서버 직렬화 변경 계획은?",
        "Several clients use total:number. How should a server serialization change be managed?"
      ],
      "choices": [
        [
          "숫자 계약을 유지하고 구 클라이언트 사례로 응답 검증을 실행한다",
          "Preserve the numeric contract and validate responses using old-client fixtures"
        ],
        [
          "전환 기간의 선택 필드나 서버 기본값을 설계하고 구 요청 회귀 시험 후 강화한다",
          "Design an optional field or server default during migration, test old requests, then tighten the rule"
        ],
        [
          "구 응답 형식을 유지하는 경로를 두고 버전별 계약 시험 후 점진 이행한다",
          "Keep a path preserving the old response shape and migrate gradually after per-version contract tests"
        ],
        [
          "통화와 최소 단위를 명시하고 대표 통화·반올림 경계를 계약 시험한다",
          "Specify currency and minor units, then contract-test representative currencies and rounding boundaries"
        ]
      ],
      "explanation": [
        "숫자 계약을 유지하고 구 클라이언트 사례로 응답 검증을 실행한다. 상태 코드가 성공이어도 응답 본문은 별도 계약을 지켜야 한다",
        "Preserve the numeric contract and validate responses using old-client fixtures. A successful status code does not remove the response-body contract"
      ],
      "concept": "fullstack-contract-fox/api-schema",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "새 필수 필드를 구 앱은 보내지 못한다. 호환 이행 계획은?",
        "An old app cannot send a new required field. Which compatibility migration fits?"
      ],
      "choices": [
        [
          "전환 기간의 선택 필드나 서버 기본값을 설계하고 구 요청 회귀 시험 후 강화한다",
          "Design an optional field or server default during migration, test old requests, then tighten the rule"
        ],
        [
          "오류 출처별 계약과 안전한 파싱 대체 동작을 정하고 각각 시험한다",
          "Define contracts and safe parsing fallbacks for each error source, then test each"
        ],
        [
          "버전별 표현이나 안전한 미지 값 정책을 정하고 구 앱 표시를 검증한다",
          "Define version-specific representation or a safe unknown-value policy and verify old-app rendering"
        ],
        [
          "순간과 지역 표시 규칙을 구분해 정의하고 시간대 왕복·자정 경계를 시험한다",
          "Define instant and local-display rules separately and test timezone round-trips and midnight boundaries"
        ]
      ],
      "explanation": [
        "전환 기간의 선택 필드나 서버 기본값을 설계하고 구 요청 회귀 시험 후 강화한다. 존재 여부와 null 허용 여부는 같은 조건이 아니다",
        "Design an optional field or server default during migration, test old requests, then tighten the rule. Presence and permission to be null are different conditions"
      ],
      "concept": "fullstack-contract-fox/required-field",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "프록시와 앱이 서로 다른 오류를 만든다. 통합 계획은?",
        "A proxy and application produce different errors. Which integration plan fits?"
      ],
      "choices": [
        [
          "오류 출처별 계약과 안전한 파싱 대체 동작을 정하고 각각 시험한다",
          "Define contracts and safe parsing fallbacks for each error source, then test each"
        ],
        [
          "구 응답 형식을 유지하는 경로를 두고 버전별 계약 시험 후 점진 이행한다",
          "Keep a path preserving the old response shape and migrate gradually after per-version contract tests"
        ],
        [
          "안정 정렬과 커서 의미를 정의하고 동시 변경 하의 페이지 경계를 검증한다",
          "Define stable ordering and cursor semantics, then verify page boundaries under concurrent changes"
        ],
        [
          "지원 중인 소비자 계약을 실제 생산자에 실행하고 실패 시 배포를 막는다",
          "Run supported consumer contracts against the real producer and block deployment on failure"
        ]
      ],
      "explanation": [
        "오류 출처별 계약과 안전한 파싱 대체 동작을 정하고 각각 시험한다. 성공 응답만 검증하면 오류 경로의 호환성을 놓친다",
        "Define contracts and safe parsing fallbacks for each error source, then test each. Validating only success responses misses error-path compatibility"
      ],
      "concept": "fullstack-contract-fox/error-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "서버를 먼저 배포해야 하고 엄격한 구 앱이 남아 있다. 계획은?",
        "The server must deploy first and strict old apps remain. Which plan fits?"
      ],
      "choices": [
        [
          "구 응답 형식을 유지하는 경로를 두고 버전별 계약 시험 후 점진 이행한다",
          "Keep a path preserving the old response shape and migrate gradually after per-version contract tests"
        ],
        [
          "버전별 표현이나 안전한 미지 값 정책을 정하고 구 앱 표시를 검증한다",
          "Define version-specific representation or a safe unknown-value policy and verify old-app rendering"
        ],
        [
          "통화와 최소 단위를 명시하고 대표 통화·반올림 경계를 계약 시험한다",
          "Specify currency and minor units, then contract-test representative currencies and rounding boundaries"
        ],
        [
          "지원 기간·사용 증거·복구 경로를 정하고 구 앱 복귀 사례를 시험한 뒤 제거한다",
          "Define support windows, usage evidence and recovery paths, then test returning old apps before removal"
        ]
      ],
      "explanation": [
        "구 응답 형식을 유지하는 경로를 두고 버전별 계약 시험 후 점진 이행한다. 추가 변경의 호환성도 소비자 동작에 달려 있다",
        "Keep a path preserving the old response shape and migrate gradually after per-version contract tests. Compatibility of additive changes still depends on consumer behavior"
      ],
      "concept": "fullstack-contract-fox/compatible-extension",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "새 상태를 빨리 도입해야 하나 구 앱은 업데이트가 느리다. 계획은?",
        "A new status is urgent but old apps update slowly. Which plan fits?"
      ],
      "choices": [
        [
          "버전별 표현이나 안전한 미지 값 정책을 정하고 구 앱 표시를 검증한다",
          "Define version-specific representation or a safe unknown-value policy and verify old-app rendering"
        ],
        [
          "안정 정렬과 커서 의미를 정의하고 동시 변경 하의 페이지 경계를 검증한다",
          "Define stable ordering and cursor semantics, then verify page boundaries under concurrent changes"
        ],
        [
          "순간과 지역 표시 규칙을 구분해 정의하고 시간대 왕복·자정 경계를 시험한다",
          "Define instant and local-display rules separately and test timezone round-trips and midnight boundaries"
        ],
        [
          "숫자 계약을 유지하고 구 클라이언트 사례로 응답 검증을 실행한다",
          "Preserve the numeric contract and validate responses using old-client fixtures"
        ]
      ],
      "explanation": [
        "버전별 표현이나 안전한 미지 값 정책을 정하고 구 앱 표시를 검증한다. 새 열거값은 선택 필드 추가와 다른 소비자 실패를 만들 수 있다",
        "Define version-specific representation or a safe unknown-value policy and verify old-app rendering. A new enum value can break consumers differently from an optional-field addition"
      ],
      "concept": "fullstack-contract-fox/enum-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "목록이 빠르게 변하고 사용자는 이어 읽어야 한다. 계획은?",
        "The list changes quickly and users need continuation. Which plan fits?"
      ],
      "choices": [
        [
          "안정 정렬과 커서 의미를 정의하고 동시 변경 하의 페이지 경계를 검증한다",
          "Define stable ordering and cursor semantics, then verify page boundaries under concurrent changes"
        ],
        [
          "통화와 최소 단위를 명시하고 대표 통화·반올림 경계를 계약 시험한다",
          "Specify currency and minor units, then contract-test representative currencies and rounding boundaries"
        ],
        [
          "지원 중인 소비자 계약을 실제 생산자에 실행하고 실패 시 배포를 막는다",
          "Run supported consumer contracts against the real producer and block deployment on failure"
        ],
        [
          "전환 기간의 선택 필드나 서버 기본값을 설계하고 구 요청 회귀 시험 후 강화한다",
          "Design an optional field or server default during migration, test old requests, then tighten the rule"
        ]
      ],
      "explanation": [
        "안정 정렬과 커서 의미를 정의하고 동시 변경 하의 페이지 경계를 검증한다. 페이지 계약은 크기뿐 아니라 정렬과 변경 중 의미도 포함한다",
        "Define stable ordering and cursor semantics, then verify page boundaries under concurrent changes. A pagination contract includes ordering and behavior during changes as well as page size"
      ],
      "concept": "fullstack-contract-fox/pagination-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "통화별 소수 자릿수가 다르고 금액 오류는 치명적이다. 계획은?",
        "Currency decimal scales differ and amount errors are critical. Which plan fits?"
      ],
      "choices": [
        [
          "통화와 최소 단위를 명시하고 대표 통화·반올림 경계를 계약 시험한다",
          "Specify currency and minor units, then contract-test representative currencies and rounding boundaries"
        ],
        [
          "순간과 지역 표시 규칙을 구분해 정의하고 시간대 왕복·자정 경계를 시험한다",
          "Define instant and local-display rules separately and test timezone round-trips and midnight boundaries"
        ],
        [
          "지원 기간·사용 증거·복구 경로를 정하고 구 앱 복귀 사례를 시험한 뒤 제거한다",
          "Define support windows, usage evidence and recovery paths, then test returning old apps before removal"
        ],
        [
          "오류 출처별 계약과 안전한 파싱 대체 동작을 정하고 각각 시험한다",
          "Define contracts and safe parsing fallbacks for each error source, then test each"
        ]
      ],
      "explanation": [
        "통화와 최소 단위를 명시하고 대표 통화·반올림 경계를 계약 시험한다. 같은 숫자 자료형도 단위가 다르면 다른 의미다",
        "Specify currency and minor units, then contract-test representative currencies and rounding boundaries. The same numeric type can mean different things when units differ"
      ],
      "concept": "fullstack-contract-fox/unit-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "여러 나라 앱이 예약 시각을 공유한다. 계획은?",
        "Apps in several countries share appointment times. Which plan fits?"
      ],
      "choices": [
        [
          "순간과 지역 표시 규칙을 구분해 정의하고 시간대 왕복·자정 경계를 시험한다",
          "Define instant and local-display rules separately and test timezone round-trips and midnight boundaries"
        ],
        [
          "지원 중인 소비자 계약을 실제 생산자에 실행하고 실패 시 배포를 막는다",
          "Run supported consumer contracts against the real producer and block deployment on failure"
        ],
        [
          "숫자 계약을 유지하고 구 클라이언트 사례로 응답 검증을 실행한다",
          "Preserve the numeric contract and validate responses using old-client fixtures"
        ],
        [
          "구 응답 형식을 유지하는 경로를 두고 버전별 계약 시험 후 점진 이행한다",
          "Keep a path preserving the old response shape and migrate gradually after per-version contract tests"
        ]
      ],
      "explanation": [
        "순간과 지역 표시 규칙을 구분해 정의하고 시간대 왕복·자정 경계를 시험한다. 시간대 없는 문자열은 소비자마다 다르게 해석될 수 있다",
        "Define instant and local-display rules separately and test timezone round-trips and midnight boundaries. A string without a timezone may be interpreted differently by consumers"
      ],
      "concept": "fullstack-contract-fox/date-time-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "여러 앱 버전이 한 서버를 사용한다. 배포 관문 계획은?",
        "Several app versions use one server. Which deployment gate fits?"
      ],
      "choices": [
        [
          "지원 중인 소비자 계약을 실제 생산자에 실행하고 실패 시 배포를 막는다",
          "Run supported consumer contracts against the real producer and block deployment on failure"
        ],
        [
          "지원 기간·사용 증거·복구 경로를 정하고 구 앱 복귀 사례를 시험한 뒤 제거한다",
          "Define support windows, usage evidence and recovery paths, then test returning old apps before removal"
        ],
        [
          "전환 기간의 선택 필드나 서버 기본값을 설계하고 구 요청 회귀 시험 후 강화한다",
          "Design an optional field or server default during migration, test old requests, then tighten the rule"
        ],
        [
          "버전별 표현이나 안전한 미지 값 정책을 정하고 구 앱 표시를 검증한다",
          "Define version-specific representation or a safe unknown-value policy and verify old-app rendering"
        ]
      ],
      "explanation": [
        "지원 중인 소비자 계약을 실제 생산자에 실행하고 실패 시 배포를 막는다. 모형과 구현이 함께 잘못되면 모형만의 시험은 불일치를 놓친다",
        "Run supported consumer contracts against the real producer and block deployment on failure. If the mock and implementation share a mistake, mock-only tests can miss it"
      ],
      "concept": "fullstack-contract-fox/contract-test",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "새 필드는 배포됐지만 일부 오프라인 앱이 돌아올 수 있다. 제거 계획은?",
        "The new field is deployed but offline apps may return. Which removal plan fits?"
      ],
      "choices": [
        [
          "지원 기간·사용 증거·복구 경로를 정하고 구 앱 복귀 사례를 시험한 뒤 제거한다",
          "Define support windows, usage evidence and recovery paths, then test returning old apps before removal"
        ],
        [
          "숫자 계약을 유지하고 구 클라이언트 사례로 응답 검증을 실행한다",
          "Preserve the numeric contract and validate responses using old-client fixtures"
        ],
        [
          "오류 출처별 계약과 안전한 파싱 대체 동작을 정하고 각각 시험한다",
          "Define contracts and safe parsing fallbacks for each error source, then test each"
        ],
        [
          "안정 정렬과 커서 의미를 정의하고 동시 변경 하의 페이지 경계를 검증한다",
          "Define stable ordering and cursor semantics, then verify page boundaries under concurrent changes"
        ]
      ],
      "explanation": [
        "지원 기간·사용 증거·복구 경로를 정하고 구 앱 복귀 사례를 시험한 뒤 제거한다. 현재 요청이 없다는 사실만으로 모든 지원 소비자의 이행을 보장하지 못한다",
        "Define support windows, usage evidence and recovery paths, then test returning old apps before removal. No current traffic does not guarantee migration of every supported consumer"
      ],
      "concept": "fullstack-contract-fox/staged-contract-migration",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    }
  ]
} satisfies AuthoredLesson;
