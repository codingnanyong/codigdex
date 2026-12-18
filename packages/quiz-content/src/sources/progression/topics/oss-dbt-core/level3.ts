import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·출력·설정 증거로 dbt 오류의 위치를 좁히고, 근거 있는 다음 조치를 고른다.",
    "Use logs, output and config evidence to locate dbt errors and choose a supported next step."
  ],
  "example": "Failure in test unique_stg_orders_order_id (models/staging/schema.yml)\n  Got 3 results, configured to fail if != 0",
  "questions": [
    {
      "prompt": [
        "stg_orders.sql 파일은 있다. 로그: \"Model 'model.shop.fct_orders' depends on a node named 'stg_order' which was not found\". 가장 근거 있는 조치는?",
        "stg_orders.sql exists. Log: \"Model 'model.shop.fct_orders' depends on a node named 'stg_order' which was not found\". What is the best-supported fix?"
      ],
      "choices": [
        [
          "fct_orders의 ref 이름을 파일 이름인 stg_orders로 맞춘다",
          "Change fct_orders's ref to the file name, stg_orders"
        ],
        [
          "웨어하우스에 stg_order 표를 먼저 만든다",
          "Create a stg_order table in the warehouse first"
        ],
        [
          "dbt deps로 패키지를 다시 설치한다",
          "Reinstall packages with dbt deps"
        ],
        [
          "stg_orders의 unique 테스트를 끈다",
          "Disable the unique test on stg_orders"
        ]
      ],
      "explanation": [
        "이 오류는 컴파일 단계에서 프로젝트 노드 이름을 찾지 못해 납니다. 노드 이름은 파일 이름에서 오므로 철자 차이가 근거입니다. 웨어하우스 표나 패키지는 노드 이름을 해결하지 않습니다.",
        "This error comes from compilation failing to find a project node name. Node names come from file names, so the spelling mismatch is the evidence. A warehouse table or packages do not resolve node names."
      ],
      "concept": "ref-not-found",
      "reference": "https://docs.getdbt.com/reference/dbt-jinja-functions/ref"
    },
    {
      "prompt": [
        "로그: \"Found a cycle: model.shop.a --> model.shop.b --> model.shop.a\". 알맞은 해결은?",
        "Log: \"Found a cycle: model.shop.a --> model.shop.b --> model.shop.a\". What resolves it?"
      ],
      "choices": [
        [
          "서로 ref하는 공통 로직을 제3의 모델로 빼서 순환을 끊는다",
          "Move the shared logic both models need into a third model to break the cycle"
        ],
        [
          "threads 수를 늘린다",
          "Increase the number of threads"
        ],
        [
          "--full-refresh로 다시 실행한다",
          "Rerun with --full-refresh"
        ],
        [
          "두 모델을 ephemeral로 바꾼다",
          "Make both models ephemeral"
        ]
      ],
      "explanation": [
        "DAG는 순환을 허용하지 않으므로 의존성 구조를 바꿔야 합니다. 병렬성, 전체 재생성, 물질화를 바꿔도 a와 b의 상호 ref는 남습니다.",
        "A DAG cannot contain cycles, so the dependency structure has to change. Changing parallelism, full refresh or materialization leaves the mutual refs in place."
      ],
      "concept": "dag-cycle",
      "reference": "https://docs.getdbt.com/docs/build/sql-models"
    },
    {
      "prompt": [
        "로그: \"Failure in test unique_stg_orders_order_id … Got 3 results, configured to fail if != 0\". 이 증거로 말할 수 있는 것은?",
        "Log: \"Failure in test unique_stg_orders_order_id … Got 3 results, configured to fail if != 0\". What does this evidence show?"
      ],
      "choices": [
        [
          "중복된 order_id 값이 3개 있으며, 컴파일된 테스트 SQL로 그 값을 조회할 수 있다",
          "Three order_id values are duplicated; the compiled test SQL can list them"
        ],
        [
          "order_id가 NULL인 행이 정확히 3개다",
          "Exactly three rows have a NULL order_id"
        ],
        [
          "모델 전체 행 수가 3이다",
          "The model has three rows in total"
        ],
        [
          "테스트 SQL 자체가 문법 오류를 냈다",
          "The test SQL itself had a syntax error"
        ]
      ],
      "explanation": [
        "unique 테스트는 두 번 이상 나타나는 값마다 한 행을 반환하므로 결과 3은 중복 값 3개입니다. NULL은 unique에서 제외되며, 문법 오류는 Failure가 아닌 Error로 보고됩니다.",
        "The unique test returns one row per value that appears more than once, so 3 results means three duplicated values. NULLs are excluded from unique, and a syntax error is reported as Error, not Failure."
      ],
      "concept": "unique-failure-count",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "새 개발 스키마에서 dbt test --select fct_orders를 실행하자 \"relation dbt_kim.fct_orders does not exist\"가 났다. 다음 조치는?",
        "In a fresh dev schema, dbt test --select fct_orders fails with \"relation dbt_kim.fct_orders does not exist\". What should you do next?"
      ],
      "choices": [
        [
          "모델을 먼저 만들도록 dbt build --select fct_orders를 실행한다",
          "Run dbt build --select fct_orders so the model is built first"
        ],
        [
          "unique 테스트를 singular 테스트로 바꾼다",
          "Rewrite the unique test as a singular test"
        ],
        [
          "source freshness 기준을 늘린다",
          "Loosen the source freshness thresholds"
        ],
        [
          "dbt docs generate를 먼저 실행한다",
          "Run dbt docs generate first"
        ]
      ],
      "explanation": [
        "dbt test는 모델을 만들지 않고 이미 있는 relation을 조회합니다. 이 target에 모델이 없다는 것이 증거이므로 먼저 만들어야 합니다. 테스트 형태나 문서는 관련이 없습니다.",
        "dbt test does not build models; it queries existing relations. The evidence shows the model is missing in this target, so build it first. The test's form and the docs are unrelated."
      ],
      "concept": "test-requires-built-model",
      "reference": "https://docs.getdbt.com/reference/commands/test"
    },
    {
      "prompt": [
        "dbt build 출력: stg_orders의 not_null 테스트 FAIL, 이후 fct_orders SKIP. fct_orders가 건너뛰어진 이유는?",
        "dbt build output: stg_orders' not_null test FAIL, then fct_orders SKIP. Why was fct_orders skipped?"
      ],
      "choices": [
        [
          "dbt build는 상류 테스트가 실패하면 하류 노드를 건너뛴다",
          "dbt build skips downstream nodes when an upstream test fails"
        ],
        [
          "fct_orders SQL에 문법 오류가 있다",
          "fct_orders has a SQL syntax error"
        ],
        [
          "threads가 모두 사용 중이었다",
          "All threads were busy"
        ],
        [
          "fct_orders가 enabled: false로 꺼져 있다",
          "fct_orders is disabled with enabled: false"
        ]
      ],
      "explanation": [
        "build는 실패한 테스트의 하류를 실행하지 않아 나쁜 데이터가 퍼지지 않게 합니다. SQL 오류는 ERROR로 보고되고, 꺼진 모델은 실행 목록에 나오지 않습니다.",
        "build does not run downstream of a failed test, so bad data does not spread. A SQL error is reported as ERROR, and a disabled model does not appear in the run at all."
      ],
      "concept": "build-skip-on-failure",
      "reference": "https://docs.getdbt.com/reference/commands/build"
    },
    {
      "prompt": [
        "incremental 필터: where updated_at > (select max(updated_at) from {{ this }}). 늦게 도착한 행이 빠져 있지만 --full-refresh 후에는 보인다. 증거가 가리키는 것은?",
        "Incremental filter: where updated_at > (select max(updated_at) from {{ this }}). Late rows are missing but appear after --full-refresh. What does the evidence indicate?"
      ],
      "choices": [
        [
          "현재 최댓값보다 오래된 타임스탬프로 늦게 온 행을 필터가 제외한다",
          "The filter excludes late rows whose timestamps are older than the current max"
        ],
        [
          "unique_key가 없어 행이 중복됐다",
          "Rows were duplicated because there is no unique_key"
        ],
        [
          "on_schema_change가 열을 지웠다",
          "on_schema_change dropped a column"
        ],
        [
          "threads가 적어 일부 배치가 생략됐다",
          "Too few threads caused some batches to be skipped"
        ]
      ],
      "explanation": [
        "전체 재생성에서는 보이고 증분에서만 빠지므로 원천이 아니라 증분 필터가 원인 범위입니다. 중복이나 열 변경, 병렬성은 누락을 설명하지 못합니다.",
        "The rows appear on full refresh and go missing only incrementally, which points at the incremental filter, not the source. Duplicates, column changes or parallelism don't explain missing rows."
      ],
      "concept": "incremental-late-data",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "dbt compile은 성공했지만 dbt run에서 데이터베이스 오류 \"column amount_usd does not exist\"가 난다. 다음으로 볼 증거는?",
        "dbt compile succeeds, but dbt run raises a database error \"column amount_usd does not exist\". What evidence should you check next?"
      ],
      "choices": [
        [
          "target 폴더의 컴파일된 SQL과 참조한 상류 relation의 실제 열",
          "The compiled SQL in target and the actual columns of the referenced upstream relation"
        ],
        [
          "dbt deps를 다시 실행한 결과",
          "The output of rerunning dbt deps"
        ],
        [
          "source freshness 결과",
          "Source freshness results"
        ],
        [
          "docs 사이트의 계보 그래프 색상",
          "The lineage graph colors in the docs site"
        ]
      ],
      "explanation": [
        "컴파일 성공은 Jinja와 ref가 풀렸다는 뜻일 뿐이며, 열 존재 여부는 웨어하우스가 판단합니다. 실제 실행된 SQL과 상류 열을 비교해야 원인을 확인할 수 있습니다.",
        "A successful compile only means Jinja and refs resolved; the warehouse decides whether columns exist. Compare the SQL that actually ran against the upstream columns to confirm the cause."
      ],
      "concept": "compiled-sql-debug",
      "reference": "https://docs.getdbt.com/reference/commands/compile"
    },
    {
      "prompt": [
        "컴파일 오류: \"Required var 'run_date' not found\". 모델은 {{ var('run_date') }}를 쓴다. 해결은?",
        "Compilation error: \"Required var 'run_date' not found\". The model uses {{ var('run_date') }}. What fixes it?"
      ],
      "choices": [
        [
          "--vars로 run_date를 넘기거나 var()에 기본값을 준다",
          "Pass run_date with --vars or give var() a default"
        ],
        [
          "source freshness 기준을 설정한다",
          "Configure source freshness thresholds"
        ],
        [
          "웨어하우스 권한을 늘린다",
          "Grant more warehouse permissions"
        ],
        [
          "모델을 ephemeral로 바꾼다",
          "Make the model ephemeral"
        ]
      ],
      "explanation": [
        "기본값이 없는 var는 값이 주어지지 않으면 컴파일 단계에서 실패합니다. 웨어하우스 권한이나 물질화는 컴파일 전 변수 해석과 무관합니다.",
        "A var without a default fails at compile time when no value is supplied. Warehouse permissions and materialization are unrelated to resolving variables before compilation."
      ],
      "concept": "missing-var",
      "reference": "https://docs.getdbt.com/docs/build/project-variables"
    },
    {
      "prompt": [
        "timestamp 전략 스냅샷인데 email이 바뀐 고객에게 새 버전이 없다. 원천에서 해당 행의 updated_at은 그대로였다. 적절한 판단은?",
        "A timestamp-strategy snapshot has no new version for customers whose email changed. Their source updated_at did not change. What is the right conclusion?"
      ],
      "choices": [
        [
          "timestamp 전략은 updated_at으로만 변경을 감지하므로, check 전략을 쓰거나 원천 updated_at을 고친다",
          "The timestamp strategy detects changes only through updated_at, so use the check strategy or fix the source's updated_at"
        ],
        [
          "unique_key가 틀려 행이 덮어써졌다",
          "The wrong unique_key caused rows to be overwritten"
        ],
        [
          "스냅샷은 --full-refresh가 필요하다",
          "The snapshot needs --full-refresh"
        ],
        [
          "dbt_valid_to 계산 버그이므로 수동으로 채운다",
          "It's a dbt_valid_to calculation bug, so fill it manually"
        ]
      ],
      "explanation": [
        "updated_at이 그대로이면 timestamp 전략은 변경이 없다고 봅니다. 증거와 일치하는 해결은 감지 기준을 바꾸는 것입니다. 스냅샷 이력은 전체 재생성으로 되살릴 수 없습니다.",
        "If updated_at is unchanged, the timestamp strategy sees no change. The fix that matches the evidence is to change how changes are detected. Snapshot history cannot be recovered with a full refresh."
      ],
      "concept": "snapshot-strategy-mismatch",
      "reference": "https://docs.getdbt.com/docs/build/snapshots"
    },
    {
      "prompt": [
        "stg_legacy에 enabled: false를 설정한 뒤, fct_report 컴파일 시 stg_legacy가 disabled라는 의존성 오류가 난다. 조치는?",
        "After stg_legacy was set to enabled: false, compiling fct_report fails with a dependency error saying stg_legacy is disabled. What is the fix?"
      ],
      "choices": [
        [
          "fct_report의 ref를 제거·교체하거나 stg_legacy를 다시 활성화한다",
          "Remove or replace fct_report's ref, or re-enable stg_legacy"
        ],
        [
          "순환 의존이므로 공통 모델을 분리한다",
          "It's a cycle, so extract a shared model"
        ],
        [
          "--full-refresh로 실행한다",
          "Run with --full-refresh"
        ],
        [
          "stg_legacy에 not_null 테스트를 추가한다",
          "Add a not_null test to stg_legacy"
        ]
      ],
      "explanation": [
        "꺼진 노드는 DAG에서 빠지므로 이를 ref하는 모델은 해석할 수 없습니다. 오류는 순환이 아니라 사라진 의존성을 가리킵니다.",
        "A disabled node is removed from the DAG, so models that ref it cannot resolve. The error points to a missing dependency, not a cycle."
      ],
      "concept": "disabled-ref",
      "reference": "https://docs.getdbt.com/reference/resource-configs/enabled"
    }
  ]
} satisfies AuthoredLesson;
