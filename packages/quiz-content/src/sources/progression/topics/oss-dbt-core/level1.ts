import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "dbt Core의 모델·ref·source·테스트·물질화·명령의 역할을 구체적으로 구분한다.",
    "Distinguish the concrete roles of dbt Core models, ref, sources, tests, materializations and commands."
  ],
  "example": "-- models/marts/fct_orders.sql\nselect o.order_id, c.customer_id\nfrom {{ ref('stg_orders') }} o\njoin {{ ref('stg_customers') }} c using (customer_id)",
  "questions": [
    {
      "prompt": [
        "models/stg_orders.sql 파일에 SELECT 문 하나만 들어 있다. dbt Core에서 이 파일은 무엇인가?",
        "models/stg_orders.sql contains a single SELECT statement. What is this file in dbt Core?"
      ],
      "choices": [
        [
          "파일 이름으로 이름이 정해지는 모델로, dbt run 시 relation으로 만들어진다",
          "A model named after its file, built into a relation by dbt run"
        ],
        [
          "0행을 반환하면 통과하는 테스트",
          "A test that passes when it returns zero rows"
        ],
        [
          "CSV를 표로 적재하는 seed",
          "A seed that loads a CSV into a table"
        ],
        [
          "다른 파일에서 호출할 때만 쓰이는 매크로",
          "A macro used only when other files call it"
        ]
      ],
      "explanation": [
        "models 폴더의 SELECT 파일은 모델이며 파일 이름이 모델 이름이 됩니다. 테스트는 tests 폴더나 YAML에, seed는 CSV에, 매크로는 macros 폴더의 Jinja 블록에 정의합니다.",
        "A SELECT file in the models folder is a model, named after the file. Tests live in the tests folder or YAML, seeds are CSV files, and macros are Jinja blocks in the macros folder."
      ],
      "concept": "model-file",
      "reference": "https://docs.getdbt.com/docs/build/models"
    },
    {
      "prompt": [
        "analytics.stg_orders라고 직접 적는 대신 {{ ref('stg_orders') }}를 쓰는 주된 이유는?",
        "Why write {{ ref('stg_orders') }} instead of hard-coding analytics.stg_orders?"
      ],
      "choices": [
        [
          "의존성을 DAG에 기록하고 현재 target에 맞는 스키마로 이름을 풀기 때문",
          "It records the dependency in the DAG and resolves the name for the current target's schema"
        ],
        [
          "상류 결과를 캐시해 쿼리를 빠르게 하기 때문",
          "It caches upstream results so the query runs faster"
        ],
        [
          "상류 데이터를 참조 모델 안으로 복사하기 때문",
          "It copies upstream data into the referencing model"
        ],
        [
          "상류 모델의 테스트를 꺼 주기 때문",
          "It turns off tests on the upstream model"
        ]
      ],
      "explanation": [
        "ref는 실행 순서를 정하는 의존성과 환경별 relation 이름을 함께 제공합니다. 데이터를 복사하거나 캐시하지 않고 테스트에도 영향을 주지 않습니다.",
        "ref provides both the dependency that orders execution and the environment-specific relation name. It does not copy or cache data and has no effect on tests."
      ],
      "concept": "ref-function",
      "reference": "https://docs.getdbt.com/reference/dbt-jinja-functions/ref"
    },
    {
      "prompt": [
        "다른 적재 도구가 raw.orders 표를 채운다. dbt 모델에서 이 표를 읽는 올바른 방법은?",
        "Another loader fills the table raw.orders. How should a dbt model read it?"
      ],
      "choices": [
        [
          "YAML에 source로 선언하고 {{ source('raw', 'orders') }}로 선택한다",
          "Declare it as a source in YAML and select from {{ source('raw', 'orders') }}"
        ],
        [
          "dbt 모델이 아니므로 {{ ref('orders') }}로 참조한다",
          "Reference it with {{ ref('orders') }} even though dbt doesn't build it"
        ],
        [
          "표를 CSV로 내보내 seed로 다시 적재한다",
          "Export the table to CSV and reload it as a seed"
        ],
        [
          "자기 자신을 선택하는 raw_orders 모델을 만든다",
          "Create a raw_orders model that selects from itself"
        ]
      ],
      "explanation": [
        "dbt가 만들지 않는 원천 표는 source로 선언합니다. ref는 dbt 노드에만 쓰이고, seed는 작은 정적 CSV용이며, 자기 참조 모델은 순환이 됩니다.",
        "Raw tables dbt does not build are declared as sources. ref is only for dbt nodes, seeds are for small static CSVs, and a self-selecting model is a cycle."
      ],
      "concept": "source-declaration",
      "reference": "https://docs.getdbt.com/docs/build/sources"
    },
    {
      "prompt": [
        "dbt 데이터 테스트는 어떤 조건에서 통과하는가?",
        "When does a dbt data test pass?"
      ],
      "choices": [
        [
          "테스트 쿼리가 실패 행을 0개 반환할 때",
          "When the test query returns zero failing rows"
        ],
        [
          "테스트 쿼리가 정확히 1행을 반환할 때",
          "When the test query returns exactly one row"
        ],
        [
          "모델이 SQL 오류 없이 만들어졌을 때",
          "When the model builds without SQL errors"
        ],
        [
          "모델 행 수가 원천 행 수와 같을 때",
          "When the model's row count equals the source's"
        ]
      ],
      "explanation": [
        "데이터 테스트는 규칙을 어긴 행을 찾는 SELECT이며 결과가 없으면 통과입니다. 모델이 성공적으로 만들어졌다고 데이터 품질까지 보장되지는 않습니다.",
        "A data test is a SELECT that finds rows breaking a rule, and it passes when nothing is returned. A model that builds successfully says nothing about data quality."
      ],
      "concept": "test-pass-condition",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "order_id는 비어 있으면 안 되고 중복도 안 된다. 어떤 기본 generic 테스트 조합을 붙일까?",
        "order_id must never be empty or duplicated. Which built-in generic tests fit?"
      ],
      "choices": [
        [
          "unique와 not_null",
          "unique and not_null"
        ],
        [
          "accepted_values와 relationships",
          "accepted_values and relationships"
        ],
        [
          "relationships만",
          "relationships only"
        ],
        [
          "모든 id를 나열한 accepted_values",
          "accepted_values listing every id"
        ]
      ],
      "explanation": [
        "unique는 중복을, not_null은 빈 값을 검사합니다. accepted_values는 정해진 값 목록용이고 relationships는 다른 모델과의 참조 무결성용입니다.",
        "unique checks duplicates and not_null checks missing values. accepted_values is for fixed value lists, and relationships checks referential integrity against another model."
      ],
      "concept": "primary-key-tests",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "orders.customer_id의 모든 값이 customers.id에 존재해야 한다. 알맞은 기본 테스트는?",
        "Every orders.customer_id value must exist in customers.id. Which built-in test fits?"
      ],
      "choices": [
        [
          "orders.customer_id에 to: ref('customers'), field: id인 relationships",
          "relationships on orders.customer_id with to: ref('customers'), field: id"
        ],
        [
          "orders.customer_id에 unique",
          "unique on orders.customer_id"
        ],
        [
          "customers.id에 not_null",
          "not_null on customers.id"
        ],
        [
          "고객 id를 나열한 accepted_values",
          "accepted_values listing the customer ids"
        ]
      ],
      "explanation": [
        "relationships는 자식 열의 값이 부모 모델의 열에 있는지 확인합니다. 한 고객이 여러 주문을 가질 수 있으므로 unique는 틀렸고, 고정 목록은 고객이 늘면 낡습니다.",
        "relationships checks that child values exist in a parent model's column. unique is wrong because one customer can have many orders, and a fixed list goes stale as customers are added."
      ],
      "concept": "relationships-test",
      "reference": "https://docs.getdbt.com/reference/resource-properties/data-tests"
    },
    {
      "prompt": [
        "'환불액은 주문액을 넘을 수 없다'는 이 프로젝트만의 규칙을 검사하려면?",
        "How should you check the project-specific rule 'a refund never exceeds its order amount'?"
      ],
      "choices": [
        [
          "위반 행을 반환하는 SQL을 tests 폴더에 singular 테스트로 둔다",
          "Put a singular test in the tests folder whose SQL returns violating rows"
        ],
        [
          "amount 열에 unique 테스트를 붙인다",
          "Add a unique test to the amount column"
        ],
        [
          "refund 열에 accepted_values를 붙인다",
          "Add accepted_values to the refund column"
        ],
        [
          "규칙을 seed CSV로 저장한다",
          "Store the rule as a seed CSV"
        ]
      ],
      "explanation": [
        "한 번만 쓰는 비즈니스 규칙은 위반 행을 고르는 singular 테스트가 알맞습니다. unique나 accepted_values는 두 열을 비교하지 못합니다.",
        "A one-off business rule fits a singular test that selects violating rows. unique and accepted_values cannot compare two columns."
      ],
      "concept": "singular-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "모델에 {{ config(materialized='view') }}를 설정했다. 웨어하우스에는 무엇이 생기는가?",
        "A model sets {{ config(materialized='view') }}. What appears in the warehouse?"
      ],
      "choices": [
        [
          "조회할 때마다 SQL이 실행되는 view",
          "A view whose SQL runs whenever it is queried"
        ],
        [
          "결과를 저장한 table 복사본",
          "A table storing a copy of the results"
        ],
        [
          "relation 없이 하류 모델에 CTE로 삽입",
          "No relation; the SQL is inlined into downstream models as a CTE"
        ],
        [
          "실행할 때마다 새 행이 추가되는 table",
          "A table that gets new rows appended on every run"
        ]
      ],
      "explanation": [
        "view 물질화는 결과를 저장하지 않는 view를 만듭니다. 결과 저장은 table, CTE 삽입은 ephemeral, 행 추가는 incremental의 동작입니다.",
        "The view materialization creates a view that stores no results. Storing results is table, CTE inlining is ephemeral, and appending rows is incremental."
      ],
      "concept": "materialization-view",
      "reference": "https://docs.getdbt.com/docs/build/materializations"
    },
    {
      "prompt": [
        "seed, 모델, 스냅샷을 만들고 그 테스트까지 DAG 순서대로 한 번에 실행하는 명령은?",
        "Which command builds seeds, models and snapshots and runs their tests in DAG order?"
      ],
      "choices": [
        [
          "dbt build",
          "dbt build"
        ],
        [
          "dbt run",
          "dbt run"
        ],
        [
          "dbt compile",
          "dbt compile"
        ],
        [
          "dbt docs generate",
          "dbt docs generate"
        ]
      ],
      "explanation": [
        "dbt build는 노드를 만들고 테스트를 DAG 순서로 실행합니다. dbt run은 테스트를 하지 않고, compile은 SQL만 렌더링하며, docs generate는 문서 자료만 만듭니다.",
        "dbt build builds nodes and runs tests in DAG order. dbt run does not test, compile only renders SQL, and docs generate only produces documentation artifacts."
      ],
      "concept": "dbt-build",
      "reference": "https://docs.getdbt.com/reference/commands/build"
    },
    {
      "prompt": [
        "분석가가 YAML에 적은 모델 설명과 계보 그래프를 브라우저에서 보려면?",
        "How can an analyst browse model descriptions from YAML along with the lineage graph?"
      ],
      "choices": [
        [
          "dbt docs generate 후 dbt docs serve로 문서 사이트를 연다",
          "Run dbt docs generate, then open the site with dbt docs serve"
        ],
        [
          "dbt compile 결과의 target 폴더를 연다",
          "Open the target folder output of dbt compile"
        ],
        [
          "store_failures 감사 테이블을 조회한다",
          "Query the store_failures audit table"
        ],
        [
          "dbt seed로 설명을 표로 적재한다",
          "Load the descriptions as a table with dbt seed"
        ]
      ],
      "explanation": [
        "docs generate는 manifest와 catalog를 만들고, docs serve는 설명과 계보를 보여 주는 사이트를 띄웁니다. 컴파일된 SQL과 실패 테이블에는 설명이 없습니다.",
        "docs generate produces the manifest and catalog, and docs serve hosts a site showing descriptions and lineage. Compiled SQL and failure tables contain no descriptions."
      ],
      "concept": "docs-site",
      "reference": "https://docs.getdbt.com/reference/commands/cmd-docs"
    }
  ]
} satisfies AuthoredLesson;
