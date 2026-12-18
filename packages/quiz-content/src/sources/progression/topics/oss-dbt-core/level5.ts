import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "비용·신선도·이력·차단 정책 등 여러 제약을 함께 고려해 dbt 실행 계획과 검증 방법을 고른다.",
    "Weigh cost, freshness, history and gating constraints together to choose an actionable dbt plan with verification."
  ],
  "example": "$ dbt source freshness\n$ dbt build --select state:modified+ --defer --state ./prod-artifacts\n$ dbt retry   # after a transient failure",
  "questions": [
    {
      "prompt": [
        "PR이 모델 2개를 바꿨다. 전체 build는 2시간 걸린다. 바뀐 모델과 하류를 테스트까지 빠르게 검증하려면?",
        "A PR changes two models and a full build takes 2 hours. How do you quickly validate the changed models and their descendants, including tests?"
      ],
      "choices": [
        [
          "운영 매니페스트로 dbt build --select state:modified+ --defer --state <path>를 실행하고 결과를 확인한다",
          "Run dbt build --select state:modified+ --defer --state <path> against the production manifest and check results"
        ],
        [
          "dbt run --select state:modified만 실행한다",
          "Run only dbt run --select state:modified"
        ],
        [
          "PR마다 전체 dbt build를 실행한다",
          "Run a full dbt build on every PR"
        ],
        [
          "모든 모델에 dbt test만 실행한다",
          "Run only dbt test on all models"
        ]
      ],
      "explanation": [
        "state:modified+는 바뀐 노드와 하류로 범위를 줄이고, build가 테스트까지 수행하며, defer가 만들지 않은 상류를 운영 relation으로 채웁니다. run만 하면 테스트가 빠지고, 전체 실행은 시간 제약을 어깁니다.",
        "state:modified+ narrows the scope to changed nodes and descendants, build includes tests, and defer fills unbuilt parents with production relations. run alone skips tests, and a full build breaks the time limit."
      ],
      "concept": "slim-ci",
      "reference": "https://docs.getdbt.com/reference/node-selection/methods#state"
    },
    {
      "prompt": [
        "이벤트는 최대 3일 늦게 도착하고 표는 20억 행이다. 매 실행 전체 재생성은 불가능하다. 알맞은 설계와 검증은?",
        "Events arrive up to 3 days late and the table has 2 billion rows. Full rebuilds every run are not possible. Which design and verification fit?"
      ],
      "choices": [
        [
          "unique_key를 둔 incremental에 {{ this }} 최댓값 기준 3일 lookback 필터를 쓰고, unique 테스트로 중복을 검증한다",
          "Use an incremental model with a unique_key and a 3-day lookback from {{ this }}'s max, and verify duplicates with a unique test"
        ],
        [
          "unique_key 없이 3일 lookback으로 append만 한다",
          "Append with a 3-day lookback and no unique_key"
        ],
        [
          "view로 바꿔 항상 최신으로 만든다",
          "Switch to a view so it is always current"
        ],
        [
          "max(event_time)보다 큰 행만 가져온다",
          "Load only rows newer than max(event_time)"
        ]
      ],
      "explanation": [
        "lookback은 늦은 행을 다시 읽고, unique_key는 다시 읽은 행을 중복 없이 갱신합니다. unique_key 없는 lookback은 중복을 만들고, 최댓값 필터만으로는 늦은 행을 놓칩니다. view는 큰 표의 조회 비용을 키웁니다.",
        "The lookback re-reads late rows, and the unique_key updates them without duplicates. A lookback without a unique_key creates duplicates, and a max-only filter misses late rows. A view raises query cost on a huge table."
      ],
      "concept": "incremental-lookback",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "계산이 무거운 int_sessions를 하루 한 번 갱신하며, 하류 모델 20개가 이를 ref한다. 어떤 물질화가 가장 적절한가?",
        "The compute-heavy int_sessions refreshes daily and 20 downstream models ref it. Which materialization fits best?"
      ],
      "choices": [
        [
          "table: 한 번 계산해 저장하고 20개 모델이 재사용한다",
          "table: compute once, store, and let the 20 models reuse it"
        ],
        [
          "ephemeral: 객체가 생기지 않아 가장 깔끔하다",
          "ephemeral: no object is created, so it's cleanest"
        ],
        [
          "view: 항상 최신이다",
          "view: always up to date"
        ],
        [
          "seed: CSV로 내려 고정한다",
          "seed: export it to a fixed CSV"
        ]
      ],
      "explanation": [
        "ephemeral은 20개 쿼리 각각에 무거운 SQL을 넣고, view는 조회마다 다시 계산합니다. 하루 단위 갱신이면 table의 저장 비용이 반복 계산보다 낫습니다.",
        "Ephemeral inlines the heavy SQL into each of the 20 queries, and a view recomputes on every query. With daily refreshes, storing a table beats repeated computation."
      ],
      "concept": "materialization-tradeoff",
      "reference": "https://docs.getdbt.com/docs/build/materializations"
    },
    {
      "prompt": [
        "새 원천 100만 행 중 0.5%의 이메일이 잘못된 것으로 알려져 있다. 파이프라인은 계속 돌리되 2%를 넘으면 막고 실패 행을 조사하려 한다. 설정은?",
        "A new 1M-row source has a known 0.5% of bad emails. Keep running, but block above 2% and allow inspecting the failing rows. Which config?"
      ],
      "choices": [
        [
          "warn_if: '>0', error_if: '>20000', store_failures: true",
          "warn_if: '>0', error_if: '>20000', store_failures: true"
        ],
        [
          "severity: warn만 설정한다",
          "Only severity: warn"
        ],
        [
          "테스트를 제거하고 대시보드로 감시한다",
          "Remove the test and watch a dashboard"
        ],
        [
          "기본 설정으로 실패 행 1개부터 막는다",
          "Default config, blocking on the first failing row"
        ]
      ],
      "explanation": [
        "20,000은 100만의 2%이므로 그 이하는 경고로 계속 실행되고 넘으면 실패해 막습니다. store_failures는 실패 행을 표로 남겨 조사할 수 있게 합니다. warn만으로는 막지 못하고, 기본 설정은 알려진 0.5%에서도 멈춥니다.",
        "20,000 is 2% of 1M, so anything at or below it warns and the run continues, and anything above fails and blocks. store_failures saves failing rows to a table for inspection. warn alone never blocks, and the default config halts on the known 0.5%."
      ],
      "concept": "severity-policy",
      "reference": "https://docs.getdbt.com/reference/resource-configs/severity"
    },
    {
      "prompt": [
        "대시보드가 오래된 데이터로 갱신되면 안 된다. 원천에 freshness 기준이 있다. 작업 순서는?",
        "Dashboards must not refresh from stale data, and sources have freshness thresholds. How should the job be ordered?"
      ],
      "choices": [
        [
          "dbt source freshness를 먼저 실행해 error면 작업을 멈추고, 통과 시 dbt build를 실행한다",
          "Run dbt source freshness first and stop the job on error; run dbt build only if it passes"
        ],
        [
          "dbt build가 freshness를 자동 검사하므로 build만 실행한다",
          "Run only dbt build, since it checks freshness automatically"
        ],
        [
          "loaded_at 열에 not_null 테스트를 붙인다",
          "Add a not_null test on the loaded_at column"
        ],
        [
          "build를 더 자주 예약한다",
          "Schedule build more often"
        ]
      ],
      "explanation": [
        "freshness는 dbt source freshness로 따로 검사하며 dbt build에 포함되지 않습니다. not_null은 값이 오래됐는지 알려 주지 못하고, 자주 실행해도 원천이 늦으면 소용없습니다.",
        "Freshness is checked separately with dbt source freshness and is not part of dbt build. not_null can't tell whether data is old, and running more often doesn't help when the source is late."
      ],
      "concept": "freshness-gate",
      "reference": "https://docs.getdbt.com/reference/commands/source"
    },
    {
      "prompt": [
        "매출 대시보드가 fct_revenue에 의존한다. 상류 변경 영향을 계보에서 보고 대시보드에 필요한 노드만 다시 만들려면?",
        "A revenue dashboard depends on fct_revenue. How can you see change impact in lineage and rebuild only what the dashboard needs?"
      ],
      "choices": [
        [
          "depends_on에 ref('fct_revenue')를 둔 exposure를 정의하고 --select +exposure:<name>을 사용한다",
          "Define an exposure with depends_on ref('fct_revenue') and use --select +exposure:<name>"
        ],
        [
          "SQL 주석에 대시보드 이름을 적는다",
          "Write the dashboard name in a SQL comment"
        ],
        [
          "대시보드 목록을 seed로 적재한다",
          "Load a list of dashboards as a seed"
        ],
        [
          "대시보드용 singular 테스트를 만든다",
          "Create a singular test for the dashboard"
        ]
      ],
      "explanation": [
        "exposure는 하류 사용처를 DAG와 문서 계보에 추가하고, 선택 문법으로 그 상류를 지정할 수 있게 합니다. 주석이나 seed는 DAG에 연결되지 않습니다.",
        "An exposure adds a downstream consumer to the DAG and the docs lineage, and the selection syntax can target its ancestors. Comments and seeds are not connected to the DAG."
      ],
      "concept": "exposures",
      "reference": "https://docs.getdbt.com/docs/build/exposures"
    },
    {
      "prompt": [
        "할인 등급 CASE 로직이 복잡하다. 실제 데이터 문제와 별개로, 고정 입력에 대해 로직이 맞는지 배포 전에 확인하려면?",
        "Discount-tier CASE logic is complex. Separately from real-data issues, how do you check the logic against fixed inputs before deploying?"
      ],
      "choices": [
        [
          "given/expect 모의 입력으로 unit test를 쓰고, 운영 데이터 품질은 데이터 테스트로 따로 검사한다",
          "Write a unit test with given/expect mock inputs, and keep data tests for production data quality"
        ],
        [
          "accepted_values로 등급 값만 검사한다",
          "Only check tier values with accepted_values"
        ],
        [
          "운영 데이터에 singular 테스트만 돌린다",
          "Run only a singular test on production data"
        ],
        [
          "결과를 스냅샷으로 남겨 비교한다",
          "Snapshot the results and compare them"
        ]
      ],
      "explanation": [
        "unit test는 정해진 입력에 대한 SQL 로직의 기대 출력을 검증합니다. 데이터 테스트는 실제 데이터를 보므로, 그 데이터에 없는 경우는 로직 오류를 놓칠 수 있습니다.",
        "Unit tests verify the SQL logic's expected output for fixed inputs. Data tests look at real data and can miss logic errors for cases that data doesn't contain."
      ],
      "concept": "unit-vs-data-tests",
      "reference": "https://docs.getdbt.com/docs/build/unit-tests"
    },
    {
      "prompt": [
        "노드 300개짜리 build가 180번째에서 일시적인 웨어하우스 시간 초과로 실패했다. 성공한 노드를 다시 돌리지 않고 이어 가려면?",
        "A 300-node build failed at node 180 on a transient warehouse timeout. How do you continue without rerunning successful nodes?"
      ],
      "choices": [
        [
          "dbt retry로 이전 run_results 기준 실패 지점부터 다시 실행한다",
          "Use dbt retry to resume from the failure using the previous run_results"
        ],
        [
          "전체 dbt build를 다시 실행한다",
          "Rerun the whole dbt build"
        ],
        [
          "--full-refresh로 다시 실행한다",
          "Rerun with --full-refresh"
        ],
        [
          "target 폴더를 지우고 다시 실행한다",
          "Delete the target folder and rerun"
        ]
      ],
      "explanation": [
        "retry는 이전 실행 결과를 읽어 실패하거나 건너뛴 노드부터 다시 실행합니다. target을 지우면 그 기록이 사라지고, 전체 재생성은 비용만 키웁니다.",
        "retry reads the previous run results and reruns from the failed or skipped nodes. Deleting target loses that record, and a full refresh only adds cost."
      ],
      "concept": "dbt-retry",
      "reference": "https://docs.getdbt.com/reference/commands/retry"
    },
    {
      "prompt": [
        "큰 incremental 표에 열이 자주 추가된다. 전체 재생성은 불가하고, SQL에서 빠진 열도 하류가 쓰므로 표에서 지우면 안 된다. on_schema_change 값은?",
        "Columns are often added to a large incremental table. Full refresh is impossible, and columns removed from the SQL must stay in the table because downstream uses them. Which on_schema_change?"
      ],
      "choices": [
        [
          "append_new_columns",
          "append_new_columns"
        ],
        [
          "sync_all_columns",
          "sync_all_columns"
        ],
        [
          "ignore",
          "ignore"
        ],
        [
          "fail",
          "fail"
        ]
      ],
      "explanation": [
        "append_new_columns는 새 열을 추가하고 기존 열은 지우지 않습니다. sync_all_columns는 SQL에서 빠진 열을 지우고, ignore는 새 열을 반영하지 않으며, fail은 매번 실행을 멈춥니다.",
        "append_new_columns adds new columns and never removes existing ones. sync_all_columns drops columns missing from the SQL, ignore doesn't apply new columns, and fail stops the run each time."
      ],
      "concept": "on-schema-change-tradeoff",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "원천은 고객 등급을 덮어쓰고 신뢰할 updated_at이 없다. 과거 시점 등급 기준 매출이 필요하다. 계획과 검증은?",
        "The source overwrites customer tier and has no reliable updated_at. Revenue by point-in-time tier is required. Which plan and verification?"
      ],
      "choices": [
        [
          "tier에 check 전략 스냅샷을 쓰고, 주문 시각을 dbt_valid_from/to 구간에 조인하며, 현재 행이 키당 하나인지 테스트한다",
          "Snapshot tier with the check strategy, join orders on the dbt_valid_from/to window, and test one current row per key"
        ],
        [
          "timestamp 전략 스냅샷을 쓴다",
          "Use a timestamp-strategy snapshot"
        ],
        [
          "원천 위의 view로 현재 등급을 조인한다",
          "Join current tier through a view on the source"
        ],
        [
          "매일 등급을 seed CSV로 내보낸다",
          "Export tier daily as a seed CSV"
        ]
      ],
      "explanation": [
        "updated_at을 믿을 수 없으면 check 전략이 열 값 비교로 변경을 감지합니다. 유효 구간 조인으로 시점별 등급을 얻습니다. view는 현재 값만 보이고, seed는 이력 관리용이 아닙니다.",
        "Without a reliable updated_at, the check strategy detects changes by comparing column values. Joining on the validity window gives the tier at each point in time. A view only shows current values, and seeds are not for history."
      ],
      "concept": "snapshot-history-join",
      "reference": "https://docs.getdbt.com/docs/build/snapshots"
    }
  ]
} satisfies AuthoredLesson;
