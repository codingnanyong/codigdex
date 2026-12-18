import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "비용, 개인정보, 알림 피로, 스키마 변화 같은 제약을 함께 고려해 GX 검증을 파이프라인에 통합하고 그 동작을 검증한다.",
    "Integrate GX validation into pipelines while weighing cost, privacy, alert fatigue and schema change, then verify the behavior."
  ],
  "example": "checkpoint = gx.Checkpoint(name='orders_nightly',\n  validation_definitions=[vd_orders_critical, vd_orders_warn],\n  actions=[gx.checkpoint.UpdateDataDocsAction(name='docs')])\nresult = checkpoint.run(batch_parameters={'year': 2026, 'month': 12, 'day': 17})\nif not result.success: hold_publish()",
  "questions": [
    {
      "prompt": [
        "load → publish 흐름에서 품질이 나쁜 날의 데이터가 게시되면 안 된다. GX를 어떻게 넣고 어떻게 검증할까?",
        "In a load → publish flow, a bad day's data must never be published. How should GX be inserted, and how should that be verified?"
      ],
      "choices": [
        [
          "적재 후 해당 날짜 배치로 Checkpoint를 실행해 success가 false면 게시를 막고, 스테이징에 일부러 나쁜 배치를 넣어 차단을 확인한다",
          "Run a Checkpoint on that day's batch after loading, hold publishing when success is false, and confirm the hold by injecting a known-bad batch in staging"
        ],
        [
          "먼저 게시하고 다음 날 아침 검증한다",
          "Publish first and validate the next morning"
        ],
        [
          "주 1회 전체 데이터를 검증한다",
          "Validate all data once a week"
        ],
        [
          "게시가 막히지 않도록 모든 Expectation에 mostly=0을 둔다",
          "Set mostly=0 on every Expectation so publishing is never blocked"
        ]
      ],
      "explanation": [
        "게이트는 게시 전에 결과로 분기해야 의미가 있고, 나쁜 입력으로 실제로 막히는지 확인해야 신뢰할 수 있다. 사후 검증이나 mostly=0은 차단을 보장하지 못한다.",
        "A gate works only if it branches on the result before publishing, and it is trustworthy only once a bad input is shown to be blocked. Post-hoc checks or mostly=0 guarantee nothing."
      ],
      "concept": "gx-publish-gate",
      "reference": "https://docs.greatexpectations.io/docs/core/trigger_actions_based_on_results/run_a_checkpoint"
    },
    {
      "prompt": [
        "order_id null은 게시를 막아야 하지만 discount 분포 변화는 알림만 필요하다. 하나의 Suite에 섞여 있어 사소한 실패도 게시를 막는다. 개선안은?",
        "Null order_id must block publishing, but a discount-distribution shift only needs an alert. Both share one Suite, so minor failures block publishing. Improvement?"
      ],
      "choices": [
        [
          "차단용과 경고용 Suite(Validation Definition)를 나누고, 차단용 결과로만 게시를 결정하며 경고용은 알림으로 처리한다",
          "Split blocking and warning Suites (Validation Definitions), gate publishing only on the blocking one's result, and route the warning one to alerts"
        ],
        [
          "모든 Expectation의 mostly를 0.5로 낮춘다",
          "Lower mostly to 0.5 on every Expectation"
        ],
        [
          "경고성 Expectation을 삭제한다",
          "Delete the warning-level Expectations"
        ],
        [
          "Checkpoint 실패를 모두 무시한다",
          "Ignore all Checkpoint failures"
        ]
      ],
      "explanation": [
        "Checkpoint는 검증별 결과를 따로 제공하므로 중요도에 따라 분기할 수 있다. 일괄 완화나 삭제는 중요한 실패까지 놓치거나 관측을 잃는다.",
        "A Checkpoint exposes each validation's result separately, so you can branch by severity. Blanket relaxation or deletion either misses critical failures or loses visibility."
      ],
      "concept": "gx-severity-split-suites",
      "reference": "https://docs.greatexpectations.io/docs/core/trigger_actions_based_on_results/create_a_checkpoint_with_actions"
    },
    {
      "prompt": [
        "20억 행 테이블 전체 검증에 매일 3시간이 걸린다. order_id는 전체 기간에서 유일해야 한다. 비용과 범위를 함께 맞추는 계획은?",
        "Validating a 2-billion-row table takes 3 hours daily. order_id must be unique across all history. What plan balances cost and coverage?"
      ],
      "choices": [
        [
          "매일은 일 단위 Batch Definition으로 새 파티션만 검증하고, 기간 간 유일성은 전체 범위 검증을 주기적으로 돌려 확인한다",
          "Validate only the new daily partition each day, and run a periodic full-range validation for cross-period uniqueness"
        ],
        [
          "매일 새 파티션만 검증하면 전체 유일성도 보장된다",
          "Daily partition checks alone guarantee uniqueness across history"
        ],
        [
          "유일성 검사를 없애 시간을 줄인다",
          "Drop the uniqueness check to save time"
        ],
        [
          "매일 무작위 1% 샘플로 유일성을 검증한다",
          "Check uniqueness daily on a random 1% sample"
        ]
      ],
      "explanation": [
        "Expectation은 배치 범위 안만 본다. 파티션 검증만으로는 기간을 넘는 중복을 못 잡고, 샘플은 중복 쌍을 놓치기 쉽다. 두 주기를 조합해야 비용과 범위를 모두 맞춘다.",
        "Expectations see only the batch scope. Partition checks alone miss cross-period duplicates, and samples easily miss duplicate pairs. Combining two cadences meets both cost and coverage."
      ],
      "concept": "gx-incremental-validation-cost",
      "reference": "https://docs.greatexpectations.io/docs/core/connect_to_data/sql_data/"
    },
    {
      "prompt": [
        "email(개인정보) 검사 실패를 디버깅해야 하지만 공유 Data Docs에 실제 이메일이 노출되면 안 된다. 계획은?",
        "Failures on an email (PII) check must be debugged, but real emails must not appear in shared Data Docs. Plan?"
      ],
      "choices": [
        [
          "예약 실행은 최소 결과 형식과 접근 제한된 Docs를 쓰고, 조사는 보안 환경에서 order_id를 식별 열로 한 상세 형식으로 재현한다",
          "Use a minimal result format and access-restricted Docs for scheduled runs; investigate by re-running in a secured environment with a detailed format keyed by order_id"
        ],
        [
          "디버깅을 위해 예약 실행도 COMPLETE로 바꾼다",
          "Switch scheduled runs to COMPLETE for debugging"
        ],
        [
          "email 검사를 제거한다",
          "Remove the email check"
        ],
        [
          "Data Docs를 공개 버킷에 올려 누구나 볼 수 있게 한다",
          "Host Data Docs in a public bucket so anyone can investigate"
        ]
      ],
      "explanation": [
        "노출 경로(공유 결과)와 조사 경로(보안 환경)를 분리하면 두 요구를 모두 충족한다. 공유 실행에 COMPLETE를 쓰면 실제 값이 그대로 남는다.",
        "Separating the exposure path (shared results) from the investigation path (secured environment) meets both needs. COMPLETE on shared runs stores the real values."
      ],
      "concept": "gx-pii-safe-investigation",
      "reference": "https://docs.greatexpectations.io/docs/core/trigger_actions_based_on_results/choose_a_result_format"
    },
    {
      "prompt": [
        "지난 60일 일별 행 수는 9천~1만1천, 명절에는 6천이었다. ExpectTableRowCountToBeBetween 범위를 어떻게 정하고 운영할까?",
        "Daily row counts over 60 days ranged 9k-11k, dropping to 6k on holidays. How should ExpectTableRowCountToBeBetween bounds be set and maintained?"
      ],
      "choices": [
        [
          "관측 범위에 여유를 둔 범위(예: 5천~1만5천)로 시작하고, 오탐·미탐 기록을 보며 주기적으로 조정한다",
          "Start from the observed range with margin (e.g. 5k-15k), then review false alarms and misses and adjust periodically"
        ],
        [
          "정확히 1만 행으로 고정한다",
          "Require exactly 10,000 rows"
        ],
        [
          "min_value=1만 두어 0행만 잡는다",
          "Set only min_value=1 to catch zero rows"
        ],
        [
          "범위를 두지 않는다",
          "Set no bounds at all"
        ]
      ],
      "explanation": [
        "근거 있는 초기값과 검토 루프가 오탐과 미탐을 함께 줄인다. 정확한 값은 매일 실패하고, min=1은 절반으로 줄어든 적재도 놓친다.",
        "Evidence-based initial bounds plus a review loop reduce both false alarms and misses. An exact count fails daily, and min=1 misses a load that halves."
      ],
      "concept": "gx-threshold-from-history",
      "reference": "https://greatexpectations.io/expectations/expect_table_row_count_to_be_between"
    },
    {
      "prompt": [
        "여러 명이 Expectation Suite를 고친다. 지난달 누군가 운영 노트북에서 범위를 바꿔 장애를 놓쳤다. 변경 관리 계획은?",
        "Several people edit the Expectation Suite. Last month someone changed a bound in a production notebook and an incident was missed. Change-management plan?"
      ],
      "choices": [
        [
          "파일 기반 컨텍스트의 Suite를 버전 관리하고, 리뷰를 거쳐 알려진 정상·불량 배치로 검증한 뒤 반영한다",
          "Version-control the Suite in a file-based context, review changes, and test against known-good and known-bad batches before release"
        ],
        [
          "운영 노트북에서 계속 수정하되 메모만 남긴다",
          "Keep editing in the production notebook but leave a note"
        ],
        [
          "운영에서 ephemeral 컨텍스트로 매번 Suite를 새로 만든다",
          "Recreate the Suite each run with an ephemeral context in production"
        ],
        [
          "수정 중에는 Suite를 비활성화한다",
          "Disable the Suite while it is being edited"
        ]
      ],
      "explanation": [
        "규칙도 코드처럼 리뷰와 테스트가 필요하다. 정상·불량 배치 두 경우로 확인해야 완화가 장애를 숨기는지 드러난다. ephemeral 컨텍스트는 이력을 남기지 않는다.",
        "Rules need review and tests like code. Checking with both a good and a bad batch reveals whether a relaxation hides incidents. An ephemeral context keeps no history."
      ],
      "concept": "gx-suite-change-review",
      "reference": "https://docs.greatexpectations.io/docs/core/define_expectations/organize_expectation_suites"
    },
    {
      "prompt": [
        "개발 환경은 운영 데이터의 1% 샘플을 쓴다. 같은 Suite의 행 수 검사(min 5000)가 개발에서 매번 실패한다. 행 단위 규칙은 동일해야 한다. 설계는?",
        "Dev uses a 1% sample of production data. The shared Suite's row-count check (min 5000) fails every time in dev. Row-level rules must stay identical. Design?"
      ],
      "choices": [
        [
          "행 단위 규칙은 공용 Suite로 두고, 행 수처럼 규모 의존적인 검사는 환경별 Suite로 분리한다",
          "Keep row-level rules in a shared Suite, and move volume-dependent checks such as row count into environment-specific Suites"
        ],
        [
          "개발에서는 Suite 전체를 끈다",
          "Turn off the whole Suite in dev"
        ],
        [
          "운영 행 수 검사를 min 50으로 낮춘다",
          "Lower production's row-count min to 50"
        ],
        [
          "개발 환경에 운영 데이터 전체를 복사한다",
          "Copy all production data into dev"
        ]
      ],
      "explanation": [
        "규모에 의존하는 검사와 데이터 의미 검사를 분리하면 두 환경 모두 의미 있는 결과를 낸다. 운영 기준을 낮추면 실제 적재 누락을 놓친다.",
        "Separating scale-dependent checks from semantic checks gives meaningful results in both environments. Lowering production's threshold would miss real load gaps."
      ],
      "concept": "gx-environment-specific-checks",
      "reference": "https://docs.greatexpectations.io/docs/core/define_expectations/organize_expectation_suites"
    },
    {
      "prompt": [
        "새벽 3시에 Checkpoint가 실패하면 당번이 빠르게 판단해야 한다. 현재 알림은 'validation failed' 한 줄뿐이다. 개선안은?",
        "When a Checkpoint fails at 3 a.m., on-call must decide quickly. The current alert says only 'validation failed'. Improvement?"
      ],
      "choices": [
        [
          "실패한 Expectation과 배치 식별자, Data Docs 링크를 담은 알림 Action을 두고, 차단·경고별 대응 런북을 연결한다",
          "Use a notification Action that includes the failed Expectation, the batch identifier and a Data Docs link, plus a runbook per blocking/warning level"
        ],
        [
          "알림을 끄고 아침에 로그를 본다",
          "Disable alerts and read logs in the morning"
        ],
        [
          "모든 Expectation 실패마다 개별 전화를 건다",
          "Page by phone for every single Expectation failure"
        ],
        [
          "알림 문구를 '긴급'으로 바꾼다",
          "Change the alert text to 'URGENT'"
        ]
      ],
      "explanation": [
        "판단에 필요한 증거(무엇이, 어느 배치에서)와 다음 행동이 함께 있어야 알림이 실행 가능해진다. 모든 실패에 전화를 걸면 알림 피로가 생긴다.",
        "An alert is actionable only with the evidence (what failed, on which batch) and the next step. Paging on every failure causes alert fatigue."
      ],
      "concept": "gx-actionable-alerts",
      "reference": "https://docs.greatexpectations.io/docs/core/trigger_actions_based_on_results/create_a_checkpoint_with_actions"
    },
    {
      "prompt": [
        "매일 0.2%의 행이 형식 검사에 실패한다. 업무 측은 정상 행의 게시는 계속되길 원한다. GX는 행을 걸러 주지 않는다. 계획은?",
        "Daily, 0.2% of rows fail a format check. The business wants valid rows to keep publishing. GX does not filter rows itself. Plan?"
      ],
      "choices": [
        [
          "식별 열을 포함한 상세 결과로 실패 행을 찾아 파이프라인 코드가 격리하고, 남은 배치를 다시 검증한 뒤 게시한다",
          "Use detailed results with an identifier column to find failing rows, have pipeline code quarantine them, re-validate the remaining batch, then publish"
        ],
        [
          "mostly=0.99로 두고 실패 행까지 그대로 게시한다",
          "Set mostly=0.99 and publish the failing rows along with the rest"
        ],
        [
          "GX 설정으로 실패 행 자동 삭제를 켠다",
          "Enable automatic deletion of failing rows in the GX settings"
        ],
        [
          "실패가 있는 날은 전체 게시를 중단한다",
          "Stop all publishing on any day with failures"
        ]
      ],
      "explanation": [
        "GX는 판정과 식별 정보만 주고, 격리는 파이프라인 책임이다. 재검증으로 남은 데이터가 깨끗한지 확인해야 한다. mostly 완화는 나쁜 행을 그대로 내보낸다.",
        "GX supplies verdicts and identifiers; quarantine is the pipeline's job, and re-validation confirms the rest is clean. Relaxing mostly ships the bad rows."
      ],
      "concept": "gx-quarantine-routing",
      "reference": "https://docs.greatexpectations.io/docs/core/trigger_actions_based_on_results/choose_a_result_format"
    },
    {
      "prompt": [
        "orders.customer_id는 모두 customers.id에 존재해야 한다. 고객은 수백만 명이다. Expectation은 한 배치를 평가한다. 실용적인 검증 방법은?",
        "Every orders.customer_id must exist in customers.id, and there are millions of customers. Expectations evaluate one batch. What is a practical check?"
      ],
      "choices": [
        [
          "SQL Data Source에 고아 주문을 조회하는 쿼리 Asset을 만들고, 그 결과에 행 수 0을 기대한다",
          "Create a query Asset on the SQL Data Source that selects orphan orders, and expect its row count to be 0"
        ],
        [
          "value_set에 고객 id 수백만 개를 직접 넣는다",
          "Put millions of customer ids directly into a value_set"
        ],
        [
          "orders와 customers를 각각 검증하면 참조 무결성도 확인된다",
          "Validating orders and customers separately also confirms referential integrity"
        ],
        [
          "customers의 행 수가 orders보다 많은지만 검사한다",
          "Only check that customers has more rows than orders"
        ]
      ],
      "explanation": [
        "두 테이블을 잇는 조건은 하나의 배치로 표현해야 평가할 수 있다. 각 테이블을 따로 검증하면 관계를 보지 못하고, 거대한 value_set은 관리와 성능이 나쁘다.",
        "A cross-table condition must be expressed as one batch to be evaluated. Validating each table alone never sees the relationship, and a huge value_set is unmaintainable and slow."
      ],
      "concept": "gx-cross-table-check",
      "reference": "https://docs.greatexpectations.io/docs/core/connect_to_data/sql_data/"
    }
  ]
} satisfies AuthoredLesson;
