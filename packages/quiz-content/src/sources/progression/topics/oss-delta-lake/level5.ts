import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "보존, 규제, 동시성, 호환성, 품질 같은 여러 제약을 함께 놓고 실행 가능한 Delta Lake 계획과 검증 방법을 고른다.",
    "Weigh several constraints together (retention, compliance, concurrency, compatibility, quality) and choose an actionable Delta Lake plan with verification."
  ],
  "example": "need              | target\ntime travel       | 14 days\nerasure deadline  | <= 30 days\nwarehouse sync    | hourly\nwriters           | 2 jobs, same table",
  "questions": [
    {
      "prompt": [
        "사용자 데이터를 30일 안에 물리적으로 삭제해야 하고, 14일 시간 여행도 필요하다(deletion vectors는 사용하지 않는다고 가정). 계획은?",
        "Assume deletion vectors are off. A user's data must be physically erased within 30 days, and 14-day time travel is required. Which plan works?"
      ],
      "choices": [
        [
          "DELETE 후 파일 보존 기간을 14일로 두고 VACUUM을 정기 실행해, 삭제 파일이 30일 안에 지워지는지 HISTORY로 확인",
          "DELETE the rows, keep file retention at 14 days, run VACUUM on a schedule, and confirm via HISTORY that files are purged within 30 days"
        ],
        [
          "DELETE만 하면 즉시 물리적으로 지워지므로 끝",
          "DELETE alone erases physically right away, so stop there"
        ],
        [
          "매일 VACUUM RETAIN 0 HOURS로 즉시 지운다",
          "Run VACUUM RETAIN 0 HOURS daily to erase immediately"
        ],
        [
          "보존 기간을 60일로 늘려 안전하게 둔다",
          "Raise retention to 60 days to be safe"
        ]
      ],
      "explanation": [
        "DELETE만으로는 옛 파일이 남습니다. RETAIN 0은 14일 시간 여행을 깨뜨리고, 60일 보존은 30일 기한을 넘깁니다.",
        "DELETE leaves old files behind, RETAIN 0 breaks 14-day time travel, and 60-day retention misses the 30-day deadline."
      ],
      "concept": "erasure-with-retention",
      "reference": "https://docs.delta.io/latest/delta-utility.html#remove-files-no-longer-referenced-by-a-delta-table"
    },
    {
      "prompt": [
        "적재 작업은 날짜 파티션에 append하고, 보정 작업은 전체 날짜에 MERGE한다. 보정 작업이 동시성 예외로 자주 실패한다. 계획은?",
        "An ingest job appends into date partitions while a correction job MERGEs across all dates and often fails with concurrency exceptions. What plan helps?"
      ],
      "choices": [
        [
          "MERGE 조건에 실제로 고치는 날짜 범위를 명시해 파티션이 겹치지 않게 하고, 재시도를 두며 예외 수를 모니터링",
          "Put the exact date range being corrected in the MERGE condition so partitions don't overlap, add retries, and monitor exception counts"
        ],
        [
          "격리 수준을 Serializable로 올린다",
          "Raise the isolation level to Serializable"
        ],
        [
          "두 작업 전에 VACUUM을 돌린다",
          "Run VACUUM before both jobs"
        ],
        [
          "체크포인트 생성을 멈춘다",
          "Stop creating checkpoints"
        ]
      ],
      "explanation": [
        "Serializable은 더 엄격해서 충돌이 오히려 늘 수 있습니다. 충돌을 줄이는 문서화된 방법은 서로 겹치지 않는 조건입니다.",
        "Serializable is stricter and can add conflicts. Disjoint conditions are the documented way to avoid them."
      ],
      "concept": "plan-disjoint-writes",
      "reference": "https://docs.delta.io/latest/delta-concurrency.html"
    },
    {
      "prompt": [
        "2TB 테이블의 삽입, 갱신, 삭제를 매시간 웨어하우스에 반영해야 한다. 비용과 정확성을 함께 고려한 계획은?",
        "Inserts, updates and deletes from a 2 TB table must reach a warehouse hourly. Which plan balances cost and correctness?"
      ],
      "choices": [
        [
          "CDF를 켜고 마지막 처리 버전 이후 변경만 읽어 반영하며, 처리 버전을 기록하고 건수를 대조",
          "Enable CDF, read changes after the last processed version, apply them, record that version, and reconcile counts"
        ],
        [
          "매시간 두 버전 전체를 시간 여행으로 비교한다",
          "Compare two full versions with time travel every hour"
        ],
        [
          "기본 Delta 스트림 원본으로 읽는다",
          "Read with a default Delta stream source"
        ],
        [
          "수정 시각이 최근인 Parquet 파일을 복사한다",
          "Copy Parquet files with recent modification times"
        ]
      ],
      "explanation": [
        "전체 비교는 정확하지만 2TB를 매시간 읽어야 합니다. 기본 스트림은 갱신 커밋에서 멈추고, 파일 복사는 커밋되지 않은 파일과 삭제를 놓칩니다.",
        "Full diffs are correct but read 2 TB every hour. The default stream stops on updates, and copying files misses deletes and uncommitted files."
      ],
      "concept": "plan-cdc-sync",
      "reference": "https://docs.delta.io/latest/delta-change-data-feed.html"
    },
    {
      "prompt": [
        "생산자가 매달 선택 필드를 추가한다. 소비자를 깨지 않으면서 오타로 잘못된 열이 생기는 것도 막고 싶다. 계획은?",
        "A producer adds an optional field monthly. You must not break consumers and must also stop typo columns from appearing. Which plan fits?"
      ],
      "choices": [
        [
          "기본 스키마 검사는 유지하고, 검토된 변경 단계에서만 mergeSchema를 켠 뒤 스키마 변화를 HISTORY로 확인",
          "Keep default enforcement, enable mergeSchema only in a reviewed change step, and verify schema changes in HISTORY"
        ],
        [
          "모든 작업에서 자동 스키마 병합을 켠다",
          "Enable automatic schema merging for every job"
        ],
        [
          "매번 overwriteSchema로 테이블을 다시 쓴다",
          "Rewrite the table with overwriteSchema on every run"
        ],
        [
          "새 필드를 조용히 잘라 내고 저장한다",
          "Silently strip new fields before saving"
        ]
      ],
      "explanation": [
        "전역 자동 병합은 오타 열까지 받아들입니다. 매번 overwriteSchema를 쓰면 비용이 크고 위험하며, 필드를 조용히 버리면 데이터를 잃습니다.",
        "Global auto-merge also accepts typo columns. Overwriting the schema every run is costly and risky, and silently stripping fields loses data."
      ],
      "concept": "plan-controlled-evolution",
      "reference": "https://docs.delta.io/latest/delta-batch.html#automatic-schema-update"
    },
    {
      "prompt": [
        "v41이 잘못된 금액을 썼다. 이후 v42와 v43은 다른 작업의 정상 append이고, 현재는 v43이다. 정상 데이터를 지키며 고치려면?",
        "v41 wrote bad amounts. v42 and v43 are good appends from another job, and the table is now at v43. How do you fix it while keeping good data?"
      ],
      "choices": [
        [
          "v40과 v41의 차이(또는 CDF)로 v41 변경분을 찾아 표적 MERGE로 되돌리고, 집계를 대조해 검증",
          "Find v41's changes via a v40-vs-v41 diff (or CDF), reverse them with a targeted MERGE, and verify by reconciling totals"
        ],
        [
          "RESTORE TO VERSION AS OF 40",
          "RESTORE TO VERSION AS OF 40"
        ],
        [
          "_delta_log에서 41번 커밋 파일을 삭제한다",
          "Delete commit file 41 from _delta_log"
        ],
        [
          "VACUUM으로 v41 파일을 지운다",
          "VACUUM away v41's files"
        ]
      ],
      "explanation": [
        "RESTORE 40은 정상 데이터인 v42와 v43까지 되돌립니다. 로그 파일을 손으로 지우면 테이블이 손상되고, VACUUM은 현재 데이터를 고치지 못합니다.",
        "RESTORE 40 also undoes the good v42–v43. Hand-deleting a log file corrupts the table, and VACUUM doesn't fix current data."
      ],
      "concept": "plan-targeted-repair",
      "reference": "https://docs.delta.io/latest/delta-utility.html#restore-a-delta-table-to-an-earlier-state"
    },
    {
      "prompt": [
        "1분마다 쓰는 스트림 때문에 작은 파일이 쌓여 BI 쿼리가 느리다. 스트림은 멈출 수 없다. 계획은?",
        "A stream writing every minute piles up small files and slows BI queries. The stream can't stop. Which plan fits?"
      ],
      "choices": [
        [
          "지난 날짜 파티션만 정기적으로 OPTIMIZE(자주 쓰는 필터 열로 Z-ORDER 검토)하고, numFiles와 쿼리 시간을 전후로 측정",
          "Schedule OPTIMIZE on past-date partitions (consider Z-ORDER by a common filter column) and measure numFiles and query time before and after"
        ],
        [
          "VACUUM RETAIN 0 HOURS로 파일을 합친다",
          "Merge files with VACUUM RETAIN 0 HOURS"
        ],
        [
          "체크포인트 간격을 크게 늘린다",
          "Greatly increase the checkpoint interval"
        ],
        [
          "스트림을 매분 overwrite 모드로 바꾼다",
          "Switch the stream to overwrite mode every minute"
        ]
      ],
      "explanation": [
        "VACUUM은 파일을 합치지 않습니다. 매분 overwrite하면 데이터가 사라집니다. 과거 파티션만 대상으로 하면 진행 중인 append와의 간섭도 줄어듭니다.",
        "VACUUM doesn't merge files, and per-minute overwrite loses data. Targeting past partitions also limits interference with live appends."
      ],
      "concept": "plan-compaction-schedule",
      "reference": "https://docs.delta.io/latest/optimizations-oss.html"
    },
    {
      "prompt": [
        "날짜로 파티션된 기존 Parquet 디렉터리를 데이터 복사 없이 Delta로 전환하고 검증해야 한다. 계획은?",
        "An existing date-partitioned Parquet directory must become Delta without copying data, then be validated. Which plan fits?"
      ],
      "choices": [
        [
          "Delta가 아닌 쓰기를 멈추고 CONVERT TO DELTA ... PARTITIONED BY (date ...)를 실행한 뒤 원본과 행 수를 대조",
          "Stop non-Delta writers, run CONVERT TO DELTA ... PARTITIONED BY (date ...), then compare row counts with the original"
        ],
        [
          "빈 _delta_log 폴더를 직접 만들어 넣는다",
          "Hand-create an empty _delta_log folder"
        ],
        [
          "전체를 읽어 새 Delta 테이블로 다시 쓴다",
          "Read everything and rewrite it as a new Delta table"
        ],
        [
          "Hive 메타스토어에 테이블로만 등록한다",
          "Only register it as a table in the Hive metastore"
        ]
      ],
      "explanation": [
        "직접 다시 쓰는 방법도 가능하지만 '복사 없이'라는 조건을 어깁니다. 빈 로그 폴더나 메타스토어 등록만으로는 파일이 커밋되지 않습니다.",
        "Rewriting works but violates 'no copy'. An empty log folder or a metastore entry commits no files."
      ],
      "concept": "plan-convert-parquet",
      "reference": "https://docs.delta.io/latest/delta-utility.html#convert-a-parquet-table-to-delta"
    },
    {
      "prompt": [
        "열 이름 변경을 위해 column mapping을 켜려 한다. 일부 소비자는 구버전 커넥터를 쓴다. 계획은?",
        "You want column mapping to allow renames, but some consumers use older connectors. Which plan fits?"
      ],
      "choices": [
        [
          "소비자의 지원 프로토콜을 조사해 먼저 업그레이드하고, 복제본에서 시험한 뒤 켜며 DESCRIBE DETAIL로 프로토콜을 확인",
          "Inventory consumers' supported protocol, upgrade them first, test on a copy, then enable and confirm the protocol in DESCRIBE DETAIL"
        ],
        [
          "먼저 켜고 문제가 생기면 다시 끈다",
          "Enable it now and turn it off if problems appear"
        ],
        [
          "소비자에게 이전 버전을 시간 여행으로 읽게 한다",
          "Tell consumers to time travel to an older version"
        ],
        [
          "매일 overwriteSchema로 열 이름을 바꿔 다시 쓴다",
          "Rename by rewriting with overwriteSchema daily"
        ]
      ],
      "explanation": [
        "프로토콜 업그레이드는 쉽게 되돌릴 수 없다고 봐야 합니다. 시간 여행으로 옛 버전을 읽어도 테이블의 현재 프로토콜 요구는 피할 수 없습니다.",
        "Assume protocol upgrades are not easily reversible. Time travel to an old version doesn't bypass the table's current protocol requirement."
      ],
      "concept": "plan-protocol-upgrade",
      "reference": "https://docs.delta.io/latest/versioning.html"
    },
    {
      "prompt": [
        "실패 후 날짜 범위 백필을 다시 실행할 수 있어야 하며, 중복도 없어야 하고 독자가 빈 파티션을 보는 순간도 없어야 한다. 계획은?",
        "A date-range backfill must be safe to rerun after failures: no duplicates, and readers must never see an empty partition. Which plan fits?"
      ],
      "choices": [
        [
          "날짜별로 replaceWhere overwrite를 한 번의 커밋으로 실행하고, 파티션별 행 수를 검증",
          "Overwrite each date with replaceWhere in a single commit, then verify per-partition row counts"
        ],
        [
          "재시도할 때마다 append한다",
          "Append on every retry"
        ],
        [
          "DELETE를 먼저 커밋하고 이어서 append를 커밋한다",
          "Commit a DELETE, then commit an append"
        ],
        [
          "모든 열을 키로 삼아 MERGE한다",
          "MERGE using every column as the key"
        ]
      ],
      "explanation": [
        "DELETE와 append를 따로 커밋하면 그 사이에 빈 파티션이 보입니다. 재시도 때마다 append하면 중복이 생기고, 전체 열 MERGE는 비용이 크며 정확한 키도 아닙니다.",
        "Separate DELETE and append commits expose an empty partition in between. Appending on retry duplicates, and an all-column MERGE is costly and not a true key."
      ],
      "concept": "plan-idempotent-backfill",
      "reference": "https://docs.delta.io/latest/delta-batch.html#selectively-overwrite-data-with-replacewhere"
    },
    {
      "prompt": [
        "amount는 음수 금지, order_id는 NULL 금지다. 상류가 가끔 잘못된 행을 보내지만, 배치의 정상 행은 잃지 않아야 한다. 계획은?",
        "amount must not be negative and order_id must not be NULL. Upstream sometimes sends bad rows, but a batch's good rows must not be lost. Which plan fits?"
      ],
      "choices": [
        [
          "NOT NULL/CHECK 제약을 최종 방어선으로 두고, 쓰기 전에 불량 행을 격리 테이블로 분리한 뒤 격리 건수를 모니터링",
          "Keep NOT NULL/CHECK constraints as a final guard, split bad rows into a quarantine table before writing, and monitor quarantine counts"
        ],
        [
          "제약만 걸고 그대로 쓴다",
          "Add constraints and write the batch as is"
        ],
        [
          "스키마 검사에 맡긴다",
          "Rely on schema enforcement"
        ],
        [
          "불량 행을 기록 없이 필터링한다",
          "Filter bad rows out without recording them"
        ]
      ],
      "explanation": [
        "제약만으로는 불량 행 하나 때문에 배치 전체가 실패합니다. 스키마 검사는 형식만 보고 값은 보지 않으며, 기록 없이 버리면 추적할 수 없습니다.",
        "Constraints alone fail the whole batch on one bad row. Schema enforcement checks types, not values, and unrecorded filtering loses traceability."
      ],
      "concept": "plan-quality-quarantine",
      "reference": "https://docs.delta.io/latest/delta-constraints.html"
    }
  ]
} satisfies AuthoredLesson;
