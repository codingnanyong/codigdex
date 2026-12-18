import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "DuckDB의 실행 위치, 저장 방식, 파일 조회·확장 기능의 역할을 구체적으로 구분한다.",
    "Distinguish DuckDB's execution location, storage modes, file queries and extension roles concretely."
  ],
  "example": "import duckdb\ncon = duckdb.connect('shop.duckdb')   # file; ':memory:' is temporary\ncon.sql(\"SELECT region, sum(amount) FROM 'sales/*.parquet' GROUP BY region\")",
  "questions": [
    {
      "prompt": [
        "Python 앱이 duckdb.connect()로 DuckDB를 연다. 이후 SQL 질의는 어디에서 실행되는가?",
        "A Python app opens DuckDB with duckdb.connect(). Where do its SQL queries then execute?"
      ],
      "choices": [
        [
          "앱 프로세스 안에 내장된 DuckDB 라이브러리에서",
          "In the DuckDB library embedded in the app's own process"
        ],
        [
          "앱이 따로 띄운 DuckDB 서버 프로세스에서",
          "In a separate DuckDB server process the app launches"
        ],
        [
          "네트워크로 연결된 DuckDB 클러스터 노드에서",
          "On networked DuckDB cluster nodes"
        ],
        [
          "운영체제의 DB 서비스가 큐로 받아 실행한다",
          "In an OS database service that queues the query"
        ]
      ],
      "explanation": [
        "DuckDB는 프로세스 안에서 동작하는 임베디드 DB라 설치하거나 접속할 서버가 없다. 서버·클러스터를 떠올리는 것은 클라이언트-서버형 DB의 습관이다.",
        "DuckDB is an embedded, in-process database; there is no server to install or connect to. Picturing a server or cluster is a client-server database habit."
      ],
      "concept": "in-process-execution",
      "reference": "https://duckdb.org/why_duckdb"
    },
    {
      "prompt": [
        "두 앱이 각각 duckdb.connect(':memory:')와 duckdb.connect('shop.duckdb')로 표를 만든 뒤 재시작했다. 표가 남아 있는 쪽은?",
        "Two apps create a table, one via duckdb.connect(':memory:') and one via duckdb.connect('shop.duckdb'), then restart. Which still has the table?"
      ],
      "choices": [
        [
          "shop.duckdb 파일에 연결한 앱만",
          "Only the app connected to the shop.duckdb file"
        ],
        [
          "':memory:'에 연결한 앱만",
          "Only the app connected to ':memory:'"
        ],
        [
          "두 앱 모두 자동으로 남는다",
          "Both keep it automatically"
        ],
        [
          "둘 다 남지 않는다",
          "Neither keeps it"
        ]
      ],
      "explanation": [
        "':memory:'는 프로세스가 끝나면 사라지는 임시 DB이고, 파일 경로를 주면 그 파일에 영구 저장된다. 둘 다 같은 방식으로 저장된다고 착각하기 쉽다.",
        "':memory:' is a temporary database that disappears with the process; a file path persists data in that file. It is easy to assume both store data the same way."
      ],
      "concept": "persistent-vs-in-memory",
      "reference": "https://duckdb.org/docs/stable/connect/overview"
    },
    {
      "prompt": [
        "events.parquet를 먼저 테이블로 적재하지 않고 바로 집계하고 싶다. DuckDB에서 가능한 질의는?",
        "You want to aggregate events.parquet without loading it into a table first. Which DuckDB query does that?"
      ],
      "choices": [
        [
          "SELECT count(*) FROM 'events.parquet';",
          "SELECT count(*) FROM 'events.parquet';"
        ],
        [
          "CREATE TABLE를 만들고 행마다 INSERT한 뒤에만 집계할 수 있다",
          "It can only be aggregated after CREATE TABLE and row-by-row INSERTs"
        ],
        [
          "Parquet를 먼저 CSV로 변환해야 FROM에 쓸 수 있다",
          "The Parquet must first be converted to CSV to appear in FROM"
        ],
        [
          "EXPORT DATABASE로 파일을 등록해야 조회할 수 있다",
          "The file must be registered with EXPORT DATABASE before querying"
        ]
      ],
      "explanation": [
        "DuckDB는 FROM 절에 Parquet 파일 경로를 바로 써서 조회할 수 있다. 적재나 형식 변환이 반드시 먼저 필요하다는 생각은 틀렸다.",
        "DuckDB can query a Parquet file path directly in the FROM clause. No load or format conversion is required first."
      ],
      "concept": "direct-file-query",
      "reference": "https://duckdb.org/docs/stable/data/parquet/overview"
    },
    {
      "prompt": [
        "열이 80개인 1억 행 표에서 SELECT city, avg(price)처럼 두 열만 쓰는 집계가 빠른 주된 이유는?",
        "On a 100M-row, 80-column table, why is an aggregate using only city and avg(price) fast in DuckDB?"
      ],
      "choices": [
        [
          "열 단위로 저장·처리해 필요한 두 열 위주로 읽는다",
          "Columnar storage and execution read mainly the two needed columns"
        ],
        [
          "모든 열에 자동으로 만든 인덱스로 행을 하나씩 찾는다",
          "It finds rows one by one via indexes auto-built on every column"
        ],
        [
          "행 전체를 메모리에 미리 캐시해 두기 때문이다",
          "It has pre-cached every full row in memory"
        ],
        [
          "행의 일부만 무작위로 표본 추출해 계산한다",
          "It randomly samples a subset of rows"
        ]
      ],
      "explanation": [
        "DuckDB는 열 지향 저장과 벡터화 실행으로 질의에 필요한 열만 읽는다. 결과는 정확한 값이며 표본 추출이나 모든 열 인덱스 덕분이 아니다.",
        "DuckDB's columnar storage and vectorized execution read only the columns the query needs. The result is exact; it does not come from sampling or from indexes on every column."
      ],
      "concept": "columnar-projection",
      "reference": "https://duckdb.org/why_duckdb"
    },
    {
      "prompt": [
        "DuckDB 설계에 가장 잘 맞는 작업은?",
        "Which workload best matches DuckDB's design?"
      ],
      "choices": [
        [
          "노트북에서 큰 로컬 파일을 훑으며 그룹별 집계하기",
          "Scanning a large local file on a laptop for grouped aggregates"
        ],
        [
          "여러 프로세스가 동시에 한 파일 DB에 행을 하나씩 계속 쓰기",
          "Many processes continuously writing single rows to one shared file"
        ],
        [
          "수천 개 원격 클라이언트가 네트워크로 접속하는 공용 DB 서버",
          "A shared network server for thousands of remote clients"
        ],
        [
          "행 단위 갱신이 대부분인 주문 처리 트랜잭션",
          "Order processing dominated by single-row updates"
        ]
      ],
      "explanation": [
        "DuckDB는 프로세스 내 분석(OLAP)에 최적화돼 있다. 여러 프로세스 동시 쓰기나 네트워크 서버 역할은 설계 목표가 아니다.",
        "DuckDB is optimized for in-process analytics (OLAP). Concurrent multi-process writes and network serving are not its design goals."
      ],
      "concept": "olap-workload-fit",
      "reference": "https://duckdb.org/why_duckdb"
    },
    {
      "prompt": [
        "CREATE TABLE t AS SELECT * FROM 'f.parquet'; 실행 후 f.parquet가 바뀌었다. t에 대한 설명으로 맞는 것은?",
        "After CREATE TABLE t AS SELECT * FROM 'f.parquet'; the file f.parquet changes. What is true about t?"
      ],
      "choices": [
        [
          "생성 시점의 데이터 복사본이라 파일 변경이 반영되지 않는다",
          "It holds a copy from creation time, so file changes are not reflected"
        ],
        [
          "질의할 때마다 파일을 다시 읽어 최신 내용을 보여 준다",
          "It re-reads the file on every query and shows the latest content"
        ],
        [
          "파일이 바뀌면 t가 자동으로 삭제된다",
          "t is dropped automatically when the file changes"
        ],
        [
          "t는 파일 경로만 기억하고 데이터는 저장하지 않는다",
          "t stores only the file path, not data"
        ]
      ],
      "explanation": [
        "CTAS는 결과를 DB 안에 실체화한다. 매번 파일을 다시 읽는 것은 VIEW의 동작이라 둘을 혼동하기 쉽다.",
        "CTAS materializes the result inside the database. Re-reading the file each time is VIEW behavior, which is easy to confuse with it."
      ],
      "concept": "ctas-materialization",
      "reference": "https://duckdb.org/docs/stable/sql/statements/create_table"
    },
    {
      "prompt": [
        "질의 계획뿐 아니라 연산자별 실제 소요 시간과 처리 행 수까지 보려면?",
        "You need actual per-operator timing and row counts, not just the plan. What do you run?"
      ],
      "choices": [
        [
          "EXPLAIN ANALYZE SELECT ...",
          "EXPLAIN ANALYZE SELECT ..."
        ],
        [
          "EXPLAIN SELECT ...",
          "EXPLAIN SELECT ..."
        ],
        [
          "DESCRIBE SELECT ...",
          "DESCRIBE SELECT ..."
        ],
        [
          "SUMMARIZE SELECT ...",
          "SUMMARIZE SELECT ..."
        ]
      ],
      "explanation": [
        "EXPLAIN ANALYZE는 질의를 실제로 실행해 프로파일을 보여 준다. EXPLAIN은 실행 없이 계획만 보여 주므로 실제 시간이 없다.",
        "EXPLAIN ANALYZE actually runs the query and shows its profile. EXPLAIN shows only the plan without running it, so it has no real timings."
      ],
      "concept": "explain-analyze",
      "reference": "https://duckdb.org/docs/stable/guides/meta/explain_analyze"
    },
    {
      "prompt": [
        "어제 INSTALL httpfs를 실행했다. 자동 로드가 꺼진 새 세션에서 이 확장을 쓰려면 무엇이 필요한가?",
        "You ran INSTALL httpfs yesterday. In a new session with autoloading disabled, what makes it usable?"
      ],
      "choices": [
        [
          "이 세션에서 LOAD httpfs; 를 실행한다",
          "Run LOAD httpfs; in this session"
        ],
        [
          "INSTALL을 매 세션 다시 해야만 한다",
          "INSTALL must be repeated every session"
        ],
        [
          "DB 파일을 새로 만들어야 한다",
          "A new database file must be created"
        ],
        [
          "추가 작업 없이 이미 활성 상태다",
          "Nothing; it is already active"
        ]
      ],
      "explanation": [
        "INSTALL은 확장을 받아 두는 단계이고, LOAD가 현재 세션에 올리는 단계다. 자동 로드가 꺼져 있으면 설치만으로는 활성화되지 않는다.",
        "INSTALL fetches the extension; LOAD activates it in the current session. With autoloading off, installing alone does not activate it."
      ],
      "concept": "extension-install-load",
      "reference": "https://duckdb.org/docs/stable/extensions/overview"
    },
    {
      "prompt": [
        "낯선 표의 각 열에 대해 최솟값·최댓값·NULL 비율·대략적 고유값 수를 한 번에 보려면?",
        "To see min, max, null percentage and approximate distinct count for every column of an unfamiliar table at once?"
      ],
      "choices": [
        [
          "SUMMARIZE orders;",
          "SUMMARIZE orders;"
        ],
        [
          "DESCRIBE orders;",
          "DESCRIBE orders;"
        ],
        [
          "SHOW TABLES;",
          "SHOW TABLES;"
        ],
        [
          "EXPLAIN SELECT * FROM orders;",
          "EXPLAIN SELECT * FROM orders;"
        ]
      ],
      "explanation": [
        "SUMMARIZE는 열별 통계를 계산한다. DESCRIBE는 열 이름과 타입만 보여 줘 값 분포를 알 수 없다.",
        "SUMMARIZE computes per-column statistics. DESCRIBE shows only column names and types, not value distributions."
      ],
      "concept": "summarize",
      "reference": "https://duckdb.org/docs/stable/guides/meta/summarize"
    },
    {
      "prompt": [
        "하나의 질의 결과만 Parquet 파일로 내보내려면?",
        "You want to write one query's result to a Parquet file. Which statement?"
      ],
      "choices": [
        [
          "COPY (SELECT ...) TO 'out.parquet' (FORMAT parquet);",
          "COPY (SELECT ...) TO 'out.parquet' (FORMAT parquet);"
        ],
        [
          "EXPORT DATABASE 'out.parquet';",
          "EXPORT DATABASE 'out.parquet';"
        ],
        [
          "INSERT INTO 'out.parquet' SELECT ...;",
          "INSERT INTO 'out.parquet' SELECT ...;"
        ],
        [
          "CREATE VIEW 'out.parquet' AS SELECT ...;",
          "CREATE VIEW 'out.parquet' AS SELECT ...;"
        ]
      ],
      "explanation": [
        "COPY ... TO는 질의 결과를 지정한 형식의 파일로 쓴다. EXPORT DATABASE는 한 질의가 아니라 DB 전체를 디렉터리로 내보낸다.",
        "COPY ... TO writes a query result to a file in the given format. EXPORT DATABASE exports the whole database to a directory, not one query."
      ],
      "concept": "copy-to-file",
      "reference": "https://duckdb.org/docs/stable/sql/statements/copy"
    }
  ]
} satisfies AuthoredLesson;
