import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "통합 검증과 복구: 기본 역할을 구분한다.",
    "Integration verification and recovery: Distinguish basic roles."
  ],
  "example": "contract → real checkout journey → persisted order + inventory\ncanary → compare user outcomes → expand or recover",
  "questions": [
    {
      "prompt": [
        "종단 간 시험의 역할은?",
        "What is the role of an end-to-end test?"
      ],
      "choices": [
        [
          "사용자 행동부터 실제 업무 결과까지 확인한다",
          "Verify a user action through its business outcome"
        ],
        [
          "모형이 아닌 실제 구성요소 사이 연결을 확인한다",
          "Verify connections between actual components rather than only mocks"
        ],
        [
          "시험끼리 상태와 의존을 오염시키지 않게 한다",
          "Prevent tests from contaminating each other's state and dependencies"
        ],
        [
          "호환 확장 후 소비자를 전환하고 구 구조를 제거한다",
          "Expand compatibly, migrate consumers, then remove old structure"
        ]
      ],
      "explanation": [
        "사용자 행동부터 실제 업무 결과까지 확인한다. 각 부품의 성공만으로 연결된 사용자 경로의 성공이 보장되지 않는다",
        "Verify a user action through its business outcome. Success of individual components does not guarantee the connected user journey"
      ],
      "concept": "fullstack-bridge-kirin/end-to-end-test",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "실제 경계 시험의 역할은?",
        "What is the role of a real-boundary integration test?"
      ],
      "choices": [
        [
          "모형이 아닌 실제 구성요소 사이 연결을 확인한다",
          "Verify connections between actual components rather than only mocks"
        ],
        [
          "제어된 실패로 회복 동작을 검증한다",
          "Verify recovery behavior with controlled failures"
        ],
        [
          "일부 트래픽에서 변경의 운영 효과를 확인한다",
          "Check operational effects of a change on limited traffic"
        ],
        [
          "모든 정상 결과가 지켜야 할 업무 조건이다",
          "A business condition every valid outcome must preserve"
        ]
      ],
      "explanation": [
        "모형이 아닌 실제 구성요소 사이 연결을 확인한다. 대역은 빠른 검증에 유용하지만 실제 경계 의미와 맞아야 한다",
        "Verify connections between actual components rather than only mocks. Test doubles aid fast checks but must match real boundary semantics"
      ],
      "concept": "fullstack-bridge-kirin/real-boundary-integration-test",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "실패 주입의 역할은?",
        "What is the role of fault injection?"
      ],
      "choices": [
        [
          "제어된 실패로 회복 동작을 검증한다",
          "Verify recovery behavior with controlled failures"
        ],
        [
          "시험끼리 상태와 의존을 오염시키지 않게 한다",
          "Prevent tests from contaminating each other's state and dependencies"
        ],
        [
          "배포된 기능의 노출을 제어한다",
          "Control exposure of deployed functionality"
        ],
        [
          "시험 결과를 버전·입력·실행 증거와 연결한다",
          "Link verification results to versions, inputs and execution evidence"
        ]
      ],
      "explanation": [
        "제어된 실패로 회복 동작을 검증한다. 실패 시험은 어느 경계에서 무엇이 완료됐는지 구분해야 한다",
        "Verify recovery behavior with controlled failures. Failure tests must distinguish the boundary and what completed before it"
      ],
      "concept": "fullstack-bridge-kirin/fault-injection",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "시험 격리의 역할은?",
        "What is the role of test isolation?"
      ],
      "choices": [
        [
          "시험끼리 상태와 의존을 오염시키지 않게 한다",
          "Prevent tests from contaminating each other's state and dependencies"
        ],
        [
          "일부 트래픽에서 변경의 운영 효과를 확인한다",
          "Check operational effects of a change on limited traffic"
        ],
        [
          "호환 확장 후 소비자를 전환하고 구 구조를 제거한다",
          "Expand compatibly, migrate consumers, then remove old structure"
        ],
        [
          "변경 실패에서 돌아가는 절차를 실제 시험한다",
          "Actually test the procedure for recovering from a failed change"
        ]
      ],
      "explanation": [
        "시험끼리 상태와 의존을 오염시키지 않게 한다. 시험 순서에 따라 달라지는 결과는 회귀 판단을 약화한다",
        "Prevent tests from contaminating each other's state and dependencies. Order-dependent outcomes weaken regression decisions"
      ],
      "concept": "fullstack-bridge-kirin/test-isolation",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "카나리 배포의 역할은?",
        "What is the role of a canary rollout?"
      ],
      "choices": [
        [
          "일부 트래픽에서 변경의 운영 효과를 확인한다",
          "Check operational effects of a change on limited traffic"
        ],
        [
          "배포된 기능의 노출을 제어한다",
          "Control exposure of deployed functionality"
        ],
        [
          "모든 정상 결과가 지켜야 할 업무 조건이다",
          "A business condition every valid outcome must preserve"
        ],
        [
          "사용자 행동부터 실제 업무 결과까지 확인한다",
          "Verify a user action through its business outcome"
        ]
      ],
      "explanation": [
        "일부 트래픽에서 변경의 운영 효과를 확인한다. 트래픽 비율이 작다고 검증 없이 확대해도 되는 것은 아니다",
        "Check operational effects of a change on limited traffic. A small traffic fraction does not justify expansion without validation"
      ],
      "concept": "fullstack-bridge-kirin/canary-rollout",
      "reference": "https://sre.google/workbook/canarying-releases/"
    },
    {
      "prompt": [
        "기능 플래그의 역할은?",
        "What is the role of a feature flag?"
      ],
      "choices": [
        [
          "배포된 기능의 노출을 제어한다",
          "Control exposure of deployed functionality"
        ],
        [
          "호환 확장 후 소비자를 전환하고 구 구조를 제거한다",
          "Expand compatibly, migrate consumers, then remove old structure"
        ],
        [
          "시험 결과를 버전·입력·실행 증거와 연결한다",
          "Link verification results to versions, inputs and execution evidence"
        ],
        [
          "모형이 아닌 실제 구성요소 사이 연결을 확인한다",
          "Verify connections between actual components rather than only mocks"
        ]
      ],
      "explanation": [
        "배포된 기능의 노출을 제어한다. 노출 중단과 진행 중 작업 취소는 같은 동작이 아니다",
        "Control exposure of deployed functionality. Stopping exposure and cancelling in-flight work are different actions"
      ],
      "concept": "fullstack-bridge-kirin/feature-flag",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "스키마 확장·축소의 역할은?",
        "What is the role of expand-and-contract migration?"
      ],
      "choices": [
        [
          "호환 확장 후 소비자를 전환하고 구 구조를 제거한다",
          "Expand compatibly, migrate consumers, then remove old structure"
        ],
        [
          "모든 정상 결과가 지켜야 할 업무 조건이다",
          "A business condition every valid outcome must preserve"
        ],
        [
          "변경 실패에서 돌아가는 절차를 실제 시험한다",
          "Actually test the procedure for recovering from a failed change"
        ],
        [
          "제어된 실패로 회복 동작을 검증한다",
          "Verify recovery behavior with controlled failures"
        ]
      ],
      "explanation": [
        "호환 확장 후 소비자를 전환하고 구 구조를 제거한다. 구조 제거는 구 소비자와 복구 경로가 종료된 뒤에 판단해야 한다",
        "Expand compatibly, migrate consumers, then remove old structure. Structure removal should follow retirement of old consumers and recovery paths"
      ],
      "concept": "fullstack-bridge-kirin/expand-and-contract-migration",
      "reference": "https://www.postgresql.org/docs/current/ddl-alter.html"
    },
    {
      "prompt": [
        "업무 불변식의 역할은?",
        "What is the role of a business invariant?"
      ],
      "choices": [
        [
          "모든 정상 결과가 지켜야 할 업무 조건이다",
          "A business condition every valid outcome must preserve"
        ],
        [
          "시험 결과를 버전·입력·실행 증거와 연결한다",
          "Link verification results to versions, inputs and execution evidence"
        ],
        [
          "사용자 행동부터 실제 업무 결과까지 확인한다",
          "Verify a user action through its business outcome"
        ],
        [
          "시험끼리 상태와 의존을 오염시키지 않게 한다",
          "Prevent tests from contaminating each other's state and dependencies"
        ]
      ],
      "explanation": [
        "모든 정상 결과가 지켜야 할 업무 조건이다. 기술 응답과 업무 정확성은 서로 다른 검증 층이다",
        "A business condition every valid outcome must preserve. Technical responses and business correctness are distinct verification layers"
      ],
      "concept": "fullstack-bridge-kirin/business-invariant",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "추적 가능한 검증의 역할은?",
        "What is the role of traceable verification?"
      ],
      "choices": [
        [
          "시험 결과를 버전·입력·실행 증거와 연결한다",
          "Link verification results to versions, inputs and execution evidence"
        ],
        [
          "변경 실패에서 돌아가는 절차를 실제 시험한다",
          "Actually test the procedure for recovering from a failed change"
        ],
        [
          "모형이 아닌 실제 구성요소 사이 연결을 확인한다",
          "Verify connections between actual components rather than only mocks"
        ],
        [
          "일부 트래픽에서 변경의 운영 효과를 확인한다",
          "Check operational effects of a change on limited traffic"
        ]
      ],
      "explanation": [
        "시험 결과를 버전·입력·실행 증거와 연결한다. 최신 성공 배지가 어떤 버전을 검증했는지 확인해야 한다",
        "Link verification results to versions, inputs and execution evidence. A latest-success badge needs a known version it actually verified"
      ],
      "concept": "fullstack-bridge-kirin/traceable-verification",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "복구 리허설의 역할은?",
        "What is the role of a recovery rehearsal?"
      ],
      "choices": [
        [
          "변경 실패에서 돌아가는 절차를 실제 시험한다",
          "Actually test the procedure for recovering from a failed change"
        ],
        [
          "사용자 행동부터 실제 업무 결과까지 확인한다",
          "Verify a user action through its business outcome"
        ],
        [
          "제어된 실패로 회복 동작을 검증한다",
          "Verify recovery behavior with controlled failures"
        ],
        [
          "배포된 기능의 노출을 제어한다",
          "Control exposure of deployed functionality"
        ]
      ],
      "explanation": [
        "변경 실패에서 돌아가는 절차를 실제 시험한다. 복구 절차는 실행 가능성과 결과의 정확성을 함께 증명해야 한다",
        "Actually test the procedure for recovering from a failed change. Recovery procedures must demonstrate both executability and correct outcomes"
      ],
      "concept": "fullstack-bridge-kirin/recovery-rehearsal",
      "reference": "https://playwright.dev/docs/best-practices"
    }
  ]
} satisfies AuthoredLesson;
