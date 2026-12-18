import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "오류 메시지·설정 값·실행 계획 같은 구체적 증거로 DuckDB 문제의 원인을 진단한다.",
    "Diagnose DuckDB problems from concrete evidence such as error messages, settings and query plans."
  ],
  "example": "IO Error: Could not set lock on file \"app.duckdb\":\n  Conflicting lock is held in /usr/bin/python3 (PID 4120)\n> SELECT current_setting('memory_limit');  -- 512.0 MiB",
  "questions": [
    {
      "prompt": [
        "app.duckdb를 열 때 'Could not set lock ... Conflicting lock is held ... (PID 4120)' 오류가 난다. 증거와 가장 맞는 진단은?",
        "Opening app.duckdb reports 'Could not set lock ... Conflicting lock is held ... (PID 4120)'. Which diagnosis fits the evidence best?"
      ],
      "choices": [
        [
          "다른 프로세스(PID 4120)가 파일을 열고 있어 잠금을 얻지 못했다",
          "Another process (PID 4120) has the file open, so the lock was refused"
        ],
        [
          "DB 파일이 손상돼 복구가 필요하다",
          "The database file is corrupted and needs repair"
        ],
        [
          "memory_limit가 너무 낮다",
          "memory_limit is set too low"
        ],
        [
          "SQL 문법이 잘못됐다",
          "The SQL syntax is wrong"
        ]
      ],
      "explanation": [
        "메시지가 잠금 충돌과 보유 프로세스를 직접 알려 준다. 손상이나 메모리 문제라는 근거는 없으니 PID 4120을 먼저 확인한다.",
        "The message names a lock conflict and the holding process. Nothing points to corruption or memory, so check PID 4120 first."
      ],
      "concept": "file-lock-conflict",
      "reference": "https://duckdb.org/docs/stable/connect/concurrency"
    },
    {
      "prompt": [
        "read_csv('orders.csv')가 1532번째 줄에서 문자열 \"N/A\"를 BIGINT로 바꿀 수 없다는 변환 오류를 낸다. 이 열의 \"N/A\"는 결측을 뜻한다. 알맞은 조치는?",
        "read_csv('orders.csv') reports it cannot convert string \"N/A\" to BIGINT on line 1532. \"N/A\" means missing in this column. What fits?"
      ],
      "choices": [
        [
          "nullstr = 'N/A'로 결측 표기를 지정해 NULL로 읽는다",
          "Set nullstr = 'N/A' so it is read as NULL"
        ],
        [
          "threads를 늘려 다시 실행한다",
          "Rerun with more threads"
        ],
        [
          "파일이 CSV가 아니므로 형식을 바꾼다",
          "Change the format, since the file is not CSV"
        ],
        [
          "memory_limit를 높인다",
          "Increase memory_limit"
        ]
      ],
      "explanation": [
        "오류는 숫자로 추정된 열에 결측 표기 문자열이 섞여서 난다. 결측 표기를 알려 주면 해결되며 자원 설정과는 무관하다.",
        "The error comes from a missing-value marker inside a column inferred as numeric. Declaring the marker fixes it; resource settings are unrelated."
      ],
      "concept": "csv-null-marker",
      "reference": "https://duckdb.org/docs/stable/data/csv/overview"
    },
    {
      "prompt": [
        "개발 PC에서는 되던 SELECT * FROM 'data/2024-*.parquet'가 서버 작업에서 'No files found that match the pattern' 오류를 낸다. 먼저 확인할 것은?",
        "SELECT * FROM 'data/2024-*.parquet' works on a dev PC but a server job reports 'No files found that match the pattern'. What should be checked first?"
      ],
      "choices": [
        [
          "작업의 현재 작업 디렉터리와 상대 경로가 가리키는 위치",
          "The job's working directory and where the relative path resolves"
        ],
        [
          "Parquet 파일 내부의 압축 방식",
          "The compression codec inside the Parquet files"
        ],
        [
          "memory_limit 설정",
          "The memory_limit setting"
        ],
        [
          "표의 기본 키 제약",
          "The table's primary key constraint"
        ]
      ],
      "explanation": [
        "패턴과 맞는 파일 자체를 못 찾았다는 뜻이므로 경로 해석이 먼저다. 파일 내용 문제라면 파일을 찾은 뒤 다른 오류가 난다.",
        "The pattern matched no files, so path resolution comes first. A file-content problem would raise a different error after the file was found."
      ],
      "concept": "glob-path-resolution",
      "reference": "https://duckdb.org/docs/stable/data/multiple_files/overview"
    },
    {
      "prompt": [
        "앱이 duckdb.connect()(경로 없음)로 daily_sales 표를 만들어 쓴다. 재시작 후 'Table with name daily_sales does not exist' 오류가 난다. 원인은?",
        "An app creates daily_sales via duckdb.connect() with no path. After restart it reports 'Table with name daily_sales does not exist'. Why?"
      ],
      "choices": [
        [
          "경로 없는 연결은 메모리 DB라 종료 시 표가 사라졌다",
          "A pathless connection is in-memory, so the table vanished on exit"
        ],
        [
          "표 이름의 대소문자가 바뀌었다",
          "The table name's letter case changed"
        ],
        [
          "CHECKPOINT를 안 해 파일에 아직 남아 있지 않다",
          "CHECKPOINT was not run, so the file lacks it"
        ],
        [
          "다른 프로세스가 표를 잠갔다",
          "Another process locked the table"
        ]
      ],
      "explanation": [
        "경로가 없으면 ':memory:'와 같아 프로세스 종료와 함께 데이터가 사라진다. 파일 DB였다면 커밋된 데이터는 체크포인트 없이도 WAL로 보존된다.",
        "No path means an in-memory database, which is lost when the process exits. In a file database, committed data survives via the WAL even without a checkpoint."
      ],
      "concept": "in-memory-loss",
      "reference": "https://duckdb.org/docs/stable/connect/overview"
    },
    {
      "prompt": [
        "32GB 서버에서 큰 조인이 메모리 부족 오류를 낸다. SELECT current_setting('memory_limit') 결과는 512.0 MiB다. 증거상 먼저 할 일은?",
        "A big join fails out of memory on a 32GB server. SELECT current_setting('memory_limit') returns 512.0 MiB. What does the evidence suggest first?"
      ],
      "choices": [
        [
          "누군가 낮게 둔 memory_limit를 작업에 맞게 올린다",
          "Raise the memory_limit someone set low to suit the job"
        ],
        [
          "서버 RAM을 64GB로 증설한다",
          "Upgrade the server to 64GB RAM"
        ],
        [
          "조인을 행 단위 반복문으로 바꾼다",
          "Rewrite the join as a row-by-row loop"
        ],
        [
          "DB 파일을 새로 만든다",
          "Create a new database file"
        ]
      ],
      "explanation": [
        "한도가 장비 메모리보다 훨씬 낮게 설정돼 있다는 직접 증거가 있다. 하드웨어 증설이나 재작성보다 설정 수정이 먼저다.",
        "There is direct evidence the limit is far below the machine's memory. Fix the setting before buying hardware or rewriting queries."
      ],
      "concept": "memory-limit-setting",
      "reference": "https://duckdb.org/docs/stable/configuration/overview"
    },
    {
      "prompt": [
        "WHERE ts >= '2024-06-01' 질의의 EXPLAIN ANALYZE에서 Parquet 스캔에 필터는 붙었지만 48개 파일의 행 그룹을 모두 읽었다. 파일은 ts 순서 없이 쓰였다. 가장 맞는 설명은?",
        "EXPLAIN ANALYZE for WHERE ts >= '2024-06-01' shows the filter on the Parquet scan, yet every row group of 48 files is read. Files were written in no ts order. Best explanation?"
      ],
      "choices": [
        [
          "행 그룹마다 ts 최소·최대 범위가 넓어 건너뛸 그룹이 없었다",
          "Each row group's ts min/max range was wide, so none could be skipped"
        ],
        [
          "DuckDB는 Parquet에 필터를 전혀 내려보내지 않는다",
          "DuckDB never pushes filters into Parquet"
        ],
        [
          "threads가 적어서 모든 그룹을 읽었다",
          "Too few threads forced reading every group"
        ],
        [
          "Parquet 대신 CSV였어야 건너뛸 수 있다",
          "Skipping would work only if the data were CSV"
        ]
      ],
      "explanation": [
        "필터가 스캔에 있으니 내려보내기는 됐다. 행 그룹 통계 범위가 겹치면 제외할 수 없으므로 ts로 정렬해 쓰면 개선될 수 있다.",
        "The filter is on the scan, so pushdown happened. Overlapping row-group statistics prevent skipping; writing data sorted by ts can help."
      ],
      "concept": "row-group-statistics",
      "reference": "https://duckdb.org/docs/stable/guides/performance/indexing"
    },
    {
      "prompt": [
        "한 프로세스의 두 스레드가 각자 트랜잭션에서 UPDATE stock SET qty = qty - 1 WHERE id = 7을 실행했고, 한쪽이 쓰기 충돌(conflict on update) 트랜잭션 오류를 받았다. 진단은?",
        "Two threads in one process each run UPDATE stock SET qty = qty - 1 WHERE id = 7 in their own transaction; one gets a write-write conflict transaction error. Diagnosis?"
      ],
      "choices": [
        [
          "같은 행을 동시에 수정해 한쪽이 중단됐다. 재시도하거나 수정을 직렬화한다",
          "Both modified the same row concurrently and one aborted; retry or serialize"
        ],
        [
          "DB 파일이 손상됐다",
          "The database file is corrupted"
        ],
        [
          "UPDATE 문법이 틀렸다",
          "The UPDATE syntax is invalid"
        ],
        [
          "다른 프로세스가 파일 잠금을 쥐고 있다",
          "Another process holds the file lock"
        ]
      ],
      "explanation": [
        "DuckDB는 낙관적 동시성 제어로 같은 행의 동시 수정 중 하나를 중단시킨다. 한 프로세스 안의 일이라 파일 잠금과는 다르다.",
        "DuckDB's optimistic concurrency aborts one of two concurrent modifications to the same row. This happens within one process, so it is not a file lock."
      ],
      "concept": "mvcc-write-conflict",
      "reference": "https://duckdb.org/docs/stable/connect/concurrency"
    },
    {
      "prompt": [
        "read_parquet('s3://lake/x.parquet')가 HTTP 403을 낸다. duckdb_secrets()에는 범위(scope)가 's3://other-bucket'인 비밀 하나만 있다. 증거와 맞는 진단은?",
        "read_parquet('s3://lake/x.parquet') returns HTTP 403. duckdb_secrets() lists one secret, scoped to 's3://other-bucket'. Which diagnosis fits?"
      ],
      "choices": [
        [
          "lake 버킷에 맞는 비밀이 없어 요청이 적절한 자격 증명을 쓰지 못했다",
          "No secret matches the lake bucket, so the request lacked proper credentials"
        ],
        [
          "Parquet 파일이 손상됐다",
          "The Parquet file is corrupted"
        ],
        [
          "httpfs 확장이 설치되지 않았다",
          "The httpfs extension is not installed"
        ],
        [
          "memory_limit가 낮아 읽기를 거부했다",
          "A low memory_limit refused the read"
        ]
      ],
      "explanation": [
        "403은 권한 거부이고 S3 요청까지 갔으므로 확장 문제가 아니다. 비밀의 범위가 다른 버킷이라 lake 경로에 적용되지 않는다.",
        "403 is an access denial, and the request reached S3, so the extension works. The secret's scope covers another bucket, not the lake path."
      ],
      "concept": "secret-scope",
      "reference": "https://duckdb.org/docs/stable/configuration/secrets_manager"
    },
    {
      "prompt": [
        "'Scalar Function with name st_point does not exist' 오류가 난다. duckdb_extensions()에서 spatial은 installed=true, loaded=false이고 자동 로드는 꺼져 있다. 조치는?",
        "An error says 'Scalar Function with name st_point does not exist'. duckdb_extensions() shows spatial installed=true, loaded=false; autoloading is off. Action?"
      ],
      "choices": [
        [
          "LOAD spatial; 을 실행한다",
          "Run LOAD spatial;"
        ],
        [
          "DuckDB를 다시 설치한다",
          "Reinstall DuckDB"
        ],
        [
          "함수 이름을 대문자로 바꾼다",
          "Uppercase the function name"
        ],
        [
          "ATTACH로 spatial DB를 붙인다",
          "ATTACH a spatial database"
        ]
      ],
      "explanation": [
        "표는 설치됐지만 이 세션에 로드되지 않았음을 보여 준다. 설치를 다시 할 필요 없이 LOAD만 하면 함수가 등록된다.",
        "The table shows it is installed but not loaded in this session. No reinstall is needed; LOAD registers the functions."
      ],
      "concept": "extension-not-loaded",
      "reference": "https://duckdb.org/docs/stable/extensions/overview"
    },
    {
      "prompt": [
        "a.parquet는 (id, price), b.parquet는 (price, id) 순서다. FROM 'd/*.parquet' 결과에서 b의 행만 id 자리에 가격이 들어갔다. 고칠 방법은?",
        "a.parquet has (id, price) and b.parquet has (price, id). In FROM 'd/*.parquet', b's rows show prices in the id column. Fix?"
      ],
      "choices": [
        [
          "read_parquet('d/*.parquet', union_by_name = true)로 이름 기준으로 합친다",
          "Use read_parquet('d/*.parquet', union_by_name = true) to combine by name"
        ],
        [
          "파일을 날짜순으로 이름을 바꾼다",
          "Rename the files in date order"
        ],
        [
          "threads = 1로 설정한다",
          "Set threads = 1"
        ],
        [
          "hive_partitioning = true를 켠다",
          "Turn on hive_partitioning = true"
        ]
      ],
      "explanation": [
        "기본 결합은 열 위치 기준이라 순서가 다른 파일에서 값이 엇갈린다. 이름 기준 결합이 원인을 직접 해결한다.",
        "Default combining is by position, so files with different column orders misalign. Combining by name addresses the cause directly."
      ],
      "concept": "union-by-name",
      "reference": "https://duckdb.org/docs/stable/data/multiple_files/combining_schemas"
    }
  ]
} satisfies AuthoredLesson;
