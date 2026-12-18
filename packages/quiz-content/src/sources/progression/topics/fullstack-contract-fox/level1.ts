import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "API 계약과 호환성: 기본 역할을 구분한다.",
    "API contracts and compatibility: Distinguish basic roles."
  ],
  "example": "GET /orders/{id}\n200: {id: string, total: number}\nvalidate requests + responses; preserve old clients during migration",
  "questions": [
    {
      "prompt": [
        "API 스키마의 역할은?",
        "What is the role of an API schema?"
      ],
      "choices": [
        [
          "필드와 자료형 등 교환 구조를 정의한다",
          "Define exchanged structure such as fields and types"
        ],
        [
          "계약에서 반드시 존재해야 하는 값을 나타낸다",
          "Identify a value whose presence the contract requires"
        ],
        [
          "기존 소비자가 동작하도록 계약을 확장한다",
          "Extend a contract while preserving existing consumers"
        ],
        [
          "숫자의 통화·척도·시간 단위를 명시한다",
          "Specify currency, scale and time units for numbers"
        ]
      ],
      "explanation": [
        "필드와 자료형 등 교환 구조를 정의한다. 상태 코드가 성공이어도 응답 본문은 별도 계약을 지켜야 한다",
        "Define exchanged structure such as fields and types. A successful status code does not remove the response-body contract"
      ],
      "concept": "fullstack-contract-fox/api-schema",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "필수 필드의 역할은?",
        "What is the role of a required field?"
      ],
      "choices": [
        [
          "계약에서 반드시 존재해야 하는 값을 나타낸다",
          "Identify a value whose presence the contract requires"
        ],
        [
          "실패 상태와 기계가 읽을 오류 구조를 정한다",
          "Define failure statuses and machine-readable error structure"
        ],
        [
          "허용된 범주와 미지 값 처리 기준을 정한다",
          "Define allowed categories and unknown-value handling"
        ],
        [
          "시각의 시간대와 형식을 정의한다",
          "Define timestamp format and timezone meaning"
        ]
      ],
      "explanation": [
        "계약에서 반드시 존재해야 하는 값을 나타낸다. 존재 여부와 null 허용 여부는 같은 조건이 아니다",
        "Identify a value whose presence the contract requires. Presence and permission to be null are different conditions"
      ],
      "concept": "fullstack-contract-fox/required-field",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "오류 계약의 역할은?",
        "What is the role of an error contract?"
      ],
      "choices": [
        [
          "실패 상태와 기계가 읽을 오류 구조를 정한다",
          "Define failure statuses and machine-readable error structure"
        ],
        [
          "기존 소비자가 동작하도록 계약을 확장한다",
          "Extend a contract while preserving existing consumers"
        ],
        [
          "여러 응답에 걸친 목록의 순서와 이어 읽기를 정한다",
          "Define list ordering and continuation across responses"
        ],
        [
          "생산자와 소비자의 교환 약속을 확인한다",
          "Verify producer-consumer exchange agreements"
        ]
      ],
      "explanation": [
        "실패 상태와 기계가 읽을 오류 구조를 정한다. 성공 응답만 검증하면 오류 경로의 호환성을 놓친다",
        "Define failure statuses and machine-readable error structure. Validating only success responses misses error-path compatibility"
      ],
      "concept": "fullstack-contract-fox/error-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "호환 가능한 확장의 역할은?",
        "What is the role of a compatible extension?"
      ],
      "choices": [
        [
          "기존 소비자가 동작하도록 계약을 확장한다",
          "Extend a contract while preserving existing consumers"
        ],
        [
          "허용된 범주와 미지 값 처리 기준을 정한다",
          "Define allowed categories and unknown-value handling"
        ],
        [
          "숫자의 통화·척도·시간 단위를 명시한다",
          "Specify currency, scale and time units for numbers"
        ],
        [
          "구·신 계약이 함께 동작하는 전환 기간을 둔다",
          "Provide a transition where old and new contracts coexist"
        ]
      ],
      "explanation": [
        "기존 소비자가 동작하도록 계약을 확장한다. 추가 변경의 호환성도 소비자 동작에 달려 있다",
        "Extend a contract while preserving existing consumers. Compatibility of additive changes still depends on consumer behavior"
      ],
      "concept": "fullstack-contract-fox/compatible-extension",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "열거형 계약의 역할은?",
        "What is the role of an enum contract?"
      ],
      "choices": [
        [
          "허용된 범주와 미지 값 처리 기준을 정한다",
          "Define allowed categories and unknown-value handling"
        ],
        [
          "여러 응답에 걸친 목록의 순서와 이어 읽기를 정한다",
          "Define list ordering and continuation across responses"
        ],
        [
          "시각의 시간대와 형식을 정의한다",
          "Define timestamp format and timezone meaning"
        ],
        [
          "필드와 자료형 등 교환 구조를 정의한다",
          "Define exchanged structure such as fields and types"
        ]
      ],
      "explanation": [
        "허용된 범주와 미지 값 처리 기준을 정한다. 새 열거값은 선택 필드 추가와 다른 소비자 실패를 만들 수 있다",
        "Define allowed categories and unknown-value handling. A new enum value can break consumers differently from an optional-field addition"
      ],
      "concept": "fullstack-contract-fox/enum-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "페이지네이션 계약의 역할은?",
        "What is the role of a pagination contract?"
      ],
      "choices": [
        [
          "여러 응답에 걸친 목록의 순서와 이어 읽기를 정한다",
          "Define list ordering and continuation across responses"
        ],
        [
          "숫자의 통화·척도·시간 단위를 명시한다",
          "Specify currency, scale and time units for numbers"
        ],
        [
          "생산자와 소비자의 교환 약속을 확인한다",
          "Verify producer-consumer exchange agreements"
        ],
        [
          "계약에서 반드시 존재해야 하는 값을 나타낸다",
          "Identify a value whose presence the contract requires"
        ]
      ],
      "explanation": [
        "여러 응답에 걸친 목록의 순서와 이어 읽기를 정한다. 페이지 계약은 크기뿐 아니라 정렬과 변경 중 의미도 포함한다",
        "Define list ordering and continuation across responses. A pagination contract includes ordering and behavior during changes as well as page size"
      ],
      "concept": "fullstack-contract-fox/pagination-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "단위 계약의 역할은?",
        "What is the role of a unit contract?"
      ],
      "choices": [
        [
          "숫자의 통화·척도·시간 단위를 명시한다",
          "Specify currency, scale and time units for numbers"
        ],
        [
          "시각의 시간대와 형식을 정의한다",
          "Define timestamp format and timezone meaning"
        ],
        [
          "구·신 계약이 함께 동작하는 전환 기간을 둔다",
          "Provide a transition where old and new contracts coexist"
        ],
        [
          "실패 상태와 기계가 읽을 오류 구조를 정한다",
          "Define failure statuses and machine-readable error structure"
        ]
      ],
      "explanation": [
        "숫자의 통화·척도·시간 단위를 명시한다. 같은 숫자 자료형도 단위가 다르면 다른 의미다",
        "Specify currency, scale and time units for numbers. The same numeric type can mean different things when units differ"
      ],
      "concept": "fullstack-contract-fox/unit-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "날짜·시간 계약의 역할은?",
        "What is the role of a date-time contract?"
      ],
      "choices": [
        [
          "시각의 시간대와 형식을 정의한다",
          "Define timestamp format and timezone meaning"
        ],
        [
          "생산자와 소비자의 교환 약속을 확인한다",
          "Verify producer-consumer exchange agreements"
        ],
        [
          "필드와 자료형 등 교환 구조를 정의한다",
          "Define exchanged structure such as fields and types"
        ],
        [
          "기존 소비자가 동작하도록 계약을 확장한다",
          "Extend a contract while preserving existing consumers"
        ]
      ],
      "explanation": [
        "시각의 시간대와 형식을 정의한다. 시간대 없는 문자열은 소비자마다 다르게 해석될 수 있다",
        "Define timestamp format and timezone meaning. A string without a timezone may be interpreted differently by consumers"
      ],
      "concept": "fullstack-contract-fox/date-time-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "계약 시험의 역할은?",
        "What is the role of a contract test?"
      ],
      "choices": [
        [
          "생산자와 소비자의 교환 약속을 확인한다",
          "Verify producer-consumer exchange agreements"
        ],
        [
          "구·신 계약이 함께 동작하는 전환 기간을 둔다",
          "Provide a transition where old and new contracts coexist"
        ],
        [
          "계약에서 반드시 존재해야 하는 값을 나타낸다",
          "Identify a value whose presence the contract requires"
        ],
        [
          "허용된 범주와 미지 값 처리 기준을 정한다",
          "Define allowed categories and unknown-value handling"
        ]
      ],
      "explanation": [
        "생산자와 소비자의 교환 약속을 확인한다. 모형과 구현이 함께 잘못되면 모형만의 시험은 불일치를 놓친다",
        "Verify producer-consumer exchange agreements. If the mock and implementation share a mistake, mock-only tests can miss it"
      ],
      "concept": "fullstack-contract-fox/contract-test",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "단계적 계약 이행의 역할은?",
        "What is the role of a staged contract migration?"
      ],
      "choices": [
        [
          "구·신 계약이 함께 동작하는 전환 기간을 둔다",
          "Provide a transition where old and new contracts coexist"
        ],
        [
          "필드와 자료형 등 교환 구조를 정의한다",
          "Define exchanged structure such as fields and types"
        ],
        [
          "실패 상태와 기계가 읽을 오류 구조를 정한다",
          "Define failure statuses and machine-readable error structure"
        ],
        [
          "여러 응답에 걸친 목록의 순서와 이어 읽기를 정한다",
          "Define list ordering and continuation across responses"
        ]
      ],
      "explanation": [
        "구·신 계약이 함께 동작하는 전환 기간을 둔다. 현재 요청이 없다는 사실만으로 모든 지원 소비자의 이행을 보장하지 못한다",
        "Provide a transition where old and new contracts coexist. No current traffic does not guarantee migration of every supported consumer"
      ],
      "concept": "fullstack-contract-fox/staged-contract-migration",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    }
  ]
} satisfies AuthoredLesson;
