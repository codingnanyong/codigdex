import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Delta Lake 테이블의 핵심 구성요소와 기본 동작(로그, 스냅샷, 스키마 검사, 이전 버전, 정리 작업)을 서로 구분한다.",
    "Distinguish Delta Lake's core parts and basic behaviors: the log, snapshots, schema enforcement, older versions and maintenance commands."
  ],
  "example": "orders/\n  _delta_log/00000000000000000000.json\n  _delta_log/00000000000000000001.json\n  part-00000-....snappy.parquet",
  "questions": [
    {
      "prompt": [
        "Delta 테이블 폴더에 Parquet 파일과 _delta_log 폴더가 있다. 어떤 파일이 테이블에 속하는지 결정하는 권위 있는 기록은?",
        "A Delta table folder holds Parquet files and a _delta_log folder. What is the authoritative record of which files belong to the table?"
      ],
      "choices": [
        [
          "_delta_log에 순서대로 쌓인 커밋 기록",
          "The ordered commit records in _delta_log"
        ],
        [
          "각 Parquet 파일 푸터의 메타데이터",
          "Metadata in each Parquet file's footer"
        ],
        [
          "폴더 안에 실제로 존재하는 파일 목록",
          "Whatever files currently exist in the folder"
        ],
        [
          "쓰기 중에만 생기는 잠금 파일",
          "A lock file that exists only during a write"
        ]
      ],
      "explanation": [
        "Delta는 로그의 add/remove 기록을 재생해 테이블 상태를 만듭니다. 폴더에 파일이 있다고 해서 테이블에 속하는 것은 아닙니다.",
        "Delta builds table state by replaying add/remove entries in the log. A file sitting in the folder is not part of the table unless the log says so."
      ],
      "concept": "transaction-log",
      "reference": "https://github.com/delta-io/delta/blob/master/PROTOCOL.md"
    },
    {
      "prompt": [
        "작업 B가 커밋하는 도중에 작업 A가 같은 테이블을 읽기 시작했다. 작업 A가 보는 데이터는?",
        "Job A starts reading a table while job B is committing to it. What data does job A see?"
      ],
      "choices": [
        [
          "읽기 시작 시점의 일관된 커밋 스냅샷",
          "A consistent snapshot of a committed version from when it started"
        ],
        [
          "B가 쓰고 있는 파일까지 섞인 부분 결과",
          "A partial mix that includes B's in-progress files"
        ],
        [
          "B가 끝날 때까지 기다린 뒤의 최신 결과",
          "Nothing until B finishes, then the newest result"
        ],
        [
          "항상 오류(동시 접근 금지)",
          "Always an error, because concurrent access is forbidden"
        ]
      ],
      "explanation": [
        "독자는 커밋된 스냅샷만 보므로 차단되지도 않고 반쯤 쓰인 결과를 보지도 않습니다.",
        "Readers see only committed snapshots, so they are neither blocked nor exposed to half-written data."
      ],
      "concept": "snapshot-isolation-reads",
      "reference": "https://docs.delta.io/latest/delta-concurrency.html"
    },
    {
      "prompt": [
        "테이블 열은 id INT, amount DOUBLE이다. 옵션 없이 id, amount, coupon 열을 가진 DataFrame을 append하면?",
        "The table has columns id INT and amount DOUBLE. You append a DataFrame with id, amount and coupon, using no options. What happens?"
      ],
      "choices": [
        [
          "스키마 불일치로 쓰기가 거부된다",
          "The write is rejected for a schema mismatch"
        ],
        [
          "coupon 열만 조용히 버리고 저장된다",
          "coupon is silently dropped and the rest is saved"
        ],
        [
          "coupon 열이 자동으로 테이블에 추가된다",
          "coupon is added to the table automatically"
        ],
        [
          "저장되지만 coupon은 읽을 때 숨겨진다",
          "It is saved, but coupon is hidden on read"
        ]
      ],
      "explanation": [
        "스키마 검사는 테이블에 없는 열을 기본적으로 거부합니다. 자동 추가는 mergeSchema 같은 명시적 진화를 켤 때만 일어납니다.",
        "Schema enforcement rejects unknown columns by default. A column is added automatically only when you explicitly enable evolution, such as mergeSchema."
      ],
      "concept": "schema-enforcement",
      "reference": "https://docs.delta.io/latest/delta-batch.html#schema-validation"
    },
    {
      "prompt": [
        "DELETE FROM t WHERE user_id = 9 가 커밋됐다. 그 행을 담던 기존 데이터 파일은 저장소에서 어떻게 되나?",
        "DELETE FROM t WHERE user_id = 9 commits. What happens on storage to the data files that held those rows?"
      ],
      "choices": [
        [
          "새 버전에서는 안 보이지만, 이전 버전용 파일은 VACUUM 전까지 남는다",
          "The new version hides the rows, but files for older versions stay until VACUUM"
        ],
        [
          "커밋 즉시 저장소에서 물리적으로 지워진다",
          "They are physically deleted the moment the commit lands"
        ],
        [
          "현재 세션에서만 숨겨지고 다른 독자에게는 보인다",
          "The rows are hidden only in the current session, not from other readers"
        ],
        [
          "Parquet는 수정 불가라 DELETE는 거부된다",
          "DELETE is rejected because Parquet files are immutable"
        ]
      ],
      "explanation": [
        "DELETE는 로그상 논리적 변경입니다. 이전 버전 조회를 위해 옛 파일은 VACUUM이 정리할 때까지 보존됩니다.",
        "DELETE is a logical change recorded in the log. The old files are kept so earlier versions stay readable, until VACUUM removes them."
      ],
      "concept": "logical-delete",
      "reference": "https://docs.delta.io/latest/delta-update.html#delete-from-a-table"
    },
    {
      "prompt": [
        "현재 테이블은 그대로 두고, 버전 3 당시의 행을 조회만 하고 싶다. 무엇을 쓸까?",
        "You want to query the rows as of version 3 without changing the current table. What should you use?"
      ],
      "choices": [
        [
          "VERSION AS OF 3 (versionAsOf) 시간 여행 읽기",
          "A time-travel read with VERSION AS OF 3 (versionAsOf)"
        ],
        [
          "RESTORE TABLE t TO VERSION AS OF 3",
          "RESTORE TABLE t TO VERSION AS OF 3"
        ],
        [
          "DESCRIBE HISTORY t",
          "DESCRIBE HISTORY t"
        ],
        [
          "VACUUM t RETAIN 3 HOURS",
          "VACUUM t RETAIN 3 HOURS"
        ]
      ],
      "explanation": [
        "RESTORE는 현재 테이블을 바꾸는 새 커밋을 만듭니다. HISTORY는 작업 목록만 보여 줄 뿐 행을 돌려주지 않습니다.",
        "RESTORE writes a new commit that changes the current table. HISTORY lists operations; it does not return rows."
      ],
      "concept": "time-travel-read",
      "reference": "https://docs.delta.io/latest/delta-batch.html#query-an-older-snapshot-of-a-table-time-travel"
    },
    {
      "prompt": [
        "감사자가 버전 12를 만든 작업 종류, 시각, 작업 지표를 묻는다. 가장 직접적인 명령은?",
        "An auditor asks which operation created version 12, when it ran, and its metrics. What is the most direct command?"
      ],
      "choices": [
        [
          "DESCRIBE HISTORY t",
          "DESCRIBE HISTORY t"
        ],
        [
          "SELECT * FROM t VERSION AS OF 12",
          "SELECT * FROM t VERSION AS OF 12"
        ],
        [
          "VACUUM t DRY RUN",
          "VACUUM t DRY RUN"
        ],
        [
          "OPTIMIZE t",
          "OPTIMIZE t"
        ]
      ],
      "explanation": [
        "HISTORY는 버전별 작업, 시각, 파라미터, 지표를 보여 줍니다. 시간 여행 읽기는 데이터만 돌려줄 뿐 어떤 작업이었는지는 알려 주지 않습니다.",
        "HISTORY shows each version's operation, time, parameters and metrics. A time-travel read returns the data but not which operation produced it."
      ],
      "concept": "table-history",
      "reference": "https://docs.delta.io/latest/delta-utility.html#retrieve-delta-table-history"
    },
    {
      "prompt": [
        "스트리밍 적재로 작은 파일이 수만 개 생겼다. 행 내용은 바꾸지 않고 파일만 크게 합치는 명령은?",
        "Streaming ingestion created tens of thousands of small files. Which command merges them into larger files without changing row contents?"
      ],
      "choices": [
        [
          "OPTIMIZE",
          "OPTIMIZE"
        ],
        [
          "VACUUM",
          "VACUUM"
        ],
        [
          "RESTORE",
          "RESTORE"
        ],
        [
          "DESCRIBE DETAIL",
          "DESCRIBE DETAIL"
        ]
      ],
      "explanation": [
        "OPTIMIZE는 작은 파일을 다시 써 큰 파일로 합칩니다. VACUUM은 더 이상 참조되지 않는 파일을 지울 뿐 합치지 않습니다.",
        "OPTIMIZE rewrites small files into larger ones. VACUUM only deletes unreferenced files; it does not merge anything."
      ],
      "concept": "compaction",
      "reference": "https://docs.delta.io/latest/optimizations-oss.html"
    },
    {
      "prompt": [
        "VACUUM이 지우는 대상으로 옳은 것은?",
        "Which files does VACUUM delete?"
      ],
      "choices": [
        [
          "현재 버전이 참조하지 않으면서 보존 기간보다 오래된 데이터 파일",
          "Data files not referenced by the current version and older than the retention threshold"
        ],
        [
          "현재 버전에서 조건에 맞는 오래된 행",
          "Old rows in the current version that match a condition"
        ],
        [
          "_delta_log의 모든 JSON 커밋 파일",
          "Every JSON commit file in _delta_log"
        ],
        [
          "최근 7일 안에 추가된 모든 파일",
          "All files added within the last 7 days"
        ]
      ],
      "explanation": [
        "VACUUM은 참조가 끊긴 오래된 파일만 지웁니다. 현재 데이터의 행이나 로그 커밋을 지우는 명령이 아닙니다.",
        "VACUUM removes only old, unreferenced files. It does not delete rows from current data or commits from the log."
      ],
      "concept": "vacuum-scope",
      "reference": "https://docs.delta.io/latest/delta-utility.html#remove-files-no-longer-referenced-by-a-delta-table"
    },
    {
      "prompt": [
        "매일 고객 파일에는 바뀐 기존 고객과 신규 고객이 섞여 있다. 하나의 원자적 작업으로 반영하려면?",
        "Each day's customer file mixes changed existing customers with new ones. How do you apply it in one atomic operation?"
      ],
      "choices": [
        [
          "MERGE INTO: 일치하면 UPDATE, 없으면 INSERT",
          "MERGE INTO with WHEN MATCHED UPDATE and WHEN NOT MATCHED INSERT"
        ],
        [
          "INSERT INTO로 전부 append",
          "INSERT INTO to append everything"
        ],
        [
          "파일 내용으로 테이블 전체 overwrite",
          "Overwrite the whole table with the file"
        ],
        [
          "UPDATE ... WHERE id IN (파일의 id)",
          "UPDATE ... WHERE id IN (the file's ids)"
        ]
      ],
      "explanation": [
        "append는 기존 고객을 중복시킵니다. overwrite는 파일에 없는 고객을 잃게 하고, UPDATE만으로는 신규 고객이 빠집니다.",
        "Appending duplicates existing customers, overwriting drops customers missing from the file, and UPDATE alone skips new customers."
      ],
      "concept": "merge-upsert",
      "reference": "https://docs.delta.io/latest/delta-update.html#upsert-into-a-table-using-merge"
    },
    {
      "prompt": [
        "두 작업이 동시에 같은 다음 버전 번호로 커밋하려 한다. Delta는 어떻게 처리하나?",
        "Two jobs try to commit the same next version number at once. How does Delta handle it?"
      ],
      "choices": [
        [
          "한쪽만 그 버전을 차지하고, 다른 쪽은 충돌을 검사해 다음 버전으로 재시도하거나 실패한다",
          "One wins that version; the other checks for conflicts and retries at a later version or fails"
        ],
        [
          "두 커밋 파일을 하나로 자동 병합한다",
          "Both commit files are merged automatically"
        ],
        [
          "작업 시작부터 끝까지 테이블 잠금을 건다",
          "The table is locked for the entire duration of each job"
        ],
        [
          "나중에 끝난 작업이 앞의 커밋을 덮어쓴다",
          "The later job overwrites the earlier commit"
        ]
      ],
      "explanation": [
        "Delta는 낙관적 동시성 제어를 씁니다. 긴 잠금 없이 커밋 시점에 충돌만 확인합니다.",
        "Delta uses optimistic concurrency control: no long locks, just a conflict check at commit time."
      ],
      "concept": "optimistic-concurrency",
      "reference": "https://docs.delta.io/latest/delta-concurrency.html"
    }
  ]
} satisfies AuthoredLesson;
