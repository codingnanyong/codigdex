import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Playwright의 구성 역할을 구분한다.",
    "Distinguish Playwright component roles."
  ],
  "example": "test('save', async ({ page }) => { /* isolated context */ });",
  "questions": [
    {
      "prompt": [
        "Playwright의 주요 용도는?",
        "Primary use of Playwright?"
      ],
      "choices": [
        [
          "실제 브라우저 자동화 테스트",
          "Automated real-browser testing"
        ],
        [
          "DB만의 정규화",
          "Database normalization only"
        ],
        [
          "코드 정적 타입 검사만",
          "Static type checking only"
        ],
        [
          "서버 이미지 빌드",
          "Build server images"
        ]
      ],
      "explanation": [
        "사용자 흐름을 브라우저에서 실행한다.",
        "It executes browser user flows."
      ],
      "concept": "playwright-l1-q1",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "BrowserContext의 역할은?",
        "Role of BrowserContext?"
      ],
      "choices": [
        [
          "쿠키·저장소 등 브라우저 세션 격리",
          "Isolate browser-session cookies and storage"
        ],
        [
          "DB 행 격리 전부",
          "Fully isolate DB rows"
        ],
        [
          "서버 CPU 할당",
          "Allocate server CPU"
        ],
        [
          "테스트 정답 생성",
          "Generate test answers"
        ]
      ],
      "explanation": [
        "브라우저 격리와 서버 데이터 격리는 다르다.",
        "Browser isolation differs from server-data isolation."
      ],
      "concept": "playwright-l1-q2",
      "reference": "https://playwright.dev/docs/test-isolation"
    },
    {
      "prompt": [
        "Page는?",
        "What does Page represent?"
      ],
      "choices": [
        [
          "브라우저 탭 또는 페이지",
          "Browser tab or page"
        ],
        [
          "모든 서버 프로세스",
          "Every server process"
        ],
        [
          "DB 연결 풀",
          "DB connection pool"
        ],
        [
          "실행 보고서만",
          "Only a test report"
        ]
      ],
      "explanation": [
        "Page로 화면과 상호작용한다.",
        "Page provides browser interaction."
      ],
      "concept": "playwright-l1-q3",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "Locator의 역할은?",
        "Role of a locator?"
      ],
      "choices": [
        [
          "동작 시 요소를 찾는 방법",
          "A way to locate elements when acting"
        ],
        [
          "DOM 영구 스냅숏만",
          "Only a permanent DOM snapshot"
        ],
        [
          "서버 데이터 키",
          "Server data key"
        ],
        [
          "테스트 전체 시간",
          "Whole-test duration"
        ]
      ],
      "explanation": [
        "재렌더 뒤에도 현재 요소를 찾는다.",
        "It resolves current elements after rerenders."
      ],
      "concept": "playwright-l1-q4",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "getByRole의 기준은?",
        "What does getByRole use?"
      ],
      "choices": [
        [
          "접근성 역할·이름",
          "Accessible role and name"
        ],
        [
          "파일 저장 순서",
          "File storage order"
        ],
        [
          "DB row ID",
          "DB row ID"
        ],
        [
          "화면 색상만",
          "Screen color only"
        ]
      ],
      "explanation": [
        "사용자가 인식하는 의미로 요소를 찾는다.",
        "It locates elements by user-facing semantics."
      ],
      "concept": "playwright-l1-q5",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "Auto-waiting의 목적은?",
        "Purpose of auto-waiting?"
      ],
      "choices": [
        [
          "행동 가능 조건까지 대기",
          "Wait for actionability"
        ],
        [
          "모든 업무 완료 보장",
          "Guarantee every business operation finished"
        ],
        [
          "무제한 대기",
          "Wait without limit"
        ],
        [
          "항상 1초 sleep",
          "Always sleep one second"
        ]
      ],
      "explanation": [
        "동작별 조건과 timeout을 적용한다.",
        "It applies action-specific checks and timeouts."
      ],
      "concept": "playwright-l1-q6",
      "reference": "https://playwright.dev/docs/actionability"
    },
    {
      "prompt": [
        "expect(locator).toBeVisible의 특징은?",
        "Feature of expect(locator).toBeVisible?"
      ],
      "choices": [
        [
          "조건을 재시도하며 대기",
          "Retry until condition or timeout"
        ],
        [
          "즉시 한 번만 확인",
          "Check only once immediately"
        ],
        [
          "요소 강제 생성",
          "Force-create element"
        ],
        [
          "서버 성공 보장",
          "Guarantee server success"
        ]
      ],
      "explanation": [
        "웹 assertion은 비동기 상태를 기다린다.",
        "Web assertions wait for asynchronous state."
      ],
      "concept": "playwright-l1-q7",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "Trace의 진단 용도는?",
        "Diagnostic use of a trace?"
      ],
      "choices": [
        [
          "행동·DOM·네트워크 흐름 조사",
          "Inspect actions, DOM and network flow"
        ],
        [
          "모든 테스트 자동 수정",
          "Automatically fix every test"
        ],
        [
          "서버 데이터 복구",
          "Restore server data"
        ],
        [
          "비밀번호 자동 회전",
          "Rotate passwords"
        ]
      ],
      "explanation": [
        "실패 시점의 증거를 조사한다.",
        "It provides evidence around failure."
      ],
      "concept": "playwright-l1-q8",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "Fixture의 역할은?",
        "Role of a fixture?"
      ],
      "choices": [
        [
          "테스트 자원 준비·정리",
          "Set up and tear down test resources"
        ],
        [
          "모든 실패 무시",
          "Ignore every failure"
        ],
        [
          "브라우저 코드 배포",
          "Deploy browser code"
        ],
        [
          "정답 UI 생성",
          "Generate expected UI"
        ]
      ],
      "explanation": [
        "반복 자원 생명주기를 관리한다.",
        "It manages reusable resource lifecycles."
      ],
      "concept": "playwright-l1-q9",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "Network route의 용도는?",
        "Purpose of network routing in tests?"
      ],
      "choices": [
        [
          "요청 가로채기·mock",
          "Intercept and mock requests"
        ],
        [
          "모든 실제 backend 검증 보장",
          "Guarantee actual backend validation"
        ],
        [
          "DB index 생성",
          "Create DB indexes"
        ],
        [
          "접근성 역할 변경",
          "Change accessible roles"
        ]
      ],
      "explanation": [
        "Mock은 실제 통합과 범위가 다르다.",
        "Mocks differ from real integration coverage."
      ],
      "concept": "playwright-l1-q10",
      "reference": "https://playwright.dev/docs/locators"
    }
  ]
} satisfies AuthoredLesson;
