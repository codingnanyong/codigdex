import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Marquez의 역할과 기본 데이터 모델(네임스페이스·작업·실행·데이터셋·패싯)을 구분한다.",
    "Distinguish Marquez's role and core model: namespaces, jobs, runs, datasets and facets."
  ],
  "example": "POST /api/v1/lineage\n{\"eventType\":\"COMPLETE\",\"run\":{\"runId\":\"3f1c...\"},\"job\":{\"namespace\":\"food_delivery\",\"name\":\"etl_orders\"},\"inputs\":[{\"namespace\":\"postgres://db:5432\",\"name\":\"shop.public.raw_orders\"}],\"outputs\":[{\"namespace\":\"postgres://db:5432\",\"name\":\"shop.public.orders\"}]}",
  "questions": [
    {
      "prompt": [
        "파이프라인이 Marquez에 OpenLineage 이벤트를 보내면 Marquez는 그 이벤트로 무엇을 할까?",
        "A pipeline sends OpenLineage events to Marquez. What does Marquez do with them?"
      ],
      "choices": [
        [
          "작업·실행·데이터셋 메타데이터로 저장하고 API와 UI로 계보를 제공한다",
          "Stores them as job, run and dataset metadata and serves lineage via its API and UI"
        ],
        [
          "이벤트에 적힌 작업을 대신 실행한다",
          "Executes the job described in the event on the pipeline's behalf"
        ],
        [
          "출력 데이터셋의 행을 검증해 잘못된 값을 고친다",
          "Validates the output dataset's rows and repairs bad values"
        ],
        [
          "다음 실행 시각을 계산해 작업을 예약한다",
          "Computes the next run time and schedules the job"
        ]
      ],
      "explanation": [
        "Marquez는 메타데이터 저장소다. 이벤트는 '무슨 일이 있었는지'에 대한 기록일 뿐, Marquez가 작업을 실행하거나 예약하거나 데이터를 고치지는 않는다.",
        "Marquez is a metadata store. Events record what happened; Marquez does not run, schedule or repair the data itself."
      ],
      "concept": "marquez-role",
      "reference": "https://github.com/MarquezProject/marquez"
    },
    {
      "prompt": [
        "OpenLineage 실행 이벤트를 Marquez에 기록할 때 호출하는 API는?",
        "Which Marquez API call records an OpenLineage run event?"
      ],
      "choices": [
        [
          "POST /api/v1/lineage",
          "POST /api/v1/lineage"
        ],
        [
          "GET /api/v1/lineage",
          "GET /api/v1/lineage"
        ],
        [
          "POST /api/v1/namespaces",
          "POST /api/v1/namespaces"
        ],
        [
          "GET /api/v1/search",
          "GET /api/v1/search"
        ]
      ],
      "explanation": [
        "이벤트 수집은 /api/v1/lineage에 POST한다. 같은 경로의 GET은 기록하지 않고 계보 그래프를 조회한다.",
        "Ingestion is a POST to /api/v1/lineage. A GET on the same path only reads the lineage graph; it records nothing."
      ],
      "concept": "lineage-ingest-endpoint",
      "reference": "https://marquezproject.github.io/marquez/openapi.html"
    },
    {
      "prompt": [
        "작업 etl_orders가 12월 17일 새벽에 한 번 실행됐다. Marquez 모델에서 이 '한 번의 실행'은 무엇으로 기록될까?",
        "Job etl_orders executed once early on Dec 17. In Marquez's model, what records that single execution?"
      ],
      "choices": [
        [
          "고유한 runId를 가진 실행(Run)",
          "A run with its own runId"
        ],
        [
          "새로운 작업(Job)",
          "A new job"
        ],
        [
          "새로운 네임스페이스",
          "A new namespace"
        ],
        [
          "작업 이름에 붙는 태그",
          "A tag attached to the job name"
        ]
      ],
      "explanation": [
        "작업은 반복되는 정의이고, 각 실행은 runId로 구분되는 Run이다. 실행마다 새 작업을 만드는 것이 아니다.",
        "A job is the recurring definition; each execution is a run identified by its runId. Executions do not create new jobs."
      ],
      "concept": "job-vs-run",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "Marquez의 작업·실행·데이터셋 메타데이터는 기본적으로 어디에 영구 저장될까?",
        "Where does Marquez persist its job, run and dataset metadata by default?"
      ],
      "choices": [
        [
          "Marquez가 사용하는 PostgreSQL 데이터베이스",
          "The PostgreSQL database that Marquez uses"
        ],
        [
          "각 작업이 쓰는 출력 테이블 안",
          "Inside the output tables each job writes"
        ],
        [
          "웹 UI를 연 브라우저의 로컬 저장소",
          "The local storage of the browser showing the web UI"
        ],
        [
          "이벤트를 보낸 클라이언트의 로그 파일",
          "Log files on the client that sent the event"
        ]
      ],
      "explanation": [
        "Marquez API 서버는 메타데이터를 PostgreSQL에 저장한다. 사용자의 데이터 테이블이나 UI 브라우저에는 저장하지 않는다.",
        "The Marquez API server stores metadata in PostgreSQL, not in your data tables or in the browser running the UI."
      ],
      "concept": "metadata-store",
      "reference": "https://github.com/MarquezProject/marquez"
    },
    {
      "prompt": [
        "finance와 marketing 네임스페이스에 모두 load라는 작업이 있다. Marquez에서 네임스페이스가 하는 일은?",
        "Both the finance and marketing namespaces contain a job named load. What does a namespace do in Marquez?"
      ],
      "choices": [
        [
          "작업·데이터셋을 묶어 같은 이름도 서로 다른 대상으로 구분한다",
          "Groups jobs and datasets so the same name can identify different objects"
        ],
        [
          "사용자별 접근 권한을 강제한다",
          "Enforces per-user access permissions"
        ],
        [
          "작업의 실행 주기를 정한다",
          "Defines how often the jobs run"
        ],
        [
          "실행의 성공·실패 상태를 나타낸다",
          "Represents whether a run succeeded or failed"
        ]
      ],
      "explanation": [
        "작업과 데이터셋은 '네임스페이스+이름'으로 식별된다. 네임스페이스는 이름 범위일 뿐, 권한이나 일정을 강제하지 않는다.",
        "Jobs and datasets are identified by namespace plus name. A namespace scopes names; it does not enforce permissions or schedules."
      ],
      "concept": "namespace-scope",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "mart.daily_sales 값이 이상하다. 이 값이 어디서 왔는지 찾으려면 Marquez 계보 그래프를 어느 방향으로 따라가야 할까?",
        "mart.daily_sales holds wrong values. Which way should you follow Marquez's lineage graph to find where they came from?"
      ],
      "choices": [
        [
          "이 데이터셋을 만든 작업과 그 입력 쪽(상류)으로",
          "Upstream, toward the job that wrote it and that job's inputs"
        ],
        [
          "이 데이터셋을 읽는 소비자 쪽(하류)으로",
          "Downstream, toward the consumers that read it"
        ],
        [
          "같은 네임스페이스의 이웃 데이터셋 목록으로",
          "Into the list of sibling datasets in the same namespace"
        ],
        [
          "가장 최근 실행과 무관한 태그 목록으로",
          "Into its tag list, which is unrelated to any run"
        ]
      ],
      "explanation": [
        "원천 추적은 생산자 방향(상류)이다. 하류는 '무엇이 영향을 받는가'를 볼 때 쓰는 방향이다.",
        "Origin tracing goes toward producers (upstream). Downstream answers a different question: what is affected."
      ],
      "concept": "upstream-tracing",
      "reference": "https://marquezproject.ai/"
    },
    {
      "prompt": [
        "Marquez UI에서 데이터셋의 열 이름과 타입이 보인다. 이 정보는 주로 어디서 왔을까?",
        "Marquez's UI shows a dataset's column names and types. Where does that information mainly come from?"
      ],
      "choices": [
        [
          "이벤트에 담긴 데이터셋의 schema 패싯",
          "The schema facet on the dataset in the events"
        ],
        [
          "Marquez가 실제 테이블에 접속해 스캔한 결과",
          "Marquez connecting to the actual table and scanning it"
        ],
        [
          "작업 이름에서 추론한 값",
          "Values inferred from the job name"
        ],
        [
          "네임스페이스 설명 문구",
          "The namespace's description text"
        ]
      ],
      "explanation": [
        "Marquez는 받은 메타데이터를 저장할 뿐 데이터베이스를 직접 조회하지 않는다. 열 정보는 생산자가 보낸 schema 패싯에서 온다.",
        "Marquez stores the metadata it receives; it does not query your database. Column information comes from the schema facet the producer sends."
      ],
      "concept": "schema-facet",
      "reference": "https://openlineage.io/docs/spec/facets/dataset-facets/schema"
    },
    {
      "prompt": [
        "한 실행이 START 이벤트 뒤에 FAIL 이벤트를 보냈다. Marquez는 이 실행의 상태를 무엇으로 보여 줄까?",
        "A run sent a START event followed by a FAIL event. What state does Marquez show for the run?"
      ],
      "choices": [
        [
          "FAILED",
          "FAILED"
        ],
        [
          "COMPLETED",
          "COMPLETED"
        ],
        [
          "RUNNING",
          "RUNNING"
        ],
        [
          "ABORTED",
          "ABORTED"
        ]
      ],
      "explanation": [
        "FAIL은 실패로 끝난 종료 이벤트다. ABORTED는 ABORT(중단) 이벤트에 해당하는 별개의 상태다.",
        "FAIL is a terminal event meaning failure. ABORTED is a separate state that corresponds to an ABORT event."
      ],
      "concept": "run-state-mapping",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "Marquez quickstart에서 노드를 클릭해 탐색하는 대화형 계보 그래프는 어느 구성 요소가 보여 줄까?",
        "In the Marquez quickstart, which component displays the interactive lineage graph you click through?"
      ],
      "choices": [
        [
          "Marquez API를 조회하는 Marquez 웹 UI",
          "The Marquez web UI, which queries the Marquez API"
        ],
        [
          "메타데이터를 담는 PostgreSQL",
          "PostgreSQL, which holds the metadata"
        ],
        [
          "API 서버의 관리(admin) 포트",
          "The API server's admin port"
        ],
        [
          "이벤트를 보내는 OpenLineage 클라이언트",
          "The OpenLineage client that sends events"
        ]
      ],
      "explanation": [
        "웹 UI는 API의 클라이언트로 그래프를 그린다. DB는 저장만 하고, admin 포트는 상태 점검용이며, 클라이언트는 이벤트를 보내기만 한다.",
        "The web UI is an API client that draws the graph. The database only stores, the admin port is for health checks, and the client only sends events."
      ],
      "concept": "web-ui-role",
      "reference": "https://github.com/MarquezProject/marquez"
    },
    {
      "prompt": [
        "어제 읽은 orders 데이터가 어느 실행이 쓴 상태였는지 알고 싶다. Marquez에서 무엇을 확인해야 할까?",
        "You want to know which run produced the state of orders you read yesterday. What should you inspect in Marquez?"
      ],
      "choices": [
        [
          "실행과 연결된 orders의 데이터셋 버전 기록",
          "The dataset version history of orders, which links versions to runs"
        ],
        [
          "orders가 속한 네임스페이스 이름",
          "The name of the namespace orders belongs to"
        ],
        [
          "orders에 붙은 태그 목록",
          "The list of tags on orders"
        ],
        [
          "orders를 읽는 하류 작업 목록",
          "The list of downstream jobs reading orders"
        ]
      ],
      "explanation": [
        "데이터셋 버전은 그 상태를 만든 실행과 연결된다. 네임스페이스, 태그, 하류 목록에는 '누가 이 상태를 만들었나'가 들어 있지 않다.",
        "Dataset versions are linked to the run that produced them. Namespaces, tags and downstream lists do not record who produced a given state."
      ],
      "concept": "dataset-version",
      "reference": "https://marquezproject.github.io/marquez/openapi.html"
    }
  ]
} satisfies AuthoredLesson;
