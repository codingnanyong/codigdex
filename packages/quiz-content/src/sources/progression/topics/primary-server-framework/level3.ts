import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "컨트롤러의 검증·매핑·직렬화 실패를 진단합니다.",
    "Diagnose controller validation, mapping and serialization failures."
  ],
  "example": "request DTO -> controller -> service -> response DTO",
  "questions": [
    {
      "prompt": [
        "잘못된 수량이 DB까지 전달됐고 DTO 검증이 없다. 결함 위치는?",
        "An invalid quantity reaches the DB, and no request DTO validation exists. Where is the gap?"
      ],
      "choices": [
        [
          "요청 경계의 검증",
          "Validation at the request boundary"
        ],
        [
          "응답 캐시 만료만",
          "Only response-cache expiry"
        ],
        [
          "DI 컨테이너 수명만",
          "Only DI-container lifetime"
        ],
        [
          "로그 보관만",
          "Only log retention"
        ]
      ],
      "explanation": [
        "외부 입력의 계약을 경계에서 확인해야 합니다.",
        "The external input contract should be checked at the boundary."
      ],
      "concept": "controller-input-validation",
      "reference": "https://docs.nestjs.com/controllers"
    },
    {
      "prompt": [
        "서비스가 NotFound를 반환하지만 API는 200과 null을 준다. 원인은?",
        "The service reports NotFound, but the API returns 200 with null. What is wrong?"
      ],
      "choices": [
        [
          "업무 결과의 HTTP 상태 매핑",
          "HTTP-status mapping of the domain result"
        ],
        [
          "요청 경로 파싱 자체",
          "Request-path parsing itself"
        ],
        [
          "DB 연결 수 자체",
          "The DB connection count itself"
        ],
        [
          "토큰 발급 방식 자체",
          "Token issuance itself"
        ]
      ],
      "explanation": [
        "컨트롤러는 결과를 외부 계약에 맞게 바꿔야 합니다.",
        "The controller must map results to the external contract."
      ],
      "concept": "controller-status-map",
      "reference": "https://docs.nestjs.com/controllers"
    },
    {
      "prompt": [
        "User 객체에 passwordHash가 있는데 응답에 그대로 나온다. 진단은?",
        "A User object contains passwordHash, which appears in responses. What is defective?"
      ],
      "choices": [
        [
          "응답 DTO 필터링·직렬화 경계",
          "Response DTO filtering and serialization boundary"
        ],
        [
          "입력 JSON 파싱 속도",
          "Input JSON parsing speed"
        ],
        [
          "라우트 메서드만",
          "Only the route method"
        ],
        [
          "DB 인덱스만",
          "Only the database index"
        ]
      ],
      "explanation": [
        "내부 모델 전체를 외부 응답으로 노출했습니다.",
        "The internal model was exposed directly as the public response."
      ],
      "concept": "controller-sensitive-output",
      "reference": "https://docs.nestjs.com/controllers"
    },
    {
      "prompt": [
        "서비스는 Promise를 반환하는데 컨트롤러가 완료 전에 성공을 보낸다. 문제는?",
        "A service returns a promise, but the controller reports success before completion. What is the issue?"
      ],
      "choices": [
        [
          "완료·실패가 응답 수명에 연결되지 않았다",
          "Completion and failure are detached from response lifetime"
        ],
        [
          "DTO 키 순서만 다르다",
          "Only DTO key ordering differs"
        ],
        [
          "서비스 이름이 충돌한다",
          "Service names conflict"
        ],
        [
          "HTTP가 비동기를 지원 못 한다",
          "HTTP cannot support asynchronous work"
        ]
      ],
      "explanation": [
        "최종 결과가 필요한 계약이라면 해당 완료를 기다려야 합니다.",
        "A contract requiring the final result must wait for completion."
      ],
      "concept": "controller-unawaited",
      "reference": "https://docs.nestjs.com/controllers"
    },
    {
      "prompt": [
        "사용자 ID를 본문에서만 믿어 다른 계정 조회가 된다. 원인은?",
        "Trusting a body-supplied user ID permits reading another account. What is missing?"
      ],
      "choices": [
        [
          "인증 주체와 대상 자원의 인가 연결",
          "Authorization linking the authenticated principal to the target"
        ],
        [
          "경로 이름 대문자화",
          "Uppercase path names"
        ],
        [
          "더 긴 JSON 파서 제한",
          "A larger JSON parser limit"
        ],
        [
          "응답 압축만",
          "Only response compression"
        ]
      ],
      "explanation": [
        "입력값은 접근 권한의 증거가 아닙니다.",
        "A supplied value is not evidence of permission."
      ],
      "concept": "controller-authorization",
      "reference": "https://docs.nestjs.com/controllers"
    },
    {
      "prompt": [
        "서비스의 도메인 오류 문자열이 바뀌자 컨트롤러 분기가 깨졌다. 원인은?",
        "A changed domain-error message breaks a controller branch. Why?"
      ],
      "choices": [
        [
          "사람용 메시지에 분기 로직이 결합됐다",
          "Branch logic is coupled to human-readable messages"
        ],
        [
          "컨트롤러가 너무 비동기다",
          "The controller is too asynchronous"
        ],
        [
          "요청 ID가 너무 짧다",
          "The request ID is too short"
        ],
        [
          "오류가 반드시 DB 문제다",
          "The error must be a database issue"
        ]
      ],
      "explanation": [
        "안정적인 오류 코드나 타입으로 매핑해야 합니다.",
        "Map using stable error codes or types."
      ],
      "concept": "controller-error-contract",
      "reference": "https://docs.nestjs.com/controllers"
    },
    {
      "prompt": [
        "page='abc'가 NaN이 돼 잘못된 조회가 실행됐다. 원인은?",
        "page='abc' becomes NaN and triggers an invalid query. What is the cause?"
      ],
      "choices": [
        [
          "변환 후 유효성 검사가 빠졌다",
          "Validation after conversion is missing"
        ],
        [
          "응답 상태가 캐시됐다",
          "The response status was cached"
        ],
        [
          "로그 타임스탬프가 UTC다",
          "Log timestamps use UTC"
        ],
        [
          "서비스가 싱글턴이다",
          "The service is a singleton"
        ]
      ],
      "explanation": [
        "숫자로 변환하는 것만으로 유효한 숫자가 보장되지 않습니다.",
        "Numeric conversion alone does not establish a valid number."
      ],
      "concept": "controller-nan",
      "reference": "https://docs.nestjs.com/controllers"
    },
    {
      "prompt": [
        "컨트롤러마다 동일 업무 규칙을 복사해 서로 다른 할인이 적용된다. 진단은?",
        "Copied business rules in controllers now apply different discounts. What is wrong?"
      ],
      "choices": [
        [
          "업무 정책이 여러 요청 어댑터에 분산됐다",
          "Business policy is spread across request adapters"
        ],
        [
          "HTTP 라우트가 모두 필요 없다",
          "All HTTP routes are unnecessary"
        ],
        [
          "응답 DTO는 사용할 수 없다",
          "Response DTOs cannot be used"
        ],
        [
          "미들웨어는 항상 잘못됐다",
          "Middleware is always wrong"
        ]
      ],
      "explanation": [
        "일관돼야 하는 정책을 공통 업무 계층에서 관리해야 합니다.",
        "Manage shared policy in a common business layer."
      ],
      "concept": "controller-policy-duplication",
      "reference": "https://docs.nestjs.com/controllers"
    },
    {
      "prompt": [
        "서비스 반환은 올바른데 날짜 형식이 API 계약과 다르다. 조사 경계는?",
        "The service value is correct, but the API date format violates its contract. Which boundary needs inspection?"
      ],
      "choices": [
        [
          "응답 직렬화·포맷 매핑",
          "Response serialization and formatting"
        ],
        [
          "DB 트랜잭션 잠금만",
          "Only DB transaction locks"
        ],
        [
          "DI 토큰 이름만",
          "Only DI token names"
        ],
        [
          "인증 서명만",
          "Only authentication signatures"
        ]
      ],
      "explanation": [
        "외부 표현의 변환은 값 자체와 별도입니다.",
        "External representation conversion differs from the underlying value."
      ],
      "concept": "controller-date-format",
      "reference": "https://docs.nestjs.com/controllers"
    },
    {
      "prompt": [
        "없는 상품과 DB 장애가 모두 404다. 왜 문제가 되는가?",
        "Both an absent product and a DB outage return 404. Why is this problematic?"
      ],
      "choices": [
        [
          "정상 부재와 서버 실패의 의미를 혼동한다",
          "It conflates legitimate absence with server failure"
        ],
        [
          "404가 항상 성공이기 때문이다",
          "Because 404 always means success"
        ],
        [
          "서비스 계층이 필요 없어지기 때문이다",
          "Because the service layer becomes unnecessary"
        ],
        [
          "JSON 타입이 항상 바뀐다",
          "Because JSON types always change"
        ]
      ],
      "explanation": [
        "오류 종류를 구분해야 클라이언트와 운영자가 올바르게 대응합니다.",
        "Distinct error categories enable appropriate client and operator behavior."
      ],
      "concept": "controller-error-distinction",
      "reference": "https://docs.nestjs.com/controllers"
    }
  ]
} satisfies AuthoredLesson;
