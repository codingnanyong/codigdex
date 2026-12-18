import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 이벤트·설정·이름 예시에 규칙을 적용해 결과를 예측한다",
    "Apply the rules to small events, configs and names to predict the actual outcome"
  ],
  "example": "export OPENLINEAGE_URL=http://lineage:5000\n# events (same runId 7f..)\nSTART -> RUNNING -> RUNNING -> COMPLETE\ninputs: [raw.orders, raw.rates]  outputs: [mart.revenue]",
  "questions": [
    {
      "prompt": [
        "같은 runId로 START, RUNNING, RUNNING, COMPLETE가 순서대로 왔다. 소비자가 기록할 실행 수와 최종 상태는?",
        "Events START, RUNNING, RUNNING, COMPLETE arrive with one runId. How many runs and what final state should a consumer record?"
      ],
      "choices": [
        [
          "실행 1개, COMPLETE",
          "1 run, COMPLETE"
        ],
        [
          "실행 4개, 각각 다른 상태",
          "4 runs, each with its own state"
        ],
        [
          "실행 1개, RUNNING",
          "1 run, RUNNING"
        ],
        [
          "실행 2개, START와 COMPLETE",
          "2 runs, START and COMPLETE"
        ]
      ],
      "explanation": [
        "이벤트 수가 아니라 runId가 실행을 정한다. RUNNING은 중간 갱신이고 COMPLETE가 종료 상태이므로 하나의 완료된 실행이다.",
        "The runId, not the event count, defines the run. RUNNING is an intermediate update and COMPLETE is terminal, so this is one completed run."
      ],
      "concept": "run-lifecycle-sequence",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "호스트 db.example:5432의 Postgres DB shop에 있는 public.orders 테이블. 명명 규칙에 맞는 namespace와 name은?",
        "Table public.orders in Postgres database shop on host db.example:5432. What namespace and name follow the naming convention?"
      ],
      "choices": [
        [
          "namespace postgres://db.example:5432, name shop.public.orders",
          "namespace postgres://db.example:5432, name shop.public.orders"
        ],
        [
          "namespace shop, name orders",
          "namespace shop, name orders"
        ],
        [
          "namespace postgres, name public.orders",
          "namespace postgres, name public.orders"
        ],
        [
          "namespace db.example, name orders.public.shop",
          "namespace db.example, name orders.public.shop"
        ]
      ],
      "explanation": [
        "Postgres는 namespace에 스킴과 호스트:포트, name에 database.schema.table을 쓴다. DB 이름만 namespace로 쓰면 다른 서버의 같은 이름 DB와 충돌한다.",
        "Postgres uses scheme plus host:port as the namespace and database.schema.table as the name. Using only the database name would collide with same-named databases on other servers."
      ],
      "concept": "naming-postgres",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "작업이 버킷 lake의 객체 경로 raw/orders에 쓴다. S3 명명 규칙에 맞는 식별자는?",
        "A job writes to object path raw/orders in bucket lake. Which identifier follows the S3 naming convention?"
      ],
      "choices": [
        [
          "namespace s3://lake, name은 객체 경로 raw/orders",
          "namespace s3://lake, name is the object path raw/orders"
        ],
        [
          "namespace s3, name lake/raw/orders",
          "namespace s3, name lake/raw/orders"
        ],
        [
          "namespace s3://lake/raw, name orders",
          "namespace s3://lake/raw, name orders"
        ],
        [
          "namespace lake, name s3://lake/raw/orders",
          "namespace lake, name s3://lake/raw/orders"
        ]
      ],
      "explanation": [
        "S3는 버킷까지가 namespace이고 버킷 안 경로가 name이다. 경로 일부를 namespace에 넣으면 같은 버킷의 데이터셋들이 서로 다른 공간으로 흩어진다.",
        "For S3 the bucket forms the namespace and the path inside it is the name. Moving part of the path into the namespace splits one bucket's datasets across namespaces."
      ],
      "concept": "naming-s3",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "Python 클라이언트에서 OPENLINEAGE_URL=http://lineage:5000만 설정했다. 기본 HTTP transport가 이벤트를 보낼 주소는?",
        "Only OPENLINEAGE_URL=http://lineage:5000 is set for the Python client. Where does the default HTTP transport send events?"
      ],
      "choices": [
        [
          "http://lineage:5000/api/v1/lineage",
          "http://lineage:5000/api/v1/lineage"
        ],
        [
          "http://lineage:5000/lineage",
          "http://lineage:5000/lineage"
        ],
        [
          "http://lineage:5000/api/v1/events",
          "http://lineage:5000/api/v1/events"
        ],
        [
          "어디에도 보내지 않고 콘솔에만 출력",
          "Nowhere; it only prints to the console"
        ]
      ],
      "explanation": [
        "HTTP transport는 URL 뒤에 기본 endpoint api/v1/lineage를 붙여 POST한다. URL이 설정됐으므로 콘솔 전용으로 떨어지지 않는다.",
        "The HTTP transport appends its default endpoint api/v1/lineage to the URL and POSTs there. Because a URL is set, it does not fall back to console only."
      ],
      "concept": "python-client-http-transport",
      "reference": "https://openlineage.io/docs/client/python"
    },
    {
      "prompt": [
        "한 실행이 inputs [raw.orders, raw.rates], outputs [mart.revenue]를 보고했다. 이 이벤트만으로 raw.orders의 하류 데이터셋은?",
        "A run reports inputs [raw.orders, raw.rates] and outputs [mart.revenue]. From this event alone, what is downstream of raw.orders?"
      ],
      "choices": [
        [
          "mart.revenue",
          "mart.revenue"
        ],
        [
          "raw.rates",
          "raw.rates"
        ],
        [
          "raw.orders와 raw.rates",
          "raw.orders and raw.rates"
        ],
        [
          "없음. 계보는 COMPLETE에서만 만들어진다",
          "None; lineage is only built from COMPLETE"
        ]
      ],
      "explanation": [
        "간선은 입력→작업→출력으로 생긴다. 같은 실행의 다른 입력(raw.rates)은 형제 입력일 뿐 하류가 아니다.",
        "Edges run input→job→output. Another input of the same run (raw.rates) is a sibling input, not downstream."
      ],
      "concept": "lineage-edges",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "Acme 팀이 실행 비용 정보를 run facet으로 추가하려 한다. 명세에 맞는 방식은?",
        "Team Acme wants to add run-cost data as a run facet. Which approach fits the spec?"
      ],
      "choices": [
        [
          "acme_ 같은 고유 접두사 이름의 사용자 정의 facet을 만들고 _producer·_schemaURL로 자체 스키마를 가리킨다",
          "Create a custom facet with a unique prefix such as acme_, whose _producer and _schemaURL point to its own schema"
        ],
        [
          "표준 facet인 errorMessage 안에 비용 필드를 넣는다",
          "Put cost fields inside the standard errorMessage facet"
        ],
        [
          "이벤트 최상위에 cost 필드를 바로 추가한다",
          "Add a cost field directly at the event's top level"
        ],
        [
          "접두사 없는 cost라는 이름으로 schemaURL 없이 보낸다",
          "Send it as cost with no prefix and no schemaURL"
        ]
      ],
      "explanation": [
        "사용자 정의 facet은 충돌을 피하려고 고유 접두사를 쓰고 자기 스키마를 밝힌다. 표준 facet을 재사용하면 그 facet의 의미와 스키마가 깨진다.",
        "Custom facets use a unique prefix to avoid collisions and declare their own schema. Reusing a standard facet breaks that facet's meaning and schema."
      ],
      "concept": "custom-facet",
      "reference": "https://openlineage.io/docs/spec/facets/custom-facets"
    },
    {
      "prompt": [
        "SELECT o.id, o.amount * r.rate AS amount_usd FROM orders o JOIN rates r ... 에서 columnLineage의 amount_usd 입력 필드는?",
        "For SELECT o.id, o.amount * r.rate AS amount_usd FROM orders o JOIN rates r ..., which input fields feed amount_usd in columnLineage?"
      ],
      "choices": [
        [
          "orders.amount와 rates.rate",
          "orders.amount and rates.rate"
        ],
        [
          "orders.amount만",
          "orders.amount only"
        ],
        [
          "orders.id",
          "orders.id"
        ],
        [
          "두 테이블의 모든 열",
          "Every column of both tables"
        ]
      ],
      "explanation": [
        "열 계보는 그 출력 열 값을 만드는 입력 열을 연결한다. 곱셈의 두 피연산자가 모두 기여하므로 둘 다 포함하고, 무관한 열까지 넣으면 영향 분석이 부정확해진다.",
        "Column lineage links the input columns that produce an output column's value. Both multiplication operands contribute, and adding unrelated columns would make impact analysis inaccurate."
      ],
      "concept": "column-lineage",
      "reference": "https://openlineage.io/docs/spec/facets/dataset-facets/column_lineage_facet"
    },
    {
      "prompt": [
        "스케줄러 실행 daily_etl(runId P)이 태스크 load(runId T)를 띄웠다. T의 이벤트에 붙는 parent facet 내용은?",
        "Scheduler run daily_etl (runId P) launches task load (runId T). What does the parent facet on T's events contain?"
      ],
      "choices": [
        [
          "run.runId P와 job daily_etl",
          "run.runId P and job daily_etl"
        ],
        [
          "run.runId T와 job load",
          "run.runId T and job load"
        ],
        [
          "daily_etl이 읽은 데이터셋 목록",
          "The datasets daily_etl reads"
        ],
        [
          "parent facet은 P의 이벤트에 붙고 outputs에 T를 넣는다",
          "It goes on P's events, with T listed in outputs"
        ]
      ],
      "explanation": [
        "parent facet은 자식 실행이 자기를 띄운 부모 실행과 작업을 가리키는 것이다. 자기 자신의 runId를 넣으면 계층이 만들어지지 않고, 실행은 데이터셋이 아니므로 outputs에 넣을 수 없다.",
        "The parent facet lets a child run point to the parent run and job that launched it. Its own runId creates no hierarchy, and runs are not datasets, so they cannot be outputs."
      ],
      "concept": "parent-run-facet",
      "reference": "https://openlineage.io/docs/spec/facets/run-facets/parent_run"
    },
    {
      "prompt": [
        "작업이 mart.revenue에 1,200행을 썼다. 이 행 수를 기록할 자리는?",
        "A job wrote 1,200 rows to mart.revenue. Where is that row count recorded?"
      ],
      "choices": [
        [
          "해당 output 데이터셋의 outputStatistics facet(rowCount 1200)",
          "The outputStatistics facet (rowCount 1200) on that output dataset"
        ],
        [
          "run의 nominalTime facet",
          "The run's nominalTime facet"
        ],
        [
          "입력 데이터셋의 dataQualityMetrics facet",
          "The dataQualityMetrics facet on an input dataset"
        ],
        [
          "job의 sql facet",
          "The job's sql facet"
        ]
      ],
      "explanation": [
        "쓴 행 수는 이번 실행에서 그 출력에 일어난 일이므로 output 전용 facet에 둔다. 입력 품질 지표 facet은 읽은 데이터를 설명한다.",
        "Rows written describe what this run did to that output, so they go in an output-specific facet. The data-quality metrics facet describes data that was read."
      ],
      "concept": "output-statistics",
      "reference": "https://openlineage.io/docs/spec/facets/dataset-facets/output-dataset-facets"
    },
    {
      "prompt": [
        "스트리밍 작업이 3일째 돌며 START 뒤에 RUNNING만 주기적으로 보냈다. 소비자가 판단할 현재 상태는?",
        "A streaming job has run for 3 days, sending START then periodic RUNNING events only. What is the current state for a consumer?"
      ],
      "choices": [
        [
          "아직 실행 중(종료 이벤트 없음)",
          "Still running (no terminal event yet)"
        ],
        [
          "각 RUNNING 이후 자동 COMPLETE",
          "Implicitly COMPLETE after each RUNNING"
        ],
        [
          "RUNNING마다 새 실행",
          "A new run for each RUNNING"
        ],
        [
          "24시간 동안 COMPLETE가 없어 FAIL",
          "FAIL, because there was no COMPLETE within 24 hours"
        ]
      ],
      "explanation": [
        "종료 상태는 COMPLETE·FAIL·ABORT 이벤트로만 정해진다. 긴 실행 자체는 실패가 아니고, 같은 runId의 RUNNING은 같은 실행의 갱신이다.",
        "Terminal state is set only by COMPLETE, FAIL or ABORT events. A long run is not a failure, and RUNNING with the same runId updates the same run."
      ],
      "concept": "streaming-running",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    }
  ]
} satisfies AuthoredLesson;
