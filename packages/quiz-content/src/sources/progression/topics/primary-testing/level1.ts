import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 코드 단위의 입력·결과·격리 범위를 구별합니다.",
    "Distinguish inputs, outcomes and isolation in small unit tests."
  ],
  "example": "shippingFee(0) -> 0; shippingFee(20) -> 3",
  "questions": [
    {
      "prompt": [
        "배송비 함수만 실행하고 DB는 사용하지 않는다. 테스트 범위는?",
        "Only a shipping-fee function runs, without a database. What is the scope?"
      ],
      "choices": [
        [
          "단위 테스트",
          "Unit test"
        ],
        [
          "DB 통합 테스트",
          "Database integration test"
        ],
        [
          "브라우저 E2E 테스트",
          "Browser end-to-end test"
        ],
        [
          "배포 스모크 테스트",
          "Deployment smoke test"
        ]
      ],
      "explanation": [
        "작은 코드 단위를 격리해 검사합니다.",
        "A small unit is checked in isolation."
      ],
      "concept": "unit-scope",
      "reference": "https://jestjs.io/docs/getting-started"
    },
    {
      "prompt": [
        "테스트에서 장바구니를 만드는 단계는?",
        "Which phase creates the cart used by a test?"
      ],
      "choices": [
        [
          "준비",
          "Arrange"
        ],
        [
          "실행",
          "Act"
        ],
        [
          "검증",
          "Assert"
        ],
        [
          "정리",
          "Cleanup"
        ]
      ],
      "explanation": [
        "검사할 입력과 환경은 실행 전에 준비합니다.",
        "Inputs and context are arranged before execution."
      ],
      "concept": "arrange-input",
      "reference": "https://jestjs.io/docs/getting-started"
    },
    {
      "prompt": [
        "total(cart)를 호출하는 단계는?",
        "Which phase calls total(cart)?"
      ],
      "choices": [
        [
          "실행",
          "Act"
        ],
        [
          "준비",
          "Arrange"
        ],
        [
          "검증",
          "Assert"
        ],
        [
          "정리",
          "Cleanup"
        ]
      ],
      "explanation": [
        "검사 대상 동작을 실제로 수행하는 단계입니다.",
        "Act performs the behavior under test."
      ],
      "concept": "act-operation",
      "reference": "https://jestjs.io/docs/getting-started"
    },
    {
      "prompt": [
        "기대값 20과 실제 합계를 비교하는 단계는?",
        "Which phase compares the actual total with expected value 20?"
      ],
      "choices": [
        [
          "검증",
          "Assert"
        ],
        [
          "준비",
          "Arrange"
        ],
        [
          "실행",
          "Act"
        ],
        [
          "정리",
          "Cleanup"
        ]
      ],
      "explanation": [
        "단언이 결과의 옳고 그름을 판정합니다.",
        "An assertion decides whether the outcome is correct."
      ],
      "concept": "assert-outcome",
      "reference": "https://jestjs.io/docs/getting-started"
    },
    {
      "prompt": [
        "수량 1 이상을 허용하는 함수의 경계 입력 쌍은?",
        "A function accepts quantities of at least 1. Which pair straddles its boundary?"
      ],
      "choices": [
        [
          "0과 1",
          "0 and 1"
        ],
        [
          "2와 3",
          "2 and 3"
        ],
        [
          "10과 20",
          "10 and 20"
        ],
        [
          "100과 200",
          "100 and 200"
        ]
      ],
      "explanation": [
        "최소 허용값 바로 아래와 해당 값을 비교합니다.",
        "Compare the minimum allowed value and the value just below it."
      ],
      "concept": "unit-boundary",
      "reference": "https://jestjs.io/docs/getting-started"
    },
    {
      "prompt": [
        "다른 테스트 없이 단독 실행해도 같은 결과가 나오는 성질은?",
        "Which property means a test behaves the same when run alone?"
      ],
      "choices": [
        [
          "독립성",
          "Independence"
        ],
        [
          "줄 커버리지",
          "Line coverage"
        ],
        [
          "코드 복잡도",
          "Code complexity"
        ],
        [
          "처리량",
          "Throughput"
        ]
      ],
      "explanation": [
        "다른 테스트가 남긴 상태에 의존하지 않습니다.",
        "It does not depend on state left by another test."
      ],
      "concept": "unit-independence",
      "reference": "https://jestjs.io/docs/getting-started"
    },
    {
      "prompt": [
        "쿠폰 함수가 입력 객체를 바꾸지 않는지 검사한다. 관찰할 것은?",
        "To test that a coupon function leaves its input unchanged, what should be observed?"
      ],
      "choices": [
        [
          "호출 전후 입력 값",
          "Input values before and after the call"
        ],
        [
          "함수의 줄 수",
          "The function's line count"
        ],
        [
          "테스트 파일 크기",
          "The test file size"
        ],
        [
          "실행 프로세스 ID",
          "The process ID"
        ]
      ],
      "explanation": [
        "부수 효과는 호출 전후 상태로 확인합니다.",
        "Compare state before and after to check a side effect."
      ],
      "concept": "unit-input-mutation",
      "reference": "https://jestjs.io/docs/getting-started"
    },
    {
      "prompt": [
        "같은 코드·입력인데 실행마다 가끔 실패한다. 어떤 현상인가?",
        "The same code and input sometimes fail on rerun. What is this?"
      ],
      "choices": [
        [
          "불안정한 테스트",
          "A flaky test"
        ],
        [
          "항상 실패하는 단언",
          "A consistently failing assertion"
        ],
        [
          "문법 오류",
          "A syntax error"
        ],
        [
          "삭제된 테스트",
          "A deleted test"
        ]
      ],
      "explanation": [
        "결과가 비결정적으로 바뀌는 테스트입니다.",
        "Its result changes nondeterministically."
      ],
      "concept": "unit-flake",
      "reference": "https://jestjs.io/docs/getting-started"
    },
    {
      "prompt": [
        "빈 목록의 합계를 검사한다. 어떤 입력 분류인가?",
        "A test checks the sum of an empty list. Which input category is this?"
      ],
      "choices": [
        [
          "빈 입력 경계 사례",
          "An empty-input boundary case"
        ],
        [
          "최대 크기 부하 사례",
          "A maximum-size load case"
        ],
        [
          "네트워크 장애 사례",
          "A network failure case"
        ],
        [
          "동시 쓰기 사례",
          "A concurrent-write case"
        ]
      ],
      "explanation": [
        "요소가 없는 입력은 반복 로직의 경계입니다.",
        "Having no elements is a boundary of iteration logic."
      ],
      "concept": "unit-empty",
      "reference": "https://jestjs.io/docs/getting-started"
    },
    {
      "prompt": [
        "함수의 모든 줄을 실행했다는 보고서가 보장하는 것은?",
        "A report says every line in a function ran. What does that establish?"
      ],
      "choices": [
        [
          "측정한 줄이 실행됐다",
          "Measured lines were executed"
        ],
        [
          "모든 결과가 정확하다",
          "Every result is correct"
        ],
        [
          "모든 입력을 검사했다",
          "Every input was tested"
        ],
        [
          "모든 분기를 검사했다",
          "Every branch was tested"
        ]
      ],
      "explanation": [
        "줄 실행은 입력과 결과의 완전한 검증을 뜻하지 않습니다.",
        "Line execution does not establish complete input or outcome verification."
      ],
      "concept": "unit-coverage-limit",
      "reference": "https://jestjs.io/docs/getting-started"
    }
  ]
} satisfies AuthoredLesson;
