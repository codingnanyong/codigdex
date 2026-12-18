import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "목과 실제 동작의 차이를 증거로 진단합니다.",
    "Diagnose discrepancies between doubles and real behavior from evidence."
  ],
  "example": "gateway.send.mockRejectedValue(new Error('timeout'))",
  "questions": [
    {
      "prompt": [
        "단독 실행은 통과하지만 전체 실행에서 호출 수가 2다. 공유 목의 원인은?",
        "A test passes alone but sees two calls in the suite. What is the likely shared-mock problem?"
      ],
      "choices": [
        [
          "이전 호출 기록이 남았다",
          "Earlier call history remains"
        ],
        [
          "실제 API가 항상 두 번 응답한다",
          "The real API always replies twice"
        ],
        [
          "단언이 호출을 복제한다",
          "The assertion duplicates calls"
        ],
        [
          "깊은 비교가 비활성화됐다",
          "Deep comparison is disabled"
        ]
      ],
      "explanation": [
        "공유 기록 누수는 실행 순서에 따른 호출 수 차이를 만듭니다.",
        "Leaked shared history makes call counts depend on test order."
      ],
      "concept": "mock-history-leak",
      "reference": "https://jestjs.io/docs/mock-functions"
    },
    {
      "prompt": [
        "실제 API는 {data:{id:1}}인데 목은 {id:1}이다. 테스트만 통과하는 이유는?",
        "The real API returns {data:{id:1}}, but the mock returns {id:1}. Why do only tests pass?"
      ],
      "choices": [
        [
          "목의 계약이 실제 응답과 다르다",
          "The mock contract differs from the real response"
        ],
        [
          "API 응답이 너무 빠르다",
          "The API responds too quickly"
        ],
        [
          "객체 키 순서만 다르다",
          "Only object key order differs"
        ],
        [
          "목 호출 수가 부족하다",
          "The mock call count is too low"
        ]
      ],
      "explanation": [
        "응답 구조 차이를 목이 숨겼습니다.",
        "The double hid a response-shape mismatch."
      ],
      "concept": "mock-contract-drift",
      "reference": "https://jestjs.io/docs/mock-functions"
    },
    {
      "prompt": [
        "Date.now를 쓰는 만료 테스트가 자정에만 실패한다. 제어되지 않은 것은?",
        "An expiry test using Date.now fails only at midnight. What is uncontrolled?"
      ],
      "choices": [
        [
          "시간 의존성",
          "The time dependency"
        ],
        [
          "HTTP 상태 코드",
          "The HTTP status code"
        ],
        [
          "배열 정렬 순서",
          "Array sorting order"
        ],
        [
          "데이터베이스 스키마",
          "The database schema"
        ]
      ],
      "explanation": [
        "실제 시간이 경계를 바꿔 결과가 흔들립니다.",
        "Real time changes the boundary and therefore the result."
      ],
      "concept": "mock-clock-evidence",
      "reference": "https://jestjs.io/docs/mock-functions"
    },
    {
      "prompt": [
        "타이머를 가짜로 바꾼 뒤 예약 콜백이 실행되지 않는다. 누락한 동작은?",
        "After enabling fake timers, a scheduled callback never runs. What was omitted?"
      ],
      "choices": [
        [
          "가짜 시간을 진행하기",
          "Advancing the fake clock"
        ],
        [
          "실제 서버 재시작",
          "Restarting the real server"
        ],
        [
          "단언을 문자열로 변경",
          "Changing assertions to strings"
        ],
        [
          "호출 기록 삭제",
          "Deleting call history"
        ]
      ],
      "explanation": [
        "가짜 타이머는 테스트가 시간을 진행해야 실행됩니다.",
        "Fake timers need the test to advance time."
      ],
      "concept": "mock-timer-advance",
      "reference": "https://jestjs.io/docs/mock-functions"
    },
    {
      "prompt": [
        "첫 시도 실패 후 재시도해야 하는데 목이 항상 성공한다. 어떤 증거를 놓치는가?",
        "A retry should follow an initial failure, but the mock always succeeds. What evidence is missing?"
      ],
      "choices": [
        [
          "실패 후 회복 경로",
          "The failure-then-recovery path"
        ],
        [
          "첫 성공 응답 형식",
          "The first success response shape"
        ],
        [
          "성공한 호출의 반환형",
          "The successful call's return type"
        ],
        [
          "정상 경로 호출 인자",
          "The normal-path arguments"
        ]
      ],
      "explanation": [
        "항상 성공하는 목으로는 실패 이후 동작을 관찰할 수 없습니다.",
        "An always-successful double cannot exercise behavior after failure."
      ],
      "concept": "mock-sequence",
      "reference": "https://jestjs.io/docs/mock-functions"
    },
    {
      "prompt": [
        "내부 헬퍼 이름만 바꿨는데 20개 목 검증이 실패한다. 가장 유력한 원인은?",
        "Renaming an internal helper breaks 20 mock checks while behavior is unchanged. What is likely wrong?"
      ],
      "choices": [
        [
          "검사가 내부 구현에 결합됐다",
          "Checks are coupled to implementation details"
        ],
        [
          "외부 계약이 반드시 깨졌다",
          "The public contract necessarily broke"
        ],
        [
          "운영 데이터가 손상됐다",
          "Production data was corrupted"
        ],
        [
          "함수 반환형이 반드시 바뀌었다",
          "The return type necessarily changed"
        ]
      ],
      "explanation": [
        "관찰 가능한 결과 대신 내부 호출 구조를 고정했습니다.",
        "The tests fixed internal call structure instead of observable outcomes."
      ],
      "concept": "mock-overcoupling",
      "reference": "https://jestjs.io/docs/mock-functions"
    },
    {
      "prompt": [
        "스파이를 설치했는데 실제 메일이 발송됐다. 설명은?",
        "A spy was installed, yet a real email was sent. What explains this?"
      ],
      "choices": [
        [
          "스파이가 실제 구현을 그대로 호출했다",
          "The spy still called the real implementation"
        ],
        [
          "스파이는 항상 반환값을 지운다",
          "Spies always erase return values"
        ],
        [
          "단언이 메일을 발송했다",
          "The assertion sent the email"
        ],
        [
          "기록 초기화가 메일을 보낸다",
          "Clearing history sends email"
        ]
      ],
      "explanation": [
        "호출 기록과 실제 구현 대체는 별도 설정입니다.",
        "Recording calls and replacing implementation are separate concerns."
      ],
      "concept": "mock-spy-callthrough",
      "reference": "https://jestjs.io/docs/mock-functions"
    },
    {
      "prompt": [
        "주입한 RNG는 고정인데 결과가 바뀐다. 코드에 Math.random 직접 호출이 남았다. 원인은?",
        "The injected RNG is fixed, but results vary; code still calls Math.random directly. Why?"
      ],
      "choices": [
        [
          "일부 난수가 대역을 우회한다",
          "Some randomness bypasses the double"
        ],
        [
          "고정 RNG가 비동기다",
          "A fixed RNG is asynchronous"
        ],
        [
          "단언이 난수를 생성한다",
          "Assertions generate random values"
        ],
        [
          "테스트 이름이 다르다",
          "The test name differs"
        ]
      ],
      "explanation": [
        "모든 난수 경로가 같은 제어 지점을 사용해야 합니다.",
        "All random paths must use the controlled dependency."
      ],
      "concept": "mock-random-bypass",
      "reference": "https://jestjs.io/docs/mock-functions"
    },
    {
      "prompt": [
        "저장 목이 예외를 던져도 서비스 테스트가 통과한다. 반환 Promise를 기다리지 않았다. 원인은?",
        "A storage mock rejects, yet the service test passes; its returned promise was not awaited. Why?"
      ],
      "choices": [
        [
          "거부 전에 테스트가 끝났다",
          "The test finished before the rejection"
        ],
        [
          "목은 예외를 던질 수 없다",
          "Mocks cannot reject"
        ],
        [
          "거부가 성공으로 변환됐다",
          "Rejection automatically became success"
        ],
        [
          "저장 호출이 동기다",
          "The storage call is synchronous"
        ]
      ],
      "explanation": [
        "비동기 작업 완료를 테스트 수명에 연결해야 합니다.",
        "Async completion must be included in the test's lifetime."
      ],
      "concept": "mock-unawaited",
      "reference": "https://jestjs.io/docs/mock-functions"
    },
    {
      "prompt": [
        "DB 페이크는 중복 ID를 덮어쓰지만 실제 DB는 거부한다. 놓친 결함은?",
        "A DB fake overwrites duplicate IDs, but the real DB rejects them. What defect can this hide?"
      ],
      "choices": [
        [
          "고유 제약 위반 처리 오류",
          "Incorrect handling of uniqueness violations"
        ],
        [
          "DNS 이름 오타",
          "A DNS typo"
        ],
        [
          "브라우저 렌더링 오류",
          "A browser rendering error"
        ],
        [
          "타이머 지연 오류",
          "A timer delay error"
        ]
      ],
      "explanation": [
        "페이크가 실제 제약을 재현하지 않아 실패 경로가 사라졌습니다.",
        "The fake omitted the real constraint and its failure path."
      ],
      "concept": "mock-fake-fidelity",
      "reference": "https://jestjs.io/docs/mock-functions"
    }
  ]
} satisfies AuthoredLesson;
