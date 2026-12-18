import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "여러 제약을 함께 저울질해 실행 가능한 Iceberg 운영 계획과 검증 방법을 고른다.",
    "Weigh several constraints together to choose an actionable Iceberg operating plan and how to verify it."
  ],
  "example": "needs: month-end audit 1y | debug 7d | tight storage\nrefs: SELECT name, type, snapshot_id, max_reference_age_in_ms FROM db.t.refs",
  "questions": [
    {
      "prompt": [
        "감사는 월말 상태를 1년 보관해야 하고, 디버깅은 7일 이력이 필요하며, 저장 예산이 빠듯하다. 가장 알맞은 계획은?",
        "Audit needs month-end states kept for 1 year, debugging needs 7 days of history, and storage is tight. Best plan?"
      ],
      "choices": [
        [
          "월말 스냅샷에 365일 보존 태그를 달고 나머지는 7일 지나면 만료한 뒤, refs와 태그 시간 여행으로 검증한다",
          "Tag month-end snapshots with 365-day retention, expire the rest after 7 days, then verify via refs and time travel to tags"
        ],
        [
          "모든 스냅샷을 1년 보관한다",
          "Keep every snapshot for a year"
        ],
        [
          "태그 없이 7일 지나면 모두 만료한다",
          "Expire everything after 7 days with no tags"
        ],
        [
          "매일 테이블 전체를 새 테이블로 복사한다",
          "Copy the whole table to a new table daily"
        ]
      ],
      "explanation": [
        "태그는 필요한 시점만 남기고 만료는 나머지를 정리하므로 두 요구를 함께 충족합니다. 전부 보관하면 저장 예산을, 태그 없이 만료하면 감사 요구를 어깁니다.",
        "Tags keep only the needed points while expiration cleans up the rest, satisfying both needs. Keeping everything breaks the budget, and expiring without tags breaks the audit."
      ],
      "concept": "plan-retention-with-tags",
      "reference": "https://iceberg.apache.org/docs/latest/branching/"
    },
    {
      "prompt": [
        "야간 배치가 품질 검사를 통과하기 전에는 대시보드가 새 데이터를 보면 안 된다. 실패하면 게시하지 않는다. 계획은?",
        "Dashboards must not see a nightly batch until quality checks pass; on failure nothing is published. Plan?"
      ],
      "choices": [
        [
          "WAP로 audit 브랜치에 쓰고 브랜치에서 검사한 뒤 통과하면 main을 fast-forward하고 main 스냅샷 ID로 검증한다",
          "Write to an audit branch via WAP, check on the branch, fast-forward main on success, verify main's snapshot ID"
        ],
        [
          "main에 바로 쓰고 실패하면 롤백한다",
          "Write to main, roll back on failure"
        ],
        [
          "검사 없이 main에 쓰고 다음 날 확인한다",
          "Write to main without checks, review the next day"
        ],
        [
          "검사 실패 시 orphan 파일 정리를 실행한다",
          "Run orphan cleanup when checks fail"
        ]
      ],
      "explanation": [
        "브랜치는 게시 전까지 main 독자에게 보이지 않습니다. main에 바로 쓰고 롤백하면 롤백 전까지 잘못된 데이터가 노출됩니다.",
        "A branch stays invisible to main readers until published. Writing to main and rolling back exposes bad data until the rollback."
      ],
      "concept": "plan-write-audit-publish",
      "reference": "https://iceberg.apache.org/docs/latest/branching/"
    },
    {
      "prompt": [
        "CDC 업서트를 1분마다 merge-on-read로 쓴다. 쓰기 지연은 충분하지만 삭제 파일이 쌓여 읽기가 점점 느려진다. 계획은?",
        "CDC upserts are written every minute with merge-on-read. Write latency is fine, but delete files accumulate and reads keep slowing. Plan?"
      ],
      "choices": [
        [
          "MOR을 유지하고 압축(삭제 파일 반영)과 스냅샷 만료를 주기 실행하며, 삭제 파일 수와 쿼리 시간으로 검증한다",
          "Keep MOR, schedule compaction that applies deletes plus snapshot expiration, verify delete-file counts and query time"
        ],
        [
          "copy-on-write로 바꿔 매 분 데이터 파일을 다시 쓴다",
          "Switch to copy-on-write and rewrite data files every minute"
        ],
        [
          "압축을 멈춰 쓰기 경합을 없앤다",
          "Stop compaction to avoid write contention"
        ],
        [
          "매 분 모든 스냅샷을 만료한다",
          "Expire all snapshots every minute"
        ]
      ],
      "explanation": [
        "MOR은 쓰기 비용을 읽기 쪽으로 미루므로 주기적 압축으로 그 부담을 갚아야 합니다. 매 분 COW로 다시 쓰면 쓰기 지연 요구를 깨뜨립니다.",
        "MOR defers cost from writes to reads, so periodic compaction has to pay that cost back. Rewriting every minute with COW would break the write-latency requirement."
      ],
      "concept": "plan-mor-maintenance",
      "reference": "https://iceberg.apache.org/docs/latest/maintenance/"
    },
    {
      "prompt": [
        "identity(customer_id) 파티션으로 수백만 개의 작은 파티션이 생겼다. 쿼리는 주로 날짜, 가끔 고객으로 거른다. 중단 없이 개선하려면?",
        "identity(customer_id) has produced millions of tiny partitions. Queries filter mostly by date, sometimes by customer. How to improve without downtime?"
      ],
      "choices": [
        [
          "스펙을 days(event_ts)+bucket(N, customer_id)로 진화시키고 필요한 최근 구간만 재작성한 뒤 partitions 테이블과 스캔량으로 검증한다",
          "Evolve the spec to days(event_ts)+bucket(N, customer_id), rewrite only needed recent data, verify via the partitions table and scan volume"
        ],
        [
          "서비스를 멈추고 새 테이블로 전부 복사한다",
          "Stop service and copy everything to a new table"
        ],
        [
          "identity를 유지하고 압축만 늘린다",
          "Keep identity and only compact more"
        ],
        [
          "파티셔닝을 완전히 없앤다",
          "Remove partitioning entirely"
        ]
      ],
      "explanation": [
        "파티션 진화는 메타데이터 변경이라 중단 없이 새 쓰기에 적용됩니다. 압축만으로는 파티션 수 자체가 줄지 않고, 파티셔닝을 없애면 날짜 가지치기를 잃습니다.",
        "Partition evolution is a metadata change, so it applies to new writes without downtime. Compaction alone can't reduce the partition count, and dropping partitioning loses date pruning."
      ],
      "concept": "plan-partition-redesign",
      "reference": "https://iceberg.apache.org/docs/latest/evolution/"
    },
    {
      "prompt": [
        "열 cust를 customer_id로 바꾸려 한다. 데이터는 안전하지만 대시보드 SQL 20개가 옛 이름을 쓴다. 계획은?",
        "You want to rename cust to customer_id. The data is safe, but 20 dashboard queries use the old name. Plan?"
      ],
      "choices": [
        [
          "소비 쿼리를 파악해 같은 배포 창에서 이름 변경과 쿼리 수정을 함께 하고 샘플 조회로 검증한다",
          "Inventory consumers, apply the rename and query updates in one release window, verify with sample queries"
        ],
        [
          "모든 데이터 파일을 새 이름으로 다시 쓴다",
          "Rewrite all data files with the new name"
        ],
        [
          "열을 DROP하고 새 이름으로 ADD한다",
          "DROP the column and ADD it under the new name"
        ],
        [
          "이름 변경은 위험하니 절대 하지 않는다",
          "Never rename, since renames are dangerous"
        ]
      ],
      "explanation": [
        "Iceberg 이름 변경은 필드 ID 덕분에 데이터를 지키지만, 이름으로 열을 참조하는 쿼리는 깨질 수 있습니다. DROP 후 ADD하면 새 필드 ID가 되어 기존 값을 잃습니다.",
        "Field IDs keep data safe through a rename, but queries that reference the name can break. DROP then ADD creates a new field ID and loses existing values."
      ],
      "concept": "plan-rename-consumers",
      "reference": "https://iceberg.apache.org/docs/latest/evolution/"
    },
    {
      "prompt": [
        "최근 파티션에 스트리밍 삭제가 계속 커밋되어 압축 커밋이 자주 충돌로 실패한다. 둘 다 유지해야 한다. 계획은?",
        "Streaming deletes keep committing to recent partitions, so compaction commits often fail with conflicts. Both must keep running. Plan?"
      ],
      "choices": [
        [
          "partial-progress를 켜고 쓰기가 끝난 오래된 파티션을 대상으로 압축하며 커밋 성공률로 검증한다",
          "Enable partial progress and compact older, inactive partitions; verify the commit success rate"
        ],
        [
          "스트리밍을 영구 중단한다",
          "Stop streaming permanently"
        ],
        [
          "재시도를 1,000회로 늘리기만 한다",
          "Only raise retries to 1,000"
        ],
        [
          "remove_orphan_files를 더 자주 돌린다",
          "Run remove_orphan_files more often"
        ]
      ],
      "explanation": [
        "부분 진행은 압축을 작은 그룹으로 나눠 커밋하고, 쓰기가 없는 파티션을 고르면 충돌 자체가 줄어듭니다. 재시도만 늘리면 계속 겹치는 파일에서 계속 실패합니다.",
        "Partial progress commits compaction in smaller groups, and targeting inactive partitions avoids the conflicts. Only raising retries keeps failing on the same overlapping files."
      ],
      "concept": "plan-compaction-concurrency",
      "reference": "https://iceberg.apache.org/docs/latest/spark-procedures/"
    },
    {
      "prompt": [
        "객체 저장소에서 Spark와 Flink가 쓰고 다른 엔진들이 읽는다. 모두 최신 커밋을 보고 커밋이 원자적이어야 한다. 계획은?",
        "On object storage, Spark and Flink write and other engines read. All must see the latest commit, and commits must be atomic. Plan?"
      ],
      "choices": [
        [
          "원자적 커밋을 지원하는 공유 카탈로그 하나를 모든 엔진에 설정하고 엔진별 현재 snapshot_id 일치로 검증한다",
          "Configure one shared catalog with atomic commits in every engine; verify each engine sees the same current snapshot_id"
        ],
        [
          "객체 저장소 위 Hadoop 카탈로그를 쓴다",
          "Use a Hadoop catalog on the object storage"
        ],
        [
          "엔진마다 다른 카탈로그가 같은 경로를 가리키게 한다",
          "Point a separate catalog per engine at the same path"
        ],
        [
          "메타데이터 파일을 카탈로그 사이에 주기적으로 복사한다",
          "Periodically copy metadata files between catalogs"
        ]
      ],
      "explanation": [
        "현재 상태의 기준은 카탈로그 포인터 하나여야 합니다. 카탈로그를 여러 개 두면 포인터가 갈라지고, Hadoop 카탈로그는 원자적 rename이 없는 저장소에서 안전하지 않습니다.",
        "Current state must come from a single catalog pointer. Multiple catalogs split that pointer, and a Hadoop catalog is unsafe on storage without atomic rename."
      ],
      "concept": "plan-shared-catalog",
      "reference": "https://iceberg.apache.org/docs/latest/reliability/"
    },
    {
      "prompt": [
        "스냅샷 310이 잘못된 행을 넣었고, 이후 정상 append 311·312가 커밋됐다. 311·312를 잃지 않고 복구하려면?",
        "Snapshot 310 added bad rows, then good appends 311 and 312 committed. How do you recover without losing 311 and 312?"
      ],
      "choices": [
        [
          "entries/files 메타데이터로 310이 추가한 파일·행을 찾아 새 커밋에서 제거하고 311·312 행 수를 확인한다",
          "Use entries/files metadata to find what 310 added, remove it in a new commit, and verify 311/312 row counts"
        ],
        [
          "309로 롤백한다",
          "Roll back to 309"
        ],
        [
          "310을 만료한다",
          "Expire snapshot 310"
        ],
        [
          "set_current_snapshot(312)를 실행한다",
          "Run set_current_snapshot(312)"
        ]
      ],
      "explanation": [
        "309로 롤백하면 311·312가 현재 상태에서 빠집니다. 만료는 이력만 지울 뿐 현재 데이터에서 310의 행을 없애지 않고, 312는 이미 현재 스냅샷입니다.",
        "Rolling back to 309 drops 311 and 312 from current state. Expiring removes history only, not 310's rows from current data, and 312 is already current."
      ],
      "concept": "plan-targeted-repair",
      "reference": "https://iceberg.apache.org/docs/latest/spark-queries/"
    },
    {
      "prompt": [
        "커밋이 잦아 테이블 폴더에 오래된 metadata.json이 수천 개 쌓였다. 안전하게 줄이고 확인하려면?",
        "Frequent commits have piled up thousands of old metadata.json files in the table folder. How do you reduce them safely and confirm it?"
      ],
      "choices": [
        [
          "write.metadata.delete-after-commit.enabled와 previous-versions-max를 설정하고 스냅샷 만료를 병행한 뒤 metadata_log_entries 수로 확인한다",
          "Set write.metadata.delete-after-commit.enabled and previous-versions-max, also expire snapshots, confirm via metadata_log_entries"
        ],
        [
          "저장소에서 오래된 metadata.json을 직접 삭제한다",
          "Delete old metadata.json files directly from storage"
        ],
        [
          "rewrite_data_files를 실행한다",
          "Run rewrite_data_files"
        ],
        [
          "파일 형식을 ORC로 바꾼다",
          "Switch the file format to ORC"
        ]
      ],
      "explanation": [
        "테이블 속성을 쓰면 Iceberg가 커밋할 때 보존 개수를 넘는 옛 메타데이터를 추적하며 지웁니다. 수동 삭제는 아직 참조되는 파일까지 지워 테이블을 깨뜨릴 수 있습니다.",
        "With the table properties set, Iceberg deletes old metadata beyond the retained count as it commits, while tracking it. Manual deletion can remove files still referenced and break the table."
      ],
      "concept": "plan-metadata-file-cleanup",
      "reference": "https://iceberg.apache.org/docs/latest/maintenance/"
    },
    {
      "prompt": [
        "200TB Hive 테이블을 Iceberg로 옮긴다. 데이터 복사 없이, 전환 전에 독자 호환성을 검증해야 한다. 계획은?",
        "A 200 TB Hive table is moving to Iceberg. Data must not be copied, and reader compatibility must be validated before switching. Plan?"
      ],
      "choices": [
        [
          "snapshot 프로시저로 원본 파일을 참조하는 시험 테이블을 만들어 검증한 뒤 점검 창에서 migrate를 실행한다",
          "Create a test table with the snapshot procedure referencing source files, validate, then run migrate in a maintenance window"
        ],
        [
          "검증 없이 바로 migrate한다",
          "Run migrate immediately without validation"
        ],
        [
          "CTAS로 모든 데이터를 새 Iceberg 테이블에 복사한다",
          "Copy all data into a new Iceberg table with CTAS"
        ],
        [
          "Hive 폴더에 metadata.json을 직접 작성한다",
          "Hand-write metadata.json into the Hive folder"
        ]
      ],
      "explanation": [
        "snapshot 프로시저는 원본을 바꾸지 않고 시험 테이블을 만들어 검증 요구를 채우고, migrate는 파일을 복사하지 않습니다. CTAS는 복사 금지 제약을 어깁니다.",
        "The snapshot procedure builds a test table without touching the source, meeting the validation need, and migrate copies no files. CTAS breaks the no-copy constraint."
      ],
      "concept": "plan-hive-migration",
      "reference": "https://iceberg.apache.org/docs/latest/spark-procedures/"
    }
  ]
} satisfies AuthoredLesson;
