import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "경계 조건, 안전 검사, 호환성, 동시성의 실패 경계를 주어진 가정 아래에서 검증한다.",
    "Verify boundary conditions, safety checks, compatibility and concurrency failure limits under stated assumptions."
  ],
  "example": "-- retentionDurationCheck enabled (default)\n-- delta.deletedFileRetentionDuration = 'interval 7 days'\nVACUUM orders RETAIN 24 HOURS;",
  "questions": [
    {
      "prompt": [
        "안전 검사가 기본값(켜짐)이고 파일 보존 기간이 7일이다. VACUUM orders RETAIN 24 HOURS를 실행하면?",
        "The safety check is on (default) and file retention is 7 days. What happens when you run VACUUM orders RETAIN 24 HOURS?"
      ],
      "choices": [
        [
          "보존 기간보다 짧아 명령이 오류로 거부된다",
          "It is rejected with an error because 24 hours is shorter than the retention period"
        ],
        [
          "24시간보다 오래된 미참조 파일을 지운다",
          "It deletes unreferenced files older than 24 hours"
        ],
        [
          "조용히 7일 기준으로 바꿔 실행한다",
          "It silently runs with a 7-day threshold instead"
        ],
        [
          "모든 미참조 파일을 지운다",
          "It deletes every unreferenced file"
        ]
      ],
      "explanation": [
        "안전 검사는 위험하게 짧은 보존 기간을 막습니다. 검사를 명시적으로 끄기 전에는 24시간 기준으로 실행되지 않습니다.",
        "The safety check blocks dangerously short retention. The 24-hour threshold is not used unless the check is explicitly disabled."
      ],
      "concept": "vacuum-safety-check",
      "reference": "https://docs.delta.io/latest/delta-utility.html#remove-files-no-longer-referenced-by-a-delta-table"
    },
    {
      "prompt": [
        "기본 설정에서 replaceWhere \"date >= '2024-01-01' AND date < '2024-02-01'\"로 overwrite하는데, DataFrame에 2024-02-03 행이 섞여 있다. 결과는?",
        "With default settings you overwrite using replaceWhere \"date >= '2024-01-01' AND date < '2024-02-01'\", but the DataFrame includes a 2024-02-03 row. What happens?"
      ],
      "choices": [
        [
          "조건에 맞지 않는 행 때문에 쓰기가 실패한다",
          "The write fails because a row does not match the predicate"
        ],
        [
          "2월 행만 버리고 1월을 교체한다",
          "The February row is dropped and January is replaced"
        ],
        [
          "1월을 교체하고 2월 행은 추가한다",
          "January is replaced and the February row is appended"
        ],
        [
          "테이블 전체를 덮어쓴다",
          "The entire table is overwritten"
        ]
      ],
      "explanation": [
        "replaceWhere는 기본적으로 들어오는 데이터가 조건 안에 있는지 확인합니다. 조건 밖의 행을 조용히 처리하지 않고 쓰기를 실패시킵니다.",
        "By default replaceWhere checks that incoming data matches its predicate. It fails the write rather than silently handling rows outside it."
      ],
      "concept": "replace-where-constraint-check",
      "reference": "https://docs.delta.io/latest/delta-batch.html#selectively-overwrite-data-with-replacewhere"
    },
    {
      "prompt": [
        "기본 격리 수준에서 두 작업이 같은 파티션에 동시에 순수 append(INSERT)만 한다. 결과는?",
        "At the default isolation level, two jobs concurrently do pure appends (INSERT) into the same partition. What happens?"
      ],
      "choices": [
        [
          "두 작업 모두 커밋된다. 순수 append끼리는 충돌하지 않는다",
          "Both commit; blind appends do not conflict with each other"
        ],
        [
          "두 번째 작업은 ConcurrentAppendException으로 실패한다",
          "The second job fails with ConcurrentAppendException"
        ],
        [
          "나중 작업이 앞 작업의 파일을 덮어쓴다",
          "The later job overwrites the earlier job's files"
        ],
        [
          "한 작업이 끝날 때까지 다른 작업이 대기한다",
          "One job waits until the other finishes"
        ]
      ],
      "explanation": [
        "append끼리는 서로가 읽은 데이터를 바꾸지 않으므로 충돌하지 않습니다. 충돌은 읽은 범위에 다른 작업이 파일을 추가한 DELETE/UPDATE/MERGE에서 납니다.",
        "Appends don't change data the other job read, so they don't conflict. Conflicts arise for DELETE/UPDATE/MERGE when files are added to the range they read."
      ],
      "concept": "concurrency-blind-append",
      "reference": "https://docs.delta.io/latest/delta-concurrency.html"
    },
    {
      "prompt": [
        "기존 행에 amount = -3이 있는 테이블에 ALTER TABLE t ADD CONSTRAINT pos CHECK (amount > 0)을 실행하면?",
        "A table already has a row with amount = -3. What happens when you run ALTER TABLE t ADD CONSTRAINT pos CHECK (amount > 0)?"
      ],
      "choices": [
        [
          "기존 행이 조건을 어겨 제약 추가가 실패한다",
          "Adding the constraint fails because an existing row violates it"
        ],
        [
          "제약은 추가되고 새 쓰기에만 적용된다",
          "The constraint is added and applies only to new writes"
        ],
        [
          "위반 행이 자동 삭제된다",
          "The violating row is deleted automatically"
        ],
        [
          "위반 행이 0으로 수정된다",
          "The violating row is changed to 0"
        ]
      ],
      "explanation": [
        "CHECK 제약은 추가하기 전에 기존 행을 모두 검증합니다. 위반 데이터를 고치는 일은 사용자가 먼저 해야 합니다.",
        "CHECK constraints validate existing rows before they are added. Fixing violating data is up to you, beforehand."
      ],
      "concept": "add-check-constraint-existing-data",
      "reference": "https://docs.delta.io/latest/delta-constraints.html"
    },
    {
      "prompt": [
        "INT 열 amount에 STRING 값을 담은 DataFrame을 mergeSchema=true로 append한다. 결과는?",
        "You append a DataFrame whose amount column is STRING into a table where amount is INT, using mergeSchema=true. What happens?"
      ],
      "choices": [
        [
          "호환되지 않는 형식 변경이라 실패한다. 의도한 변경이면 overwriteSchema로 다시 써야 한다",
          "It fails as an incompatible type change; an intended change requires a rewrite with overwriteSchema"
        ],
        [
          "amount 열이 STRING으로 바뀐다",
          "The amount column becomes STRING"
        ],
        [
          "STRING 값이 자동으로 INT로 변환된다",
          "STRING values are converted to INT automatically"
        ],
        [
          "amount_1이라는 새 열이 추가된다",
          "A new column named amount_1 is added"
        ]
      ],
      "explanation": [
        "mergeSchema는 열 추가와 안전한 상향 변환만 허용합니다. INT에서 STRING처럼 호환되지 않는 형식 변경은 허용하지 않습니다.",
        "mergeSchema allows adding columns and safe upcasts. It does not allow incompatible type changes such as INT to STRING."
      ],
      "concept": "merge-schema-type-limit",
      "reference": "https://docs.delta.io/latest/delta-batch.html#automatic-schema-update"
    },
    {
      "prompt": [
        "테이블의 첫 커밋보다 이른 시각으로 timestampAsOf 조회를 하면?",
        "You query with timestampAsOf set earlier than the table's first commit. What happens?"
      ],
      "choices": [
        [
          "사용 가능한 가장 이른 버전보다 이르다는 오류가 난다",
          "An error says the timestamp is before the earliest available version"
        ],
        [
          "빈 결과가 반환된다",
          "An empty result is returned"
        ],
        [
          "최신 버전이 반환된다",
          "The latest version is returned"
        ],
        [
          "오류 없이 버전 0이 반환된다",
          "Version 0 is returned without error"
        ]
      ],
      "explanation": [
        "그 시각에는 테이블 상태가 존재하지 않습니다. 빈 결과나 다른 버전으로 대체하지 않고 오류를 냅니다.",
        "No table state exists at that time, so it errors instead of substituting an empty result or another version."
      ],
      "concept": "time-travel-boundary",
      "reference": "https://docs.delta.io/latest/delta-batch.html#query-an-older-snapshot-of-a-table-time-travel"
    },
    {
      "prompt": [
        "logRetentionDuration은 30일, deletedFileRetentionDuration은 7일이며 VACUUM이 매일 돈다. 14일 전 버전으로 시간 여행이 확실히 가능한가?",
        "logRetentionDuration is 30 days, deletedFileRetentionDuration is 7 days, and VACUUM runs daily. Can you reliably time travel 14 days back?"
      ],
      "choices": [
        [
          "아니다. 필요한 데이터 파일이 지워질 수 있으니 두 보존 기간을 모두 14일 이상으로 둬야 한다",
          "No; needed data files may be vacuumed, so both retention periods must be at least 14 days"
        ],
        [
          "그렇다. 로그가 30일 남으므로 충분하다",
          "Yes; the log is kept 30 days, which is enough"
        ],
        [
          "그렇다. VACUUM은 로그가 있는 버전의 파일을 지우지 않는다",
          "Yes; VACUUM never deletes files for versions still in the log"
        ],
        [
          "아니다. 시간 여행은 항상 7일이 최대다",
          "No; time travel is always capped at 7 days"
        ]
      ],
      "explanation": [
        "로그 기록만 있어서는 버전을 읽을 수 없고, 데이터 파일도 남아 있어야 합니다. VACUUM은 파일 보존 기간만 보고 파일을 지웁니다.",
        "A log entry alone can't reconstruct a version; the data files must also exist. VACUUM deletes files based on file retention alone."
      ],
      "concept": "retention-pair",
      "reference": "https://docs.delta.io/latest/delta-batch.html#data-retention"
    },
    {
      "prompt": [
        "column mapping이 꺼진 테이블에서 ALTER TABLE t RENAME COLUMN a TO b를 실행하면?",
        "On a table without column mapping, what happens when you run ALTER TABLE t RENAME COLUMN a TO b?"
      ],
      "choices": [
        [
          "실패한다. column mapping(name 모드)을 켜야 하며 이는 프로토콜 업그레이드를 수반한다",
          "It fails; column mapping in name mode must be enabled, which upgrades the protocol"
        ],
        [
          "메타데이터만 바뀌어 즉시 성공한다",
          "It succeeds instantly as a metadata-only change"
        ],
        [
          "모든 데이터 파일을 다시 쓰며 성공한다",
          "It succeeds by rewriting every data file"
        ],
        [
          "새 열 b가 추가되고 a는 남는다",
          "A new column b is added and a remains"
        ]
      ],
      "explanation": [
        "Parquet 열 이름과 논리 이름을 분리하려면 column mapping이 필요합니다. 이 기능을 켜면 구버전 독자가 테이블을 읽지 못할 수 있습니다.",
        "Column mapping is what decouples physical Parquet names from logical names. Enabling it can lock out older readers."
      ],
      "concept": "rename-requires-column-mapping",
      "reference": "https://docs.delta.io/latest/delta-column-mapping.html"
    },
    {
      "prompt": [
        "MERGE ON t.id = s.id, 일치하지 않으면 INSERT. 원본에 id가 NULL인 행이 있고 같은 MERGE를 매일 실행하면?",
        "MERGE ON t.id = s.id with WHEN NOT MATCHED INSERT. The source has a row with a NULL id, and the same MERGE runs daily. What happens?"
      ],
      "choices": [
        [
          "NULL = NULL은 참이 아니어서 매번 새 행으로 삽입되어 누적된다",
          "NULL = NULL is not true, so it inserts a new row every run and they accumulate"
        ],
        [
          "처음 이후에는 일치해 갱신된다",
          "After the first run it matches and updates"
        ],
        [
          "NULL 키 행은 자동으로 거부된다",
          "NULL-key rows are rejected automatically"
        ],
        [
          "중복 일치 오류로 MERGE가 실패한다",
          "MERGE fails with a multiple-match error"
        ]
      ],
      "explanation": [
        "Delta는 SQL의 NULL 비교 규칙을 따르므로 NULL 키는 절대 일치하지 않습니다. 필요하면 null-safe 비교나 사전 필터를 써야 합니다.",
        "Delta follows SQL NULL comparison, so a NULL key never matches. Use a null-safe comparison or a pre-filter if needed."
      ],
      "concept": "merge-null-keys",
      "reference": "https://docs.delta.io/latest/delta-update.html#upsert-into-a-table-using-merge"
    },
    {
      "prompt": [
        "테이블 t를 스트림 원본으로 읽는 중이다. OPTIMIZE가 작은 파일 200개를 5개로 다시 썼다. 스트림은 그 행들을 다시 내보내나?",
        "A stream reads table t as a source. OPTIMIZE rewrites 200 small files into 5. Does the stream re-emit those rows?"
      ],
      "choices": [
        [
          "아니다. OPTIMIZE 커밋은 데이터 변경 없음(dataChange=false)으로 표시되어 스트림이 건너뛴다",
          "No; OPTIMIZE commits are marked dataChange=false and the stream skips them"
        ],
        [
          "그렇다. 새 파일 5개의 모든 행이 다시 나온다",
          "Yes; every row in the 5 new files is emitted again"
        ],
        [
          "스트림이 append 아닌 변경 오류로 멈춘다",
          "The stream stops with a non-append change error"
        ],
        [
          "스트림이 OPTIMIZE가 끝날 때까지 잠긴다",
          "The stream is locked until OPTIMIZE finishes"
        ]
      ],
      "explanation": [
        "압축은 파일 배치만 바꾸고 데이터는 바꾸지 않습니다. 그래서 스트림 원본은 이를 새 데이터로 보지도 않고 오류로 보지도 않습니다.",
        "Compaction changes only file layout, not data, so a stream source treats it as neither new data nor an error."
      ],
      "concept": "optimize-datachange-false",
      "reference": "https://docs.delta.io/latest/optimizations-oss.html"
    }
  ]
} satisfies AuthoredLesson;
