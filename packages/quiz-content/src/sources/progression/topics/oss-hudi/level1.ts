import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Hudi의 테이블 유형, 키, 타임라인, 쓰기 작업과 테이블 서비스가 각각 무엇을 하는지 구분한다.",
    "Distinguish what Hudi's table types, keys, timeline, write operations and table services each do."
  ],
  "example": "| Table type | Update lands in | Read cost |\n|---|---|---|\n| COPY_ON_WRITE | new base file version (Parquet) | low |\n| MERGE_ON_READ | log file in the file group | merge at read or after compaction |",
  "questions": [
    {
      "prompt": [
        "주문 테이블에 이미 있는 order_id로 변경된 주문이 들어왔다. Hudi가 이 행을 같은 레코드의 갱신으로 판단하게 하는 설정은?",
        "A changed order arrives with an order_id already in the table. Which Hudi setting makes Hudi treat it as an update to the same record?"
      ],
      "choices": [
        [
          "레코드 키 필드",
          "Record key field"
        ],
        [
          "파티션 경로 필드",
          "Partition path field"
        ],
        [
          "precombine(정렬) 필드",
          "Precombine (ordering) field"
        ],
        [
          "테이블 유형 설정",
          "Table type setting"
        ]
      ],
      "explanation": [
        "레코드 키가 레코드의 정체성을 정합니다. precombine 필드는 같은 키의 후보 중 무엇을 남길지 고를 뿐 정체성을 정하지 않습니다.",
        "The record key defines record identity. The precombine field only picks which candidate to keep among rows with the same key; it does not define identity."
      ],
      "concept": "hudi-record-key",
      "reference": "https://hudi.apache.org/docs/key_generation"
    },
    {
      "prompt": [
        "Copy-On-Write 테이블에서 레코드 한 건이 갱신되면 저장 방식은?",
        "In a Copy-On-Write table, how is an update to one record stored?"
      ],
      "choices": [
        [
          "해당 레코드가 든 기본 파일을 새 버전으로 다시 쓴다",
          "The base file holding the record is rewritten as a new version"
        ],
        [
          "파일 그룹의 로그 파일에 변경을 덧붙인다",
          "The change is appended to the file group's log file"
        ],
        [
          "기존 Parquet 파일 안의 값을 제자리에서 고친다",
          "The value is edited in place inside the existing Parquet file"
        ],
        [
          "타임라인 메타데이터에만 변경을 적는다",
          "The change is written only to timeline metadata"
        ]
      ],
      "explanation": [
        "COW는 갱신 시 새 기본 파일 버전을 씁니다. 로그 파일에 덧붙이는 방식은 Merge-On-Read이며, Parquet 파일은 제자리 수정되지 않습니다.",
        "COW writes a new base file version on update. Appending to log files is Merge-On-Read behavior, and Parquet files are never edited in place."
      ],
      "concept": "hudi-copy-on-write",
      "reference": "https://hudi.apache.org/docs/table_types"
    },
    {
      "prompt": [
        "Merge-On-Read 테이블에서 갱신은 우선 어디에 기록될까?",
        "In a Merge-On-Read table, where is an update first recorded?"
      ],
      "choices": [
        [
          "파일 그룹에 붙은 로그 파일",
          "Log files attached to the file group"
        ],
        [
          "매 커밋마다 새로 쓰는 기본 파일",
          "A new base file written on every commit"
        ],
        [
          "별도의 변경 전용 테이블",
          "A separate change-only table"
        ],
        [
          "클리너가 관리하는 보관 폴더",
          "An archive folder managed by the cleaner"
        ]
      ],
      "explanation": [
        "MOR은 갱신을 로그 파일에 쓰고 읽을 때나 컴팩션 때 기본 파일과 병합합니다. 매 커밋마다 기본 파일을 다시 쓰는 것은 COW 방식입니다.",
        "MOR writes updates to log files and merges them with base files at read time or during compaction. Rewriting the base file on every commit is COW behavior."
      ],
      "concept": "hudi-merge-on-read",
      "reference": "https://hudi.apache.org/docs/table_types"
    },
    {
      "prompt": [
        "Hudi 타임라인이 기록하는 것은?",
        "What does the Hudi timeline record?"
      ],
      "choices": [
        [
          "테이블에 수행된 작업 인스턴트와 그 상태의 순서",
          "An ordered list of action instants on the table and their states"
        ],
        [
          "레코드마다의 전체 변경 이력 사본",
          "A full copy of every record's change history"
        ],
        [
          "테이블 열 이름과 타입만 담은 스키마 목록",
          "A schema list holding only column names and types"
        ],
        [
          "현재 쓰기 작업이 잡은 잠금 목록",
          "The locks currently held by writers"
        ]
      ],
      "explanation": [
        "타임라인은 commit, deltacommit, clean, compaction 같은 인스턴트와 requested/inflight/completed 상태를 시간순으로 기록합니다. 행 단위 이력을 복사하지는 않습니다.",
        "The timeline records instants such as commit, deltacommit, clean and compaction, with their requested/inflight/completed states, in time order. It does not copy row-level history."
      ],
      "concept": "hudi-timeline",
      "reference": "https://hudi.apache.org/docs/timeline"
    },
    {
      "prompt": [
        "하위 작업이 특정 인스턴트 이후 바뀐 레코드만 받고 싶다. 쓸 쿼리 유형은?",
        "A downstream job wants only records changed after a given instant. Which query type fits?"
      ],
      "choices": [
        [
          "증분 쿼리",
          "Incremental query"
        ],
        [
          "스냅샷 쿼리",
          "Snapshot query"
        ],
        [
          "읽기 최적화 쿼리",
          "Read-optimized query"
        ],
        [
          "특정 시점 기준 타임트래블 쿼리",
          "Time-travel query as of an instant"
        ]
      ],
      "explanation": [
        "증분 쿼리는 지정 인스턴트 이후 커밋에서 바뀐 레코드만 돌려줍니다. 타임트래블은 그 시점의 테이블 전체 상태를 돌려주므로 변경분만 얻지 못합니다.",
        "An incremental query returns only records changed in commits after the given instant. Time travel returns the whole table as of that point, not just the changes."
      ],
      "concept": "hudi-incremental-query",
      "reference": "https://hudi.apache.org/docs/sql_queries"
    },
    {
      "prompt": [
        "원천에서 삭제된 주문 키 목록이 도착했다. 이 키들을 테이블에서 제거하는 쓰기 작업은?",
        "A list of order keys removed at the source arrives. Which write operation removes those keys from the table?"
      ],
      "choices": [
        [
          "delete",
          "delete"
        ],
        [
          "insert_overwrite",
          "insert_overwrite"
        ],
        [
          "같은 값으로 다시 보내는 upsert",
          "upsert with the same values resent"
        ],
        [
          "bulk_insert",
          "bulk_insert"
        ]
      ],
      "explanation": [
        "delete 작업은 주어진 키의 레코드를 제거합니다. 같은 값으로 upsert하면 레코드가 그대로 남고, insert_overwrite는 키가 아니라 파티션 단위로 교체합니다.",
        "The delete operation removes records for the given keys. Upserting the same values leaves the records in place, and insert_overwrite replaces whole partitions, not specific keys."
      ],
      "concept": "hudi-delete-operation",
      "reference": "https://hudi.apache.org/docs/write_operations"
    },
    {
      "prompt": [
        "기존 레코드가 없는 새 Hudi 테이블에 수 TB의 과거 자료를 처음 적재한다. 이 용도로 설계된 쓰기 작업은?",
        "You are loading several TB of history into a new Hudi table with no existing records. Which write operation is designed for this?"
      ],
      "choices": [
        [
          "bulk_insert",
          "bulk_insert"
        ],
        [
          "upsert",
          "upsert"
        ],
        [
          "delete_partition",
          "delete_partition"
        ],
        [
          "insert_overwrite_table",
          "insert_overwrite_table"
        ]
      ],
      "explanation": [
        "bulk_insert는 인덱스 조회 없이 대량 초기 적재를 하도록 설계됐습니다. upsert도 동작하지만 매칭할 기존 레코드가 없는데 인덱스 조회 비용을 치릅니다.",
        "bulk_insert is designed for large initial loads and skips the index lookup. upsert also works, but it pays for index lookups when there are no existing records to match."
      ],
      "concept": "hudi-bulk-insert",
      "reference": "https://hudi.apache.org/docs/write_operations"
    },
    {
      "prompt": [
        "Merge-On-Read 테이블에서 로그 파일을 기본 파일과 합쳐 새 기본 파일을 만드는 테이블 서비스는?",
        "In a Merge-On-Read table, which table service merges log files with the base file into a new base file?"
      ],
      "choices": [
        [
          "컴팩션",
          "Compaction"
        ],
        [
          "클리닝",
          "Cleaning"
        ],
        [
          "클러스터링",
          "Clustering"
        ],
        [
          "아카이빙",
          "Archival"
        ]
      ],
      "explanation": [
        "컴팩션은 파일 그룹의 로그를 기본 파일과 병합합니다. 클러스터링은 정렬과 파일 크기 같은 데이터 배치를 바꾸고, 클리닝은 오래된 파일 슬라이스를 지웁니다.",
        "Compaction merges a file group's logs into its base file. Clustering changes data layout such as sorting and file sizes, and cleaning removes old file slices."
      ],
      "concept": "hudi-compaction",
      "reference": "https://hudi.apache.org/docs/compaction"
    },
    {
      "prompt": [
        "보존 정책상 더 필요 없는 오래된 파일 슬라이스를 저장소에서 지우는 서비스는?",
        "Which service deletes old file slices that the retention policy no longer needs?"
      ],
      "choices": [
        [
          "클리닝",
          "Cleaning"
        ],
        [
          "아카이빙",
          "Archival"
        ],
        [
          "롤백",
          "Rollback"
        ],
        [
          "컴팩션",
          "Compaction"
        ]
      ],
      "explanation": [
        "클리닝이 오래된 데이터 파일 버전을 제거합니다. 아카이빙은 데이터 파일이 아니라 오래된 타임라인 인스턴트를 옮깁니다.",
        "Cleaning removes old data file versions. Archival moves old timeline instants, not data files."
      ],
      "concept": "hudi-cleaning",
      "reference": "https://hudi.apache.org/docs/cleaning"
    },
    {
      "prompt": [
        "레코드의 _hoodie_commit_time 메타 열이 나타내는 것은?",
        "What does a record's _hoodie_commit_time metadata column show?"
      ],
      "choices": [
        [
          "이 레코드 버전을 쓴 커밋의 인스턴트 시간",
          "The instant time of the commit that wrote this record version"
        ],
        [
          "원천 시스템에서 이벤트가 생긴 시각",
          "When the event occurred in the source system"
        ],
        [
          "테이블이 처음 만들어진 시각",
          "When the table was first created"
        ],
        [
          "파일 목록이 마지막으로 조회된 시각",
          "When the file listing was last read"
        ]
      ],
      "explanation": [
        "이 값은 레코드를 쓴 Hudi 커밋 인스턴트입니다. 원천 이벤트 시각과 다를 수 있으므로 이벤트 시간 열과 혼동하면 안 됩니다.",
        "It is the Hudi commit instant that wrote the record. It can differ from the source event time, so it should not be confused with an event-time column."
      ],
      "concept": "hudi-metadata-fields",
      "reference": "https://hudi.apache.org/docs/overview"
    }
  ]
} satisfies AuthoredLesson;
