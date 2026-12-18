import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Playwright 제약을 통합해 계획하고 검증한다.",
    "Plan and verify Playwright under combined constraints."
  ],
  "example": "isolated data -> user flow -> server result -> cleanup",
  "questions": [
    {
      "prompt": [
        "결제의 중복 실행도 검증하면서 CI 비용을 제한할 구성은?\n\nSandbox only; each run must clean its records; duplicate retries should cause one charge.",
        "Which test design checks duplicate-payment protection while limiting CI cost?\n\nSandbox only; each run must clean its records; duplicate retries should cause one charge."
      ],
      "choices": [
        [
          "고유 주문 fixture·같은 멱등 키 재요청·서버 청구 1건 확인·정리",
          "Unique order fixtures, repeat one idempotency key, assert one server charge, then clean up"
        ],
        [
          "매 재시도 새 주문 번호를 쓰고 버튼 문구만 검사",
          "Use a new order on each retry and inspect button text only"
        ],
        [
          "실 결제 계정을 모든 worker가 공유",
          "Share one production payment account across workers"
        ],
        [
          "결제 응답을 항상 mock하고 서버 청구 수 생략",
          "Always mock payment responses and skip charge counts"
        ]
      ],
      "explanation": [
        "중복 요청과 청구 결과를 함께 검증하고 테스트 자원을 격리합니다.",
        "Exercise duplicate requests, verify the charge ledger, and isolate test resources."
      ],
      "concept": "playwright-l5-q1",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "병렬 계정 충돌을 줄이면서 CI 4분 상한을 맞출 후보는?\n\nA: 1 worker, shared account, 9 min\nB: 4 workers, account per worker, 3 min\nC: 8 workers, shared account, 2 min\nD: 4 workers, account per worker, 6 min",
        "Which candidate avoids account collisions and meets a four-minute CI budget?\n\nA: 1 worker, shared account, 9 min\nB: 4 workers, account per worker, 3 min\nC: 8 workers, shared account, 2 min\nD: 4 workers, account per worker, 6 min"
      ],
      "choices": [
        [
          "B",
          "B"
        ],
        [
          "A",
          "A"
        ],
        [
          "C",
          "C"
        ],
        [
          "D",
          "D"
        ]
      ],
      "explanation": [
        "B만 계정 격리와 실행 시간 제한을 모두 만족합니다.",
        "Only B satisfies both account isolation and the time limit."
      ],
      "concept": "playwright-l5-q2",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "실패가 재시도에서 사라진다. 제품 레이스인지 테스트 대기 문제인지 가리려면?\n\nTrace has timestamps, DOM snapshots, and network events from the failed attempt.",
        "A failure disappears on retry. How should a product race be separated from a test synchronization issue?\n\nTrace has timestamps, DOM snapshots, and network events from the failed attempt."
      ],
      "choices": [
        [
          "실패 시점 요청·화면·조건을 대조하고 조건 기반 assertion으로 재현",
          "Correlate failed-attempt network, DOM, and conditions, then reproduce with condition-based assertions"
        ],
        [
          "통과한 재시도 trace만 보관",
          "Keep only the passing retry trace"
        ],
        [
          "모든 테스트에 10초 sleep 추가",
          "Add a ten-second sleep everywhere"
        ],
        [
          "첫 실패를 보고에서 제외",
          "Exclude the first failure from reports"
        ]
      ],
      "explanation": [
        "실패 시점 증거와 재현 조건을 유지해야 원인을 구별할 수 있습니다.",
        "Preserve failed-attempt evidence and reproduction conditions to distinguish causes."
      ],
      "concept": "playwright-l5-q3",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "인증 상태 재사용으로 속도를 높이되 계정 간 영향과 만료 회귀를 놓치지 않으려면?\n\nMost tests read data; a few mutate account settings; session expiry is a product requirement.",
        "How can authentication reuse improve speed without missing account interference or expiry regressions?\n\nMost tests read data; a few mutate account settings; session expiry is a product requirement."
      ],
      "choices": [
        [
          "읽기 fixture 재사용·변경 테스트 전용 계정·별도 만료 흐름",
          "Reuse read-only fixtures, isolate mutating accounts, and test expiry separately"
        ],
        [
          "모든 worker에 같은 계정·영구 세션",
          "Share one account and an immortal session"
        ],
        [
          "모든 로그인 화면을 mock하고 만료 검사 생략",
          "Mock every login screen and skip expiry"
        ],
        [
          "storageState를 공개 저장소에 고정",
          "Commit storageState to a public repository"
        ]
      ],
      "explanation": [
        "재사용 범위와 변경 격리를 분리하고 인증 자체의 회귀도 검사합니다.",
        "Bound reuse, isolate mutations, and retain coverage of authentication behavior itself."
      ],
      "concept": "playwright-l5-q4",
      "reference": "https://playwright.dev/docs/auth"
    },
    {
      "prompt": [
        "네트워크 장애 UI와 서버 계약 변경을 모두 잡을 전략은?\n\nCI needs deterministic timeout cases; staging can provide a limited real integration suite.",
        "Which strategy covers both network-error UI and real-server contract changes?\n\nCI needs deterministic timeout cases; staging can provide a limited real integration suite."
      ],
      "choices": [
        [
          "mock 장애 시나리오와 실제 계약 검증을 각각 유지",
          "Keep deterministic mocked failures plus real-contract integration checks"
        ],
        [
          "모든 응답을 성공 mock으로 고정",
          "Mock every response as success"
        ],
        [
          "실제 서버만 사용해 장애를 우연히 기다림",
          "Use only a real server and wait for accidental failures"
        ],
        [
          "스냅샷만 찍고 응답 구조 검사 생략",
          "Use screenshots without checking response contracts"
        ]
      ],
      "explanation": [
        "통제 가능한 실패와 실제 통합의 증거를 함께 확보합니다.",
        "Combine controlled failures with evidence of real integration."
      ],
      "concept": "playwright-l5-q5",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "지원 엔진 모두에서 핵심 구매 흐름을 보장하려 한다. 가장 적절한 릴리스 기준은?\n\nSupported: Chromium, Firefox, WebKit; budget allows a short smoke per engine.",
        "Which release gate verifies the core purchase flow on every supported browser engine?\n\nSupported: Chromium, Firefox, WebKit; budget allows a short smoke per engine."
      ],
      "choices": [
        [
          "모든 엔진 핵심 smoke와 실패 trace·엔진별 문제 추적",
          "Core smoke on each engine, failed traces, and engine-specific issue tracking"
        ],
        [
          "Chromium 전체 실행만으로 나머지 대체",
          "Replace other engines with full Chromium coverage"
        ],
        [
          "WebKit 설치만 확인하고 실행 생략",
          "Check WebKit installation without running tests"
        ],
        [
          "세 엔진 스크린샷 해시 동일성만 요구",
          "Require identical screenshot hashes across engines"
        ]
      ],
      "explanation": [
        "핵심 동작을 실제 지원 엔진에서 실행해야 합니다.",
        "Run the core behavior on each supported engine."
      ],
      "concept": "playwright-l5-q6",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "SPA가 계속 분석 요청을 보내 networkidle이 오지 않는다. 주문 준비 완료는 서버 상태와 버튼 활성화로 정의된다. 대기 전략은?\n\nAnalytics polling continues even after checkout is ready.",
        "An SPA continuously sends analytics requests, so networkidle never arrives. Order readiness means confirmed server state and an enabled button. Which wait fits?\n\nAnalytics polling continues even after checkout is ready."
      ],
      "choices": [
        [
          "해당 상태·응답과 버튼의 조건을 기다림",
          "Wait for the relevant state/response and button conditions"
        ],
        [
          "모든 네트워크가 영원히 멈추기를 기다림",
          "Wait for all network activity to stop forever"
        ],
        [
          "고정 30초 후 준비됐다고 가정",
          "Assume readiness after a fixed thirty seconds"
        ],
        [
          "분석 요청을 제품에서 전부 제거",
          "Remove all analytics from the product"
        ]
      ],
      "explanation": [
        "제품의 준비 조건을 동기화 기준으로 삼아야 합니다.",
        "Synchronize on product readiness rather than unrelated global network inactivity."
      ],
      "concept": "playwright-l5-q7",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "로컬에서는 통과하고 CI만 실패한다. 재현성을 높일 우선 조합은?\n\nCI uses pinned browser build, locale=en, UTC, 2 CPUs; local differs.",
        "Tests pass locally but fail in CI. Which combination improves reproduction?\n\nCI uses pinned browser build, locale=en, UTC, 2 CPUs; local differs."
      ],
      "choices": [
        [
          "동일 버전·locale·timezone·자원 조건과 trace로 재실행",
          "Reproduce with matching versions, locale, timezone, resources, and traces"
        ],
        [
          "CI timeout만 무제한으로 변경",
          "Make CI timeouts unlimited"
        ],
        [
          "통과한 로컬 스크린샷만 비교",
          "Compare only passing local screenshots"
        ],
        [
          "CI 브라우저를 매 실행 임의 버전으로 교체",
          "Randomize CI browser versions each run"
        ]
      ],
      "explanation": [
        "실행 환경 차이를 통제하고 실패 증거를 비교해야 합니다.",
        "Control environment differences and compare failure evidence."
      ],
      "concept": "playwright-l5-q8",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "다이얼로그의 시각 회귀와 키보드 접근성 회귀를 함께 막을 최소 조합은?\n\nRequired: correct layout, initial focus, Tab containment, Escape close, focus return.",
        "Which combination catches both visual and keyboard-access regressions in a dialog?\n\nRequired: correct layout, initial focus, Tab containment, Escape close, focus return."
      ],
      "choices": [
        [
          "시각 비교와 포커스·Tab·Escape·복귀 동작 assertion",
          "Visual comparison plus focus, Tab, Escape, and focus-return assertions"
        ],
        [
          "스크린샷 한 장과 마우스 클릭만",
          "One screenshot and a mouse click"
        ],
        [
          "DOM 노드 수와 CSS 파일 크기만",
          "Only DOM node count and CSS size"
        ],
        [
          "키보드 테스트만 하고 레이아웃 검사는 제거",
          "Only keyboard tests with layout checks removed"
        ]
      ],
      "explanation": [
        "레이아웃과 실제 키보드 흐름은 서로 다른 증거가 필요합니다.",
        "Layout and actual keyboard behavior need complementary evidence."
      ],
      "concept": "playwright-l5-q9",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "실패한 테스트가 데이터를 남겨 다음 CI 실행도 실패한다. 병렬성과 재실행 안전성을 위한 설계는?\n\nMultiple CI runs may overlap; cleanup must never delete another run's fixtures.",
        "A failed test leaves records that break the next CI run. What makes cleanup safe for parallel runs and reruns?\n\nMultiple CI runs may overlap; cleanup must never delete another run's fixtures."
      ],
      "choices": [
        [
          "run ID별 데이터 범위·실패에도 정리·범위 제한 잔여물 회수",
          "Run-scoped data, cleanup on failure, and bounded residue recovery"
        ],
        [
          "공유 테스트 DB 전체를 매 worker가 초기화",
          "Let every worker reset the whole shared test database"
        ],
        [
          "실패한 경우에는 정리를 생략",
          "Skip cleanup whenever a test fails"
        ],
        [
          "모든 실행에 같은 고정 레코드 ID 사용",
          "Reuse fixed record IDs in every run"
        ]
      ],
      "explanation": [
        "정리의 실행 보장과 삭제 범위 격리를 함께 설계합니다.",
        "Ensure cleanup runs and restrict its deletion scope to the owning run."
      ],
      "concept": "playwright-l5-q10",
      "reference": "https://playwright.dev/docs/locators"
    }
  ]
} satisfies AuthoredLesson;
