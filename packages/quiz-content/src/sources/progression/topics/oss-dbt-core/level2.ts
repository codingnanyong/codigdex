import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 설정과 DAG 예시로 선택, 스키마, 임계값, 증분, 스냅샷의 실제 결과를 예측한다.",
    "Predict actual outcomes of selection, schemas, thresholds, incrementals and snapshots from small configs and DAGs."
  ],
  "example": "DAG: stg_orders -> int_orders -> fct_orders -> rpt_daily\n$ dbt run --select int_orders+\n# which models run?",
  "questions": [
    {
      "prompt": [
        "DAG가 stg_orders → int_orders → fct_orders → rpt_daily이다. dbt run --select int_orders+ 는 어떤 모델을 실행하는가?",
        "DAG: stg_orders → int_orders → fct_orders → rpt_daily. Which models does dbt run --select int_orders+ run?"
      ],
      "choices": [
        [
          "int_orders, fct_orders, rpt_daily",
          "int_orders, fct_orders, rpt_daily"
        ],
        [
          "stg_orders, int_orders",
          "stg_orders, int_orders"
        ],
        [
          "int_orders만",
          "int_orders only"
        ],
        [
          "stg_orders를 포함한 네 모델 모두",
          "All four models including stg_orders"
        ]
      ],
      "explanation": [
        "뒤에 붙은 +는 선택한 모델과 모든 하류를 포함합니다. 상류를 포함하려면 앞에 +를 붙여야 하므로 stg_orders는 빠집니다.",
        "A trailing + selects the model and all its descendants. Ancestors need a leading +, so stg_orders is not included."
      ],
      "concept": "graph-operator-plus",
      "reference": "https://docs.getdbt.com/reference/node-selection/graph-operators"
    },
    {
      "prompt": [
        "stg_orders → int_orders → fct_orders이고 stg_customers → fct_orders이다. --select 1+fct_orders의 대상은?",
        "stg_orders → int_orders → fct_orders, and stg_customers → fct_orders. What does --select 1+fct_orders select?"
      ],
      "choices": [
        [
          "int_orders, stg_customers, fct_orders",
          "int_orders, stg_customers, fct_orders"
        ],
        [
          "stg_orders, int_orders, stg_customers, fct_orders",
          "stg_orders, int_orders, stg_customers, fct_orders"
        ],
        [
          "fct_orders만",
          "fct_orders only"
        ],
        [
          "int_orders, fct_orders",
          "int_orders, fct_orders"
        ]
      ],
      "explanation": [
        "1+는 한 단계 상류, 즉 직접 부모까지만 포함합니다. stg_orders는 두 단계 위이므로 빠지고, 직접 부모인 stg_customers는 포함됩니다.",
        "1+ includes only one generation of ancestors, the direct parents. stg_orders is two steps up so it is excluded, while stg_customers is a direct parent."
      ],
      "concept": "graph-depth",
      "reference": "https://docs.getdbt.com/reference/node-selection/graph-operators"
    },
    {
      "prompt": [
        "target 스키마는 dbt_kim이고 모델 설정에 schema: marts가 있다. 기본 generate_schema_name 매크로라면 모델은 어느 스키마에 생기는가?",
        "The target schema is dbt_kim and a model sets schema: marts. With the default generate_schema_name, where is it built?"
      ],
      "choices": [
        [
          "dbt_kim_marts",
          "dbt_kim_marts"
        ],
        [
          "marts",
          "marts"
        ],
        [
          "dbt_kim",
          "dbt_kim"
        ],
        [
          "marts_dbt_kim",
          "marts_dbt_kim"
        ]
      ],
      "explanation": [
        "기본 동작은 target 스키마 뒤에 밑줄과 사용자 지정 스키마를 붙이는 것입니다. 정확히 marts만 쓰려면 매크로를 재정의해야 합니다.",
        "By default, dbt appends an underscore and the custom schema to the target schema. Getting exactly marts requires overriding the macro."
      ],
      "concept": "custom-schema",
      "reference": "https://docs.getdbt.com/docs/build/custom-schemas"
    },
    {
      "prompt": [
        "테스트 설정이 severity: error, warn_if: '>10', error_if: '>100'이고 실패 행이 50개다. 결과는?",
        "A test has severity: error, warn_if: '>10', error_if: '>100', and returns 50 failing rows. What is the result?"
      ],
      "choices": [
        [
          "경고(WARN)",
          "WARN"
        ],
        [
          "실패(FAIL)",
          "FAIL"
        ],
        [
          "통과(PASS)",
          "PASS"
        ],
        [
          "건너뜀(SKIP)",
          "SKIP"
        ]
      ],
      "explanation": [
        "50은 error_if의 100을 넘지 않으므로 오류가 아닙니다. warn_if 조건인 10은 넘기 때문에 경고가 됩니다. 실패 행이 있다고 늘 FAIL이 되는 것은 아닙니다.",
        "50 does not exceed the error_if threshold of 100, so it is not an error. It does exceed the warn_if threshold of 10, so it warns. Failing rows do not always mean FAIL."
      ],
      "concept": "test-thresholds",
      "reference": "https://docs.getdbt.com/reference/resource-configs/severity"
    },
    {
      "prompt": [
        "source freshness가 warn_after 12시간, error_after 24시간이다. loaded_at_field의 최댓값은 15시간 전이다. dbt source freshness 결과는?",
        "A source has warn_after 12 hours and error_after 24 hours. The newest loaded_at_field value is 15 hours old. What does dbt source freshness report?"
      ],
      "choices": [
        [
          "경고(WARN)",
          "WARN"
        ],
        [
          "통과(PASS)",
          "PASS"
        ],
        [
          "오류(ERROR)",
          "ERROR"
        ],
        [
          "source에 테스트가 없어 건너뜀",
          "Skipped because the source has no tests"
        ]
      ],
      "explanation": [
        "15시간은 경고 기준 12시간을 넘지만 오류 기준 24시간에는 못 미칩니다. freshness는 데이터 테스트와 별개로 검사합니다.",
        "15 hours exceeds the 12-hour warn threshold but not the 24-hour error threshold. Freshness is checked separately from data tests."
      ],
      "concept": "source-freshness",
      "reference": "https://docs.getdbt.com/docs/build/sources#source-data-freshness"
    },
    {
      "prompt": [
        "incremental 모델을 처음 실행한다(대상 표가 아직 없음). {% if is_incremental() %} 블록은 어떻게 되는가?",
        "An incremental model runs for the first time and its target table does not exist yet. What happens to the {% if is_incremental() %} block?"
      ],
      "choices": [
        [
          "is_incremental()이 false라 블록이 빠지고 전체 쿼리로 표를 만든다",
          "is_incremental() is false, so the block is skipped and the full query builds the table"
        ],
        [
          "true라서 빈 표에 새 행만 넣는다",
          "It is true, so only new rows go into an empty table"
        ],
        [
          "false라서 표가 생길 때까지 모델을 건너뛴다",
          "It is false, so dbt skips the model until a table exists"
        ],
        [
          "true라서 {{ this }}가 없어 실행이 실패한다",
          "It is true, and the run fails because {{ this }} is missing"
        ]
      ],
      "explanation": [
        "대상 relation이 없으면 is_incremental()은 false이며, dbt는 필터 없이 표를 처음부터 만듭니다. 모델을 건너뛰지 않습니다.",
        "With no existing target relation, is_incremental() is false and dbt builds the table from scratch without the filter. The model is not skipped."
      ],
      "concept": "is-incremental",
      "reference": "https://docs.getdbt.com/reference/dbt-jinja-functions/is_incremental"
    },
    {
      "prompt": [
        "unique_key='order_id'인 incremental 표에 order_id 7이 'pending'으로 있다. 새 배치에 order_id 7이 'shipped'로 온다. 실행 후 상태는?",
        "An incremental table with unique_key='order_id' holds order_id 7 as 'pending'. The new batch has order_id 7 as 'shipped'. What is the result?"
      ],
      "choices": [
        [
          "order_id 7은 한 행이며 상태는 'shipped'",
          "One row for order_id 7, with status 'shipped'"
        ],
        [
          "order_id 7이 두 행으로 남는다",
          "Two rows for order_id 7"
        ],
        [
          "기존 'pending' 행이 유지된다",
          "The existing 'pending' row is kept"
        ],
        [
          "키 중복으로 실행이 실패한다",
          "The run fails on a duplicate key"
        ]
      ],
      "explanation": [
        "unique_key가 있으면 같은 키의 기존 행을 새 행으로 갱신합니다(merge 또는 delete+insert). unique_key가 없을 때 중복이 생깁니다.",
        "With a unique_key, existing rows with a matching key are updated by the new ones (merge or delete+insert). Duplicates appear when there is no unique_key."
      ],
      "concept": "incremental-unique-key",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "int_clean은 ephemeral이고 fct_sales가 이를 ref한다. dbt run 후 웨어하우스에서 확인되는 것은?",
        "int_clean is ephemeral and fct_sales refs it. After dbt run, what exists in the warehouse?"
      ],
      "choices": [
        [
          "int_clean relation은 없고, 그 SQL이 fct_sales 안의 CTE로 들어간다",
          "No int_clean relation; its SQL is inlined as a CTE in fct_sales"
        ],
        [
          "int_clean이라는 view",
          "A view named int_clean"
        ],
        [
          "실행 후 삭제되는 int_clean 임시 표",
          "A temporary int_clean table dropped after the run"
        ],
        [
          "int_clean table과 fct_sales table",
          "Both an int_clean table and a fct_sales table"
        ]
      ],
      "explanation": [
        "ephemeral 모델은 데이터베이스 객체로 만들어지지 않습니다. 참조하는 모델의 컴파일된 SQL 안에 CTE로 삽입됩니다.",
        "Ephemeral models are not created as database objects. They are inlined as CTEs into the compiled SQL of the models that reference them."
      ],
      "concept": "ephemeral",
      "reference": "https://docs.getdbt.com/docs/build/materializations"
    },
    {
      "prompt": [
        "모델에 where order_date >= '{{ var(\"start_date\", \"2024-01-01\") }}'가 있다. --vars '{start_date: 2024-06-01}'로 실행하면?",
        "A model has where order_date >= '{{ var(\"start_date\", \"2024-01-01\") }}'. It runs with --vars '{start_date: 2024-06-01}'. What compiles?"
      ],
      "choices": [
        [
          "'2024-06-01'로 컴파일된다",
          "It compiles to '2024-06-01'"
        ],
        [
          "기본값이 우선해 '2024-01-01'이 된다",
          "The default wins, giving '2024-01-01'"
        ],
        [
          "값이 두 개라 컴파일 오류가 난다",
          "It errors because two values exist"
        ],
        [
          "실행 날짜로 대체된다",
          "It is replaced with the run date"
        ]
      ],
      "explanation": [
        "var의 두 번째 인자는 값이 주어지지 않을 때만 쓰는 기본값입니다. 명령줄 --vars 값이 우선합니다.",
        "The second argument to var is a fallback used only when no value is supplied. The command-line --vars value wins."
      ],
      "concept": "project-vars",
      "reference": "https://docs.getdbt.com/docs/build/project-variables"
    },
    {
      "prompt": [
        "timestamp 전략 스냅샷에서 고객 5의 email과 updated_at이 바뀌었다. dbt snapshot 후 고객 5의 행은?",
        "In a timestamp-strategy snapshot, customer 5's email and updated_at both changed. After dbt snapshot, what are customer 5's rows?"
      ],
      "choices": [
        [
          "기존 행의 dbt_valid_to가 채워지고, dbt_valid_to가 비어 있는 새 행이 추가된다",
          "The old row gets dbt_valid_to set, and a new row is added with dbt_valid_to null"
        ],
        [
          "기존 행이 그 자리에서 새 email로 덮어써진다",
          "The old row is overwritten in place with the new email"
        ],
        [
          "새 행만 추가되고 두 행 모두 dbt_valid_to가 비어 있다",
          "A new row is added and both rows keep dbt_valid_to null"
        ],
        [
          "기존 행이 삭제되고 새 행만 남는다",
          "The old row is deleted and only the new row remains"
        ]
      ],
      "explanation": [
        "스냅샷은 유형 2 이력을 남깁니다. 이전 버전은 dbt_valid_to로 닫히고 새 버전이 현재 행이 됩니다. 덮어쓰거나 삭제하지 않습니다.",
        "Snapshots keep type-2 history. The previous version is closed with dbt_valid_to and the new version becomes the current row. Nothing is overwritten or deleted."
      ],
      "concept": "snapshot-timestamp",
      "reference": "https://docs.getdbt.com/docs/build/snapshots"
    }
  ]
} satisfies AuthoredLesson;
