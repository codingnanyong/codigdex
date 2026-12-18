import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 예시와 설정으로 Hudi 쓰기·읽기 결과를 실제로 예측한다.",
    "Predict actual Hudi write and read outcomes from small examples and configurations."
  ],
  "example": "recordkey.field = id\nprecombine.field = ts\nbatch: (id=7, ts=10, PAID), (id=7, ts=12, SHIPPED)\ncommits: 100, 200, 300  (simplified instant times)",
  "questions": [
    {
      "prompt": [
        "레코드 키 id, precombine 필드 ts로 upsert한다. 한 배치에 (id=7, ts=10, PAID)와 (id=7, ts=12, SHIPPED)가 있고 테이블에 id=7은 없다. 결과는?",
        "Upsert with record key id and precombine field ts. One batch holds (id=7, ts=10, PAID) and (id=7, ts=12, SHIPPED); the table has no id=7. Result?"
      ],
      "choices": [
        [
          "id=7 한 행, 상태 SHIPPED",
          "One id=7 row with status SHIPPED"
        ],
        [
          "id=7 두 행이 모두 저장됨",
          "Two id=7 rows are both stored"
        ],
        [
          "id=7 한 행, 상태 PAID",
          "One id=7 row with status PAID"
        ],
        [
          "키 중복으로 쓰기가 실패함",
          "The write fails because of the duplicate key"
        ]
      ],
      "explanation": [
        "upsert는 기본적으로 배치 안의 같은 키를 precombine 값으로 합쳐 큰 ts를 남깁니다. 두 행이 모두 남는 것은 중복 제거 없이 쓸 때의 위험입니다.",
        "By default, upsert combines rows with the same key within a batch and keeps the larger ts. Both rows surviving is the risk of writing without deduplication."
      ],
      "concept": "hudi-precombine-dedup",
      "reference": "https://hudi.apache.org/docs/write_operations"
    },
    {
      "prompt": [
        "id=5가 dt=2026-01-01 파티션에 있다. 같은 키에 dt=2026-01-02가 들어와 upsert된다. 인덱스는 파티션 범위(비전역)다. 결과는?",
        "id=5 lives in partition dt=2026-01-01. An upsert arrives with the same key but dt=2026-01-02, using a partition-scoped (non-global) index. Result?"
      ],
      "choices": [
        [
          "두 파티션에 id=5가 하나씩 있게 된다",
          "id=5 ends up in both partitions"
        ],
        [
          "레코드가 새 파티션으로 옮겨진다",
          "The record moves to the new partition"
        ],
        [
          "옛 파티션의 레코드만 갱신된다",
          "Only the record in the old partition is updated"
        ],
        [
          "파티션 불일치로 쓰기가 거부된다",
          "The write is rejected for a partition mismatch"
        ]
      ],
      "explanation": [
        "비전역 인덱스는 파티션 안에서만 키 유일성을 보장하므로, 새 파티션에는 신규 삽입이 됩니다. 레코드 이동은 파티션 경로 갱신이 켜진 전역 인덱스에서만 일어납니다.",
        "A non-global index only enforces key uniqueness within a partition, so the new partition gets a fresh insert. Moving the record requires a global index with partition-path update enabled."
      ],
      "concept": "hudi-non-global-index",
      "reference": "https://hudi.apache.org/docs/indexes"
    },
    {
      "prompt": [
        "완료된 커밋이 100, 200, 300이다. 시작 인스턴트 100, 종료 인스턴트 없이 증분 쿼리를 한다. 반환되는 변경은?",
        "Completed commits are 100, 200 and 300. You run an incremental query with begin instant 100 and no end instant. Which changes are returned?"
      ],
      "choices": [
        [
          "커밋 200과 300의 변경",
          "Changes from commits 200 and 300"
        ],
        [
          "커밋 100, 200, 300의 변경",
          "Changes from commits 100, 200 and 300"
        ],
        [
          "커밋 300의 변경만",
          "Only changes from commit 300"
        ],
        [
          "300 시점의 테이블 전체",
          "The whole table as of 300"
        ]
      ],
      "explanation": [
        "시작 인스턴트는 배타적이라 그 이후 커밋만 포함됩니다. 100까지 포함하면 이미 처리한 변경을 다시 읽게 됩니다.",
        "The begin instant is exclusive, so only later commits are included. Including 100 would re-read changes already processed."
      ],
      "concept": "hudi-incremental-begin-exclusive",
      "reference": "https://hudi.apache.org/docs/sql_queries"
    },
    {
      "prompt": [
        "COW 테이블의 한 파일 그룹 기본 파일에 1,000건이 있다. 그중 1건만 upsert로 바뀐다. 무엇이 쓰일까?",
        "A COW file group's base file holds 1,000 records. An upsert changes just 1 of them. What gets written?"
      ],
      "choices": [
        [
          "1,000건이 모두 든 새 기본 파일 버전",
          "A new base file version containing all 1,000 records"
        ],
        [
          "바뀐 1건만 담은 로그 파일",
          "A log file holding only the changed record"
        ],
        [
          "아무것도 쓰지 않고 다음 컴팩션을 기다림",
          "Nothing until the next compaction"
        ],
        [
          "기존 파일을 즉시 지우고 1건짜리 파일 생성",
          "The old file is deleted at once and a 1-record file is created"
        ]
      ],
      "explanation": [
        "COW는 파일 그룹 단위로 기본 파일을 다시 써서 1건 변경에도 전체를 씁니다. 이전 버전은 바로 지우지 않고 클리닝이 정리합니다.",
        "COW rewrites the base file per file group, so even a 1-record change writes all records. The previous version is not deleted at once; cleaning removes it later."
      ],
      "concept": "hudi-cow-write-amplification",
      "reference": "https://hudi.apache.org/docs/table_types"
    },
    {
      "prompt": [
        "MOR 테이블에서 가격이 10→12로 upsert됐고 아직 컴팩션 전이다. 스냅샷 쿼리와 읽기 최적화 쿼리 값은?",
        "In a MOR table, price was upserted 10→12 and no compaction has run yet. What do the snapshot and read-optimized queries show?"
      ],
      "choices": [
        [
          "스냅샷 12, 읽기 최적화 10",
          "Snapshot 12, read-optimized 10"
        ],
        [
          "둘 다 12",
          "Both show 12"
        ],
        [
          "스냅샷 10, 읽기 최적화 12",
          "Snapshot 10, read-optimized 12"
        ],
        [
          "둘 다 10",
          "Both show 10"
        ]
      ],
      "explanation": [
        "스냅샷 쿼리는 기본 파일과 로그를 병합하고, 읽기 최적화 쿼리는 기본 파일만 읽습니다. 그래서 컴팩션 전에는 읽기 최적화 결과가 이전 값입니다.",
        "A snapshot query merges base and log files, while a read-optimized query reads base files only. Before compaction, the read-optimized result shows the old value."
      ],
      "concept": "hudi-read-optimized-query",
      "reference": "https://hudi.apache.org/docs/table_types"
    },
    {
      "prompt": [
        "클리너 정책이 KEEP_LATEST_FILE_VERSIONS이고 보존 버전이 2다. 한 파일 그룹에 v1~v4가 있다. 클리닝 후 남는 버전은?",
        "The cleaner policy is KEEP_LATEST_FILE_VERSIONS with 2 versions retained. A file group has versions v1 to v4. Which remain after cleaning?"
      ],
      "choices": [
        [
          "v3, v4",
          "v3 and v4"
        ],
        [
          "v1, v2",
          "v1 and v2"
        ],
        [
          "v4만",
          "Only v4"
        ],
        [
          "v1~v4 모두",
          "All of v1 to v4"
        ]
      ],
      "explanation": [
        "이 정책은 파일 그룹마다 최신 N개 버전을 남깁니다. 오래된 버전이 남는다고 생각하면 보존 방향을 반대로 이해한 것입니다.",
        "This policy keeps the latest N versions per file group. Expecting the oldest versions to remain reverses the retention direction."
      ],
      "concept": "hudi-cleaner-file-versions",
      "reference": "https://hudi.apache.org/docs/cleaning"
    },
    {
      "prompt": [
        "테이블에 키 9가 있다. 키 9가 든 배치를 upsert가 아닌 insert 작업으로 쓴다. 대비해야 할 결과는?",
        "The table holds key 9. A batch containing key 9 is written with the insert operation instead of upsert. Which outcome must you be ready for?"
      ],
      "choices": [
        [
          "키 9가 두 건 존재할 수 있다",
          "Two records for key 9 may exist"
        ],
        [
          "키 9가 반드시 갱신된다",
          "Key 9 is guaranteed to be updated"
        ],
        [
          "키 중복으로 쓰기가 거부된다",
          "The write is rejected as a duplicate key"
        ],
        [
          "기존 키 9가 삭제된다",
          "The existing key 9 is deleted"
        ]
      ],
      "explanation": [
        "insert는 인덱스 조회를 건너뛰어 기존 레코드와 맞춰 보지 않으므로 중복이 생길 수 있습니다. 갱신을 보장하려면 upsert를 써야 합니다.",
        "insert skips the index lookup, so it does not match against existing records and duplicates can appear. Use upsert when updates must be guaranteed."
      ],
      "concept": "hudi-insert-vs-upsert",
      "reference": "https://hudi.apache.org/docs/write_operations"
    },
    {
      "prompt": [
        "커밋 100에서 가격 10, 200에서 12, 300에서 15가 됐다. 인스턴트 250 기준 타임트래블 쿼리의 가격은?",
        "Price became 10 at commit 100, 12 at commit 200 and 15 at commit 300. What price does a time-travel query as of instant 250 return?"
      ],
      "choices": [
        [
          "12",
          "12"
        ],
        [
          "15",
          "15"
        ],
        [
          "10",
          "10"
        ],
        [
          "250이 커밋이 아니라 오류",
          "An error, since 250 is not a commit"
        ]
      ],
      "explanation": [
        "타임트래블은 지정 시점 이하의 가장 최근 완료 커밋 상태를 돌려줍니다. 정확히 일치하는 커밋이 없어도 오류가 나지 않습니다.",
        "Time travel returns the state at the latest completed commit at or before the given instant. A matching commit is not required, so there is no error."
      ],
      "concept": "hudi-time-travel",
      "reference": "https://hudi.apache.org/docs/sql_queries"
    },
    {
      "prompt": [
        "upsert 배치에서 키 3인 레코드의 _hoodie_is_deleted 값이 true다. 커밋 후 스냅샷 쿼리 결과는?",
        "In an upsert batch, the record for key 3 has _hoodie_is_deleted = true. What does a snapshot query show after the commit?"
      ],
      "choices": [
        [
          "키 3이 결과에서 사라진다",
          "Key 3 no longer appears"
        ],
        [
          "키 3이 플래그 true인 채로 보인다",
          "Key 3 appears with the flag set to true"
        ],
        [
          "키 3의 키 외 열만 null이 된다",
          "Only key 3's non-key columns become null"
        ],
        [
          "플래그가 무시되고 일반 갱신이 된다",
          "The flag is ignored and it is a normal update"
        ]
      ],
      "explanation": [
        "_hoodie_is_deleted가 true인 레코드는 하드 삭제로 처리됩니다. 키 외 열만 null로 두는 것은 소프트 삭제라는 다른 방식입니다.",
        "A record with _hoodie_is_deleted set to true is handled as a hard delete. Nulling only the non-key columns is a different approach, a soft delete."
      ],
      "concept": "hudi-is-deleted-flag",
      "reference": "https://hudi.apache.org/docs/write_operations"
    },
    {
      "prompt": [
        "MOR 테이블에 인라인 컴팩션이 켜져 있고, 델타 커밋 수 기준 3이다. 마지막 컴팩션 후 델타 커밋이 2번 있었다. 다음 쓰기 후에는?",
        "A MOR table has inline compaction on, triggered after 3 delta commits. There have been 2 delta commits since the last compaction. What happens after the next write?"
      ],
      "choices": [
        [
          "그 쓰기 뒤에 컴팩션이 실행된다",
          "Compaction runs after that write"
        ],
        [
          "델타 커밋 3번을 더 기다린다",
          "It waits for 3 more delta commits"
        ],
        [
          "매 쓰기마다 이미 컴팩션되고 있었다",
          "Compaction was already running on every write"
        ],
        [
          "수동 명령 없이는 실행되지 않는다",
          "It never runs without a manual command"
        ]
      ],
      "explanation": [
        "다음 쓰기로 마지막 컴팩션 이후 델타 커밋이 3번이 되어 기준을 채웁니다. 카운트는 0부터 다시 세는 것이 아니라 마지막 컴팩션 이후부터 누적됩니다.",
        "The next write brings delta commits since the last compaction to 3, meeting the threshold. The count accumulates from the last compaction rather than restarting."
      ],
      "concept": "hudi-inline-compaction-trigger",
      "reference": "https://hudi.apache.org/docs/compaction"
    }
  ]
} satisfies AuthoredLesson;
