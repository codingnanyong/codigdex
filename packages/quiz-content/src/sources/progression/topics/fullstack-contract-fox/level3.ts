import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "API 계약과 호환성: 관측 증거로 가능한 원인을 좁힌다.",
    "API contracts and compatibility: Narrow explanations using observed evidence."
  ],
  "example": "GET /orders/{id}\n200: {id: string, total: number}\nvalidate requests + responses; preserve old clients during migration",
  "questions": [
    {
      "prompt": [
        "로그: 서버는 200과 문자열 금액, 클라이언트는 숫자 파싱 오류. 근거 있는 진단은?",
        "Log: server returns 200 with a string amount; client reports numeric parsing failure. Which diagnosis is supported?"
      ],
      "choices": [
        [
          "HTTP 성공과 별개로 응답 스키마 불일치가 있다",
          "There is a response-schema mismatch despite HTTP success"
        ],
        [
          "서버 200이 본문 호환성을 증명한다",
          "Server 200 proves body compatibility"
        ],
        [
          "클라이언트 숫자 기대가 계약과 다르다",
          "The client numeric expectation contradicts the contract"
        ],
        [
          "문자열 금액과 오류는 관련 가능성이 없다",
          "The string amount cannot be relevant"
        ]
      ],
      "explanation": [
        "HTTP 성공과 별개로 응답 스키마 불일치가 있다. 상태 코드가 성공이어도 응답 본문은 별도 계약을 지켜야 한다",
        "There is a response-schema mismatch despite HTTP success. A successful status code does not remove the response-body contract"
      ],
      "concept": "fullstack-contract-fox/api-schema",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "일부 요청만 email missing 오류이고 모두 필드가 없다. 무엇이 확인되는가?",
        "Only some requests report email missing and each lacks the field. What is established?"
      ],
      "choices": [
        [
          "누락 요청이 필수 필드 규칙에 걸린다",
          "Omitted values violate the required-field rule"
        ],
        [
          "필수 규칙이 서버에서 적용되지 않는다",
          "The required rule is not applied on the server"
        ],
        [
          "요청 필드가 존재함이 확인됐다",
          "Field presence is verified"
        ],
        [
          "모든 실패는 응답 필드 누락 때문이다",
          "All failures are due to omitted response fields"
        ]
      ],
      "explanation": [
        "누락 요청이 필수 필드 규칙에 걸린다. 존재 여부와 null 허용 여부는 같은 조건이 아니다",
        "Omitted values violate the required-field rule. Presence and permission to be null are different conditions"
      ],
      "concept": "fullstack-contract-fox/required-field",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "로그: status=400, body는 HTML, 클라이언트 JSON 파싱 실패. 무엇이 드러나는가?",
        "Log: status=400, body is HTML, client JSON parsing fails. What is evident?"
      ],
      "choices": [
        [
          "실패 응답 형식이 JSON 오류 계약과 다르다",
          "The failure body differs from the JSON error contract"
        ],
        [
          "JSON 파싱 실패는 서버 성공을 뜻한다",
          "JSON parse failure means server success"
        ],
        [
          "오류 상태라 본문 계약은 적용되지 않는다",
          "Body contracts do not apply to error statuses"
        ],
        [
          "HTML과 JSON은 같은 계약 형식이다",
          "HTML and JSON are the same contract format"
        ]
      ],
      "explanation": [
        "실패 응답 형식이 JSON 오류 계약과 다르다. 성공 응답만 검증하면 오류 경로의 호환성을 놓친다",
        "The failure body differs from the JSON error contract. Validating only success responses misses error-path compatibility"
      ],
      "concept": "fullstack-contract-fox/error-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "구 앱은 전체 객체와 엄격 비교해 새 필드를 거부한다. 무엇이 확인되는가?",
        "An old app uses strict whole-object comparison and rejects a new field. What is established?"
      ],
      "choices": [
        [
          "이 소비자에서는 필드 추가도 호환되지 않는다",
          "For this consumer, even field addition is incompatible"
        ],
        [
          "필드 추가는 모든 소비자에 안전하다",
          "Field additions are safe for every consumer"
        ],
        [
          "구 앱이 알 수 없는 필드를 무시했다",
          "The old app ignored unknown fields"
        ],
        [
          "엄격 비교는 호환성과 무관하다",
          "Strict comparison is irrelevant to compatibility"
        ]
      ],
      "explanation": [
        "이 소비자에서는 필드 추가도 호환되지 않는다. 추가 변경의 호환성도 소비자 동작에 달려 있다",
        "For this consumer, even field addition is incompatible. Compatibility of additive changes still depends on consumer behavior"
      ],
      "concept": "fullstack-contract-fox/compatible-extension",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "서버가 새 상태 refunded를 보내자 구 앱 화면이 빈다. 진단은?",
        "The server sends new status refunded and the old app renders blank. What is the diagnosis?"
      ],
      "choices": [
        [
          "새 범주에 대한 구 소비자 처리가 부족하다",
          "The old consumer lacks handling for the new category"
        ],
        [
          "네트워크가 refunded를 paid로 바꿨다",
          "The network changed refunded to paid"
        ],
        [
          "새 범주는 구 파서에 자동 지원된다",
          "Old parsers automatically support new categories"
        ],
        [
          "공백 화면은 새 범주와 무관함이 확인됐다",
          "Blank rendering is proven unrelated to the new category"
        ]
      ],
      "explanation": [
        "새 범주에 대한 구 소비자 처리가 부족하다. 새 열거값은 선택 필드 추가와 다른 소비자 실패를 만들 수 있다",
        "The old consumer lacks handling for the new category. A new enum value can break consumers differently from an optional-field addition"
      ],
      "concept": "fullstack-contract-fox/enum-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "데이터 추가 중 오프셋 페이지에 같은 ID가 반복된다. 가능한 설명은?",
        "The same ID repeats across offset pages while data is inserted. What is a possible explanation?"
      ],
      "choices": [
        [
          "변하는 목록과 오프셋 경계가 중복을 만들 수 있다",
          "A changing list and offset boundaries can produce duplicates"
        ],
        [
          "반복 ID는 서버 저장 중복을 확정한다",
          "Repeated IDs prove duplicate storage"
        ],
        [
          "오프셋은 변경 중에도 중복을 보장해 막는다",
          "Offsets guarantee no duplicates during changes"
        ],
        [
          "정렬 조건은 페이지 중복과 무관하다",
          "Ordering is irrelevant to page duplicates"
        ]
      ],
      "explanation": [
        "변하는 목록과 오프셋 경계가 중복을 만들 수 있다. 페이지 계약은 크기뿐 아니라 정렬과 변경 중 의미도 포함한다",
        "A changing list and offset boundaries can produce duplicates. A pagination contract includes ordering and behavior during changes as well as page size"
      ],
      "concept": "fullstack-contract-fox/pagination-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "두 서비스 값이 1000배 차이나며 한쪽은 초, 다른 쪽은 밀리초다. 근거 있는 진단은?",
        "Values differ by 1000x; one service uses seconds and the other milliseconds. Which diagnosis is supported?"
      ],
      "choices": [
        [
          "단위 변환 불일치를 조사해야 한다",
          "A unit-conversion mismatch needs investigation"
        ],
        [
          "값이 모두 반드시 손상됐다",
          "Every value must be corrupted"
        ],
        [
          "자료형이 같으므로 단위도 같다",
          "Matching types mean matching units"
        ],
        [
          "1000배 차이는 모두 성능 문제다",
          "Every 1000x difference is a performance issue"
        ]
      ],
      "explanation": [
        "단위 변환 불일치를 조사해야 한다. 같은 숫자 자료형도 단위가 다르면 다른 의미다",
        "A unit-conversion mismatch needs investigation. The same numeric type can mean different things when units differ"
      ],
      "concept": "fullstack-contract-fox/unit-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "같은 순간이 UTC 보고서에서는 12월 31일, KST에서는 1월 1일이다. 진단은?",
        "One instant falls on December 31 in UTC and January 1 in KST. What explains this?"
      ],
      "choices": [
        [
          "날짜 경계가 시간대에 따라 달라진다",
          "Calendar-date boundaries depend on the timezone"
        ],
        [
          "같은 순간이면 날짜는 항상 같다",
          "One instant always has one calendar date"
        ],
        [
          "KST 보고서가 반드시 잘못됐다",
          "The KST report must be wrong"
        ],
        [
          "UTC와 KST는 24시간 차이다",
          "UTC and KST differ by 24 hours"
        ]
      ],
      "explanation": [
        "날짜 경계가 시간대에 따라 달라진다. 시간대 없는 문자열은 소비자마다 다르게 해석될 수 있다",
        "Calendar-date boundaries depend on the timezone. A string without a timezone may be interpreted differently by consumers"
      ],
      "concept": "fullstack-contract-fox/date-time-contract",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "서버 모형만 시험했는데 실제 서버는 필드를 빠뜨린다. 무엇이 한계인가?",
        "Only a server mock was tested, while the real server omits a field. What is the limitation?"
      ],
      "choices": [
        [
          "모형 통과가 실제 생산자의 계약 준수를 증명하지 못한다",
          "Passing a mock test does not prove real-producer conformance"
        ],
        [
          "모형 통과가 실제 서버를 보장한다",
          "Passing the mock guarantees the real server"
        ],
        [
          "실제 필드 누락은 계약 시험 범위 밖이다",
          "Actual field omission is outside contract testing"
        ],
        [
          "생산자 확인은 화면 시험으로 대체된다",
          "UI tests substitute for producer verification"
        ]
      ],
      "explanation": [
        "모형 통과가 실제 생산자의 계약 준수를 증명하지 못한다. 모형과 구현이 함께 잘못되면 모형만의 시험은 불일치를 놓친다",
        "Passing a mock test does not prove real-producer conformance. If the mock and implementation share a mistake, mock-only tests can miss it"
      ],
      "concept": "fullstack-contract-fox/contract-test",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    },
    {
      "prompt": [
        "사용량 로그에 old_name 읽기가 계속 있다. 무엇이 확인되는가?",
        "Usage logs still show reads of old_name. What is established?"
      ],
      "choices": [
        [
          "구 계약을 제거할 준비가 아직 확인되지 않았다",
          "Readiness to remove the old contract is not established"
        ],
        [
          "새 필드를 추가했으니 구 필드는 미사용이다",
          "Adding a new field proves the old field unused"
        ],
        [
          "로그의 구 필드 사용은 제거 준비와 무관하다",
          "Old-field usage is irrelevant to removal readiness"
        ],
        [
          "지원 구 앱이 모두 이행됐다",
          "All supported old apps migrated"
        ]
      ],
      "explanation": [
        "구 계약을 제거할 준비가 아직 확인되지 않았다. 현재 요청이 없다는 사실만으로 모든 지원 소비자의 이행을 보장하지 못한다",
        "Readiness to remove the old contract is not established. No current traffic does not guarantee migration of every supported consumer"
      ],
      "concept": "fullstack-contract-fox/staged-contract-migration",
      "reference": "https://spec.openapis.org/oas/v3.2.1.html"
    }
  ]
} satisfies AuthoredLesson;
