import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "자원·동시성·정확성·신선도 제약을 함께 따져 DuckDB 실행 계획을 고르고 검증 방법까지 정한다.",
    "Weigh resource, concurrency, correctness and freshness constraints to choose a DuckDB plan and how to verify it."
  ],
  "example": "SET memory_limit = '3GB';\nSET temp_directory = '/scratch/duck_tmp';\nCOPY (FROM read_csv('raw/*.csv', nullstr = 'N/A'))\n  TO 'lake/orders' (FORMAT parquet, PARTITION_BY (order_date));",
  "questions": [
    {
      "prompt": [
        "16GB 노트북에서 S3의 날짜 분할 Parquet 200GB 중 최근 30일의 지역별 매출만 필요하다. 가장 알맞은 계획과 검증은?",
        "On a 16GB laptop you need regional revenue for the last 30 days from 200GB of date-partitioned Parquet on S3. Best plan and check?"
      ],
      "choices": [
        [
          "버킷용 비밀을 만들고 날짜 필터와 필요한 열만으로 바로 집계한 뒤, EXPLAIN ANALYZE로 읽은 파일 범위를 확인한다",
          "Create a bucket secret, aggregate in place with date filters and needed columns, and confirm scanned files with EXPLAIN ANALYZE"
        ],
        [
          "200GB를 모두 내려받아 CTAS로 적재한 뒤 집계한다",
          "Download all 200GB, load with CTAS, then aggregate"
        ],
        [
          "':memory:' DB에 전체를 적재해 반복 질의한다",
          "Load everything into a ':memory:' database for repeated queries"
        ],
        [
          "파일마다 질의를 따로 돌리고 결과 검증 없이 합친다",
          "Run one query per file and merge results without checking"
        ]
      ],
      "explanation": [
        "분할 필터와 열 선택으로 필요한 부분만 원격에서 읽으면 디스크와 메모리 제약을 모두 지킨다. 전체 복사는 불필요한 전송과 공간이 든다.",
        "Partition filters and column projection read only what is needed remotely, respecting both disk and memory limits. Copying everything wastes transfer and space."
      ],
      "concept": "remote-query-in-place",
      "reference": "https://duckdb.org/docs/stable/core_extensions/httpfs/s3api"
    },
    {
      "prompt": [
        "웹 서비스의 작업자 프로세스 20개가 이벤트를 하나의 app.duckdb에 기록하려 한다. DuckDB의 동시성 규칙을 지키는 계획은?",
        "20 worker processes of a web service want to record events into one app.duckdb. Which plan respects DuckDB's concurrency rules?"
      ],
      "choices": [
        [
          "쓰기를 파일을 소유한 프로세스 하나로 모아 일괄 INSERT하고, 동시 부하 시험에서 잠금 오류가 없는지 확인한다",
          "Route writes to the one process owning the file, batch inserts, and load-test for lock errors"
        ],
        [
          "20개 프로세스 모두 읽기·쓰기로 열고 잠금 오류가 나면 무한 재시도한다",
          "Open it read-write in all 20 and retry lock errors forever"
        ],
        [
          "모두 read_only로 열고 INSERT한다",
          "Open it read_only in all 20 and INSERT"
        ],
        [
          "작업자마다 파일을 복사해 쓰고 밤에 파일 복사로 덮어쓴다",
          "Copy the file per worker and overwrite it nightly by file copy"
        ]
      ],
      "explanation": [
        "한 파일은 한 프로세스만 쓰기로 열 수 있다. 쓰기를 한곳으로 모으고 일괄 처리하면 규칙을 지키며 처리량도 확보한다.",
        "Only one process can open a file for writing. Funneling and batching writes respects that rule and keeps throughput."
      ],
      "concept": "single-writer-architecture",
      "reference": "https://duckdb.org/docs/stable/connect/concurrency"
    },
    {
      "prompt": [
        "매일 받는 CSV에 'N/A' 결측과 가끔 깨진 줄이 섞인다. 분석가는 행 손실을 알아야 한다. 알맞은 적재 계획은?",
        "Daily CSVs contain 'N/A' markers and occasional malformed lines. Analysts must know about any lost rows. Which load plan fits?"
      ],
      "choices": [
        [
          "nullstr과 명시적 열 타입으로 읽고, 원본 줄 수와 적재 행 수를 비교해 차이를 기록한다",
          "Read with nullstr and explicit column types, then compare source line count with loaded rows and log the gap"
        ],
        [
          "ignore_errors = true로 읽고 개수 비교는 하지 않는다",
          "Read with ignore_errors = true and skip any count comparison"
        ],
        [
          "모든 열을 영구히 VARCHAR로 저장한다",
          "Store every column as VARCHAR forever"
        ],
        [
          "오류가 날 때마다 CSV를 손으로 고친다",
          "Hand-edit the CSV whenever an error appears"
        ]
      ],
      "explanation": [
        "결측 표기와 타입을 명시하면 대부분을 정확히 읽고, 개수 비교로 버려진 행을 드러낸다. 오류 무시만 하면 손실이 조용히 숨는다.",
        "Declaring the marker and types reads most data correctly, and the count check exposes dropped rows. Ignoring errors alone hides loss silently."
      ],
      "concept": "csv-load-reconciliation",
      "reference": "https://duckdb.org/docs/stable/data/csv/overview"
    },
    {
      "prompt": [
        "매시간 갱신되는 원격 Parquet에서 보고서가 몇 분 안에 같은 기준 데이터로 질의 5개를 돌린다. 속도와 일관성을 함께 맞추려면?",
        "A report runs 5 queries within minutes over remote Parquet refreshed hourly. How do you balance speed and consistency?"
      ],
      "choices": [
        [
          "실행 시작에 CTAS로 로컬 스냅숏을 한 번 만들고 적재 시각을 기록해 5개 질의가 같은 데이터를 쓰게 한다",
          "CTAS one local snapshot at run start, record its load time, and run all 5 queries on it"
        ],
        [
          "원격 글롭 위의 VIEW로 5번 각각 다시 읽는다",
          "Use a VIEW over the remote glob and re-read it 5 times"
        ],
        [
          "지난주에 만든 표를 계속 재사용한다",
          "Keep reusing a table built last week"
        ],
        [
          "질의마다 다른 시점의 파일을 직접 골라 읽는다",
          "Pick files from different times per query"
        ]
      ],
      "explanation": [
        "한 번 실체화하면 원격 읽기를 줄이고 5개 질의가 같은 시점을 본다. 뷰는 신선하지만 질의 사이에 데이터가 바뀌어 수치가 어긋날 수 있다.",
        "Materializing once cuts remote reads and keeps all 5 queries on one point in time. A view is fresher but can shift between queries."
      ],
      "concept": "snapshot-materialization",
      "reference": "https://duckdb.org/docs/stable/sql/statements/create_view"
    },
    {
      "prompt": [
        "메모리 제한 4GB 컨테이너에서 큰 집계가 가끔 컨테이너째 종료된다. 결과 순서는 중요하지 않다. 알맞은 설정과 검증은?",
        "A large aggregate occasionally gets a 4GB-limited container killed. Output order does not matter. Which settings and check fit?"
      ],
      "choices": [
        [
          "memory_limit을 약 3GB로, temp_directory를 여유 있는 볼륨에 두고 preserve_insertion_order=false로 둔 뒤 가장 큰 질의를 다시 돌려 본다",
          "Set memory_limit ~3GB, temp_directory on a roomy volume, preserve_insertion_order=false, then rerun the largest query"
        ],
        [
          "기본값은 그대로 두고 threads만 크게 늘린다",
          "Keep defaults and only raise threads a lot"
        ],
        [
          "memory_limit를 컨테이너보다 크게 둔다",
          "Set memory_limit above the container's limit"
        ],
        [
          "임시 디렉터리를 쓰기 금지 경로로 둔다",
          "Point temp_directory at a read-only path"
        ]
      ],
      "explanation": [
        "한도를 컨테이너보다 낮게 두고 넘침 공간을 주면 종료 대신 디스크로 처리한다. 순서 보존을 끄면 메모리 사용도 줄일 수 있다.",
        "A limit below the container's plus spill space turns kills into disk spilling. Disabling insertion-order preservation can also lower memory use."
      ],
      "concept": "container-resource-tuning",
      "reference": "https://duckdb.org/docs/stable/guides/performance/how_to_tune_workloads"
    },
    {
      "prompt": [
        "재무 보고서는 실행마다 금액과 행 순서가 똑같아야 한다. 알맞은 계획은?",
        "A finance report must produce identical amounts and row order on every run. Which plan fits?"
      ],
      "choices": [
        [
          "금액을 DECIMAL로 저장하고 내보낼 때 ORDER BY를 명시하며, 두 번 실행한 결과의 체크섬을 비교한다",
          "Store money as DECIMAL, export with an explicit ORDER BY, and compare checksums of two runs"
        ],
        [
          "DOUBLE을 유지하고 보고서에서만 소수 둘째 자리로 표시한다",
          "Keep DOUBLE and format to 2 decimals only in the report"
        ],
        [
          "ORDER BY 없이 지금 나오는 순서를 믿는다",
          "Trust today's output order without ORDER BY"
        ],
        [
          "검증 없이 한 번 실행한 결과를 기준으로 삼는다",
          "Use a single run as the baseline without checking"
        ]
      ],
      "explanation": [
        "정확한 수치에는 DECIMAL, 확정된 순서에는 ORDER BY가 필요하다. 두 번 실행 비교로 재현성을 실제로 확인한다.",
        "Exact amounts need DECIMAL and a fixed order needs ORDER BY. Comparing two runs actually verifies reproducibility."
      ],
      "concept": "reproducible-results",
      "reference": "https://duckdb.org/docs/stable/sql/data_types/numeric"
    },
    {
      "prompt": [
        "매일 들어오는 주문 파일에 이전 주문의 수정본이 섞여 있다. 주문별 최신 상태 한 행만 유지해야 한다. 계획은?",
        "Daily order files include corrected copies of earlier orders. You must keep exactly one latest row per order. Plan?"
      ],
      "choices": [
        [
          "id를 PRIMARY KEY로 두고 INSERT ... ON CONFLICT (id) DO UPDATE로 반영한 뒤, count(*)와 count(DISTINCT id)가 같은지 확인한다",
          "Make id the PRIMARY KEY, apply INSERT ... ON CONFLICT (id) DO UPDATE, then check count(*) equals count(DISTINCT id)"
        ],
        [
          "모두 덧붙이고 중복 제거는 하지 않는다",
          "Append everything and never deduplicate"
        ],
        [
          "매일 표를 지우고 그날 파일로만 다시 만든다",
          "Drop the table daily and rebuild from that day's file only"
        ],
        [
          "중복 오류가 나지 않도록 기본 키를 없앤다",
          "Remove the primary key so duplicates never error"
        ]
      ],
      "explanation": [
        "기본 키와 ON CONFLICT 갱신으로 주문당 한 행을 보장하고 이력도 잃지 않는다. 그날 파일로만 재구성하면 이전 주문이 사라진다.",
        "A primary key with ON CONFLICT update keeps one row per order without losing history. Rebuilding from one day's file drops earlier orders."
      ],
      "concept": "upsert-incremental-load",
      "reference": "https://duckdb.org/docs/stable/sql/statements/insert"
    },
    {
      "prompt": [
        "5천만 행 orders에서 화면은 order_id로 한 건씩 자주 조회하고, 밤에는 전체 집계를 한다. 알맞은 설계와 확인은?",
        "On a 50M-row orders table, a screen does frequent single-order lookups by order_id, and a nightly job aggregates everything. Design and check?"
      ],
      "choices": [
        [
          "order_id에 PRIMARY KEY(ART 인덱스)를 두어 단건 조회를 돕고, 집계는 열 스캔에 맡긴 뒤 EXPLAIN으로 조회 계획을 확인한다",
          "Put a PRIMARY KEY (ART index) on order_id for lookups, leave aggregates to column scans, and confirm the lookup plan with EXPLAIN"
        ],
        [
          "모든 열에 인덱스를 만들어 집계도 인덱스로 처리한다",
          "Index every column so aggregates also use indexes"
        ],
        [
          "단건 조회를 위해 표를 CSV로 바꾼다",
          "Convert the table to CSV for lookups"
        ],
        [
          "order_id별로 Parquet 파일 하나씩 나눠 저장한다",
          "Store one Parquet file per order_id"
        ]
      ],
      "explanation": [
        "ART 인덱스는 선택도가 높은 단건 조회에 유리하고, 대량 집계는 열 스캔과 행 그룹 통계가 맡는다. 모든 열 인덱스는 적재만 무겁게 한다.",
        "ART indexes help highly selective point lookups, while bulk aggregates rely on column scans and row-group stats. Indexing every column only slows loading."
      ],
      "concept": "index-vs-scan-tradeoff",
      "reference": "https://duckdb.org/docs/stable/guides/performance/indexing"
    },
    {
      "prompt": [
        "노트북에서 pandas DataFrame df(1천만 행)를 국가별로 집계해 작은 표로 받고 싶다. 알맞은 방법과 검증은?",
        "In a notebook you want a small per-country aggregate of a 10M-row pandas DataFrame df. Which approach and check?"
      ],
      "choices": [
        [
          "duckdb.sql(\"SELECT country, sum(v) FROM df GROUP BY ALL\").df()로 df를 직접 질의하고 몇 국가를 pandas 결과와 비교한다",
          "Query df directly via duckdb.sql(\"SELECT country, sum(v) FROM df GROUP BY ALL\").df() and compare a few countries with pandas"
        ],
        [
          "행마다 반복하며 INSERT로 DuckDB 표에 옮긴다",
          "Loop over rows and INSERT each into a DuckDB table"
        ],
        [
          "df를 CSV로 저장한 뒤 다시 읽는다",
          "Save df to CSV and read it back"
        ],
        [
          "df를 dict 목록으로 바꿔 SQL 문자열에 넣는다",
          "Convert df to a list of dicts and inline it into SQL"
        ]
      ],
      "explanation": [
        "DuckDB 파이썬 클라이언트는 변수 이름으로 DataFrame을 바로 질의할 수 있어 복사가 줄어든다. 행 단위 INSERT는 매우 느리다.",
        "The DuckDB Python client can query a DataFrame by its variable name, avoiding copies. Row-by-row INSERTs are very slow."
      ],
      "concept": "dataframe-replacement-scan",
      "reference": "https://duckdb.org/docs/stable/guides/python/sql_on_pandas"
    },
    {
      "prompt": [
        "정제한 이벤트(사용자 수백만 명, 2년치)를 다른 팀이 Parquet로 날짜 구간 조회한다. 분할 기준과 검증은?",
        "Curated events (millions of users, 2 years) go to a team that reads Parquet by date range. Partition key and check?"
      ],
      "choices": [
        [
          "event_date로 PARTITION_BY 해 쓰고, 다시 읽은 날짜별 행 수가 원본과 같은지 비교한다",
          "Write with PARTITION_BY event_date and verify per-date row counts read back match the source"
        ],
        [
          "user_id로 분할해 사용자마다 폴더를 만든다",
          "Partition by user_id, one folder per user"
        ],
        [
          "분할 없이 파일 하나로 쓰고 검증은 생략한다",
          "Write one unpartitioned file and skip verification"
        ],
        [
          "행마다 파일 하나씩 쓴다",
          "Write one file per row"
        ]
      ],
      "explanation": [
        "조회 패턴인 날짜로 나누면 구간 질의가 필요한 폴더만 읽는다. 고유값이 매우 많은 user_id로 나누면 작은 파일이 폭증한다.",
        "Partitioning on the query pattern (date) lets range queries read only matching folders. High-cardinality user_id would explode into tiny files."
      ],
      "concept": "partition-key-choice",
      "reference": "https://duckdb.org/docs/stable/data/partitioning/partitioned_writes"
    }
  ]
} satisfies AuthoredLesson;
