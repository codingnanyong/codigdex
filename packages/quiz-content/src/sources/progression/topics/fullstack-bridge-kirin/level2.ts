import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "통합 검증과 복구: 구체적인 입력으로 결과를 예측한다.",
    "Integration verification and recovery: Predict results from concrete inputs."
  ],
  "example": "contract → real checkout journey → persisted order + inventory\ncanary → compare user outcomes → expand or recover",
  "questions": [
    {
      "prompt": [
        "주문 API는 200인데 화면에는 오류가 뜬다. 무엇을 확인할까?",
        "The order API returns 200 but the screen shows an error. What should be checked?"
      ],
      "choices": [
        [
          "화면에서 시작해 저장 결과까지 이어지는 경로를 확인한다",
          "Check the journey from the UI through persistence"
        ],
        [
          "API 200 개수만 센다",
          "Count only API 200 responses"
        ],
        [
          "버튼 색상만 비교한다",
          "Compare only button color"
        ],
        [
          "저장 결과 없이 클릭 완료로 본다",
          "Treat a click as completion without checking persistence"
        ]
      ],
      "explanation": [
        "화면에서 시작해 저장 결과까지 이어지는 경로를 확인한다. 각 부품의 성공만으로 연결된 사용자 경로의 성공이 보장되지 않는다",
        "Check the journey from the UI through persistence. Success of individual components does not guarantee the connected user journey"
      ],
      "concept": "fullstack-bridge-kirin/end-to-end-test",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "모형 DB는 null을 허용하지만 실제 DB는 금지한다. 필요한 검증은?",
        "The mock database permits null but the real one forbids it. What verification is needed?"
      ],
      "choices": [
        [
          "실제 DB 제약을 쓰는 통합 시험이다",
          "An integration test using the real database constraints"
        ],
        [
          "모형 DB만 반복 실행한다",
          "Repeat only mock-database tests"
        ],
        [
          "실제 제약을 모형처럼 느슨하게 한다",
          "Loosen real constraints to match the mock"
        ],
        [
          "클라이언트 화면만 캡처한다",
          "Capture only the client screen"
        ]
      ],
      "explanation": [
        "실제 DB 제약을 쓰는 통합 시험이다. 대역은 빠른 검증에 유용하지만 실제 경계 의미와 맞아야 한다",
        "An integration test using the real database constraints. Test doubles aid fast checks but must match real boundary semantics"
      ],
      "concept": "fullstack-bridge-kirin/real-boundary-integration-test",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "결제 성공 뒤 주문 저장 실패를 시험하려 한다. 어떤 주입이 맞을까?",
        "A test must cover order persistence failure after payment succeeds. Which injection fits?"
      ],
      "choices": [
        [
          "결제 후 저장 경계에서 의도적 오류를 발생시킨다",
          "Inject an error at persistence after payment"
        ],
        [
          "결제 전에만 오류를 넣는다",
          "Inject failure only before payment"
        ],
        [
          "모든 의존성을 한 번에 중지한다",
          "Stop every dependency at once"
        ],
        [
          "성공 응답만 느리게 만든다",
          "Delay only successful responses"
        ]
      ],
      "explanation": [
        "결제 후 저장 경계에서 의도적 오류를 발생시킨다. 실패 시험은 어느 경계에서 무엇이 완료됐는지 구분해야 한다",
        "Inject an error at persistence after payment. Failure tests must distinguish the boundary and what completed before it"
      ],
      "concept": "fullstack-bridge-kirin/fault-injection",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "시험 A가 남긴 장바구니 때문에 B가 실패한다. 개선은?",
        "Test B fails because of a cart left by test A. What improves this?"
      ],
      "choices": [
        [
          "시험마다 독립 계정이나 초기화된 상태를 제공한다",
          "Give each test an independent account or reset state"
        ],
        [
          "실행 순서를 고정해 숨긴다",
          "Hide it by fixing execution order"
        ],
        [
          "시험 B의 실패만 재시도한다",
          "Retry only B's failure"
        ],
        [
          "두 시험이 같은 장바구니를 공유하게 한다",
          "Make both tests share one cart"
        ]
      ],
      "explanation": [
        "시험마다 독립 계정이나 초기화된 상태를 제공한다. 시험 순서에 따라 달라지는 결과는 회귀 판단을 약화한다",
        "Give each test an independent account or reset state. Order-dependent outcomes weaken regression decisions"
      ],
      "concept": "fullstack-bridge-kirin/test-isolation",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "새 버전에 5% 트래픽을 보냈다. 비교할 것은?",
        "Five percent of traffic goes to a new version. What should be compared?"
      ],
      "choices": [
        [
          "동일 조건 구 버전과 새 버전의 업무 성공·오류·지연을 비교한다",
          "Compare business success, errors and latency with the old version under comparable conditions"
        ],
        [
          "새 버전의 5xx만 본다",
          "Inspect only new-version 5xx"
        ],
        [
          "두 버전의 서로 다른 기간을 비교한다",
          "Compare different periods for the versions"
        ],
        [
          "배포 프로세스 종료만 확인한다",
          "Check only deployment-process exit"
        ]
      ],
      "explanation": [
        "동일 조건 구 버전과 새 버전의 업무 성공·오류·지연을 비교한다. 트래픽 비율이 작다고 검증 없이 확대해도 되는 것은 아니다",
        "Compare business success, errors and latency with the old version under comparable conditions. A small traffic fraction does not justify expansion without validation"
      ],
      "concept": "fullstack-bridge-kirin/canary-rollout",
      "reference": "https://sre.google/workbook/canarying-releases/"
    },
    {
      "prompt": [
        "신규 결제 화면만 문제이고 구 화면은 동작한다. 가역 조치는?",
        "Only the new checkout UI is faulty and the old one works. Which reversible action fits?"
      ],
      "choices": [
        [
          "플래그로 구 화면 경로를 다시 활성화한다",
          "Use the flag to reactivate the old UI path"
        ],
        [
          "진행 중 주문도 즉시 삭제한다",
          "Delete in-flight orders immediately"
        ],
        [
          "코드 전체를 검증 없이 지운다",
          "Remove all code without verification"
        ],
        [
          "화면이 바뀌면 재고를 되돌린다",
          "Restore inventory merely because the UI changed"
        ]
      ],
      "explanation": [
        "플래그로 구 화면 경로를 다시 활성화한다. 노출 중단과 진행 중 작업 취소는 같은 동작이 아니다",
        "Use the flag to reactivate the old UI path. Stopping exposure and cancelling in-flight work are different actions"
      ],
      "concept": "fullstack-bridge-kirin/feature-flag",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "구 코드가 읽는 열을 즉시 삭제하려 한다. 안전한 첫 단계는?",
        "A column still read by old code is about to be deleted. What is a safe first step?"
      ],
      "choices": [
        [
          "새 구조를 병행 추가하고 구 읽기를 유지한다",
          "Add the new structure alongside the old and preserve old reads"
        ],
        [
          "구 열을 먼저 삭제한다",
          "Delete the old column first"
        ],
        [
          "신 코드만 지원한다고 가정한다",
          "Assume only new code needs support"
        ],
        [
          "스키마 이력 없이 기존 값을 덮어쓴다",
          "Overwrite old values without schema history"
        ]
      ],
      "explanation": [
        "새 구조를 병행 추가하고 구 읽기를 유지한다. 구조 제거는 구 소비자와 복구 경로가 종료된 뒤에 판단해야 한다",
        "Add the new structure alongside the old and preserve old reads. Structure removal should follow retirement of old consumers and recovery paths"
      ],
      "concept": "fullstack-bridge-kirin/expand-and-contract-migration",
      "reference": "https://www.postgresql.org/docs/current/ddl-alter.html"
    },
    {
      "prompt": [
        "재고 2개에 주문 성공 3건이면 무엇이 위반됐는가?",
        "There are two stock units but three successful orders. What was violated?"
      ],
      "choices": [
        [
          "판매 수량이 가용 재고를 넘지 않아야 하는 조건이다",
          "The condition that sold quantity cannot exceed available stock"
        ],
        [
          "HTTP 200이 유지된 조건이다",
          "The condition that HTTP 200 stays unchanged"
        ],
        [
          "화면이 열리는 조건이다",
          "The condition that the screen loads"
        ],
        [
          "CPU가 50% 이하인 조건이다",
          "The condition that CPU stays below 50%"
        ]
      ],
      "explanation": [
        "판매 수량이 가용 재고를 넘지 않아야 하는 조건이다. 기술 응답과 업무 정확성은 서로 다른 검증 층이다",
        "The condition that sold quantity cannot exceed available stock. Technical responses and business correctness are distinct verification layers"
      ],
      "concept": "fullstack-bridge-kirin/business-invariant",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "배포할 이미지와 시험한 이미지가 다르다. 필요한 확인은?",
        "The deployment image differs from the tested image. What must be checked?"
      ],
      "choices": [
        [
          "검증된 불변 결과물과 실제 배포 식별자가 같은지 확인한다",
          "Check that the verified immutable artifact matches the deployed identity"
        ],
        [
          "최신 파일 이름만 비교한다",
          "Compare only latest filenames"
        ],
        [
          "CI 성공 배지 존재만 본다",
          "Check only that a success badge exists"
        ],
        [
          "빌드 시각이 가까우면 같다고 본다",
          "Assume artifacts match if build times are close"
        ]
      ],
      "explanation": [
        "검증된 불변 결과물과 실제 배포 식별자가 같은지 확인한다. 최신 성공 배지가 어떤 버전을 검증했는지 확인해야 한다",
        "Check that the verified immutable artifact matches the deployed identity. A latest-success badge needs a known version it actually verified"
      ],
      "concept": "fullstack-bridge-kirin/traceable-verification",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "롤백 명령은 있지만 현재 데이터에서 시험하지 않았다. 다음 작업은?",
        "A rollback command exists but has not been tested with current data. What comes next?"
      ],
      "choices": [
        [
          "현재 데이터 사본에서 복구 후 읽기·쓰기를 실행한다",
          "Recover against a current data copy and exercise reads and writes"
        ],
        [
          "다운로드한 이미지 크기만 본다",
          "Check only downloaded image size"
        ],
        [
          "롤백 명령 종료만 확인한다",
          "Check only rollback-command exit"
        ],
        [
          "이전 로그를 현재 성공으로 재사용한다",
          "Reuse old logs as current success evidence"
        ]
      ],
      "explanation": [
        "현재 데이터 사본에서 복구 후 읽기·쓰기를 실행한다. 복구 절차는 실행 가능성과 결과의 정확성을 함께 증명해야 한다",
        "Recover against a current data copy and exercise reads and writes. Recovery procedures must demonstrate both executability and correct outcomes"
      ],
      "concept": "fullstack-bridge-kirin/recovery-rehearsal",
      "reference": "https://playwright.dev/docs/best-practices"
    }
  ]
} satisfies AuthoredLesson;
