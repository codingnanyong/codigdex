import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Iceberg의 역할, 메타데이터 계층, 스냅샷과 기본 기능을 구체적으로 구분한다.",
    "Distinguish Iceberg's role, metadata layers, snapshots and core features concretely."
  ],
  "example": "catalog → v12.metadata.json → snap-88.avro (manifest list) → m1.avro, m2.avro (manifests) → data/*.parquet",
  "questions": [
    {
      "prompt": [
        "Spark 작업과 다른 SQL 엔진이 같은 Iceberg 테이블을 읽고 쓴다. 이 구성에서 Iceberg 자체가 제공하는 것은?",
        "Spark jobs and another SQL engine read and write the same Iceberg table. What does Iceberg itself provide in this setup?"
      ],
      "choices": [
        [
          "파일·스키마·스냅샷을 정의해 모든 엔진이 따르는 테이블 형식 명세",
          "A table format spec defining files, schema and snapshots that every engine follows"
        ],
        [
          "SQL을 직접 실행하는 질의 엔진",
          "A query engine that executes the SQL itself"
        ],
        [
          "객체 저장소를 대체하는 별도 저장 서비스",
          "A separate storage service that replaces object storage"
        ],
        [
          "행 변경을 엔진에 전달하는 메시지 큐",
          "A message queue that delivers row changes to engines"
        ]
      ],
      "explanation": [
        "Iceberg는 테이블의 메타데이터와 파일 배치를 정하는 형식입니다. 질의 실행은 엔진이 맡고, 파일은 기존 저장소에 그대로 있으므로 Iceberg를 엔진이나 저장 서비스로 보면 틀립니다.",
        "Iceberg defines table metadata and file layout. Engines execute queries and files stay in existing storage, so treating Iceberg as an engine or storage service is wrong."
      ],
      "concept": "iceberg-table-format-role",
      "reference": "https://iceberg.apache.org/spec/"
    },
    {
      "prompt": [
        "엔진이 Iceberg 테이블을 열 때, 어떤 메타데이터 파일이 현재 상태인지 어디서 알아낼까?",
        "When an engine opens an Iceberg table, where does it learn which metadata file is current?"
      ],
      "choices": [
        [
          "현재 메타데이터 파일 위치를 저장하는 카탈로그",
          "The catalog, which stores the location of the current metadata file"
        ],
        [
          "데이터 폴더에서 수정 시각이 가장 최근인 파일",
          "The data file with the newest modification time"
        ],
        [
          "이름순으로 첫 번째인 매니페스트 파일",
          "The alphabetically first manifest file"
        ],
        [
          "각 데이터 파일의 Parquet 푸터",
          "Each data file's Parquet footer"
        ]
      ],
      "explanation": [
        "커밋은 카탈로그의 현재 메타데이터 포인터를 원자적으로 바꾸는 일입니다. 폴더를 나열하거나 수정 시각을 보면 커밋되지 않은 파일까지 섞일 수 있습니다.",
        "A commit atomically swaps the catalog's current-metadata pointer. Listing directories or using timestamps can pick up uncommitted files."
      ],
      "concept": "catalog-current-pointer",
      "reference": "https://iceberg.apache.org/spec/"
    },
    {
      "prompt": [
        "Iceberg 테이블에 INSERT가 데이터 파일 3개를 추가했다. 테이블 상태는 어떻게 바뀔까?",
        "An INSERT adds 3 data files to an Iceberg table. How does the table state change?"
      ],
      "choices": [
        [
          "이전 파일과 새 파일 3개를 포함하는 새 스냅샷이 커밋된다",
          "A new snapshot is committed that includes the previous files plus the 3 new ones"
        ],
        [
          "기존 스냅샷이 제자리에서 수정되어 파일이 추가된다",
          "The existing snapshot is edited in place to add the files"
        ],
        [
          "모든 기존 파일이 하나의 파일로 다시 쓰인다",
          "All existing files are rewritten into one file"
        ],
        [
          "파티션마다 수동 새로고침을 해야 파일이 보인다",
          "Files appear only after a manual refresh of every partition"
        ]
      ],
      "explanation": [
        "스냅샷은 불변이며 커밋마다 새 스냅샷이 생깁니다. 기존 스냅샷을 수정하면 시간 여행과 격리가 성립하지 않습니다.",
        "Snapshots are immutable, and every commit creates a new one. Editing an old snapshot in place would break time travel and isolation."
      ],
      "concept": "snapshot-per-commit",
      "reference": "https://iceberg.apache.org/spec/"
    },
    {
      "prompt": [
        "스냅샷 항목이 snap-88.avro를 가리킨다. 이 파일(manifest list)에는 무엇이 들어 있을까?",
        "A snapshot entry points to snap-88.avro. What does that file, the manifest list, contain?"
      ],
      "choices": [
        [
          "그 스냅샷의 매니페스트 파일 목록과 파티션 요약",
          "The snapshot's manifest files, with partition summaries"
        ],
        [
          "테이블의 모든 행 값",
          "Every row value in the table"
        ],
        [
          "과거 스키마 목록만",
          "Only the list of past schemas"
        ],
        [
          "실행 대기 중인 DELETE 명령",
          "DELETE commands waiting to run"
        ]
      ],
      "explanation": [
        "manifest list는 매니페스트를 나열하고, 매니페스트가 다시 데이터 파일을 나열합니다. 행 값은 데이터 파일에 있고 스키마 목록은 메타데이터 파일에 있습니다.",
        "The manifest list names the manifests, and manifests name the data files. Row values live in data files, and schemas live in the metadata file."
      ],
      "concept": "manifest-list-layer",
      "reference": "https://iceberg.apache.org/spec/"
    },
    {
      "prompt": [
        "테이블 파티션이 days(event_ts)이다. 사용자가 WHERE event_ts >= '2024-05-01'로 조회한다. 파티션 가지치기를 받으려면 무엇을 추가해야 할까?",
        "A table is partitioned by days(event_ts). A user queries WHERE event_ts >= '2024-05-01'. What must they add to get partition pruning?"
      ],
      "choices": [
        [
          "아무것도 없다. Iceberg가 event_ts 조건에서 일 파티션을 도출한다",
          "Nothing; Iceberg derives the day partition from the event_ts filter"
        ],
        [
          "별도 event_date 열에 대한 조건",
          "A filter on a separate event_date column"
        ],
        [
          "FROM 절에 파티션 경로를 직접 지정",
          "A partition path written in the FROM clause"
        ],
        [
          "읽을 파티션 폴더를 나열한 힌트",
          "A hint listing partition directories"
        ]
      ],
      "explanation": [
        "숨은 파티셔닝에서는 변환을 메타데이터가 기억하므로 원본 열 조건만으로 가지치기가 됩니다. 별도 날짜 열은 Hive 방식에서 필요했던 것입니다.",
        "With hidden partitioning the metadata records the transform, so a filter on the source column is enough to prune. A separate date column is what Hive-style tables needed."
      ],
      "concept": "hidden-partitioning",
      "reference": "https://iceberg.apache.org/docs/latest/partitioning/"
    },
    {
      "prompt": [
        "열 이름을 cust에서 customer_id로 바꿨다. 기존 데이터 파일은 어떻게 될까?",
        "A column is renamed from cust to customer_id. What happens to existing data files?"
      ],
      "choices": [
        [
          "그대로 둔다. 열을 필드 ID로 추적하므로 기존 값이 새 이름으로 보인다",
          "They stay as is; columns are tracked by field ID, so old values appear under the new name"
        ],
        [
          "모든 파일이 새 열 이름으로 다시 쓰인다",
          "All files are rewritten with the new column name"
        ],
        [
          "기존 행의 customer_id는 null이 된다",
          "Existing rows return null for customer_id"
        ],
        [
          "테이블이 빌 때까지 이름 변경이 거부된다",
          "The rename is rejected until the table is empty"
        ]
      ],
      "explanation": [
        "Iceberg 스키마 변경은 메타데이터만 바꿉니다. 파일 속 열은 이름이 아니라 필드 ID로 연결되므로 다시 쓰기나 null 손실이 없습니다.",
        "Iceberg schema changes are metadata-only. Columns in files map by field ID, not by name, so there is no rewrite and no loss to null."
      ],
      "concept": "rename-by-field-id",
      "reference": "https://iceberg.apache.org/docs/latest/evolution/"
    },
    {
      "prompt": [
        "분석가가 테이블을 바꾸지 않고 어제 상태로 보고서를 만들고 싶다. 알맞은 방법은?",
        "An analyst needs yesterday's table state for a report without changing the table. What fits?"
      ],
      "choices": [
        [
          "TIMESTAMP AS OF 같은 시간 여행 조회로 과거 스냅샷을 읽는다",
          "Query an older snapshot with time travel, such as TIMESTAMP AS OF"
        ],
        [
          "테이블을 어제 스냅샷으로 롤백한다",
          "Roll the table back to yesterday's snapshot"
        ],
        [
          "오늘 스냅샷을 삭제한다",
          "Drop today's snapshot"
        ],
        [
          "어제 데이터 폴더를 새 경로로 복사한다",
          "Copy yesterday's data directory to a new path"
        ]
      ],
      "explanation": [
        "시간 여행은 읽기 전용이라 다른 사용자의 현재 상태를 바꾸지 않습니다. 롤백은 모든 사용자의 현재 스냅샷을 바꿉니다.",
        "Time travel is read-only and leaves everyone else's current state alone. Rollback changes the current snapshot for all users."
      ],
      "concept": "time-travel-read",
      "reference": "https://iceberg.apache.org/docs/latest/spark-queries/"
    },
    {
      "prompt": [
        "Spark SQL에서 커밋별 snapshot_id, 시각, operation을 나열하는 조회는?",
        "In Spark SQL, which query lists each commit's snapshot_id, time and operation?"
      ],
      "choices": [
        [
          "SELECT * FROM db.orders.snapshots",
          "SELECT * FROM db.orders.snapshots"
        ],
        [
          "DESCRIBE db.orders",
          "DESCRIBE db.orders"
        ],
        [
          "SHOW PARTITIONS db.orders",
          "SHOW PARTITIONS db.orders"
        ],
        [
          "SELECT * FROM db.orders LIMIT 10",
          "SELECT * FROM db.orders LIMIT 10"
        ]
      ],
      "explanation": [
        "snapshots 메타데이터 테이블이 커밋 이력을 보여 줍니다. DESCRIBE는 스키마를, 일반 SELECT는 데이터 행을 보여 줄 뿐입니다.",
        "The snapshots metadata table shows commit history. DESCRIBE shows the schema, and a plain SELECT shows only data rows."
      ],
      "concept": "snapshots-metadata-table",
      "reference": "https://iceberg.apache.org/docs/latest/spark-queries/"
    },
    {
      "prompt": [
        "고유값이 매우 많은 user_id 기준으로 행을 16개 그룹에 고르게 나누고 싶다. 알맞은 파티션 변환은?",
        "You want rows spread evenly into 16 groups by a very high-cardinality user_id. Which partition transform fits?"
      ],
      "choices": [
        [
          "bucket(16, user_id)",
          "bucket(16, user_id)"
        ],
        [
          "identity(user_id)",
          "identity(user_id)"
        ],
        [
          "truncate(16, user_id)",
          "truncate(16, user_id)"
        ],
        [
          "day(user_id)",
          "day(user_id)"
        ]
      ],
      "explanation": [
        "bucket은 해시로 정해진 수의 그룹을 만듭니다. identity는 값마다 파티션이 생기고, truncate는 값을 잘라 범위를 만들 뿐이며, day는 시간 열에 쓰는 변환입니다.",
        "bucket hashes values into a fixed number of groups. identity creates one partition per value, truncate only cuts values into ranges, and day is for time columns."
      ],
      "concept": "bucket-transform",
      "reference": "https://iceberg.apache.org/docs/latest/partitioning/"
    },
    {
      "prompt": [
        "Iceberg 유지보수에서 스냅샷 만료(expire_snapshots)가 하는 일은?",
        "What does snapshot expiration (expire_snapshots) do in Iceberg maintenance?"
      ],
      "choices": [
        [
          "오래된 스냅샷을 지우고, 남은 스냅샷 어디에도 참조되지 않는 파일을 삭제한다",
          "Removes old snapshots and deletes files no retained snapshot references"
        ],
        [
          "작은 데이터 파일을 큰 파일로 합친다",
          "Combines small data files into larger ones"
        ],
        [
          "데이터 파일은 그대로 두고 메타데이터 JSON만 지운다",
          "Deletes only metadata JSON and never data files"
        ],
        [
          "현재 스냅샷을 잠가 쓰기를 막는다",
          "Locks the current snapshot to block writes"
        ]
      ],
      "explanation": [
        "만료는 이력과 그 이력만이 참조하던 파일을 정리합니다. 파일 합치기는 rewrite_data_files의 일이고, 만료가 쓰기를 막지는 않습니다.",
        "Expiration cleans up history and the files only that history referenced. Combining files is rewrite_data_files's job, and expiration never blocks writes."
      ],
      "concept": "expire-snapshots-role",
      "reference": "https://iceberg.apache.org/docs/latest/maintenance/"
    }
  ]
} satisfies AuthoredLesson;
