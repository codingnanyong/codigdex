import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "API 계약과 호환성: 경계와 실패 조건을 검증한다.",
    "API contracts and compatibility: Verify boundaries and failure conditions."
  ],
  "example": "GET /orders/{id}\n200: {id: string, total: number}\nvalidate requests + responses; preserve old clients during migration",
  "questions": [
    {
      "prompt": [
        "숫자 금액의 모형 응답만 통과했다. 실제 서버 직렬화의 빠진 계약 검증은?",
        "Only a mock numeric-amount response passed. What contract verification is missing for actual server serialization?"
      ],
      "choices": [
        [
          "실제 응답을 스키마로 검증하고 숫자 대신 문자열인 사례를 거부한다",
          "Validate real responses against the schema and reject a string substituted for a number"
        ],
        [
          "필드 누락·null·유효 값을 각각 계약 기준으로 검사한다",
          "Check omitted, null and valid values separately against the contract"
        ],
        [
          "실제 구 버전 파서에 새 응답을 넣어 알 수 없는 필드 처리를 확인한다",
          "Feed the new response to the actual old parser and check unknown-field handling"
        ],
        [
          "알려진 2초 사례가 2000ms로 왕복하는지 확인한다",
          "Check that a known two-second case round-trips as 2000 ms"
        ]
      ],
      "explanation": [
        "실제 응답을 스키마로 검증하고 숫자 대신 문자열인 사례를 거부한다. 상태 코드가 성공이어도 응답 본문은 별도 계약을 지켜야 한다",
        "Validate real responses against the schema and reject a string substituted for a number. A successful status code does not remove the response-body contract"
      ],
      "concept": "fullstack-contract-fox/api-schema",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "email이 있는 요청만 통과했다. 필수·null 규칙을 검증할 경계는?",
        "Only requests containing email passed. Which boundaries verify required and null rules?"
      ],
      "choices": [
        [
          "필드 누락·null·유효 값을 각각 계약 기준으로 검사한다",
          "Check omitted, null and valid values separately against the contract"
        ],
        [
          "실제 검증 실패에서 상태·오류 코드·본문 자료형을 확인한다",
          "Check status, error code and body types on a real validation failure"
        ],
        [
          "알려진 값·미지 값·null의 소비자 분기를 각각 실행한다",
          "Exercise consumer branches for known, unknown and null values"
        ],
        [
          "자정 전후와 오프셋 포함·누락 입력의 해석을 확인한다",
          "Check interpretation around midnight and with included or omitted offsets"
        ]
      ],
      "explanation": [
        "필드 누락·null·유효 값을 각각 계약 기준으로 검사한다. 존재 여부와 null 허용 여부는 같은 조건이 아니다",
        "Check omitted, null and valid values separately against the contract. Presence and permission to be null are different conditions"
      ],
      "concept": "fullstack-contract-fox/required-field",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "200 응답만 JSON으로 확인했다. 검증 실패 경로의 빠진 계약 시험은?",
        "Only 200 responses were checked as JSON. Which contract test is missing for validation failures?"
      ],
      "choices": [
        [
          "실제 검증 실패에서 상태·오류 코드·본문 자료형을 확인한다",
          "Check status, error code and body types on a real validation failure"
        ],
        [
          "실제 구 버전 파서에 새 응답을 넣어 알 수 없는 필드 처리를 확인한다",
          "Feed the new response to the actual old parser and check unknown-field handling"
        ],
        [
          "페이지 사이에 삽입·삭제하며 ID 중복·누락과 정렬 규칙을 확인한다",
          "Insert and delete between pages and check duplicate IDs, omissions and ordering rules"
        ],
        [
          "필수 필드를 제거한 생산자 변형에서 시험이 실패하는지 본다",
          "Check that a producer variant missing a required field fails the test"
        ]
      ],
      "explanation": [
        "실제 검증 실패에서 상태·오류 코드·본문 자료형을 확인한다. 성공 응답만 검증하면 오류 경로의 호환성을 놓친다",
        "Check status, error code and body types on a real validation failure. Validating only success responses misses error-path compatibility"
      ],
      "concept": "fullstack-contract-fox/error-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "느슨한 새 파서만 통과했다. 엄격한 구 앱에 선택 필드를 추가하기 전 필요한 검증은?",
        "Only a permissive new parser passed. What is needed before adding a field for strict old apps?"
      ],
      "choices": [
        [
          "실제 구 버전 파서에 새 응답을 넣어 알 수 없는 필드 처리를 확인한다",
          "Feed the new response to the actual old parser and check unknown-field handling"
        ],
        [
          "알려진 값·미지 값·null의 소비자 분기를 각각 실행한다",
          "Exercise consumer branches for known, unknown and null values"
        ],
        [
          "알려진 2초 사례가 2000ms로 왕복하는지 확인한다",
          "Check that a known two-second case round-trips as 2000 ms"
        ],
        [
          "지원 버전별 구 필드 사용량과 호환 시험을 함께 확인한다",
          "Check old-field usage and compatibility tests across supported versions"
        ]
      ],
      "explanation": [
        "실제 구 버전 파서에 새 응답을 넣어 알 수 없는 필드 처리를 확인한다. 추가 변경의 호환성도 소비자 동작에 달려 있다",
        "Feed the new response to the actual old parser and check unknown-field handling. Compatibility of additive changes still depends on consumer behavior"
      ],
      "concept": "fullstack-contract-fox/compatible-extension",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "known 상태만 화면 시험을 통과했다. enum 확장 전 빠진 경계는?",
        "Only known statuses passed UI tests. Which boundary is missing before enum expansion?"
      ],
      "choices": [
        [
          "알려진 값·미지 값·null의 소비자 분기를 각각 실행한다",
          "Exercise consumer branches for known, unknown and null values"
        ],
        [
          "페이지 사이에 삽입·삭제하며 ID 중복·누락과 정렬 규칙을 확인한다",
          "Insert and delete between pages and check duplicate IDs, omissions and ordering rules"
        ],
        [
          "자정 전후와 오프셋 포함·누락 입력의 해석을 확인한다",
          "Check interpretation around midnight and with included or omitted offsets"
        ],
        [
          "실제 응답을 스키마로 검증하고 숫자 대신 문자열인 사례를 거부한다",
          "Validate real responses against the schema and reject a string substituted for a number"
        ]
      ],
      "explanation": [
        "알려진 값·미지 값·null의 소비자 분기를 각각 실행한다. 새 열거값은 선택 필드 추가와 다른 소비자 실패를 만들 수 있다",
        "Exercise consumer branches for known, unknown and null values. A new enum value can break consumers differently from an optional-field addition"
      ],
      "concept": "fullstack-contract-fox/enum-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "정지한 목록에서만 페이지가 맞았다. 동시에 항목이 추가될 때 필요한 검증은?",
        "Pagination passed only on a static list. Which check is needed when items are added concurrently?"
      ],
      "choices": [
        [
          "페이지 사이에 삽입·삭제하며 ID 중복·누락과 정렬 규칙을 확인한다",
          "Insert and delete between pages and check duplicate IDs, omissions and ordering rules"
        ],
        [
          "알려진 2초 사례가 2000ms로 왕복하는지 확인한다",
          "Check that a known two-second case round-trips as 2000 ms"
        ],
        [
          "필수 필드를 제거한 생산자 변형에서 시험이 실패하는지 본다",
          "Check that a producer variant missing a required field fails the test"
        ],
        [
          "필드 누락·null·유효 값을 각각 계약 기준으로 검사한다",
          "Check omitted, null and valid values separately against the contract"
        ]
      ],
      "explanation": [
        "페이지 사이에 삽입·삭제하며 ID 중복·누락과 정렬 규칙을 확인한다. 페이지 계약은 크기뿐 아니라 정렬과 변경 중 의미도 포함한다",
        "Insert and delete between pages and check duplicate IDs, omissions and ordering rules. A pagination contract includes ordering and behavior during changes as well as page size"
      ],
      "concept": "fullstack-contract-fox/pagination-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "단위 변환은 0만 시험했다. 0이 아닌 값에서 ms·s 차이를 잡을 검증은?",
        "Unit conversion was tested only with zero. Which check catches ms-versus-s errors for nonzero values?"
      ],
      "choices": [
        [
          "알려진 2초 사례가 2000ms로 왕복하는지 확인한다",
          "Check that a known two-second case round-trips as 2000 ms"
        ],
        [
          "자정 전후와 오프셋 포함·누락 입력의 해석을 확인한다",
          "Check interpretation around midnight and with included or omitted offsets"
        ],
        [
          "지원 버전별 구 필드 사용량과 호환 시험을 함께 확인한다",
          "Check old-field usage and compatibility tests across supported versions"
        ],
        [
          "실제 검증 실패에서 상태·오류 코드·본문 자료형을 확인한다",
          "Check status, error code and body types on a real validation failure"
        ]
      ],
      "explanation": [
        "알려진 2초 사례가 2000ms로 왕복하는지 확인한다. 같은 숫자 자료형도 단위가 다르면 다른 의미다",
        "Check that a known two-second case round-trips as 2000 ms. The same numeric type can mean different things when units differ"
      ],
      "concept": "fullstack-contract-fox/unit-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "정오 UTC만 시험했다. 시간대 누락과 날짜 전환의 빠진 경계는?",
        "Only noon UTC was tested. Which boundaries are missing for omitted timezones and date changes?"
      ],
      "choices": [
        [
          "자정 전후와 오프셋 포함·누락 입력의 해석을 확인한다",
          "Check interpretation around midnight and with included or omitted offsets"
        ],
        [
          "필수 필드를 제거한 생산자 변형에서 시험이 실패하는지 본다",
          "Check that a producer variant missing a required field fails the test"
        ],
        [
          "실제 응답을 스키마로 검증하고 숫자 대신 문자열인 사례를 거부한다",
          "Validate real responses against the schema and reject a string substituted for a number"
        ],
        [
          "실제 구 버전 파서에 새 응답을 넣어 알 수 없는 필드 처리를 확인한다",
          "Feed the new response to the actual old parser and check unknown-field handling"
        ]
      ],
      "explanation": [
        "자정 전후와 오프셋 포함·누락 입력의 해석을 확인한다. 시간대 없는 문자열은 소비자마다 다르게 해석될 수 있다",
        "Check interpretation around midnight and with included or omitted offsets. A string without a timezone may be interpreted differently by consumers"
      ],
      "concept": "fullstack-contract-fox/date-time-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "계약 시험은 전부 초록이지만 필수 필드를 뺀 구현도 통과한다. 필요한 검증은?",
        "All contract tests are green, but an implementation missing a required field also passes. What verification is needed?"
      ],
      "choices": [
        [
          "필수 필드를 제거한 생산자 변형에서 시험이 실패하는지 본다",
          "Check that a producer variant missing a required field fails the test"
        ],
        [
          "지원 버전별 구 필드 사용량과 호환 시험을 함께 확인한다",
          "Check old-field usage and compatibility tests across supported versions"
        ],
        [
          "필드 누락·null·유효 값을 각각 계약 기준으로 검사한다",
          "Check omitted, null and valid values separately against the contract"
        ],
        [
          "알려진 값·미지 값·null의 소비자 분기를 각각 실행한다",
          "Exercise consumer branches for known, unknown and null values"
        ]
      ],
      "explanation": [
        "필수 필드를 제거한 생산자 변형에서 시험이 실패하는지 본다. 모형과 구현이 함께 잘못되면 모형만의 시험은 불일치를 놓친다",
        "Check that a producer variant missing a required field fails the test. If the mock and implementation share a mistake, mock-only tests can miss it"
      ],
      "concept": "fullstack-contract-fox/contract-test",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "새 앱만 구 필드 제거 시험을 통과했다. 지원 중인 구 앱의 빠진 검증은?",
        "Only the new app passed old-field removal tests. What verification is missing for supported old apps?"
      ],
      "choices": [
        [
          "지원 버전별 구 필드 사용량과 호환 시험을 함께 확인한다",
          "Check old-field usage and compatibility tests across supported versions"
        ],
        [
          "실제 응답을 스키마로 검증하고 숫자 대신 문자열인 사례를 거부한다",
          "Validate real responses against the schema and reject a string substituted for a number"
        ],
        [
          "실제 검증 실패에서 상태·오류 코드·본문 자료형을 확인한다",
          "Check status, error code and body types on a real validation failure"
        ],
        [
          "페이지 사이에 삽입·삭제하며 ID 중복·누락과 정렬 규칙을 확인한다",
          "Insert and delete between pages and check duplicate IDs, omissions and ordering rules"
        ]
      ],
      "explanation": [
        "지원 버전별 구 필드 사용량과 호환 시험을 함께 확인한다. 현재 요청이 없다는 사실만으로 모든 지원 소비자의 이행을 보장하지 못한다",
        "Check old-field usage and compatibility tests across supported versions. No current traffic does not guarantee migration of every supported consumer"
      ],
      "concept": "fullstack-contract-fox/staged-contract-migration",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    }
  ]
} satisfies AuthoredLesson;
