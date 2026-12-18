import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Trino의 구성 요소(코디네이터·워커·카탈로그·커넥터)와 기본 동작을 구체적으로 구분한다.",
    "Distinguish Trino's components (coordinator, worker, catalog, connector) and basic behavior concretely."
  ],
  "example": "# etc/catalog/sales.properties\nconnector.name=postgresql\n\nSELECT * FROM sales.public.orders;",
  "questions": [
    {
      "prompt": [
        "팀원이 hive.web.clicks 테이블의 행이 Trino 어디에 저장되는지 묻습니다. 올바른 설명은?",
        "A teammate asks where Trino stores the rows of table hive.web.clicks. Which description is correct?"
      ],
      "choices": [
        [
          "행은 원천 저장소(예: 객체 스토리지 파일)에 있고, Trino는 질의할 때 커넥터로 읽는다",
          "The rows stay in the underlying source (e.g. object-storage files); Trino reads them through the connector at query time"
        ],
        [
          "Trino 코디네이터가 시작할 때 내부 데이터베이스로 복사해 둔다",
          "The coordinator copies them into its internal database at startup"
        ],
        [
          "카탈로그를 만들 때 각 워커 디스크에 복제된다",
          "They are replicated to every worker's disk when the catalog is created"
        ],
        [
          "Trino CLI가 클라이언트 캐시에 보관한다",
          "The Trino CLI keeps them in a client-side cache"
        ]
      ],
      "explanation": [
        "Trino는 저장소가 아니라 질의 엔진입니다. 데이터를 미리 복사해 둔다는 오해가 흔하지만, 데이터는 원천에 남고 커넥터를 통해 그때그때 읽습니다.",
        "Trino is a query engine, not a storage system. A common mistake is assuming it pre-copies data; the data stays in the source and is read via the connector on demand."
      ],
      "concept": "query-engine-not-storage",
      "reference": "https://trino.io/docs/current/overview/concepts.html"
    },
    {
      "prompt": [
        "클라이언트가 SQL을 제출했습니다. 이를 받아 파싱하고 실행 계획을 세운 뒤 워커에 작업을 배정하는 서버는?",
        "A client submits SQL. Which server receives it, parses and plans it, then assigns work to workers?"
      ],
      "choices": [
        [
          "코디네이터",
          "The coordinator"
        ],
        [
          "가장 먼저 등록된 워커",
          "The first worker that registered"
        ],
        [
          "질의 대상 테이블의 커넥터",
          "The connector of the queried table"
        ],
        [
          "질의에 쓰인 카탈로그 파일",
          "The catalog properties file used by the query"
        ]
      ],
      "explanation": [
        "계획과 스케줄링은 코디네이터의 일입니다. 워커는 배정된 태스크를 실행할 뿐이고, 커넥터와 카탈로그는 데이터 원천 접근을 정의합니다.",
        "Planning and scheduling belong to the coordinator. Workers only execute assigned tasks; connectors and catalogs define data-source access."
      ],
      "concept": "coordinator-role",
      "reference": "https://trino.io/docs/current/overview/concepts.html"
    },
    {
      "prompt": [
        "모니터링에서 어떤 노드가 스플릿을 처리하고 다른 노드와 중간 결과를 주고받는 것이 보입니다. 이 노드의 역할은?",
        "Monitoring shows a node processing splits and exchanging intermediate results with other nodes. What is its role?"
      ],
      "choices": [
        [
          "워커",
          "Worker"
        ],
        [
          "코디네이터",
          "Coordinator"
        ],
        [
          "커넥터",
          "Connector"
        ],
        [
          "카탈로그",
          "Catalog"
        ]
      ],
      "explanation": [
        "스플릿 처리와 단계 간 데이터 교환은 워커가 하는 실행 작업입니다. 코디네이터는 계획을 세우지만 일반적으로 데이터 처리를 맡지 않습니다.",
        "Processing splits and exchanging data between stages is execution work done by workers. The coordinator plans but normally does not process the data."
      ],
      "concept": "worker-role",
      "reference": "https://trino.io/docs/current/overview/concepts.html"
    },
    {
      "prompt": [
        "etc/catalog/sales.properties 파일에 connector.name=postgresql이 있습니다. SQL에서 이 원천을 가리킬 카탈로그 이름은?",
        "etc/catalog/sales.properties contains connector.name=postgresql. Which catalog name refers to this source in SQL?"
      ],
      "choices": [
        [
          "sales",
          "sales"
        ],
        [
          "postgresql",
          "postgresql"
        ],
        [
          "public",
          "public"
        ],
        [
          "properties",
          "properties"
        ]
      ],
      "explanation": [
        "카탈로그 이름은 파일 이름에서 나옵니다. postgresql은 사용할 커넥터 종류이지 카탈로그 이름이 아닙니다.",
        "The catalog name comes from the file name. postgresql is the connector type, not the catalog name."
      ],
      "concept": "catalog-naming",
      "reference": "https://trino.io/docs/current/installation/deployment.html"
    },
    {
      "prompt": [
        "SELECT * FROM hive.web.clicks 에서 web은 무엇을 가리키나요?",
        "In SELECT * FROM hive.web.clicks, what does web refer to?"
      ],
      "choices": [
        [
          "카탈로그 hive 안의 스키마",
          "A schema inside catalog hive"
        ],
        [
          "카탈로그 이름",
          "The catalog name"
        ],
        [
          "커넥터 종류",
          "The connector type"
        ],
        [
          "테이블의 파티션 열",
          "A partition column of the table"
        ]
      ],
      "explanation": [
        "Trino의 완전한 이름은 카탈로그.스키마.테이블 순서입니다. hive가 카탈로그, web이 스키마, clicks가 테이블입니다.",
        "Trino fully qualified names are catalog.schema.table: hive is the catalog, web the schema, clicks the table."
      ],
      "concept": "qualified-names",
      "reference": "https://trino.io/docs/current/overview/concepts.html"
    },
    {
      "prompt": [
        "us.properties와 eu.properties 두 파일 모두 connector.name=postgresql 이고 서로 다른 DB를 가리킵니다. 결과는?",
        "Both us.properties and eu.properties set connector.name=postgresql and point to different databases. What results?"
      ],
      "choices": [
        [
          "같은 커넥터를 쓰는 별개의 카탈로그 us와 eu가 생긴다",
          "Two separate catalogs, us and eu, both using the same connector"
        ],
        [
          "커넥터 이름이 같아 하나만 등록되고 나머지는 무시된다",
          "Only one is registered because the connector name is duplicated"
        ],
        [
          "두 DB가 하나의 카탈로그로 합쳐진다",
          "The two databases merge into one catalog"
        ],
        [
          "커넥터당 카탈로그는 하나뿐이라 시작이 실패한다",
          "Startup fails because a connector allows only one catalog"
        ]
      ],
      "explanation": [
        "하나의 커넥터로 여러 카탈로그를 만들 수 있습니다. 카탈로그마다 이름과 연결 설정이 따로입니다.",
        "One connector can back many catalogs, each with its own name and connection settings."
      ],
      "concept": "catalog-vs-connector",
      "reference": "https://trino.io/docs/current/overview/concepts.html"
    },
    {
      "prompt": [
        "한 SELECT에서 postgresql 카탈로그의 customers와 hive 카탈로그의 events를 JOIN합니다. 조인은 어디서 수행되나요?",
        "One SELECT joins customers from a postgresql catalog with events from a hive catalog. Where is the join performed?"
      ],
      "choices": [
        [
          "두 커넥터로 읽은 데이터를 Trino 워커가 조인한다",
          "Trino workers join the data read through both connectors"
        ],
        [
          "Trino가 events를 먼저 PostgreSQL로 복사한 뒤 PostgreSQL이 조인한다",
          "Trino copies events into PostgreSQL, which then joins"
        ],
        [
          "서로 다른 카탈로그 조인이라 질의가 거부된다",
          "The query is rejected because the catalogs differ"
        ],
        [
          "Hive 메타스토어가 두 테이블을 조인한다",
          "The Hive metastore joins the two tables"
        ]
      ],
      "explanation": [
        "카탈로그를 넘나드는 페더레이션 질의는 Trino의 핵심 기능이며, 조인은 Trino 엔진에서 실행됩니다. 원천 간 복사나 메타스토어 조인은 일어나지 않습니다.",
        "Cross-catalog federated queries are a core Trino feature, and the join runs in the Trino engine. Nothing is copied between sources, and the metastore joins nothing."
      ],
      "concept": "federated-query",
      "reference": "https://trino.io/docs/current/overview/use-cases.html"
    },
    {
      "prompt": [
        "postgresql 카탈로그 테이블에 WHERE country = 'KR'을 씁니다. 커넥터가 이 조건의 푸시다운을 지원하면 무엇이 달라지나요?",
        "You query a postgresql catalog table WHERE country = 'KR'. If the connector supports pushdown for this predicate, what changes?"
      ],
      "choices": [
        [
          "PostgreSQL이 조건에 맞는 행만 Trino로 돌려준다",
          "PostgreSQL returns only matching rows to Trino"
        ],
        [
          "Trino가 전체 행을 받은 뒤 더 빠른 알고리즘으로 거른다",
          "Trino receives all rows, then filters them with a faster algorithm"
        ],
        [
          "조건이 무시되어 모든 행이 결과에 나온다",
          "The predicate is ignored and all rows are returned"
        ],
        [
          "결과가 Trino 결과 캐시에 저장된다",
          "The result is stored in a Trino result cache"
        ]
      ],
      "explanation": [
        "푸시다운은 조건 처리를 원천으로 넘겨 전송되는 데이터를 줄이는 것입니다. Trino에서 더 빨리 거르는 것과는 다릅니다.",
        "Pushdown moves predicate evaluation into the source so less data is transferred. That is different from filtering faster inside Trino."
      ],
      "concept": "predicate-pushdown",
      "reference": "https://trino.io/docs/current/optimizer/pushdown.html"
    },
    {
      "prompt": [
        "새 클러스터에서 어떤 카탈로그들이 설정되어 있는지 SQL로 확인하려면?",
        "On a new cluster, which SQL statement lists the configured catalogs?"
      ],
      "choices": [
        [
          "SHOW CATALOGS",
          "SHOW CATALOGS"
        ],
        [
          "SHOW SCHEMAS",
          "SHOW SCHEMAS"
        ],
        [
          "DESCRIBE catalogs",
          "DESCRIBE catalogs"
        ],
        [
          "SHOW TABLES FROM etc",
          "SHOW TABLES FROM etc"
        ]
      ],
      "explanation": [
        "SHOW CATALOGS가 카탈로그 목록을 보여 줍니다. SHOW SCHEMAS는 한 카탈로그 안의 스키마를 보여 줄 뿐입니다.",
        "SHOW CATALOGS lists catalogs. SHOW SCHEMAS only lists the schemas inside one catalog."
      ],
      "concept": "show-catalogs",
      "reference": "https://trino.io/docs/current/sql/show-catalogs.html"
    },
    {
      "prompt": [
        "비용이 큰 질의를 실제로 실행하지 않고 실행 계획만 보고 싶습니다. 어떤 문을 쓸까요?",
        "You want to see a costly query's plan without actually running it. Which statement fits?"
      ],
      "choices": [
        [
          "EXPLAIN",
          "EXPLAIN"
        ],
        [
          "EXPLAIN ANALYZE",
          "EXPLAIN ANALYZE"
        ],
        [
          "SHOW STATS",
          "SHOW STATS"
        ],
        [
          "ANALYZE",
          "ANALYZE"
        ]
      ],
      "explanation": [
        "EXPLAIN은 계획만 보여 줍니다. EXPLAIN ANALYZE는 질의를 실제로 실행해 측정값을 붙이므로 비용이 그대로 듭니다.",
        "EXPLAIN shows the plan only. EXPLAIN ANALYZE actually executes the query to add runtime statistics, so it incurs the full cost."
      ],
      "concept": "explain-vs-analyze",
      "reference": "https://trino.io/docs/current/sql/explain.html"
    }
  ]
} satisfies AuthoredLesson;
