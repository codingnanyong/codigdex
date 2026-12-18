import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 이벤트·설정·그래프 예시를 보고 Marquez가 실제로 만들 결과를 예측한다.",
    "Predict what Marquez will actually record or return from small events, settings and graphs."
  ],
  "example": "GET /api/v1/lineage?nodeId=dataset:postgres://db:5432:shop.public.orders&depth=5\n\nJob A: raw.orders -> stg.orders\nJob B: stg.orders -> mart.daily",
  "questions": [
    {
      "prompt": [
        "네임스페이스 food_delivery에 있는 작업 etl_orders의 계보를 GET /api/v1/lineage로 조회할 때 nodeId 값은?",
        "Querying GET /api/v1/lineage for job etl_orders in namespace food_delivery, what nodeId value is used?"
      ],
      "choices": [
        [
          "job:food_delivery:etl_orders",
          "job:food_delivery:etl_orders"
        ],
        [
          "food_delivery/etl_orders",
          "food_delivery/etl_orders"
        ],
        [
          "dataset:food_delivery:etl_orders",
          "dataset:food_delivery:etl_orders"
        ],
        [
          "run:food_delivery:etl_orders",
          "run:food_delivery:etl_orders"
        ]
      ],
      "explanation": [
        "노드 ID는 '유형:네임스페이스:이름' 형식이다. etl_orders는 작업이므로 dataset: 접두사가 아니라 job:이 맞다.",
        "Node IDs use the form type:namespace:name. etl_orders is a job, so it takes the job: prefix, not dataset:."
      ],
      "concept": "lineage-node-id",
      "reference": "https://marquezproject.github.io/marquez/openapi.html"
    },
    {
      "prompt": [
        "작업 A는 raw.orders를 읽어 stg.orders를 쓰고, 작업 B는 stg.orders를 읽어 mart.daily를 쓴다. mart.daily 기준으로 가장 상류의 데이터셋은?",
        "Job A reads raw.orders and writes stg.orders; job B reads stg.orders and writes mart.daily. From mart.daily, which dataset is furthest upstream?"
      ],
      "choices": [
        [
          "raw.orders",
          "raw.orders"
        ],
        [
          "stg.orders",
          "stg.orders"
        ],
        [
          "mart.daily",
          "mart.daily"
        ],
        [
          "작업 B",
          "Job B"
        ]
      ],
      "explanation": [
        "stg.orders는 바로 위 입력일 뿐 최초 원천이 아니다. 작업 B는 데이터셋이 아니다. 끝까지 따라가면 raw.orders다.",
        "stg.orders is only the direct input, not the origin, and job B is not a dataset. Following the chain fully leads to raw.orders."
      ],
      "concept": "multi-hop-upstream",
      "reference": "https://marquezproject.ai/"
    },
    {
      "prompt": [
        "같은 runId로 01:00 START, 01:12 COMPLETE 이벤트가 도착했다. Marquez의 실행 기록은 어떻게 보일까?",
        "A START at 01:00 and a COMPLETE at 01:12 arrive with the same runId. How does Marquez's run history look?"
      ],
      "choices": [
        [
          "COMPLETED 상태의 실행 하나, 소요 시간 약 12분",
          "One COMPLETED run lasting about 12 minutes"
        ],
        [
          "START와 COMPLETE 각각의 실행 두 개",
          "Two runs, one per event"
        ],
        [
          "RUNNING 상태로 남은 실행 하나",
          "One run that stays RUNNING"
        ],
        [
          "서로 다른 작업 두 개",
          "Two different jobs"
        ]
      ],
      "explanation": [
        "같은 runId의 이벤트는 하나의 실행 수명주기로 합쳐진다. COMPLETE가 종료 이벤트이므로 실행은 완료 상태가 된다.",
        "Events sharing a runId form one run lifecycle. COMPLETE is terminal, so the run ends as completed."
      ],
      "concept": "run-lifecycle",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "두 팀이 각각 네임스페이스 finance와 marketing으로 load라는 작업의 이벤트를 보낸다. Marquez에는 작업이 몇 개 생길까?",
        "Two teams send events for a job named load, one in namespace finance and one in marketing. How many jobs appear in Marquez?"
      ],
      "choices": [
        [
          "2개 — 네임스페이스+이름이 서로 다르다",
          "Two — the namespace plus name pairs differ"
        ],
        [
          "1개 — 이름이 같으므로 합쳐진다",
          "One — the same name merges them"
        ],
        [
          "1개 — 먼저 도착한 쪽만 남는다",
          "One — only the first to arrive is kept"
        ],
        [
          "0개 — 이름 충돌로 거부된다",
          "Zero — the name clash is rejected"
        ]
      ],
      "explanation": [
        "작업은 '네임스페이스+이름'으로 식별된다. 이름만 같다고 합쳐지거나 거부되지 않는다.",
        "A job is identified by namespace plus name. A shared name alone does not merge or reject anything."
      ],
      "concept": "job-identity",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "OpenLineage 클라이언트를 HTTP 전송, OPENLINEAGE_URL=http://localhost:5000, 기본 endpoint로 설정했다. 이벤트는 어디로 갈까?",
        "An OpenLineage client uses HTTP transport with OPENLINEAGE_URL=http://localhost:5000 and the default endpoint. Where do events go?"
      ],
      "choices": [
        [
          "http://localhost:5000/api/v1/lineage 로 POST",
          "POST to http://localhost:5000/api/v1/lineage"
        ],
        [
          "http://localhost:3000 의 웹 UI",
          "The web UI at http://localhost:3000"
        ],
        [
          "http://localhost:5001 의 관리 포트",
          "The admin port at http://localhost:5001"
        ],
        [
          "http://localhost:5000/api/v1/namespaces 로 POST",
          "POST to http://localhost:5000/api/v1/namespaces"
        ]
      ],
      "explanation": [
        "HTTP 전송의 기본 endpoint는 api/v1/lineage이며 설정한 URL 뒤에 붙는다. 3000은 UI, 5001은 관리용이라 이벤트를 받지 않는다.",
        "The HTTP transport's default endpoint, api/v1/lineage, is appended to the URL. Port 3000 is the UI and 5001 is admin; neither ingests events."
      ],
      "concept": "client-transport-url",
      "reference": "https://openlineage.io/docs/client/python"
    },
    {
      "prompt": [
        "이벤트의 columnLineage 패싯에 mart.revenue.total ← orders.amount, orders.tax가 적혀 있다. total 열의 열 단위 계보를 조회하면 상류에 무엇이 나올까?",
        "An event's columnLineage facet says mart.revenue.total comes from orders.amount and orders.tax. What does column lineage for total show upstream?"
      ],
      "choices": [
        [
          "orders.amount와 orders.tax",
          "orders.amount and orders.tax"
        ],
        [
          "orders 테이블의 모든 열",
          "Every column of the orders table"
        ],
        [
          "mart.revenue의 다른 열들",
          "The other columns of mart.revenue"
        ],
        [
          "열 계보는 표시되지 않고 테이블 계보만 나온다",
          "No column lineage, only table-level lineage"
        ]
      ],
      "explanation": [
        "열 계보는 패싯이 선언한 열 매핑만 반영한다. 테이블 전체 열로 넓혀지지 않는다.",
        "Column lineage reflects only the field mappings the facet declares; it does not expand to every column of the table."
      ],
      "concept": "column-lineage",
      "reference": "https://openlineage.io/docs/spec/facets/dataset-facets/column_lineage_facet"
    },
    {
      "prompt": [
        "데이터셋 이름의 일부인 'orders'만 기억난다. 전체 이름과 네임스페이스를 찾으려면 Marquez의 어느 API를 쓸까?",
        "You remember only part of a dataset name, 'orders'. Which Marquez API helps find its full name and namespace?"
      ],
      "choices": [
        [
          "GET /api/v1/search?q=orders",
          "GET /api/v1/search?q=orders"
        ],
        [
          "GET /api/v1/lineage?nodeId=orders",
          "GET /api/v1/lineage?nodeId=orders"
        ],
        [
          "POST /api/v1/lineage 로 빈 이벤트 전송",
          "POST an empty event to /api/v1/lineage"
        ],
        [
          "GET /api/v1/jobs/runs/orders",
          "GET /api/v1/jobs/runs/orders"
        ]
      ],
      "explanation": [
        "검색은 이름 일부로 작업·데이터셋을 찾는다. 계보 API에는 완전한 노드 ID가 필요하고, 빈 이벤트 POST는 조회가 아니다.",
        "Search finds jobs and datasets by partial name. The lineage API needs a full node ID, and POSTing an event is not a lookup."
      ],
      "concept": "search-api",
      "reference": "https://marquezproject.github.io/marquez/openapi.html"
    },
    {
      "prompt": [
        "작업 X는 그동안 A만 읽는다고 보고했다. 새 실행 이벤트에서는 A와 B를 입력으로 보고했다. Marquez에서 예상되는 결과는?",
        "Job X always reported reading only A. Its new run event lists A and B as inputs. What should you expect in Marquez?"
      ],
      "choices": [
        [
          "새 작업 버전이 생기고 계보에 B가 X의 입력으로 나타난다",
          "A new job version is recorded and B appears as an input of X"
        ],
        [
          "B를 먼저 수동 등록하기 전까지 무시된다",
          "B is ignored until registered manually"
        ],
        [
          "A가 B로 교체되어 A의 연결이 사라진다",
          "A is replaced by B and A's edge disappears"
        ],
        [
          "이름이 다른 새 작업 X2가 만들어진다",
          "A new job named X2 is created"
        ]
      ],
      "explanation": [
        "입출력이 바뀌면 같은 작업의 새 버전으로 기록된다. 데이터셋은 이벤트에 등장하면 자동으로 생기며, A는 여전히 입력이다.",
        "Changed inputs or outputs create a new version of the same job. Datasets are created when events mention them, and A remains an input."
      ],
      "concept": "job-version",
      "reference": "https://marquezproject.github.io/marquez/openapi.html"
    },
    {
      "prompt": [
        "실패한 실행의 FAIL 이벤트에 errorMessage 실행 패싯이 들어 있었다. Marquez에서 오류 내용을 보려면 어디를 확인할까?",
        "A failed run's FAIL event carried an errorMessage run facet. Where in Marquez do you read the error?"
      ],
      "choices": [
        [
          "해당 실행(run)의 패싯",
          "That run's facets"
        ],
        [
          "출력 데이터셋의 schema 패싯",
          "The output dataset's schema facet"
        ],
        [
          "네임스페이스 설명",
          "The namespace description"
        ],
        [
          "작업에 붙은 태그",
          "The tags on the job"
        ]
      ],
      "explanation": [
        "errorMessage는 실행 패싯이라 그 실행에 붙어 저장된다. 데이터셋 스키마나 태그에는 실행 오류가 들어가지 않는다.",
        "errorMessage is a run facet, so it is stored on that run. Dataset schemas and tags do not hold run errors."
      ],
      "concept": "error-run-facet",
      "reference": "https://openlineage.io/docs/spec/facets/run-facets/error_message"
    },
    {
      "prompt": [
        "작업 A는 postgres://db:5432의 shop.public.orders를 쓰고, 작업 B는 똑같은 네임스페이스·이름의 데이터셋을 읽는다. 그래프는 어떻게 보일까?",
        "Job A writes shop.public.orders in postgres://db:5432; job B reads the dataset with that exact namespace and name. What does the graph show?"
      ],
      "choices": [
        [
          "A → shop.public.orders → B로 연결된 경로",
          "A connected path: A → shop.public.orders → B"
        ],
        [
          "A와 B가 각자 다른 orders 노드를 가진다",
          "A and B each get their own orders node"
        ],
        [
          "두 작업이 같은 네임스페이스가 아니라 연결되지 않는다",
          "They stay disconnected because the jobs' namespaces differ"
        ],
        [
          "B가 A의 상류로 표시된다",
          "B is shown upstream of A"
        ]
      ],
      "explanation": [
        "데이터셋은 네임스페이스+이름으로 합쳐지므로, 생산자의 출력과 소비자의 입력이 하나의 노드로 이어진다. 작업 네임스페이스는 연결 여부와 상관없다.",
        "Datasets merge by namespace plus name, so the producer's output and the consumer's input become one node. The jobs' own namespaces do not affect the link."
      ],
      "concept": "dataset-identity-link",
      "reference": "https://openlineage.io/docs/spec/naming"
    }
  ]
} satisfies AuthoredLesson;
