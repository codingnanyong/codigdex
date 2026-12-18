import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Playwright 경계 조건과 실패 의미를 판단한다.",
    "Reason about Playwright limits and failure semantics."
  ],
  "example": "const response = page.waitForResponse(r => r.url().endsWith('/save'));\nawait save.click();\nawait response;",
  "questions": [
    {
      "prompt": [
        "버튼 위에 결제 차단 오버레이가 있다. force:true로 클릭을 통과시켰다. 무엇이 검증되지 않았는가?\n\nNormal user pointer input hits the overlay.",
        "A blocking overlay covers a payment button. A forced click passes. What remains unverified?\n\nNormal user pointer input hits the overlay."
      ],
      "choices": [
        [
          "사용자가 실제로 버튼을 누를 수 있는지",
          "Whether a real user can interact with the button"
        ],
        [
          "테스트 프로세스가 실행됐는지",
          "Whether the test process ran"
        ],
        [
          "locator 문자열이 존재하는지",
          "Whether the locator string exists"
        ],
        [
          "브라우저를 시작할 수 있는지",
          "Whether the browser can launch"
        ]
      ],
      "explanation": [
        "강제 동작은 일부 actionability 검사를 우회하므로 실제 상호작용 증거를 대신하지 못합니다.",
        "A forced action bypasses some actionability checks and does not prove real-user interaction."
      ],
      "concept": "playwright-l4-q1",
      "reference": "https://playwright.dev/docs/actionability"
    },
    {
      "prompt": [
        "저장 버튼 클릭 직후 DOM에 성공 문구가 보인다. 새로고침하면 값이 없다. 빠진 검증은?\n\nUI shows optimistic success before the API returns 500.",
        "Success text appears after Save, but refreshing loses the value. Which check was missing?\n\nUI shows optimistic success before the API returns 500."
      ],
      "choices": [
        [
          "서버 확정과 새로 읽은 저장 결과",
          "Server confirmation and a fresh read of persisted state"
        ],
        [
          "성공 문구의 글자 색",
          "The success text's color"
        ],
        [
          "버튼의 CSS 클래스 수",
          "The number of CSS classes"
        ],
        [
          "테스트 파일의 실행 순서",
          "The test file order"
        ]
      ],
      "explanation": [
        "DOM 성공 표시는 영속 저장을 보장하지 않습니다.",
        "A DOM success message does not establish persistence."
      ],
      "concept": "playwright-l4-q2",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "브라우저 context를 분리했는데 병렬 테스트가 같은 장바구니를 바꾼다. 원인은?\n\nBoth contexts authenticate as account test@example.com; cart lives on server.",
        "Separate browser contexts still let parallel tests overwrite one cart. Why?\n\nBoth contexts authenticate as account test@example.com; cart lives on server."
      ],
      "choices": [
        [
          "브라우저 격리가 서버 계정을 분리하지 않는다",
          "Browser isolation does not isolate a shared server account"
        ],
        [
          "context는 쿠키도 공유한다",
          "Contexts always share cookies"
        ],
        [
          "headless 모드가 장바구니를 복제한다",
          "Headless mode clones carts"
        ],
        [
          "새 page가 서버 DB도 생성한다",
          "A new page creates a database"
        ]
      ],
      "explanation": [
        "서버 측 테스트 데이터와 계정도 분리해야 합니다.",
        "Isolate server-side accounts and test data as well."
      ],
      "concept": "playwright-l4-q3",
      "reference": "https://playwright.dev/docs/test-isolation"
    },
    {
      "prompt": [
        "로그인 storageState 파일을 공개 CI 산출물로 올리려 한다. 위험은?\n\nThe file includes a still-valid session cookie.",
        "An authenticated storageState file is about to become a public CI artifact. What is the risk?\n\nThe file includes a still-valid session cookie."
      ],
      "choices": [
        [
          "세션 탈취로 계정 접근이 가능할 수 있다",
          "The session can permit account access"
        ],
        [
          "스크린샷 크기만 증가한다",
          "Only screenshot size increases"
        ],
        [
          "브라우저 엔진만 노출된다",
          "Only the browser engine is exposed"
        ],
        [
          "암호 원문이 없으므로 인증 위험이 없다",
          "No password text means no authentication risk"
        ]
      ],
      "explanation": [
        "인증 상태는 민감한 접근 자격입니다. 저장·공유·만료를 통제해야 합니다.",
        "Authenticated state is a sensitive credential; control retention, sharing, and expiry."
      ],
      "concept": "playwright-l4-q4",
      "reference": "https://playwright.dev/docs/auth"
    },
    {
      "prompt": [
        "API를 mock해 모든 테스트가 통과했지만 실제 서버가 다른 필드를 반환한다. 실패를 못 잡은 이유는?\n\nMock: {total:10}; real: {amount:10}; no real-contract check",
        "All mocked tests pass, but the real server returns different fields. Why was the regression missed?\n\nMock: {total:10}; real: {amount:10}; no real-contract check"
      ],
      "choices": [
        [
          "mock 계약과 실제 계약의 일치를 검사하지 않았다",
          "The mock was never checked against the real contract"
        ],
        [
          "mock은 항상 실제 서버를 호출한다",
          "Mocks always contact the real server"
        ],
        [
          "브라우저 격리가 JSON을 변환한다",
          "Browser isolation transforms JSON"
        ],
        [
          "retry가 필드명을 자동 교정한다",
          "Retry automatically corrects field names"
        ]
      ],
      "explanation": [
        "mock 검증과 실제 계약 검증은 서로 보완해야 합니다.",
        "Mock-based checks need complementary real-contract coverage."
      ],
      "concept": "playwright-l4-q5",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "화면 스냅샷이 일치하지만 키보드로 메뉴를 열 수 없다. 필요한 검증은?\n\nMouse opens menu; Tab skips trigger; Enter does nothing.",
        "The screenshot matches, but a keyboard user cannot open the menu. Which check is missing?\n\nMouse opens menu; Tab skips trigger; Enter does nothing."
      ],
      "choices": [
        [
          "키보드 포커스 순서와 활성화 동작",
          "Keyboard focus order and activation behavior"
        ],
        [
          "스냅샷 허용 오차만 낮추기",
          "Only lower screenshot tolerance"
        ],
        [
          "화면 해상도만 높이기",
          "Only increase resolution"
        ],
        [
          "브라우저 캐시만 비우기",
          "Only clear browser cache"
        ]
      ],
      "explanation": [
        "정적인 시각 일치는 상호작용 접근성을 증명하지 않습니다.",
        "Static visual agreement does not prove accessible interaction."
      ],
      "concept": "playwright-l4-q6",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "비동기 상태가 바뀌는 동안 다음 중 안정적으로 최종 문구를 기다리는 검사는?\n\nLocator status initially says 'Saving', then becomes 'Saved'.",
        "Which assertion waits for the final text during an asynchronous update?\n\nLocator status initially says 'Saving', then becomes 'Saved'."
      ],
      "choices": [
        [
          "await expect(status).toHaveText('Saved')",
          "await expect(status).toHaveText('Saved')"
        ],
        [
          "expect(await status.textContent()).toBe('Saved')",
          "expect(await status.textContent()).toBe('Saved')"
        ],
        [
          "expect(status).toBeTruthy()",
          "expect(status).toBeTruthy()"
        ],
        [
          "await page.waitForTimeout(5)",
          "await page.waitForTimeout(5)"
        ]
      ],
      "explanation": [
        "웹용 재시도 assertion은 조건을 기다립니다. 한 번 읽은 문자열 비교는 그렇지 않습니다.",
        "A web-first assertion retries its condition; comparing a single captured string does not."
      ],
      "concept": "playwright-l4-q7",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "Chromium 한 엔진에서만 결제 테스트가 통과했다. 어떤 결론이 타당한가?\n\nProduct supports Chromium, Firefox, and WebKit; other projects were not run.",
        "Checkout passes only in Chromium. Which conclusion is justified?\n\nProduct supports Chromium, Firefox, and WebKit; other projects were not run."
      ],
      "choices": [
        [
          "나머지 지원 엔진은 아직 검증되지 않았다",
          "Other supported engines remain unverified"
        ],
        [
          "모든 엔진의 결제가 검증됐다",
          "Checkout is verified on every engine"
        ],
        [
          "서버 테스트도 모두 통과했다",
          "All server tests also passed"
        ],
        [
          "WebKit은 Chromium과 항상 동일하다",
          "WebKit always behaves identically to Chromium"
        ]
      ],
      "explanation": [
        "지원 대상별 실행 증거가 필요합니다.",
        "Each supported target needs its own execution evidence."
      ],
      "concept": "playwright-l4-q8",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "클릭 timeout을 5초에서 60초로 늘렸는데 동일하게 실패한다. trace에는 버튼을 덮는 고정 모달이 있다. 수정 방향은?\n\nThe modal never dismisses in this test setup.",
        "A click still times out after increasing its timeout from 5 to 60 seconds. The trace shows a permanent modal covering the button. What should change?\n\nThe modal never dismisses in this test setup."
      ],
      "choices": [
        [
          "모달 상태·사용자 경로를 수정하고 실제 클릭 가능성 확인",
          "Fix modal setup or user flow and verify actual clickability"
        ],
        [
          "timeout을 10분으로 더 늘림",
          "Raise the timeout to ten minutes"
        ],
        [
          "모든 클릭을 force 처리",
          "Force every click"
        ],
        [
          "실패를 무조건 재시도로 숨김",
          "Hide the failure with unconditional retries"
        ]
      ],
      "explanation": [
        "영구 차단은 더 오래 기다려도 해결되지 않습니다.",
        "Waiting longer does not fix a permanent blocker."
      ],
      "concept": "playwright-l4-q9",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "worker 8개가 같은 주문 번호를 사용한다. 개별 실행은 통과하고 병렬만 중복 키 오류다. 우선 수정은?\n\nThe server enforces a unique order ID.",
        "Eight workers reuse one order identifier. Single runs pass; parallel runs fail on duplicate keys. What should change first?\n\nThe server enforces a unique order ID."
      ],
      "choices": [
        [
          "실행·worker별 고유 주문 데이터",
          "Unique order data per run and worker"
        ],
        [
          "DB 고유성 제약 제거",
          "Remove the database uniqueness constraint"
        ],
        [
          "모든 assertion 삭제",
          "Remove all assertions"
        ],
        [
          "서버 오류를 성공으로 mock",
          "Mock the server error as success"
        ]
      ],
      "explanation": [
        "테스트 데이터 충돌을 제품 제약 제거로 해결하면 안 됩니다.",
        "Fix fixture collisions without removing product constraints."
      ],
      "concept": "playwright-l4-q10",
      "reference": "https://playwright.dev/docs/locators"
    }
  ]
} satisfies AuthoredLesson;
