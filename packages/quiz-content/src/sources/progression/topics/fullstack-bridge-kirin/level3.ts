import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "통합 검증과 복구: 관측 증거로 가능한 원인을 좁힌다.",
    "Integration verification and recovery: Narrow explanations using observed evidence."
  ],
  "example": "contract → real checkout journey → persisted order + inventory\ncanary → compare user outcomes → expand or recover",
  "questions": [
    {
      "prompt": [
        "클릭 로그는 있지만 주문 저장 로그는 없다. 확인된 범위는?",
        "A click is logged but no order persistence is logged. What is established?"
      ],
      "choices": [
        [
          "사용자 시도만 확인됐고 주문 완료는 미확인이다",
          "The user attempt is confirmed but order completion is not"
        ],
        [
          "클릭이 주문 저장을 증명한다",
          "A click proves order persistence"
        ],
        [
          "저장 로그 부재가 미저장을 확정한다",
          "No persistence log proves no persistence"
        ],
        [
          "모든 주문이 실패했음이 확인됐다",
          "Every order is proven failed"
        ]
      ],
      "explanation": [
        "사용자 시도만 확인됐고 주문 완료는 미확인이다. 각 부품의 성공만으로 연결된 사용자 경로의 성공이 보장되지 않는다",
        "The user attempt is confirmed but order completion is not. Success of individual components does not guarantee the connected user journey"
      ],
      "concept": "fullstack-bridge-kirin/end-to-end-test",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "모형 시험 통과 후 운영에서 NOT NULL 오류다. 무엇이 드러나는가?",
        "Mock tests pass, then production reports NOT NULL violations. What is evident?"
      ],
      "choices": [
        [
          "시험 대역과 실제 저장 계약이 달랐다",
          "The test double and actual storage contract differed"
        ],
        [
          "모형이 실제 DB 제약을 검증했다",
          "The mock verified real database constraints"
        ],
        [
          "NOT NULL 오류는 계약과 무관하다",
          "NOT NULL errors are unrelated to contracts"
        ],
        [
          "운영 오류가 모형 결과를 보장한다",
          "Production errors guarantee mock results"
        ]
      ],
      "explanation": [
        "시험 대역과 실제 저장 계약이 달랐다. 대역은 빠른 검증에 유용하지만 실제 경계 의미와 맞아야 한다",
        "The test double and actual storage contract differed. Test doubles aid fast checks but must match real boundary semantics"
      ],
      "concept": "fullstack-bridge-kirin/real-boundary-integration-test",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "네트워크 단절 시험에서 대기 화면이 영구 지속된다. 진단은?",
        "The UI remains pending forever in a disconnection test. What is supported?"
      ],
      "choices": [
        [
          "실패 또는 불명확 결과의 종료 경로가 부족하다",
          "The failure or unknown-outcome termination path is insufficient"
        ],
        [
          "대기 화면이 올바른 종료다",
          "Permanent pending is valid termination"
        ],
        [
          "단절이 주문 실패를 확정한다",
          "Disconnection proves order failure"
        ],
        [
          "회복 상태 시험은 불필요하다",
          "Recovery-state testing is unnecessary"
        ]
      ],
      "explanation": [
        "실패 또는 불명확 결과의 종료 경로가 부족하다. 실패 시험은 어느 경계에서 무엇이 완료됐는지 구분해야 한다",
        "The failure or unknown-outcome termination path is insufficient. Failure tests must distinguish the boundary and what completed before it"
      ],
      "concept": "fullstack-bridge-kirin/fault-injection",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "단독 실행은 통과하고 병렬 실행만 실패한다. 무엇을 조사할까?",
        "Tests pass alone but fail in parallel. What should be investigated?"
      ],
      "choices": [
        [
          "공유 상태와 자원 이름 충돌을 확인한다",
          "Check shared state and resource-name collisions"
        ],
        [
          "병렬 실패는 공유 상태와 무관하다",
          "Parallel failures are unrelated to shared state"
        ],
        [
          "단독 통과가 격리를 증명한다",
          "Passing alone proves isolation"
        ],
        [
          "실패 시험은 항상 제품 결함이다",
          "A failed test always proves a product defect"
        ]
      ],
      "explanation": [
        "공유 상태와 자원 이름 충돌을 확인한다. 시험 순서에 따라 달라지는 결과는 회귀 판단을 약화한다",
        "Check shared state and resource-name collisions. Order-dependent outcomes weaken regression decisions"
      ],
      "concept": "fullstack-bridge-kirin/test-isolation",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "카나리 5xx는 같지만 결제 완료율이 낮다. 근거 있는 판단은?",
        "Canary 5xx is unchanged but payment completion is lower. Which judgement is supported?"
      ],
      "choices": [
        [
          "HTTP 오류만으로 배포 안전을 판단할 수 없다",
          "HTTP errors alone cannot establish rollout safety"
        ],
        [
          "5xx가 같아 출시 조건을 충족했다",
          "Unchanged 5xx satisfies rollout criteria"
        ],
        [
          "결제율은 카나리 영향 범위 밖이다",
          "Completion rate is outside canary scope"
        ],
        [
          "정상 HTTP는 업무 성공을 보장한다",
          "Healthy HTTP guarantees business success"
        ]
      ],
      "explanation": [
        "HTTP 오류만으로 배포 안전을 판단할 수 없다. 트래픽 비율이 작다고 검증 없이 확대해도 되는 것은 아니다",
        "HTTP errors alone cannot establish rollout safety. A small traffic fraction does not justify expansion without validation"
      ],
      "concept": "fullstack-bridge-kirin/canary-rollout",
      "reference": "https://sre.google/workbook/canarying-releases/"
    },
    {
      "prompt": [
        "플래그는 껐지만 신규 API 요청이 계속된다. 무엇을 조사할까?",
        "The flag is off but new API requests continue. What needs investigation?"
      ],
      "choices": [
        [
          "캐시·기존 세션·서버 경계의 플래그 적용을 확인한다",
          "Check flag application in caches, existing sessions and server boundaries"
        ],
        [
          "플래그 꺼짐이 모든 세션 적용을 증명한다",
          "Flag off proves application to all sessions"
        ],
        [
          "기존 세션은 전환 시험에서 제외된다",
          "Existing sessions are excluded from switch testing"
        ],
        [
          "새 API 요청은 반드시 모니터링 오류다",
          "New API requests must be monitoring errors"
        ]
      ],
      "explanation": [
        "캐시·기존 세션·서버 경계의 플래그 적용을 확인한다. 노출 중단과 진행 중 작업 취소는 같은 동작이 아니다",
        "Check flag application in caches, existing sessions and server boundaries. Stopping exposure and cancelling in-flight work are different actions"
      ],
      "concept": "fullstack-bridge-kirin/feature-flag",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "새 코드 배포 후 롤백 시 열 없음 오류다. 무엇이 드러나는가?",
        "Rollback after new-code deployment fails with a missing-column error. What is evident?"
      ],
      "choices": [
        [
          "스키마 축소가 복구 코드의 계약을 깨뜨렸다",
          "Schema contraction broke the recovery code's contract"
        ],
        [
          "롤백 이미지가 반드시 손상됐다",
          "The rollback image must be corrupted"
        ],
        [
          "스키마 축소는 구 코드와 무관하다",
          "Contraction is unrelated to old code"
        ],
        [
          "새 코드 시험이 구 코드 복구를 보장한다",
          "Testing new code guarantees old-code recovery"
        ]
      ],
      "explanation": [
        "스키마 축소가 복구 코드의 계약을 깨뜨렸다. 구조 제거는 구 소비자와 복구 경로가 종료된 뒤에 판단해야 한다",
        "Schema contraction broke the recovery code's contract. Structure removal should follow retirement of old consumers and recovery paths"
      ],
      "concept": "fullstack-bridge-kirin/expand-and-contract-migration",
      "reference": "https://www.postgresql.org/docs/current/ddl-alter.html"
    },
    {
      "prompt": [
        "API는 모두 200이지만 잔액 합계가 줄었다. 무엇이 필요할까?",
        "Every API returns 200 but the total balance decreases. What is needed?"
      ],
      "choices": [
        [
          "업무 보존 조건을 거래별로 대조한다",
          "Reconcile the business conservation condition by transaction"
        ],
        [
          "기술 성공이 금액 보존을 증명한다",
          "Technical success proves monetary conservation"
        ],
        [
          "합계 차이는 무시 가능한 표시 문제다",
          "The total difference is merely display-related"
        ],
        [
          "API 200이면 거래 대조는 불필요하다",
          "API 200 removes the need for reconciliation"
        ]
      ],
      "explanation": [
        "업무 보존 조건을 거래별로 대조한다. 기술 응답과 업무 정확성은 서로 다른 검증 층이다",
        "Reconcile the business conservation condition by transaction. Technical responses and business correctness are distinct verification layers"
      ],
      "concept": "fullstack-bridge-kirin/business-invariant",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "CI는 성공했지만 commit ID가 운영 버전과 다르다. 무엇이 한계인가?",
        "CI passed but its commit ID differs from production. What is the limitation?"
      ],
      "choices": [
        [
          "그 성공이 현재 운영 버전의 검증 증거는 아니다",
          "That success does not verify the current production version"
        ],
        [
          "CI 성공이 어떤 운영 버전도 보장한다",
          "CI success verifies any production version"
        ],
        [
          "커밋 차이는 검증과 무관하다",
          "Commit differences are irrelevant to verification"
        ],
        [
          "운영 결과물이 시험 결과물과 같다",
          "The deployed and tested artifacts are identical"
        ]
      ],
      "explanation": [
        "그 성공이 현재 운영 버전의 검증 증거는 아니다. 최신 성공 배지가 어떤 버전을 검증했는지 확인해야 한다",
        "That success does not verify the current production version. A latest-success badge needs a known version it actually verified"
      ],
      "concept": "fullstack-bridge-kirin/traceable-verification",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "롤백 배포는 성공했지만 구 API가 새 데이터를 못 읽는다. 진단은?",
        "Rollback deployment succeeds but the old API cannot read new data. What is supported?"
      ],
      "choices": [
        [
          "배포 복귀 성공과 서비스 복구가 다르다",
          "Deployment rollback success differs from service recovery"
        ],
        [
          "배포 성공이 서비스 복구를 증명한다",
          "Deployment success proves service recovery"
        ],
        [
          "구 API는 새 데이터를 읽지 않아도 된다",
          "The old API need not read new data"
        ],
        [
          "데이터 계약은 롤백과 무관하다",
          "Data contracts are unrelated to rollback"
        ]
      ],
      "explanation": [
        "배포 복귀 성공과 서비스 복구가 다르다. 복구 절차는 실행 가능성과 결과의 정확성을 함께 증명해야 한다",
        "Deployment rollback success differs from service recovery. Recovery procedures must demonstrate both executability and correct outcomes"
      ],
      "concept": "fullstack-bridge-kirin/recovery-rehearsal",
      "reference": "https://playwright.dev/docs/best-practices"
    }
  ]
} satisfies AuthoredLesson;
