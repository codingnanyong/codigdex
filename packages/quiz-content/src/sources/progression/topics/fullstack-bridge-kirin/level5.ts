import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "통합 검증과 복구: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Integration verification and recovery: Combine constraints into an action and verification plan."
  ],
  "example": "contract → real checkout journey → persisted order + inventory\ncanary → compare user outcomes → expand or recover",
  "questions": [
    {
      "prompt": [
        "계약 시험은 통과했지만 실제 구매가 실패한다. 계획은?",
        "Contract tests pass but real checkout fails. Which plan fits?"
      ],
      "choices": [
        [
          "실제 의존성과 대표 계정으로 구매 경로를 실행하고 저장 결과까지 대조한다",
          "Exercise checkout using real dependencies and representative accounts and reconcile persisted outcomes"
        ],
        [
          "대역으로 넓게 시험하고 실제 경계 계약은 별도 소수 시험으로 지속 대조한다",
          "Use the double for broad coverage and continuously reconcile real boundary contracts with a smaller test set"
        ],
        [
          "실행별 데이터 영역과 정리를 두고 병렬·중단 후 재실행의 독립성을 검증한다",
          "Use per-run data scopes and cleanup and verify independence in parallel and interrupted reruns"
        ],
        [
          "확장→호환 전환→사용량 확인→축소 순서로 진행하고 복구 조합을 시험한다",
          "Expand, migrate compatibly, check usage, then contract and test recovery combinations"
        ]
      ],
      "explanation": [
        "실제 의존성과 대표 계정으로 구매 경로를 실행하고 저장 결과까지 대조한다. 각 부품의 성공만으로 연결된 사용자 경로의 성공이 보장되지 않는다",
        "Exercise checkout using real dependencies and representative accounts and reconcile persisted outcomes. Success of individual components does not guarantee the connected user journey"
      ],
      "concept": "fullstack-bridge-kirin/end-to-end-test",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "외부 서비스 비용 때문에 대역도 필요하다. 계획은?",
        "External-service cost requires a test double too. Which plan fits?"
      ],
      "choices": [
        [
          "대역으로 넓게 시험하고 실제 경계 계약은 별도 소수 시험으로 지속 대조한다",
          "Use the double for broad coverage and continuously reconcile real boundary contracts with a smaller test set"
        ],
        [
          "격리 환경의 합성 결제로 실패를 넣고 보상·조회·중복 효과를 대조한다",
          "Inject failure with isolated synthetic payments and reconcile compensation, status lookup and duplicate effects"
        ],
        [
          "최소 관측 조건과 지연 결과 대기를 정하고 업무·서비스 지표 충족 뒤 확대한다",
          "Set minimum observation conditions and wait for delayed outcomes before expanding on business and service evidence"
        ],
        [
          "보상·멱등 처리를 설계하고 부분 실패 후 금액·주문·재고 불변식을 대조한다",
          "Design compensation and idempotency and reconcile money, order and stock invariants after partial failure"
        ]
      ],
      "explanation": [
        "대역으로 넓게 시험하고 실제 경계 계약은 별도 소수 시험으로 지속 대조한다. 대역은 빠른 검증에 유용하지만 실제 경계 의미와 맞아야 한다",
        "Use the double for broad coverage and continuously reconcile real boundary contracts with a smaller test set. Test doubles aid fast checks but must match real boundary semantics"
      ],
      "concept": "fullstack-bridge-kirin/real-boundary-integration-test",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "결제 후 단절을 검증해야 하며 실제 고객 영향은 금지다. 계획은?",
        "Post-payment disconnection needs testing and customer impact is prohibited. Which plan fits?"
      ],
      "choices": [
        [
          "격리 환경의 합성 결제로 실패를 넣고 보상·조회·중복 효과를 대조한다",
          "Inject failure with isolated synthetic payments and reconcile compensation, status lookup and duplicate effects"
        ],
        [
          "실행별 데이터 영역과 정리를 두고 병렬·중단 후 재실행의 독립성을 검증한다",
          "Use per-run data scopes and cleanup and verify independence in parallel and interrupted reruns"
        ],
        [
          "신규 진입을 제한하고 기존 작업 완료 경로를 유지하며 전환 중 주문 결과를 검증한다",
          "Limit new entry, preserve in-flight completion paths and verify order outcomes during switching"
        ],
        [
          "결과물과 환경 버전을 기록하고 배포 후 대표 거래 추적을 해당 실행에 연결한다",
          "Record artifact and environment versions and link post-deploy transaction traces to the relevant run"
        ]
      ],
      "explanation": [
        "격리 환경의 합성 결제로 실패를 넣고 보상·조회·중복 효과를 대조한다. 실패 시험은 어느 경계에서 무엇이 완료됐는지 구분해야 한다",
        "Inject failure with isolated synthetic payments and reconcile compensation, status lookup and duplicate effects. Failure tests must distinguish the boundary and what completed before it"
      ],
      "concept": "fullstack-bridge-kirin/fault-injection",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "병렬 CI와 공용 시험 서버를 사용한다. 계획은?",
        "Parallel CI uses a shared test server. Which plan fits?"
      ],
      "choices": [
        [
          "실행별 데이터 영역과 정리를 두고 병렬·중단 후 재실행의 독립성을 검증한다",
          "Use per-run data scopes and cleanup and verify independence in parallel and interrupted reruns"
        ],
        [
          "최소 관측 조건과 지연 결과 대기를 정하고 업무·서비스 지표 충족 뒤 확대한다",
          "Set minimum observation conditions and wait for delayed outcomes before expanding on business and service evidence"
        ],
        [
          "확장→호환 전환→사용량 확인→축소 순서로 진행하고 복구 조합을 시험한다",
          "Expand, migrate compatibly, check usage, then contract and test recovery combinations"
        ],
        [
          "호환 복구 조합을 보존하고 최신 데이터 사본으로 리허설해 업무 결과를 대조한다",
          "Retain a compatible recovery combination and rehearse with a current data copy to reconcile outcomes"
        ]
      ],
      "explanation": [
        "실행별 데이터 영역과 정리를 두고 병렬·중단 후 재실행의 독립성을 검증한다. 시험 순서에 따라 달라지는 결과는 회귀 판단을 약화한다",
        "Use per-run data scopes and cleanup and verify independence in parallel and interrupted reruns. Order-dependent outcomes weaken regression decisions"
      ],
      "concept": "fullstack-bridge-kirin/test-isolation",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "표본이 적고 구매 완료가 늦게 집계된다. 계획은?",
        "The sample is small and checkout completion is delayed. Which plan fits?"
      ],
      "choices": [
        [
          "최소 관측 조건과 지연 결과 대기를 정하고 업무·서비스 지표 충족 뒤 확대한다",
          "Set minimum observation conditions and wait for delayed outcomes before expanding on business and service evidence"
        ],
        [
          "신규 진입을 제한하고 기존 작업 완료 경로를 유지하며 전환 중 주문 결과를 검증한다",
          "Limit new entry, preserve in-flight completion paths and verify order outcomes during switching"
        ],
        [
          "보상·멱등 처리를 설계하고 부분 실패 후 금액·주문·재고 불변식을 대조한다",
          "Design compensation and idempotency and reconcile money, order and stock invariants after partial failure"
        ],
        [
          "실제 의존성과 대표 계정으로 구매 경로를 실행하고 저장 결과까지 대조한다",
          "Exercise checkout using real dependencies and representative accounts and reconcile persisted outcomes"
        ]
      ],
      "explanation": [
        "최소 관측 조건과 지연 결과 대기를 정하고 업무·서비스 지표 충족 뒤 확대한다. 트래픽 비율이 작다고 검증 없이 확대해도 되는 것은 아니다",
        "Set minimum observation conditions and wait for delayed outcomes before expanding on business and service evidence. A small traffic fraction does not justify expansion without validation"
      ],
      "concept": "fullstack-bridge-kirin/canary-rollout",
      "reference": "https://sre.google/workbook/canarying-releases/"
    },
    {
      "prompt": [
        "화면 전환은 가능하지만 진행 중 주문이 남아 있다. 계획은?",
        "The UI can switch back but orders remain in flight. Which plan fits?"
      ],
      "choices": [
        [
          "신규 진입을 제한하고 기존 작업 완료 경로를 유지하며 전환 중 주문 결과를 검증한다",
          "Limit new entry, preserve in-flight completion paths and verify order outcomes during switching"
        ],
        [
          "확장→호환 전환→사용량 확인→축소 순서로 진행하고 복구 조합을 시험한다",
          "Expand, migrate compatibly, check usage, then contract and test recovery combinations"
        ],
        [
          "결과물과 환경 버전을 기록하고 배포 후 대표 거래 추적을 해당 실행에 연결한다",
          "Record artifact and environment versions and link post-deploy transaction traces to the relevant run"
        ],
        [
          "대역으로 넓게 시험하고 실제 경계 계약은 별도 소수 시험으로 지속 대조한다",
          "Use the double for broad coverage and continuously reconcile real boundary contracts with a smaller test set"
        ]
      ],
      "explanation": [
        "신규 진입을 제한하고 기존 작업 완료 경로를 유지하며 전환 중 주문 결과를 검증한다. 노출 중단과 진행 중 작업 취소는 같은 동작이 아니다",
        "Limit new entry, preserve in-flight completion paths and verify order outcomes during switching. Stopping exposure and cancelling in-flight work are different actions"
      ],
      "concept": "fullstack-bridge-kirin/feature-flag",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "무중단 변경과 롤백 기간이 필요하다. 계획은?",
        "A zero-downtime change and rollback window are required. Which plan fits?"
      ],
      "choices": [
        [
          "확장→호환 전환→사용량 확인→축소 순서로 진행하고 복구 조합을 시험한다",
          "Expand, migrate compatibly, check usage, then contract and test recovery combinations"
        ],
        [
          "보상·멱등 처리를 설계하고 부분 실패 후 금액·주문·재고 불변식을 대조한다",
          "Design compensation and idempotency and reconcile money, order and stock invariants after partial failure"
        ],
        [
          "호환 복구 조합을 보존하고 최신 데이터 사본으로 리허설해 업무 결과를 대조한다",
          "Retain a compatible recovery combination and rehearse with a current data copy to reconcile outcomes"
        ],
        [
          "격리 환경의 합성 결제로 실패를 넣고 보상·조회·중복 효과를 대조한다",
          "Inject failure with isolated synthetic payments and reconcile compensation, status lookup and duplicate effects"
        ]
      ],
      "explanation": [
        "확장→호환 전환→사용량 확인→축소 순서로 진행하고 복구 조합을 시험한다. 구조 제거는 구 소비자와 복구 경로가 종료된 뒤에 판단해야 한다",
        "Expand, migrate compatibly, check usage, then contract and test recovery combinations. Structure removal should follow retirement of old consumers and recovery paths"
      ],
      "concept": "fullstack-bridge-kirin/expand-and-contract-migration",
      "reference": "https://www.postgresql.org/docs/current/ddl-alter.html"
    },
    {
      "prompt": [
        "외부 결제와 재고가 다른 서비스에 있다. 계획은?",
        "External payment and inventory live in different services. Which plan fits?"
      ],
      "choices": [
        [
          "보상·멱등 처리를 설계하고 부분 실패 후 금액·주문·재고 불변식을 대조한다",
          "Design compensation and idempotency and reconcile money, order and stock invariants after partial failure"
        ],
        [
          "결과물과 환경 버전을 기록하고 배포 후 대표 거래 추적을 해당 실행에 연결한다",
          "Record artifact and environment versions and link post-deploy transaction traces to the relevant run"
        ],
        [
          "실제 의존성과 대표 계정으로 구매 경로를 실행하고 저장 결과까지 대조한다",
          "Exercise checkout using real dependencies and representative accounts and reconcile persisted outcomes"
        ],
        [
          "실행별 데이터 영역과 정리를 두고 병렬·중단 후 재실행의 독립성을 검증한다",
          "Use per-run data scopes and cleanup and verify independence in parallel and interrupted reruns"
        ]
      ],
      "explanation": [
        "보상·멱등 처리를 설계하고 부분 실패 후 금액·주문·재고 불변식을 대조한다. 기술 응답과 업무 정확성은 서로 다른 검증 층이다",
        "Design compensation and idempotency and reconcile money, order and stock invariants after partial failure. Technical responses and business correctness are distinct verification layers"
      ],
      "concept": "fullstack-bridge-kirin/business-invariant",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "여러 파이프라인이 같은 환경에 배포한다. 계획은?",
        "Several pipelines deploy to one environment. Which plan fits?"
      ],
      "choices": [
        [
          "결과물과 환경 버전을 기록하고 배포 후 대표 거래 추적을 해당 실행에 연결한다",
          "Record artifact and environment versions and link post-deploy transaction traces to the relevant run"
        ],
        [
          "호환 복구 조합을 보존하고 최신 데이터 사본으로 리허설해 업무 결과를 대조한다",
          "Retain a compatible recovery combination and rehearse with a current data copy to reconcile outcomes"
        ],
        [
          "대역으로 넓게 시험하고 실제 경계 계약은 별도 소수 시험으로 지속 대조한다",
          "Use the double for broad coverage and continuously reconcile real boundary contracts with a smaller test set"
        ],
        [
          "최소 관측 조건과 지연 결과 대기를 정하고 업무·서비스 지표 충족 뒤 확대한다",
          "Set minimum observation conditions and wait for delayed outcomes before expanding on business and service evidence"
        ]
      ],
      "explanation": [
        "결과물과 환경 버전을 기록하고 배포 후 대표 거래 추적을 해당 실행에 연결한다. 최신 성공 배지가 어떤 버전을 검증했는지 확인해야 한다",
        "Record artifact and environment versions and link post-deploy transaction traces to the relevant run. A latest-success badge needs a known version it actually verified"
      ],
      "concept": "fullstack-bridge-kirin/traceable-verification",
      "reference": "https://playwright.dev/docs/best-practices"
    },
    {
      "prompt": [
        "구 버전 복귀와 신규 데이터 보존이 모두 필요하다. 계획은?",
        "Both old-version recovery and new-data preservation are required. Which plan fits?"
      ],
      "choices": [
        [
          "호환 복구 조합을 보존하고 최신 데이터 사본으로 리허설해 업무 결과를 대조한다",
          "Retain a compatible recovery combination and rehearse with a current data copy to reconcile outcomes"
        ],
        [
          "실제 의존성과 대표 계정으로 구매 경로를 실행하고 저장 결과까지 대조한다",
          "Exercise checkout using real dependencies and representative accounts and reconcile persisted outcomes"
        ],
        [
          "격리 환경의 합성 결제로 실패를 넣고 보상·조회·중복 효과를 대조한다",
          "Inject failure with isolated synthetic payments and reconcile compensation, status lookup and duplicate effects"
        ],
        [
          "신규 진입을 제한하고 기존 작업 완료 경로를 유지하며 전환 중 주문 결과를 검증한다",
          "Limit new entry, preserve in-flight completion paths and verify order outcomes during switching"
        ]
      ],
      "explanation": [
        "호환 복구 조합을 보존하고 최신 데이터 사본으로 리허설해 업무 결과를 대조한다. 복구 절차는 실행 가능성과 결과의 정확성을 함께 증명해야 한다",
        "Retain a compatible recovery combination and rehearse with a current data copy to reconcile outcomes. Recovery procedures must demonstrate both executability and correct outcomes"
      ],
      "concept": "fullstack-bridge-kirin/recovery-rehearsal",
      "reference": "https://playwright.dev/docs/best-practices"
    }
  ]
} satisfies AuthoredLesson;
