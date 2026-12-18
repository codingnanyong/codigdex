import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "동시성·격리·내구성·읽기 전용·수치 정밀도 같은 경계에서 DuckDB 동작을 검증한다.",
    "Verify DuckDB behavior at boundaries of concurrency, isolation, durability, read-only mode and numeric precision."
  ],
  "example": "-- process A\ncon = duckdb.connect('app.duckdb')               # read-write, still open\n-- process B\nduckdb.connect('app.duckdb', read_only=True)     # ?",
  "questions": [
    {
      "prompt": [
        "프로세스 A가 app.duckdb를 읽기·쓰기로 열어 둔 상태다. 프로세스 B가 read_only=True로 같은 파일을 열면?",
        "Process A holds app.duckdb open read-write. What happens when process B opens the same file with read_only=True?"
      ],
      "choices": [
        [
          "잠금 오류로 실패하며 A가 닫을 때까지 열 수 없다",
          "It fails with a lock error until A closes the file"
        ],
        [
          "성공하고 A의 커밋을 실시간으로 본다",
          "It succeeds and sees A's commits live"
        ],
        [
          "성공하지만 열린 시점의 스냅숏만 본다",
          "It succeeds but sees only a snapshot from open time"
        ],
        [
          "자동으로 메모리 복사본을 만들어 성공한다",
          "It succeeds via an automatic in-memory copy"
        ]
      ],
      "explanation": [
        "여러 프로세스의 동시 읽기는 아무도 쓰기로 열지 않았을 때만 된다. 쓰기 프로세스가 독점 잠금을 쥐므로 읽기 전용이라도 열 수 없다.",
        "Multiple processes can read only when no process has the file open for writing. The writer holds an exclusive lock, so even a read-only open fails."
      ],
      "concept": "multi-process-access",
      "reference": "https://duckdb.org/docs/stable/connect/concurrency"
    },
    {
      "prompt": [
        "한 프로세스에서 같은 DB의 두 연결이 동시에 events 표에 서로 다른 새 행을 INSERT하고 커밋한다. 결과는?",
        "In one process, two connections to the same database concurrently INSERT different new rows into events and commit. Result?"
      ],
      "choices": [
        [
          "둘 다 성공한다. 추가(append)끼리는 충돌하지 않는다",
          "Both succeed; appends do not conflict"
        ],
        [
          "두 번째 커밋이 항상 쓰기 충돌로 실패한다",
          "The second commit always fails with a write conflict"
        ],
        [
          "프로세스가 파일 잠금 오류를 낸다",
          "The process raises a file lock error"
        ],
        [
          "한쪽 행이 조용히 덮어써진다",
          "One side's rows are silently overwritten"
        ]
      ],
      "explanation": [
        "충돌은 같은 행을 동시에 수정할 때 생긴다. 새 행 추가끼리는 같은 표여도 충돌하지 않는다.",
        "Conflicts arise from concurrent changes to the same rows. Appends never conflict, even on the same table."
      ],
      "concept": "append-concurrency",
      "reference": "https://duckdb.org/docs/stable/connect/concurrency"
    },
    {
      "prompt": [
        "연결 A가 BEGIN 후 count(*)로 10을 얻었다. 연결 B가 1행을 넣고 커밋한 뒤, A가 같은 트랜잭션에서 다시 count(*)하면? A가 커밋한 다음 새로 세면?",
        "Connection A BEGINs and count(*) returns 10. B inserts 1 row and commits. A counts again in the same transaction; then counts after committing. Results?"
      ],
      "choices": [
        [
          "10, 그 뒤 11",
          "10, then 11"
        ],
        [
          "11, 그 뒤 11",
          "11, then 11"
        ],
        [
          "10, 그 뒤 10",
          "10, then 10"
        ],
        [
          "B의 커밋이 A 때문에 막혀 오류",
          "B's commit is blocked by A and errors"
        ]
      ],
      "explanation": [
        "DuckDB의 MVCC는 트랜잭션 시작 시점의 스냅숏을 보여 준다. A는 끝날 때까지 10을 보고, 새 트랜잭션에서 B의 행을 본다.",
        "DuckDB's MVCC shows each transaction the snapshot from its start. A sees 10 until it ends, then a new transaction sees B's row."
      ],
      "concept": "snapshot-isolation",
      "reference": "https://duckdb.org/docs/stable/connect/concurrency"
    },
    {
      "prompt": [
        "in/에 파일이 2개일 때 CREATE VIEW v AS FROM 'in/*.parquet'와 CREATE TABLE t AS FROM 'in/*.parquet'를 만들었다. 3번째 파일을 추가한 뒤 질의하면?",
        "With 2 files in in/, you create VIEW v AS FROM 'in/*.parquet' and TABLE t AS FROM 'in/*.parquet'. A 3rd file is added. What do queries show?"
      ],
      "choices": [
        [
          "v는 3개 파일을, t는 처음 2개 파일 데이터를 보여 준다",
          "v reflects 3 files; t still holds data from the first 2"
        ],
        [
          "둘 다 3개 파일을 반영한다",
          "Both reflect 3 files"
        ],
        [
          "둘 다 2개 파일만 반영한다",
          "Both reflect only 2 files"
        ],
        [
          "v는 정의가 깨져 오류가 난다",
          "v errors because its definition broke"
        ]
      ],
      "explanation": [
        "뷰는 질의마다 정의를 다시 실행해 글롭도 다시 펼친다. 표는 생성 시점에 복사됐으므로 자동 갱신되지 않는다.",
        "A view re-runs its definition on each query, expanding the glob again. The table was copied at creation and does not refresh."
      ],
      "concept": "view-vs-table-freshness",
      "reference": "https://duckdb.org/docs/stable/sql/statements/create_view"
    },
    {
      "prompt": [
        "memory_limit='2GB'이고 temp_directory는 50GB 여유가 있는 쓰기 가능 경로다. 20GB 데이터의 ORDER BY를 실행하면 예상 동작은?",
        "memory_limit='2GB', and temp_directory is a writable path with 50GB free. You ORDER BY 20GB of data. Expected behavior?"
      ],
      "choices": [
        [
          "임시 디렉터리로 넘쳐 쓰며(spill) 더 느리지만 완료된다",
          "It spills to the temp directory and completes, more slowly"
        ],
        [
          "데이터가 한도보다 커서 즉시 실패한다",
          "It fails immediately because data exceeds the limit"
        ],
        [
          "한도를 무시하고 시스템 RAM을 모두 쓴다",
          "It ignores the limit and uses all system RAM"
        ],
        [
          "정렬된 일부 결과만 돌려준다",
          "It returns only a partially sorted result"
        ]
      ],
      "explanation": [
        "정렬·집계·조인 같은 연산은 메모리보다 큰 데이터를 디스크로 넘겨 처리할 수 있다. 데이터가 한도보다 크다고 바로 실패하지는 않는다.",
        "Operators like sort, aggregate and join can spill larger-than-memory data to disk. Data bigger than the limit does not fail immediately."
      ],
      "concept": "larger-than-memory-spill",
      "reference": "https://duckdb.org/docs/stable/guides/performance/how_to_tune_workloads"
    },
    {
      "prompt": [
        "파일 DB에서 트랜잭션이 커밋된 직후, 체크포인트 전에 프로세스가 강제 종료됐다. app.duckdb.wal 파일이 남아 있다. 다시 열면?",
        "In a file database, a transaction commits and the process is killed before a checkpoint. app.duckdb.wal remains. On reopen?"
      ],
      "choices": [
        [
          "WAL을 재생해 커밋된 변경이 보존된다",
          "The WAL is replayed and the committed changes are kept"
        ],
        [
          "체크포인트 전 변경은 모두 사라진다",
          "All changes since the last checkpoint are lost"
        ],
        [
          "WAL을 수동으로 가져와야 한다",
          "The WAL must be imported manually"
        ],
        [
          "DB를 더 이상 열 수 없다",
          "The database can no longer be opened"
        ]
      ],
      "explanation": [
        "커밋은 WAL에 기록되어 다음에 열 때 재생된다. 체크포인트는 WAL을 본 파일에 합치는 작업이지 커밋 내구성의 조건이 아니다.",
        "Commits are written to the WAL and replayed on next open. A checkpoint merges the WAL into the main file; it is not required for durability."
      ],
      "concept": "wal-durability",
      "reference": "https://duckdb.org/docs/stable/sql/statements/checkpoint"
    },
    {
      "prompt": [
        "duckdb.connect('app.duckdb', read_only=True) 연결에서 CREATE TABLE stats (n INTEGER); 를 실행하면?",
        "On duckdb.connect('app.duckdb', read_only=True), you run CREATE TABLE stats (n INTEGER);. What happens?"
      ],
      "choices": [
        [
          "읽기 전용 모드라 오류가 나고 아무것도 바뀌지 않는다",
          "It errors because of read-only mode, and nothing changes"
        ],
        [
          "메모리에만 만들어지고 성공한다",
          "It succeeds in memory only"
        ],
        [
          "성공하고 연결을 닫을 때 파일에 쓰인다",
          "It succeeds and is written when the connection closes"
        ],
        [
          "쓰기 프로세스가 생길 때까지 대기열에 쌓인다",
          "It is queued until a writer process appears"
        ]
      ],
      "explanation": [
        "읽기 전용 연결은 변경 문장을 거부한다. 나중에 쓰이거나 대기한다는 동작은 없다.",
        "A read-only connection rejects modifying statements. There is no deferred write or queue."
      ],
      "concept": "read-only-mode",
      "reference": "https://duckdb.org/docs/stable/connect/concurrency"
    },
    {
      "prompt": [
        "DOUBLE 금액 1,000만 개의 sum을 두 번 실행하니 마지막 자릿수가 달랐다. DECIMAL(18,2)로 바꾸니 같았다. 올바른 설명은?",
        "Summing 10M DOUBLE amounts twice gave results differing in the last digits; with DECIMAL(18,2) they matched. Correct explanation?"
      ],
      "choices": [
        [
          "병렬 집계에서 부동소수점 덧셈 순서가 달라질 수 있어서이며 DECIMAL은 정확하다",
          "Parallel aggregation may change floating-point addition order; DECIMAL is exact"
        ],
        [
          "데이터가 실행 사이에 손상됐다",
          "The data was corrupted between runs"
        ],
        [
          "DOUBLE 합계는 표본 추출로 계산된다",
          "DOUBLE sums are computed by sampling"
        ],
        [
          "DECIMAL은 병렬 처리를 끄기 때문이다",
          "DECIMAL disables parallelism"
        ]
      ],
      "explanation": [
        "부동소수점 덧셈은 결합법칙이 정확히 성립하지 않아 순서에 따라 끝자리가 바뀔 수 있다. 정확한 금액에는 DECIMAL이 맞다.",
        "Floating-point addition is not exactly associative, so ordering can change the last digits. DECIMAL suits exact money values."
      ],
      "concept": "float-aggregation-determinism",
      "reference": "https://duckdb.org/docs/stable/sql/data_types/numeric"
    },
    {
      "prompt": [
        "TIMESTAMPTZ 값 하나를 세션 A(TimeZone='UTC')는 2024-03-01 00:00:00+00으로 본다. 세션 B(TimeZone='Asia/Seoul')에서는 어떻게 표시되는가?",
        "Session A (TimeZone='UTC') shows a TIMESTAMPTZ value as 2024-03-01 00:00:00+00. How does session B (TimeZone='Asia/Seoul') display it?"
      ],
      "choices": [
        [
          "2024-03-01 09:00:00+09 (같은 순간)",
          "2024-03-01 09:00:00+09 (the same instant)"
        ],
        [
          "2024-03-01 00:00:00+09 (숫자는 그대로)",
          "2024-03-01 00:00:00+09 (same digits)"
        ],
        [
          "2024-02-29 15:00:00+09",
          "2024-02-29 15:00:00+09"
        ],
        [
          "시간대가 달라 오류",
          "An error due to the different time zone"
        ]
      ],
      "explanation": [
        "TIMESTAMPTZ는 하나의 순간으로 저장되고 세션 시간대에 맞춰 표시된다. 숫자만 같고 오프셋만 바뀐다고 보면 다른 순간이 된다.",
        "TIMESTAMPTZ stores one instant and displays it in the session time zone. Keeping the digits and changing only the offset would denote a different instant."
      ],
      "concept": "timestamptz-display",
      "reference": "https://duckdb.org/docs/stable/sql/data_types/timezones"
    },
    {
      "prompt": [
        "id가 PRIMARY KEY인 빈 표에 한 문장으로 id 1, 2, 2인 세 행을 INSERT했다. 결과는?",
        "An empty table has PRIMARY KEY id. One INSERT statement adds three rows with ids 1, 2, 2. Result?"
      ],
      "choices": [
        [
          "제약 위반 오류가 나고 표는 비어 있다",
          "A constraint error occurs and the table stays empty"
        ],
        [
          "id 1, 2 두 행이 들어가고 중복만 버려진다",
          "Rows 1 and 2 are inserted; only the duplicate is dropped"
        ],
        [
          "세 행이 모두 들어가고 경고만 난다",
          "All three rows go in with a warning"
        ],
        [
          "마지막 id 2 행이 앞의 행을 덮어쓴다",
          "The last id 2 row overwrites the earlier one"
        ]
      ],
      "explanation": [
        "한 문장은 원자적으로 처리되므로 일부 행만 들어가지 않는다. 중복을 조용히 버리거나 덮어쓰려면 ON CONFLICT를 명시해야 한다.",
        "A statement is atomic, so no partial rows are inserted. Silently skipping or overwriting duplicates requires an explicit ON CONFLICT."
      ],
      "concept": "statement-atomicity",
      "reference": "https://duckdb.org/docs/stable/sql/constraints"
    }
  ]
} satisfies AuthoredLesson;
