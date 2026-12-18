import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Playwright 코드와 설정의 결과를 예측한다.",
    "Predict Playwright code and configuration results."
  ],
  "example": "await page.getByRole('button', { name: 'Save' }).click();",
  "questions": [
    {
      "prompt": [
        "getByRole('button',{name:'Save'})가 버튼 하나를 찾는다. click은?",
        "getByRole('button',{name:'Save'}) finds one button. click does what?"
      ],
      "choices": [
        [
          "행동 가능 조건 후 클릭",
          "Clicks after actionability checks"
        ],
        [
          "무조건 즉시 강제 클릭",
          "Always instantly force-clicks"
        ],
        [
          "서버 commit 보장",
          "Guarantees server commit"
        ],
        [
          "DB 행 삭제",
          "Deletes DB row"
        ]
      ],
      "explanation": [
        "클릭 성공이 서버 저장 완료는 아니다.",
        "A click is not proof of server persistence."
      ],
      "concept": "playwright-l2-q1",
      "reference": "https://playwright.dev/docs/actionability"
    },
    {
      "prompt": [
        "getByLabel('Email').fill('a@b.test')의 대상은?",
        "Target of getByLabel('Email').fill('a@b.test')?"
      ],
      "choices": [
        [
          "Email label 연결 입력",
          "Input associated with Email label"
        ],
        [
          "페이지 제목",
          "Page title"
        ],
        [
          "첫 임의 버튼",
          "First arbitrary button"
        ],
        [
          "모든 text node",
          "Every text node"
        ]
      ],
      "explanation": [
        "Label 관계로 입력을 찾는다.",
        "The label association locates the input."
      ],
      "concept": "playwright-l2-q2",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "Strict locator가 버튼 두 개를 찾았다. click은?",
        "A strict locator matches two buttons. What does click do?"
      ],
      "choices": [
        [
          "모호성 오류",
          "Strictness error"
        ],
        [
          "항상 첫 버튼",
          "Always first button"
        ],
        [
          "둘 다 클릭",
          "Click both"
        ],
        [
          "무작위 선택",
          "Random selection"
        ]
      ],
      "explanation": [
        "단일 대상 동작에는 명확한 하나가 필요하다.",
        "Single-target actions require one unambiguous match."
      ],
      "concept": "playwright-l2-q3",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "await expect(items).toHaveCount(3)의 의미는?",
        "Meaning of await expect(items).toHaveCount(3)?"
      ],
      "choices": [
        [
          "3개가 될 때까지 재시도",
          "Retry until count is three"
        ],
        [
          "항상 세 개 생성",
          "Always create three items"
        ],
        [
          "배열 정렬",
          "Sort array"
        ],
        [
          "즉시 길이만",
          "Only immediate length"
        ]
      ],
      "explanation": [
        "Assertion은 DOM 변화를 기다린다.",
        "The assertion waits for DOM changes."
      ],
      "concept": "playwright-l2-q4",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "locator.count()가 지금 0이다. 이후 요소를 자동 기다렸는가?",
        "locator.count() returns zero now. Did it retry until elements appeared?"
      ],
      "choices": [
        [
          "아니오",
          "No"
        ],
        [
          "항상 예",
          "Always yes"
        ],
        [
          "세 번 재시도",
          "Exactly three retries"
        ],
        [
          "서버 결과까지 대기",
          "Waited for server result"
        ]
      ],
      "explanation": [
        "즉시 조회와 재시도 assertion은 다르다.",
        "Immediate queries differ from retrying assertions."
      ],
      "concept": "playwright-l2-q5",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "waitForResponse promise를 click 전에 만들었다. 장점은?",
        "waitForResponse is registered before click. Benefit?"
      ],
      "choices": [
        [
          "빠른 응답 놓침 방지",
          "Avoid missing a fast response"
        ],
        [
          "HTTP 요청 중복 보장",
          "Guarantee duplicate HTTP request"
        ],
        [
          "모든 응답 승인",
          "Approve every response"
        ],
        [
          "서버 mock 해제",
          "Disable server mocks"
        ]
      ],
      "explanation": [
        "이벤트 발생 전 대기를 등록한다.",
        "Register event waiting before triggering it."
      ],
      "concept": "playwright-l2-q6",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "route.fulfill({json:{ok:true}})를 썼다. 검증 범위는?",
        "route.fulfill({json:{ok:true}}) is used. Coverage?"
      ],
      "choices": [
        [
          "Mock 응답에 대한 UI 동작",
          "UI behavior with mocked response"
        ],
        [
          "실제 서버 저장",
          "Actual server persistence"
        ],
        [
          "실제 DB 무결성",
          "Actual DB integrity"
        ],
        [
          "실제 서버 권한",
          "Actual server authorization"
        ]
      ],
      "explanation": [
        "대체 응답은 backend 실제 동작을 검증하지 않는다.",
        "Mocked responses do not test real backend behavior."
      ],
      "concept": "playwright-l2-q7",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "테스트마다 새 context를 쓴다. 쿠키 공유는?",
        "Each test uses a fresh context. Cookies shared by default?"
      ],
      "choices": [
        [
          "아니오",
          "No"
        ],
        [
          "항상 예",
          "Always yes"
        ],
        [
          "같은 URL이면 예",
          "Yes for same URL"
        ],
        [
          "같은 계정명만이면 예",
          "Yes for same username"
        ]
      ],
      "explanation": [
        "Context가 브라우저 저장소를 분리한다.",
        "Contexts isolate browser storage."
      ],
      "concept": "playwright-l2-q8",
      "reference": "https://playwright.dev/docs/test-isolation"
    },
    {
      "prompt": [
        "retries:2에서 계속 실패한다. 최대 실행 횟수는?",
        "retries:2 and every run fails. Maximum executions?"
      ],
      "choices": [
        [
          "3",
          "3"
        ],
        [
          "2",
          "2"
        ],
        [
          "1",
          "1"
        ],
        [
          "4",
          "4"
        ]
      ],
      "explanation": [
        "첫 실행과 재시도 두 번이다.",
        "One initial run plus two retries."
      ],
      "concept": "playwright-l2-q9",
      "reference": "https://playwright.dev/docs/locators"
    },
    {
      "prompt": [
        "getByTestId('cart')의 기본 기준은?",
        "Default target of getByTestId('cart')?"
      ],
      "choices": [
        [
          "data-testid=\"cart\"",
          "data-testid=\"cart\""
        ],
        [
          "id=\"cart\"만",
          "Only id=\"cart\""
        ],
        [
          "class=\"cart\"만",
          "Only class=\"cart\""
        ],
        [
          "name=\"cart\"만",
          "Only name=\"cart\""
        ]
      ],
      "explanation": [
        "Test ID 속성 기본값을 사용한다.",
        "It uses the default test-ID attribute."
      ],
      "concept": "playwright-l2-q10",
      "reference": "https://playwright.dev/docs/locators"
    }
  ]
} satisfies AuthoredLesson;
