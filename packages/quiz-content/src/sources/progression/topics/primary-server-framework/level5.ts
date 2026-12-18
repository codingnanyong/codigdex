import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "DI의 수명·범위·교체 가능성·정리를 함께 설계합니다.",
    "Combine dependency injection lifetimes, scopes, substitution and cleanup."
  ],
  "example": "token PaymentGateway -> adapter; request data stays request-scoped",
  "questions": [
    {
      "prompt": [
        "결제 어댑터를 교체하되 업무 코드는 유지해야 한다. 설계·검증은?",
        "A payment adapter must change without changing business code. What design and check fit?"
      ],
      "choices": [
        [
          "안정된 포트·DI 바인딩과 양 어댑터 계약 검사",
          "A stable interface, DI binding and contract tests for both adapters"
        ],
        [
          "서비스 안에서 공급자별 new 분기 추가",
          "Add provider-specific new branches inside the service"
        ],
        [
          "컨트롤러마다 공급자 API 직접 호출",
          "Call provider APIs directly from every controller"
        ],
        [
          "테스트에서만 인터페이스 사용",
          "Use the interface only in tests"
        ]
      ],
      "explanation": [
        "바인딩 교체와 계약 준수를 함께 확인해야 합니다.",
        "Verify both binding replacement and contract compliance."
      ],
      "concept": "di-adapter-contract",
      "reference": "https://docs.nestjs.com/fundamentals/dependency-injection"
    },
    {
      "prompt": [
        "싱글턴에 현재 사용자 ID를 저장해 요청 간 섞인다. 조치는?",
        "A singleton stores the current user ID, leaking across requests. What should change?"
      ],
      "choices": [
        [
          "요청 문맥 분리와 병렬 사용자 테스트",
          "Separate request context and test concurrent users"
        ],
        [
          "싱글턴 필드 이름만 변경",
          "Only rename the singleton field"
        ],
        [
          "모든 요청을 같은 사용자로 테스트",
          "Test every request with the same user"
        ],
        [
          "DI 등록 순서만 바꾸기",
          "Only reorder DI registrations"
        ]
      ],
      "explanation": [
        "공유 수명과 요청별 상태가 충돌했습니다.",
        "Shared lifetime conflicts with per-request state."
      ],
      "concept": "di-request-leak",
      "reference": "https://docs.nestjs.com/fundamentals/dependency-injection"
    },
    {
      "prompt": [
        "테스트에서 토큰을 대체했는데 실제 결제 호출이 나간다. 통합 설계 수정은?",
        "A test overrides a token but still calls real payments. What wiring needs correction?"
      ],
      "choices": [
        [
          "소비자가 직접 생성하지 않고 주입 토큰을 사용하도록 변경·검증",
          "Make consumers use the injected token rather than direct construction, then verify"
        ],
        [
          "가짜 반환값만 바꾸기",
          "Only change the fake's return value"
        ],
        [
          "실제 호출을 테스트에서 허용",
          "Allow real calls in the test"
        ],
        [
          "목 호출 수 기대값을 0으로",
          "Set expected mock calls to zero"
        ]
      ],
      "explanation": [
        "주입 경로를 우회하면 대체 등록이 효과가 없습니다.",
        "Substitution cannot affect code bypassing injection."
      ],
      "concept": "di-bypass",
      "reference": "https://docs.nestjs.com/fundamentals/dependency-injection"
    },
    {
      "prompt": [
        "요청마다 DB 풀을 새로 만들면 연결이 급증한다. 수명 선택은?",
        "Creating a DB pool per request exhausts connections. Which lifetime choice fits?"
      ],
      "choices": [
        [
          "풀 공유·연결 반납·종료 정리 검증",
          "Share the pool and verify checkout, return and shutdown cleanup"
        ],
        [
          "각 쿼리마다 새 풀",
          "A new pool for every query"
        ],
        [
          "풀을 요청 전역 사용자 상태와 결합",
          "Combine the pool with global current-user state"
        ],
        [
          "종료 시 연결 방치",
          "Leave connections open at shutdown"
        ]
      ],
      "explanation": [
        "비싼 공유 자원과 요청별 작업 상태를 분리합니다.",
        "Separate expensive shared resources from request-specific work state."
      ],
      "concept": "di-pool-lifetime",
      "reference": "https://docs.nestjs.com/fundamentals/dependency-injection"
    },
    {
      "prompt": [
        "A가 B를, B가 A를 생성자에 요구한다. DI 개선은?",
        "A requires B in its constructor while B requires A. What improvement fits?"
      ],
      "choices": [
        [
          "책임 분리·상위 조정자 도입 후 그래프 검사",
          "Separate responsibilities or add a coordinator, then verify the graph"
        ],
        [
          "둘 중 하나를 아무 값으로 주입",
          "Inject any arbitrary value into one"
        ],
        [
          "등록 순서만 무작위 변경",
          "Randomly reorder registrations"
        ],
        [
          "실패를 잡고 undefined로 계속",
          "Catch failure and continue with undefined"
        ]
      ],
      "explanation": [
        "순환 생성 의존성은 그래프 구조를 재설계할 신호입니다.",
        "A construction cycle signals a dependency-graph design issue."
      ],
      "concept": "di-cycle",
      "reference": "https://docs.nestjs.com/fundamentals/dependency-injection"
    },
    {
      "prompt": [
        "메일 구현이 dev에서는 가짜, prod에서는 실제다. 잘못된 운영 바인딩 방지는?",
        "Mail is fake in dev and real in prod. How should wrong production wiring be prevented?"
      ],
      "choices": [
        [
          "환경별 명시 바인딩·시작 검증·안전한 종단 검사",
          "Explicit environment bindings, startup validation and safe end-to-end checks"
        ],
        [
          "기본값을 항상 가짜로만",
          "Always default only to fake"
        ],
        [
          "환경 변수 오타를 무시",
          "Ignore environment-variable typos"
        ],
        [
          "컴파일 성공만 확인",
          "Check compilation only"
        ]
      ],
      "explanation": [
        "주입 성공만으로 올바른 구현 선택이 보장되지는 않습니다.",
        "Successful injection does not prove the correct implementation was selected."
      ],
      "concept": "di-env-binding",
      "reference": "https://docs.nestjs.com/fundamentals/dependency-injection"
    },
    {
      "prompt": [
        "프로세스 종료 후 주입된 스트림이 남아 종료가 지연된다. 필요한 설계는?",
        "An injected stream remains open and delays shutdown. What design is needed?"
      ],
      "choices": [
        [
          "자원 소유자·종료 훅·정리 완료 검사",
          "Resource ownership, shutdown hooks and cleanup-completion checks"
        ],
        [
          "항상 강제 종료만",
          "Always force-kill only"
        ],
        [
          "스트림을 매 요청 복제",
          "Clone the stream on every request"
        ],
        [
          "DI 토큰 이름 변경",
          "Rename the DI token"
        ]
      ],
      "explanation": [
        "주입된 자원의 생성과 정리 책임도 명확해야 합니다.",
        "Creation and cleanup ownership of injected resources must be clear."
      ],
      "concept": "di-disposal",
      "reference": "https://docs.nestjs.com/fundamentals/dependency-injection"
    },
    {
      "prompt": [
        "두 결제 구현을 같은 문자열 토큰으로 등록해 잘못 선택된다. 조치는?",
        "Two payment implementations use the same string token and the wrong one resolves. What should change?"
      ],
      "choices": [
        [
          "구별되는 토큰·명시 바인딩과 해석 결과 검사",
          "Distinct tokens, explicit bindings and resolution checks"
        ],
        [
          "반환 타입 주석만 변경",
          "Only change return-type comments"
        ],
        [
          "등록을 매 요청 반복",
          "Repeat registration per request"
        ],
        [
          "마지막 등록이 항상 맞다고 가정",
          "Assume the final registration is always correct"
        ]
      ],
      "explanation": [
        "토큰 정체성과 구현 선택을 모호하지 않게 해야 합니다.",
        "Make token identity and implementation selection unambiguous."
      ],
      "concept": "di-token-collision",
      "reference": "https://docs.nestjs.com/fundamentals/dependency-injection"
    },
    {
      "prompt": [
        "도메인 서비스가 시스템 시간을 직접 읽어 재현이 어렵다. 개선과 검증은?",
        "A domain service reads system time directly, making reproduction hard. What improvement fits?"
      ],
      "choices": [
        [
          "Clock 포트 주입·고정 시간 단위 검사·실제 바인딩 확인",
          "Inject a Clock interface, test fixed times and verify the real binding"
        ],
        [
          "운영 시간 자체를 고정",
          "Freeze production time"
        ],
        [
          "테스트 실행 시각만 기록",
          "Only record test execution time"
        ],
        [
          "만료 검사를 제거",
          "Remove expiry validation"
        ]
      ],
      "explanation": [
        "시간 제어 가능성과 운영 연결의 정확성을 함께 확보합니다.",
        "Ensure controllable time in tests and correct production wiring."
      ],
      "concept": "di-clock",
      "reference": "https://docs.nestjs.com/fundamentals/dependency-injection"
    },
    {
      "prompt": [
        "싱글턴이 요청 범위 의존성을 오래 보관한다. 검증할 설계는?",
        "A singleton retains a request-scoped dependency. What design needs review?"
      ],
      "choices": [
        [
          "범위 호환성·문맥 전달과 요청 종료 후 참조 해제",
          "Scope compatibility, context passing and release after request completion"
        ],
        [
          "모든 의존성을 무조건 전역으로",
          "Make every dependency global"
        ],
        [
          "모든 요청 데이터를 영구 캐시",
          "Permanently cache all request data"
        ],
        [
          "타입 단언으로 오류만 숨기기",
          "Hide errors with type assertions"
        ]
      ],
      "explanation": [
        "긴 수명의 객체가 짧은 수명의 상태를 붙들면 누수와 혼선이 생깁니다.",
        "Long-lived objects retaining short-lived state can cause leaks and cross-request confusion."
      ],
      "concept": "di-captive-dependency",
      "reference": "https://docs.nestjs.com/fundamentals/dependency-injection"
    }
  ]
} satisfies AuthoredLesson;
