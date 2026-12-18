import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "API 계약과 호환성: 구체적인 입력으로 결과를 예측한다.",
    "API contracts and compatibility: Predict results from concrete inputs."
  ],
  "example": "GET /orders/{id}\n200: {id: string, total: number}\nvalidate requests + responses; preserve old clients during migration",
  "questions": [
    {
      "prompt": [
        "계약은 total:number인데 응답은 total:\"12\"다. 판단은?",
        "The contract says total:number but the response contains total:\"12\". What follows?"
      ],
      "choices": [
        [
          "응답이 계약의 자료형과 다르다",
          "The response differs from the contracted type"
        ],
        [
          "문자열이니 숫자 계약을 충족한다",
          "A string satisfies the numeric contract"
        ],
        [
          "HTTP 200이면 형식은 무관하다",
          "HTTP 200 makes type irrelevant"
        ],
        [
          "숫자처럼 보여서 자동 호환이다",
          "Looking numeric guarantees compatibility"
        ]
      ],
      "explanation": [
        "응답이 계약의 자료형과 다르다. 상태 코드가 성공이어도 응답 본문은 별도 계약을 지켜야 한다",
        "The response differs from the contracted type. A successful status code does not remove the response-body contract"
      ],
      "concept": "fullstack-contract-fox/api-schema",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "요청에 필수 email이 없다. 입력 검증 결과는?",
        "A request omits required email. What should input validation do?"
      ],
      "choices": [
        [
          "저장 전에 필수 값 누락을 거부한다",
          "Reject the missing required value before persistence"
        ],
        [
          "누락을 null과 무조건 같은 값으로 저장한다",
          "Persist omission as automatically equivalent to null"
        ],
        [
          "필수 필드는 응답에만 필요하다",
          "Required fields apply only to responses"
        ],
        [
          "저장 후 화면에서만 검사한다",
          "Validate only in the UI after persistence"
        ]
      ],
      "explanation": [
        "저장 전에 필수 값 누락을 거부한다. 존재 여부와 null 허용 여부는 같은 조건이 아니다",
        "Reject the missing required value before persistence. Presence and permission to be null are different conditions"
      ],
      "concept": "fullstack-contract-fox/required-field",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "화면이 INVALID_EMAIL 코드를 처리한다. 오류 문구 번역이 바뀌면 어떻게 분기할까?",
        "The UI handles INVALID_EMAIL. After translating the message, how should branching work?"
      ],
      "choices": [
        [
          "안정된 오류 코드로 분기한다",
          "Branch on the stable error code"
        ],
        [
          "번역된 문장 전체로 분기한다",
          "Branch on the entire translated message"
        ],
        [
          "오류 순번에만 의존한다",
          "Depend only on error order"
        ],
        [
          "모든 400을 동일 사용자 행동으로 처리한다",
          "Treat every 400 as requiring the same user action"
        ]
      ],
      "explanation": [
        "안정된 오류 코드로 분기한다. 성공 응답만 검증하면 오류 경로의 호환성을 놓친다",
        "Branch on the stable error code. Validating only success responses misses error-path compatibility"
      ],
      "concept": "fullstack-contract-fox/error-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "알 수 없는 필드를 무시하는 소비자에 선택 필드를 추가한다. 예상 영향은?",
        "An optional response field is added for consumers that ignore unknown fields. What is expected?"
      ],
      "choices": [
        [
          "기존 필드를 유지하면 이 소비자의 읽기를 깨지 않는다",
          "Keeping existing fields preserves this consumer's reads"
        ],
        [
          "기존 필드 삭제도 자동 안전하다",
          "Removing existing fields is automatically safe"
        ],
        [
          "선택 필드 추가는 반드시 실패한다",
          "Optional-field addition must fail"
        ],
        [
          "알 수 없는 필드를 무시하면 타입 변경도 안전하다",
          "Ignoring unknown fields also makes type changes safe"
        ]
      ],
      "explanation": [
        "기존 필드를 유지하면 이 소비자의 읽기를 깨지 않는다. 추가 변경의 호환성도 소비자 동작에 달려 있다",
        "Keeping existing fields preserves this consumer's reads. Compatibility of additive changes still depends on consumer behavior"
      ],
      "concept": "fullstack-contract-fox/compatible-extension",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "상태는 pending 또는 paid만 허용한다. shipped 입력은?",
        "Only pending and paid are permitted statuses. What about shipped?"
      ],
      "choices": [
        [
          "현재 계약에서는 허용되지 않는다",
          "It is not allowed by the current contract"
        ],
        [
          "새 값이니 현재 계약도 자동 허용한다",
          "A new value is automatically allowed now"
        ],
        [
          "문자열이면 어떤 값도 허용된다",
          "Any string is allowed"
        ],
        [
          "필드가 있으니 범주 검사는 필요 없다",
          "Presence removes the need for category checks"
        ]
      ],
      "explanation": [
        "현재 계약에서는 허용되지 않는다. 새 열거값은 선택 필드 추가와 다른 소비자 실패를 만들 수 있다",
        "It is not allowed by the current contract. A new enum value can break consumers differently from an optional-field addition"
      ],
      "concept": "fullstack-contract-fox/enum-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "커서 응답에 next_cursor가 있다. 다음 페이지 요청에는 무엇을 쓸까?",
        "A cursor response includes next_cursor. What should the next page request use?"
      ],
      "choices": [
        [
          "반환된 커서를 계약된 매개변수로 전달한다",
          "Pass the returned cursor in the contracted parameter"
        ],
        [
          "첫 페이지 커서를 계속 보낸다",
          "Keep sending the first-page cursor"
        ],
        [
          "서버 내부 오프셋을 추측한다",
          "Guess the server's internal offset"
        ],
        [
          "커서를 날짜로 임의 변환한다",
          "Arbitrarily convert the cursor to a date"
        ]
      ],
      "explanation": [
        "반환된 커서를 계약된 매개변수로 전달한다. 페이지 계약은 크기뿐 아니라 정렬과 변경 중 의미도 포함한다",
        "Pass the returned cursor in the contracted parameter. A pagination contract includes ordering and behavior during changes as well as page size"
      ],
      "concept": "fullstack-contract-fox/pagination-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "지연 계약은 밀리초이고 값이 1500이다. 초로 표현하면?",
        "Latency is contracted in milliseconds and equals 1500. What is it in seconds?"
      ],
      "choices": [
        [
          "1.5초",
          "1.5 seconds"
        ],
        [
          "0.0015초",
          "0.0015 seconds"
        ],
        [
          "15초",
          "15 seconds"
        ],
        [
          "1500초",
          "1500 seconds"
        ]
      ],
      "explanation": [
        "1500ms ÷ 1000 = 1.5초다. 숫자 자료형뿐 아니라 단위도 계약에 포함된다.",
        "1500 ms / 1000 = 1.5 seconds. The contract includes units as well as numerical types."
      ],
      "concept": "fullstack-contract-fox/unit-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "2026-01-01T00:00:00Z를 KST로 바꾸면?",
        "What is 2026-01-01T00:00:00Z in KST?"
      ],
      "choices": [
        [
          "2026년 1월 1일 09시",
          "09:00 on January 1, 2026"
        ],
        [
          "2025년 12월 31일 15시",
          "15:00 on December 31, 2025"
        ],
        [
          "2026년 1월 1일 00시",
          "00:00 on January 1, 2026"
        ],
        [
          "2026년 1월 1일 18시",
          "18:00 on January 1, 2026"
        ]
      ],
      "explanation": [
        "KST는 UTC보다 9시간 빠르므로 00:00Z는 같은 날 09:00이다.",
        "KST is nine hours ahead of UTC, so 00:00Z is 09:00 on the same date."
      ],
      "concept": "fullstack-contract-fox/date-time-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "단위 시험은 통과했지만 필드 이름이 바뀌었다. 무엇을 추가할까?",
        "Unit tests pass but a field name changed. What should be added?"
      ],
      "choices": [
        [
          "소비자가 기대하는 요청·응답 계약 검증을 추가한다",
          "Add verification of the request-response contract expected by consumers"
        ],
        [
          "모형 단위 시험만 더 반복한다",
          "Repeat only mock unit tests"
        ],
        [
          "화면 스크린샷만 비교한다",
          "Compare only UI screenshots"
        ],
        [
          "필드 이름 변경을 시험에서 제외한다",
          "Exclude renamed fields from testing"
        ]
      ],
      "explanation": [
        "소비자가 기대하는 요청·응답 계약 검증을 추가한다. 모형과 구현이 함께 잘못되면 모형만의 시험은 불일치를 놓친다",
        "Add verification of the request-response contract expected by consumers. If the mock and implementation share a mistake, mock-only tests can miss it"
      ],
      "concept": "fullstack-contract-fox/contract-test",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "old_name을 new_name으로 바꾸되 구 앱이 남아 있다. 첫 단계는?",
        "old_name must become new_name while old apps remain. What is the first step?"
      ],
      "choices": [
        [
          "두 이름을 지원하는 호환 계층부터 배포한다",
          "Deploy a compatibility layer supporting both names first"
        ],
        [
          "구 필드를 즉시 삭제한다",
          "Delete the old field immediately"
        ],
        [
          "구 앱에 새 필드를 보낸 것으로 이행 완료로 본다",
          "Treat sending the new field to old apps as completed migration"
        ],
        [
          "서버만 새 이름으로 전환한다",
          "Switch only the server to the new name"
        ]
      ],
      "explanation": [
        "두 이름을 지원하는 호환 계층부터 배포한다. 현재 요청이 없다는 사실만으로 모든 지원 소비자의 이행을 보장하지 못한다",
        "Deploy a compatibility layer supporting both names first. No current traffic does not guarantee migration of every supported consumer"
      ],
      "concept": "fullstack-contract-fox/staged-contract-migration",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    }
  ]
} satisfies AuthoredLesson;
