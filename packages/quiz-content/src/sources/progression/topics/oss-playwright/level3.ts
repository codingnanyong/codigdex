import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Playwright 관측 증거로 원인을 진단한다.",
    "Diagnose Playwright from observed evidence."
  ],
  "example": "await expect(page.getByRole('status')).toHaveText('Saved');",
  "questions": [
    {
      "prompt": [
        "클릭 timeout에 overlay가 이벤트를 가린다. 조치는?",
        "Click times out because an overlay intercepts events. Action?"
      ],
      "choices": [
        [
          "Overlay 종료·앱 상태 확인",
          "Wait for overlay completion and inspect state"
        ],
        [
          "항상 force:true",
          "Always force:true"
        ],
        [
          "Assertion 모두 삭제",
          "Delete all assertions"
        ],
        [
          "무한 sleep",
          "Infinite sleep"
        ]
      ],
      "explanation": [
        "실제 사용자의 클릭 가능 상태를 검증한다.",
        "Validate real user actionability."
      ],
      "concept": "playwright-l3-q1",
      "reference": "https://playwright.dev/docs/actionability"
    },
    {
      "prompt": [
        "getByText('Save')가 여러 곳에 있다. 개선은?",
        "getByText('Save') matches many places. Improve how?"
      ],
      "choices": [
        [
          "역할·영역·이름으로 좁힘",
          "Narrow by role, region and name"
        ],
        [
          "항상 first()",
          "Always first()"
        ],
        [
          "무작위 index",
          "Random index"
        ],
        [
          "모든 요소 클릭",
          "Click every element"
        ]
      ],
      "explanation": [
        "의미 있는 범위로 모호성을 없앤다.",
        "Remove ambiguity with meaningful scope."
      ],
      "concept": "playwright-l3-q2",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "로컬 통과·CI 실패인데 고정 sleep을 쓴다. 개선은?",
        "Local passes, CI fails, and fixed sleeps are used. Improve?"
      ],
      "choices": [
        [
          "관측 가능한 조건으로 대기",
          "Wait on observable conditions"
        ],
        [
          "Sleep 무한 증가",
          "Increase sleep indefinitely"
        ],
        [
          "오류 무시",
          "Ignore errors"
        ],
        [
          "Retry만 무한",
          "Unlimited retries only"
        ]
      ],
      "explanation": [
        "환경 속도에 의존하는 시간을 피한다.",
        "Avoid timing assumptions tied to environment speed."
      ],
      "concept": "playwright-l3-q3",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "병렬 테스트가 같은 주문을 수정한다. 원인은?",
        "Parallel tests edit the same order and interfere. Cause?"
      ],
      "choices": [
        [
          "서버 테스트 데이터 공유",
          "Shared server test data"
        ],
        [
          "Context가 항상 같은 쿠키",
          "Contexts always share cookies"
        ],
        [
          "모든 locator 오류",
          "Every locator is wrong"
        ],
        [
          "페이지 제목 충돌",
          "Page-title conflict"
        ]
      ],
      "explanation": [
        "브라우저 격리만으로 backend 자료는 분리되지 않는다.",
        "Browser isolation does not isolate backend records."
      ],
      "concept": "playwright-l3-q4",
      "reference": "https://playwright.dev/docs/test-isolation"
    },
    {
      "prompt": [
        "로그인 상태 파일을 재사용하니 인증 만료다. 확인은?",
        "Reused auth state is expired. Check?"
      ],
      "choices": [
        [
          "Token 수명·계정 상태·재생성",
          "Token lifetime, account state and regeneration"
        ],
        [
          "Locator 이름만",
          "Locator name only"
        ],
        [
          "브라우저 폭만",
          "Browser width only"
        ],
        [
          "테스트 제목만",
          "Test title only"
        ]
      ],
      "explanation": [
        "저장된 인증 상태도 만료될 수 있다.",
        "Saved authentication state can expire."
      ],
      "concept": "playwright-l3-q5",
      "reference": "https://playwright.dev/docs/auth"
    },
    {
      "prompt": [
        "새 탭이 열리는데 기존 page에서 검증한다. 수정은?",
        "A click opens a new tab but assertions use the old page. Fix?"
      ],
      "choices": [
        [
          "이벤트를 기다려 새 Page 사용",
          "Wait for event and use new Page"
        ],
        [
          "기존 page reload만",
          "Only reload old page"
        ],
        [
          "모든 context 삭제",
          "Delete all contexts"
        ],
        [
          "CSS selector만 변경",
          "Change CSS selector only"
        ]
      ],
      "explanation": [
        "상호작용 대상 page를 추적한다.",
        "Track the correct page."
      ],
      "concept": "playwright-l3-q6",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "iframe 안 버튼을 page locator로 못 찾는다. 수정은?",
        "A page locator cannot find a button inside an iframe. Fix?"
      ],
      "choices": [
        [
          "frameLocator로 경계 진입",
          "Enter via frameLocator"
        ],
        [
          "항상 force 클릭",
          "Always force-click"
        ],
        [
          "Timeout만 무한",
          "Infinite timeout only"
        ],
        [
          "버튼 텍스트 삭제",
          "Delete button text"
        ]
      ],
      "explanation": [
        "Frame은 별도 문서 경계다.",
        "Frames are separate document boundaries."
      ],
      "concept": "playwright-l3-q7",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "waitForResponse가 응답을 놓친다. click 후 대기를 등록한다. 수정은?",
        "waitForResponse misses responses; it is registered after click. Fix?"
      ],
      "choices": [
        [
          "클릭 전에 대기 등록",
          "Register waiting before click"
        ],
        [
          "응답 모두 mock",
          "Mock all responses"
        ],
        [
          "새 계정 생성",
          "Create new account"
        ],
        [
          "모든 assertion 삭제",
          "Delete all assertions"
        ]
      ],
      "explanation": [
        "빠른 이벤트와 경쟁하지 않게 한다.",
        "Avoid racing fast events."
      ],
      "concept": "playwright-l3-q8",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "동적 목록에서 locator.all() 직후 일부 항목만 있다. 이유는?",
        "locator.all() immediately returns an incomplete dynamic list. Why?"
      ],
      "choices": [
        [
          "목록 완성을 기다리지 않음",
          "It does not wait for list completion"
        ],
        [
          "자동 모든 항목 대기",
          "It automatically waits for all"
        ],
        [
          "페이지 손상 확정",
          "Page certainly corrupt"
        ],
        [
          "모든 테스트 데이터 삭제",
          "All test data deleted"
        ]
      ],
      "explanation": [
        "목록 준비 조건을 먼저 검증한다.",
        "Verify list readiness first."
      ],
      "concept": "playwright-l3-q9",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "재시도에서만 통과했다. 판단은?",
        "A test passes only on retry. Assessment?"
      ],
      "choices": [
        [
          "Flaky 증거로 원인 조사",
          "Evidence of flakiness; investigate"
        ],
        [
          "항상 완전 성공",
          "Always fully healthy"
        ],
        [
          "제품 정확성 입증",
          "Proof of product correctness"
        ],
        [
          "Assertion 불필요",
          "Assertions unnecessary"
        ]
      ],
      "explanation": [
        "재시도 성공은 첫 실패 원인을 지우지 않는다.",
        "Retry success does not explain the initial failure."
      ],
      "concept": "playwright-l3-q10",
      "reference": "https://playwright.dev/docs/locators"
    }
  ]
} satisfies AuthoredLesson;
