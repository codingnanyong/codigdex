import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "NULL, 경고, 스키마 변경, 병렬 실행, 환경 지연(defer) 같은 경계 조건에서 dbt 동작을 검증한다.",
    "Verify dbt behavior at boundaries: NULLs, warnings, schema changes, parallel runs and deferral."
  ],
  "example": "models:\n  - name: dim_customers\n    columns:\n      - name: customer_id\n        data_tests: [unique]\n# values: 1, 2, NULL, NULL",
  "questions": [
    {
      "prompt": [
        "customer_id 값이 1, 2, NULL, NULL이고 unique 테스트만 있다. 결과와 함의는?",
        "customer_id values are 1, 2, NULL, NULL, and only a unique test exists. What is the result and implication?"
      ],
      "choices": [
        [
          "통과한다. unique는 NULL을 제외하므로 not_null도 함께 필요하다",
          "It passes. unique ignores NULLs, so not_null is also needed"
        ],
        [
          "NULL이 두 번 나와 실패한다",
          "It fails because NULL appears twice"
        ],
        [
          "NULL 때문에 테스트가 오류로 중단된다",
          "The test errors out because of NULLs"
        ],
        [
          "경고로 끝난다",
          "It ends with a warning"
        ]
      ],
      "explanation": [
        "기본 unique 테스트는 NULL이 아닌 값만 묶어 중복을 셉니다. 기본 키가 비어 있지 않음을 보장하려면 not_null이 따로 있어야 합니다.",
        "The built-in unique test only counts duplicates among non-NULL values. A separate not_null test is needed to guarantee the key is present."
      ],
      "concept": "unique-null-edge",
      "reference": "https://docs.getdbt.com/reference/resource-properties/data-tests"
    },
    {
      "prompt": [
        "dbt build에서 stg_orders 테스트가 severity: warn으로 실패 행을 반환했다. 하류 fct_orders는 어떻게 되는가?",
        "In dbt build, a stg_orders test with severity: warn returns failing rows. What happens to downstream fct_orders?"
      ],
      "choices": [
        [
          "경고만 남고 fct_orders는 실행된다",
          "A warning is logged and fct_orders still runs"
        ],
        [
          "fct_orders가 SKIP된다",
          "fct_orders is skipped"
        ],
        [
          "전체 build가 즉시 중단된다",
          "The whole build stops immediately"
        ],
        [
          "fct_orders가 view로 바뀌어 실행된다",
          "fct_orders runs as a view instead"
        ]
      ],
      "explanation": [
        "하류를 건너뛰게 하는 것은 오류 수준의 테스트 실패뿐입니다. 경고는 보고만 하므로 의도와 달리 나쁜 데이터가 흐를 수 있습니다.",
        "Only error-level test failures cause downstream skips. A warning only reports, so bad data may flow through unless that is intended."
      ],
      "concept": "warn-does-not-skip",
      "reference": "https://docs.getdbt.com/reference/resource-configs/severity"
    },
    {
      "prompt": [
        "on_schema_change가 기본값(ignore)인 incremental 모델 SQL에 discount 열을 추가하고 일반 dbt run을 했다. 대상 표는?",
        "An incremental model uses the default on_schema_change (ignore). A discount column is added to its SQL and a normal dbt run follows. What happens to the target table?"
      ],
      "choices": [
        [
          "discount 열이 대상 표에 추가되지 않는다",
          "The discount column does not appear in the target table"
        ],
        [
          "discount 열이 자동으로 추가되고 과거 행은 NULL이 된다",
          "discount is added automatically and old rows get NULL"
        ],
        [
          "표가 삭제되고 다시 만들어진다",
          "The table is dropped and rebuilt"
        ],
        [
          "스키마 불일치로 항상 실패한다",
          "It always fails on the schema mismatch"
        ]
      ],
      "explanation": [
        "ignore는 열 추가를 대상 표에 반영하지 않습니다. 반영하려면 append_new_columns나 sync_all_columns, 또는 전체 재생성이 필요합니다. 열 제거는 ignore에서 실패할 수 있으므로 추가와 구분해야 합니다.",
        "ignore does not apply added columns to the target table. Applying them takes append_new_columns, sync_all_columns or a full refresh. Removing a column can fail under ignore, so treat additions and removals separately."
      ],
      "concept": "on-schema-change-ignore",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "threads: 4. a, b, c는 서로 독립이고 d는 a와 b를 ref한다. 시작 직후 동시에 실행될 수 있는 노드는?",
        "threads: 4. a, b and c are independent, and d refs a and b. Which nodes can run concurrently at the start?"
      ],
      "choices": [
        [
          "a, b, c (d는 a와 b가 끝날 때까지 기다림)",
          "a, b, c (d waits for a and b to finish)"
        ],
        [
          "스레드가 4개이므로 a, b, c, d 모두",
          "All of a, b, c, d, since there are four threads"
        ],
        [
          "알파벳 순서대로 하나씩",
          "One at a time in alphabetical order"
        ],
        [
          "d 먼저, 이후 a, b, c",
          "d first, then a, b, c"
        ]
      ],
      "explanation": [
        "threads는 동시 실행의 상한일 뿐 의존성을 무시하지 않습니다. d는 부모인 a와 b가 끝나야 시작할 수 있습니다.",
        "threads only caps concurrency; it never overrides dependencies. d can start only after its parents a and b finish."
      ],
      "concept": "threads-concurrency",
      "reference": "https://docs.getdbt.com/docs/running-a-dbt-project/using-threads"
    },
    {
      "prompt": [
        "incremental 모델 설정에 full_refresh: false가 있다. 누군가 dbt run --full-refresh를 실행했다. 이 모델은?",
        "An incremental model is configured with full_refresh: false. Someone runs dbt run --full-refresh. What happens to this model?"
      ],
      "choices": [
        [
          "설정이 우선해 증분으로 실행된다",
          "The config wins, so it runs incrementally"
        ],
        [
          "플래그가 우선해 표를 다시 만든다",
          "The flag wins, so the table is rebuilt"
        ],
        [
          "충돌로 실행이 실패한다",
          "The run fails on the conflict"
        ],
        [
          "모델이 건너뛰어진다",
          "The model is skipped"
        ]
      ],
      "explanation": [
        "모델의 full_refresh 설정은 --full-refresh 플래그보다 우선합니다. 큰 표가 실수로 다시 만들어지는 것을 막는 용도입니다.",
        "A model's full_refresh config takes precedence over the --full-refresh flag. It exists to protect large tables from accidental rebuilds."
      ],
      "concept": "full-refresh-config",
      "reference": "https://docs.getdbt.com/reference/resource-configs/full_refresh"
    },
    {
      "prompt": [
        "계약이 강제(contract: enforced)된 모델의 YAML은 order_id를 integer로 선언했는데 SQL은 문자열을 반환한다. dbt run 결과는?",
        "A model has an enforced contract declaring order_id as integer, but its SQL returns a string. What does dbt run do?"
      ],
      "choices": [
        [
          "모델을 만들기 전에 계약 불일치로 실패한다",
          "It fails on the contract mismatch before building the model"
        ],
        [
          "자동으로 integer로 형변환해 만든다",
          "It casts to integer automatically and builds"
        ],
        [
          "모델을 만든 뒤 경고만 남긴다",
          "It builds the model and only logs a warning"
        ],
        [
          "다음 데이터 테스트 단계에서 잡힌다",
          "It is caught later by data tests"
        ]
      ],
      "explanation": [
        "강제된 계약은 반환 열의 이름과 타입을 만들기 전에 검사하고, 다르면 실패시킵니다. 자동 형변환이나 사후 테스트에 의존하지 않습니다.",
        "An enforced contract checks returned column names and types before building and fails on a mismatch. It does not cast automatically or rely on later tests."
      ],
      "concept": "model-contract",
      "reference": "https://docs.getdbt.com/reference/resource-configs/contract"
    },
    {
      "prompt": [
        "기본 설정 스냅샷에서 원천 행 하나가 삭제됐다. 다음 dbt snapshot 후 그 키의 스냅샷 행은?",
        "With default snapshot settings, a source row is deleted. After the next dbt snapshot, what is that key's snapshot row?"
      ],
      "choices": [
        [
          "그대로 현재 행으로 남는다(dbt_valid_to가 비어 있음)",
          "It stays as the current row (dbt_valid_to is null)"
        ],
        [
          "스냅샷에서도 삭제된다",
          "It is deleted from the snapshot too"
        ],
        [
          "dbt_valid_to가 자동으로 채워진다",
          "dbt_valid_to is filled in automatically"
        ],
        [
          "스냅샷 실행이 실패한다",
          "The snapshot run fails"
        ]
      ],
      "explanation": [
        "기본값에서 스냅샷은 원천 삭제를 감지하지 않으므로 마지막 버전이 계속 현재 행입니다. 삭제를 기록하려면 hard-delete 처리 설정을 명시해야 합니다.",
        "By default, snapshots don't detect source deletes, so the last version remains current. Recording deletes requires explicitly configuring hard-delete handling."
      ],
      "concept": "snapshot-hard-deletes",
      "reference": "https://docs.getdbt.com/docs/build/snapshots"
    },
    {
      "prompt": [
        "unique 테스트에 where: \"order_date >= '2024-01-01'\"이 설정돼 있다. 중복 order_id는 2023년 행에만 있다. 결과는?",
        "A unique test has where: \"order_date >= '2024-01-01'\". Duplicate order_ids exist only in 2023 rows. What is the result?"
      ],
      "choices": [
        [
          "통과한다. where가 검사 범위에서 2023년을 뺀다",
          "It passes; where excludes 2023 from the tested rows"
        ],
        [
          "실패한다. where는 결과 표시에만 영향을 준다",
          "It fails; where only affects how results are displayed"
        ],
        [
          "where와 unique는 함께 쓸 수 없어 오류가 난다",
          "It errors because where cannot combine with unique"
        ],
        [
          "경고로 낮아진다",
          "It is downgraded to a warning"
        ]
      ],
      "explanation": [
        "where 설정은 테스트할 행 자체를 제한합니다. 범위 밖의 위반은 보이지 않으므로 의도한 범위인지 확인해야 합니다.",
        "The where config limits which rows are tested. Violations outside the range are invisible, so confirm the scope is intended."
      ],
      "concept": "test-where-config",
      "reference": "https://docs.getdbt.com/reference/resource-configs/where"
    },
    {
      "prompt": [
        "seed CSV의 zip 열 값 '01234'가 적재 후 1234가 됐다. 경계 조건을 막는 설정은?",
        "After loading a seed, the zip value '01234' became 1234. Which setting prevents this?"
      ],
      "choices": [
        [
          "seed 설정 column_types로 zip을 문자열 타입으로 지정한다",
          "Set zip to a string type with the seed's column_types config"
        ],
        [
          "seed를 ephemeral로 만든다",
          "Make the seed ephemeral"
        ],
        [
          "zip에 not_null 테스트를 붙인다",
          "Add a not_null test to zip"
        ],
        [
          "dbt seed --full-refresh만 실행한다",
          "Just run dbt seed --full-refresh"
        ]
      ],
      "explanation": [
        "seed 타입은 값으로 추론되므로 숫자처럼 보이면 앞자리 0이 사라질 수 있습니다. 타입을 명시해야 하며, 다시 적재해도 같은 추론이 반복됩니다.",
        "Seed types are inferred from the values, so number-like strings can lose leading zeros. Declare the type explicitly; reloading just repeats the same inference."
      ],
      "concept": "seed-column-types",
      "reference": "https://docs.getdbt.com/reference/resource-configs/column_types"
    },
    {
      "prompt": [
        "CI에서 변경된 fct_orders만 --defer --state prod_artifacts로 실행한다. 바뀌지 않은 stg_orders는 CI 스키마에 없다. ref('stg_orders')는?",
        "CI runs only the changed fct_orders with --defer --state prod_artifacts. Unchanged stg_orders is absent from the CI schema. What does ref('stg_orders') resolve to?"
      ],
      "choices": [
        [
          "state 매니페스트에 있는 운영 relation으로 해석된다",
          "The production relation recorded in the state manifest"
        ],
        [
          "CI 스키마 이름으로 해석돼 relation 없음 오류가 난다",
          "The CI schema name, causing a missing-relation error"
        ],
        [
          "dbt가 stg_orders를 자동으로 먼저 만든다",
          "dbt builds stg_orders first automatically"
        ],
        [
          "빈 CTE로 컴파일된다",
          "An empty CTE"
        ]
      ],
      "explanation": [
        "defer는 현재 실행에서 선택되지 않았고 현재 환경에 없는 상류를 비교 상태의 relation으로 대체합니다. 상류를 새로 만들지는 않습니다.",
        "Defer substitutes the comparison state's relation for upstream nodes that are unselected and absent from the current environment. It does not build them."
      ],
      "concept": "defer",
      "reference": "https://docs.getdbt.com/reference/node-selection/defer"
    }
  ]
} satisfies AuthoredLesson;
