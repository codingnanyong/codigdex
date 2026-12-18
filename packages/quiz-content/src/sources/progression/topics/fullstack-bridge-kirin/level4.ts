import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "통합 검증과 복구: 경계와 실패 조건을 검증한다.",
    "Integration verification and recovery: Verify boundaries and failure conditions."
  ],
  "example": "contract → real checkout journey → persisted order + inventory\ncanary → compare user outcomes → expand or recover",
  "questions": [
    {
      "prompt": [
        "API 200만 확인했다. 화면 주문의 실제 완료를 검증하려면?",
        "Only API 200 was checked. What verifies actual completion of a UI order?"
      ],
      "choices": [
        [
          "화면으로 주문하고 주문·재고·확인 화면의 일치를 검사한다",
          "Place an order through the UI and reconcile order, inventory and confirmation display"
        ],
        [
          "동일 경계 입력을 대역과 실제 서비스에 보내 결과를 비교한다",
          "Send identical boundary inputs to the double and actual service and compare results"
        ],
        [
          "순서와 병렬도를 바꿔 같은 데이터로 결과가 독립적인지 확인한다",
          "Vary order and parallelism and check that results remain independent with equivalent data"
        ],
        [
          "구·신 코드와 확장 스키마 조합에서 읽기·쓰기를 실행한다",
          "Exercise reads and writes for old and new code against the expanded schema"
        ]
      ],
      "explanation": [
        "화면으로 주문하고 주문·재고·확인 화면의 일치를 검사한다. 각 부품의 성공만으로 연결된 사용자 경로의 성공이 보장되지 않는다",
        "Place an order through the UI and reconcile order, inventory and confirmation display. Success of individual components does not guarantee the connected user journey"
      ],
      "concept": "fullstack-bridge-kirin/end-to-end-test",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "모형 서비스에서만 입력을 시험했다. 실제 경계 의미의 빠진 검증은?",
        "Inputs were tested only against a mock service. What verification of real-boundary semantics is missing?"
      ],
      "choices": [
        [
          "동일 경계 입력을 대역과 실제 서비스에 보내 결과를 비교한다",
          "Send identical boundary inputs to the double and actual service and compare results"
        ],
        [
          "격리된 합성 거래로 범위 제한과 중단 장치의 동작을 확인한다",
          "Use isolated synthetic transactions to verify scope limits and stop controls"
        ],
        [
          "업무 성공 저하를 주입해 확대 차단과 이전 경로 복귀를 확인한다",
          "Inject business-success degradation and verify halted expansion and fallback routing"
        ],
        [
          "동시 성공·부분 실패·재시도에서 총량과 고유 업무 효과를 확인한다",
          "Check totals and unique business effects under concurrency, partial failure and retries"
        ]
      ],
      "explanation": [
        "동일 경계 입력을 대역과 실제 서비스에 보내 결과를 비교한다. 대역은 빠른 검증에 유용하지만 실제 경계 의미와 맞아야 한다",
        "Send identical boundary inputs to the double and actual service and compare results. Test doubles aid fast checks but must match real boundary semantics"
      ],
      "concept": "fullstack-bridge-kirin/real-boundary-integration-test",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "실패 주입은 가능하지만 중단 장치를 시험하지 않았다. 고객 영향 방지의 빠진 검증은?",
        "Fault injection works but stop controls were not tested. What verification is missing to prevent customer impact?"
      ],
      "choices": [
        [
          "격리된 합성 거래로 범위 제한과 중단 장치의 동작을 확인한다",
          "Use isolated synthetic transactions to verify scope limits and stop controls"
        ],
        [
          "순서와 병렬도를 바꿔 같은 데이터로 결과가 독립적인지 확인한다",
          "Vary order and parallelism and check that results remain independent with equivalent data"
        ],
        [
          "기존·신규 세션과 캐시 상태에서 양쪽 분기를 실행한다",
          "Exercise both branches with existing and new sessions and cache states"
        ],
        [
          "빌드 식별자·시험 실행·배포 식별자를 따라 같은 결과물인지 대조한다",
          "Trace build, test-run and deployment IDs and reconcile the artifact identity"
        ]
      ],
      "explanation": [
        "격리된 합성 거래로 범위 제한과 중단 장치의 동작을 확인한다. 실패 시험은 어느 경계에서 무엇이 완료됐는지 구분해야 한다",
        "Use isolated synthetic transactions to verify scope limits and stop controls. Failure tests must distinguish the boundary and what completed before it"
      ],
      "concept": "fullstack-bridge-kirin/fault-injection",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "고정 순서 직렬 시험만 통과했다. 병렬 CI 격리의 빠진 검증은?",
        "Only fixed-order serial tests passed. What verification is missing for parallel-CI isolation?"
      ],
      "choices": [
        [
          "순서와 병렬도를 바꿔 같은 데이터로 결과가 독립적인지 확인한다",
          "Vary order and parallelism and check that results remain independent with equivalent data"
        ],
        [
          "업무 성공 저하를 주입해 확대 차단과 이전 경로 복귀를 확인한다",
          "Inject business-success degradation and verify halted expansion and fallback routing"
        ],
        [
          "구·신 코드와 확장 스키마 조합에서 읽기·쓰기를 실행한다",
          "Exercise reads and writes for old and new code against the expanded schema"
        ],
        [
          "대표 사용자 경로·데이터 일관성·오류·지연이 정한 범위를 만족한다",
          "Representative journeys, data consistency, errors and latency meet defined bounds"
        ]
      ],
      "explanation": [
        "순서와 병렬도를 바꿔 같은 데이터로 결과가 독립적인지 확인한다. 시험 순서에 따라 달라지는 결과는 회귀 판단을 약화한다",
        "Vary order and parallelism and check that results remain independent with equivalent data. Order-dependent outcomes weaken regression decisions"
      ],
      "concept": "fullstack-bridge-kirin/test-isolation",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "정상 카나리만 시험했다. 업무 성공 저하 시 확대 중단의 빠진 검증은?",
        "Only a healthy canary was tested. What verification is missing for halted expansion on business degradation?"
      ],
      "choices": [
        [
          "업무 성공 저하를 주입해 확대 차단과 이전 경로 복귀를 확인한다",
          "Inject business-success degradation and verify halted expansion and fallback routing"
        ],
        [
          "기존·신규 세션과 캐시 상태에서 양쪽 분기를 실행한다",
          "Exercise both branches with existing and new sessions and cache states"
        ],
        [
          "동시 성공·부분 실패·재시도에서 총량과 고유 업무 효과를 확인한다",
          "Check totals and unique business effects under concurrency, partial failure and retries"
        ],
        [
          "화면으로 주문하고 주문·재고·확인 화면의 일치를 검사한다",
          "Place an order through the UI and reconcile order, inventory and confirmation display"
        ]
      ],
      "explanation": [
        "업무 성공 저하를 주입해 확대 차단과 이전 경로 복귀를 확인한다. 트래픽 비율이 작다고 검증 없이 확대해도 되는 것은 아니다",
        "Inject business-success degradation and verify halted expansion and fallback routing. A small traffic fraction does not justify expansion without validation"
      ],
      "concept": "fullstack-bridge-kirin/canary-rollout",
      "reference": "https://sre.google/workbook/canarying-releases/"
    },
    {
      "prompt": [
        "새 세션에서 플래그만 시험했다. 캐시된 기존 세션의 빠진 검증은?",
        "The flag was tested only in new sessions. What verification is missing for cached existing sessions?"
      ],
      "choices": [
        [
          "기존·신규 세션과 캐시 상태에서 양쪽 분기를 실행한다",
          "Exercise both branches with existing and new sessions and cache states"
        ],
        [
          "구·신 코드와 확장 스키마 조합에서 읽기·쓰기를 실행한다",
          "Exercise reads and writes for old and new code against the expanded schema"
        ],
        [
          "빌드 식별자·시험 실행·배포 식별자를 따라 같은 결과물인지 대조한다",
          "Trace build, test-run and deployment IDs and reconcile the artifact identity"
        ],
        [
          "동일 경계 입력을 대역과 실제 서비스에 보내 결과를 비교한다",
          "Send identical boundary inputs to the double and actual service and compare results"
        ]
      ],
      "explanation": [
        "기존·신규 세션과 캐시 상태에서 양쪽 분기를 실행한다. 노출 중단과 진행 중 작업 취소는 같은 동작이 아니다",
        "Exercise both branches with existing and new sessions and cache states. Stopping exposure and cancelling in-flight work are different actions"
      ],
      "concept": "fullstack-bridge-kirin/feature-flag",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "새 코드·새 스키마만 통과했다. 호환 이행의 빠진 검증은?",
        "Only new code with the new schema passed. What verification is missing for compatible migration?"
      ],
      "choices": [
        [
          "구·신 코드와 확장 스키마 조합에서 읽기·쓰기를 실행한다",
          "Exercise reads and writes for old and new code against the expanded schema"
        ],
        [
          "동시 성공·부분 실패·재시도에서 총량과 고유 업무 효과를 확인한다",
          "Check totals and unique business effects under concurrency, partial failure and retries"
        ],
        [
          "대표 사용자 경로·데이터 일관성·오류·지연이 정한 범위를 만족한다",
          "Representative journeys, data consistency, errors and latency meet defined bounds"
        ],
        [
          "격리된 합성 거래로 범위 제한과 중단 장치의 동작을 확인한다",
          "Use isolated synthetic transactions to verify scope limits and stop controls"
        ]
      ],
      "explanation": [
        "구·신 코드와 확장 스키마 조합에서 읽기·쓰기를 실행한다. 구조 제거는 구 소비자와 복구 경로가 종료된 뒤에 판단해야 한다",
        "Exercise reads and writes for old and new code against the expanded schema. Structure removal should follow retirement of old consumers and recovery paths"
      ],
      "concept": "fullstack-bridge-kirin/expand-and-contract-migration",
      "reference": "https://www.postgresql.org/docs/current/ddl-alter.html"
    },
    {
      "prompt": [
        "정상 직렬 주문만 시험했다. 부분 실패·경쟁에서 불변식의 빠진 검증은?",
        "Only healthy serial orders were tested. What invariant verification is missing under partial failure and contention?"
      ],
      "choices": [
        [
          "동시 성공·부분 실패·재시도에서 총량과 고유 업무 효과를 확인한다",
          "Check totals and unique business effects under concurrency, partial failure and retries"
        ],
        [
          "빌드 식별자·시험 실행·배포 식별자를 따라 같은 결과물인지 대조한다",
          "Trace build, test-run and deployment IDs and reconcile the artifact identity"
        ],
        [
          "화면으로 주문하고 주문·재고·확인 화면의 일치를 검사한다",
          "Place an order through the UI and reconcile order, inventory and confirmation display"
        ],
        [
          "순서와 병렬도를 바꿔 같은 데이터로 결과가 독립적인지 확인한다",
          "Vary order and parallelism and check that results remain independent with equivalent data"
        ]
      ],
      "explanation": [
        "동시 성공·부분 실패·재시도에서 총량과 고유 업무 효과를 확인한다. 기술 응답과 업무 정확성은 서로 다른 검증 층이다",
        "Check totals and unique business effects under concurrency, partial failure and retries. Technical responses and business correctness are distinct verification layers"
      ],
      "concept": "fullstack-bridge-kirin/business-invariant",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "최신 CI 배지만 봤다. 실제 배포 결과물과 연결할 검증은?",
        "Only the latest CI badge was checked. What verifies linkage to the actual deployed artifact?"
      ],
      "choices": [
        [
          "빌드 식별자·시험 실행·배포 식별자를 따라 같은 결과물인지 대조한다",
          "Trace build, test-run and deployment IDs and reconcile the artifact identity"
        ],
        [
          "대표 사용자 경로·데이터 일관성·오류·지연이 정한 범위를 만족한다",
          "Representative journeys, data consistency, errors and latency meet defined bounds"
        ],
        [
          "동일 경계 입력을 대역과 실제 서비스에 보내 결과를 비교한다",
          "Send identical boundary inputs to the double and actual service and compare results"
        ],
        [
          "업무 성공 저하를 주입해 확대 차단과 이전 경로 복귀를 확인한다",
          "Inject business-success degradation and verify halted expansion and fallback routing"
        ]
      ],
      "explanation": [
        "빌드 식별자·시험 실행·배포 식별자를 따라 같은 결과물인지 대조한다. 최신 성공 배지가 어떤 버전을 검증했는지 확인해야 한다",
        "Trace build, test-run and deployment IDs and reconcile the artifact identity. A latest-success badge needs a known version it actually verified"
      ],
      "concept": "fullstack-bridge-kirin/traceable-verification",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "롤백 이미지 시작만 통과했다. 실제 복구 합격 기준은?",
        "Only rollback-image startup passed. What establishes acceptance of actual recovery?"
      ],
      "choices": [
        [
          "대표 사용자 경로·데이터 일관성·오류·지연이 정한 범위를 만족한다",
          "Representative journeys, data consistency, errors and latency meet defined bounds"
        ],
        [
          "화면으로 주문하고 주문·재고·확인 화면의 일치를 검사한다",
          "Place an order through the UI and reconcile order, inventory and confirmation display"
        ],
        [
          "격리된 합성 거래로 범위 제한과 중단 장치의 동작을 확인한다",
          "Use isolated synthetic transactions to verify scope limits and stop controls"
        ],
        [
          "기존·신규 세션과 캐시 상태에서 양쪽 분기를 실행한다",
          "Exercise both branches with existing and new sessions and cache states"
        ]
      ],
      "explanation": [
        "대표 사용자 경로·데이터 일관성·오류·지연이 정한 범위를 만족한다. 복구 절차는 실행 가능성과 결과의 정확성을 함께 증명해야 한다",
        "Representative journeys, data consistency, errors and latency meet defined bounds. Recovery procedures must demonstrate both executability and correct outcomes"
      ],
      "concept": "fullstack-bridge-kirin/recovery-rehearsal",
      "reference": "https://playwright.dev/docs/best-practices"
    }
  ]
} satisfies AuthoredLesson;
