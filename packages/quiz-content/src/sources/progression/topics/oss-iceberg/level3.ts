import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·메타데이터 테이블 근거로 Iceberg 문제를 진단하고 근거가 뒷받침하는 조치를 고른다.",
    "Diagnose Iceberg problems from logs and metadata-table evidence and choose the action the evidence supports."
  ],
  "example": "SELECT count(*), avg(file_size_in_bytes) FROM db.events.files WHERE partition.day='2024-06-01';\n-- 48000 | 2.1 MB",
  "questions": [
    {
      "prompt": [
        "시간 여행이 'Cannot find snapshot with ID 5521'로 실패한다. 5521은 9일 전 커밋이고, 매일 밤 expire_snapshots(older_than=3일 전)가 돈다. 가장 근거 있는 진단은?",
        "Time travel fails with 'Cannot find snapshot with ID 5521'. 5521 was committed 9 days ago; expire_snapshots(older_than = 3 days ago) runs nightly. Best-supported diagnosis?"
      ],
      "choices": [
        [
          "유지보수가 5521을 만료해 메타데이터에서 사라졌다",
          "Maintenance expired 5521, so it is gone from metadata"
        ],
        [
          "데이터 파일이 손상됐다",
          "The data files are corrupted"
        ],
        [
          "스키마 변경으로 스냅샷 ID가 바뀌었다",
          "A schema change renumbered the snapshot"
        ],
        [
          "파티션 진화가 스냅샷을 지웠다",
          "Partition evolution deleted the snapshot"
        ]
      ],
      "explanation": [
        "3일 보존 정책에서 9일 된 스냅샷은 만료 대상입니다. 스키마 변경이나 파티션 진화는 기존 스냅샷 ID를 바꾸거나 지우지 않습니다.",
        "Under a 3-day retention, a 9-day-old snapshot is expired. Schema changes and partition evolution never renumber or delete existing snapshots."
      ],
      "concept": "diagnose-expired-snapshot",
      "reference": "https://iceberg.apache.org/docs/latest/maintenance/"
    },
    {
      "prompt": [
        "10초마다 커밋하는 스트리밍 쓰기 후 하루 파티션에 데이터 파일 48,000개(평균 2MB)가 있고 쿼리 계획이 느리다. 근거에 맞는 조치는?",
        "After a streaming writer commits every 10 s, one day partition has 48,000 data files averaging 2 MB, and query planning is slow. What action fits?"
      ],
      "choices": [
        [
          "rewrite_data_files로 작은 파일을 목표 크기로 압축한다",
          "Compact small files to target size with rewrite_data_files"
        ],
        [
          "스냅샷 보존 기간을 늘린다",
          "Lengthen snapshot retention"
        ],
        [
          "remove_orphan_files를 실행한다",
          "Run remove_orphan_files"
        ],
        [
          "파티션 열을 제거한다",
          "Remove the partition column"
        ]
      ],
      "explanation": [
        "커밋된 작은 파일이 많은 것이 근거이므로 압축이 맞습니다. 고아 파일 정리는 참조되지 않는 파일만 지우므로 커밋된 작은 파일은 줄지 않습니다.",
        "The evidence is many small committed files, so compaction fits. Orphan cleanup deletes only unreferenced files, so committed small files would not shrink."
      ],
      "concept": "diagnose-small-files",
      "reference": "https://iceberg.apache.org/docs/latest/maintenance/"
    },
    {
      "prompt": [
        "manifests 테이블에 현재 매니페스트 9,000개가 보이고 각각 항목이 몇 개뿐이다. 데이터 파일 크기는 적절하지만 계획 단계가 느리다. 알맞은 조치는?",
        "The manifests table shows 9,000 current manifests with only a few entries each. Data files are well sized, but planning is slow. Which action fits?"
      ],
      "choices": [
        [
          "rewrite_manifests로 매니페스트를 합친다",
          "Consolidate manifests with rewrite_manifests"
        ],
        [
          "rewrite_data_files로 데이터 파일을 다시 쓴다",
          "Rewrite data files with rewrite_data_files"
        ],
        [
          "format-version을 낮춘다",
          "Lower the format-version"
        ],
        [
          "모든 열을 파티션 열로 만든다",
          "Make every column a partition column"
        ]
      ],
      "explanation": [
        "문제는 데이터 파일이 아니라 메타데이터 계층의 매니페스트 수입니다. 데이터 파일 압축은 크기가 이미 적절하므로 원인을 다루지 못합니다.",
        "The problem is the number of manifests in the metadata layer, not the data files. Compacting data files that are already well sized misses the cause."
      ],
      "concept": "diagnose-many-manifests",
      "reference": "https://iceberg.apache.org/docs/latest/maintenance/"
    },
    {
      "prompt": [
        "저장소 사용량이 all_data_files의 file_size_in_bytes 합보다 2TB 많다. 로그에는 실패한 Spark 쓰기 작업이 여러 번 있다. 근거에 맞는 진단과 조치는?",
        "Storage holds 2 TB more than the sum of file_size_in_bytes in all_data_files. Logs show several failed Spark writes. Which diagnosis and action fit?"
      ],
      "choices": [
        [
          "실패한 작업이 남긴 미커밋 파일이다. 안전한 older_than으로 remove_orphan_files를 실행한다",
          "Uncommitted files from failed jobs; run remove_orphan_files with a safe older_than"
        ],
        [
          "오래된 스냅샷 때문이다. expire_snapshots만 실행하면 된다",
          "Old snapshots; expire_snapshots alone fixes it"
        ],
        [
          "매니페스트가 너무 크다. rewrite_manifests를 실행한다",
          "Oversized manifests; run rewrite_manifests"
        ],
        [
          "압축 부족이다. rewrite_data_files를 실행한다",
          "Too little compaction; run rewrite_data_files"
        ]
      ],
      "explanation": [
        "all_data_files는 모든 스냅샷이 참조하는 파일을 포함하므로, 남는 차이는 어떤 메타데이터도 참조하지 않는 파일입니다. 만료는 참조된 적 없는 파일을 찾지 못합니다.",
        "all_data_files covers files referenced by any snapshot, so the gap is files no metadata references. Expiration cannot find files that were never referenced."
      ],
      "concept": "diagnose-orphan-files",
      "reference": "https://iceberg.apache.org/docs/latest/maintenance/"
    },
    {
      "prompt": [
        "파티션은 identity(region)이고 쿼리는 order_ts 하루 범위를 조회하는데 모든 파일을 읽는다. files 테이블을 보면 모든 파일의 order_ts lower/upper bound가 1년 전체에 걸친다. 진단은?",
        "Partitioned by identity(region), a query on one day of order_ts reads every file. The files table shows each file's order_ts lower/upper bounds spanning the whole year. Diagnosis?"
      ],
      "choices": [
        [
          "order_ts 범위가 파일마다 겹쳐 통계로 건너뛸 수 없다. order_ts 기준 정렬 재작성을 검토한다",
          "Overlapping order_ts ranges defeat stats skipping; consider rewriting sorted by order_ts"
        ],
        [
          "스냅샷이 너무 많아 통계가 무시된다",
          "Too many snapshots make stats ignored"
        ],
        [
          "카탈로그가 통계를 저장하지 않는다",
          "The catalog does not store statistics"
        ],
        [
          "order_ts 열 이름 변경이 필요하다",
          "order_ts needs to be renamed"
        ]
      ],
      "explanation": [
        "파일 건너뛰기는 매니페스트의 열별 최솟값·최댓값을 씁니다. 범위가 모두 겹치면 어떤 파일도 제외할 수 없으므로, 정렬해서 범위를 좁히는 것이 근거에 맞는 조치입니다.",
        "File skipping uses per-column min/max values in manifests. When every range overlaps, no file can be excluded, so narrowing ranges by sorting is the action the evidence supports."
      ],
      "concept": "diagnose-overlapping-stats",
      "reference": "https://iceberg.apache.org/docs/latest/performance/"
    },
    {
      "prompt": [
        "로그: 'CommitFailedException … after 4 retries'. 다른 작업이 같은 테이블에 몇 초마다 커밋한다. 데이터 오류는 없다. 가장 근거 있는 진단은?",
        "Log: 'CommitFailedException … after 4 retries'. Another job commits to the same table every few seconds, and there are no data errors. Best-supported diagnosis?"
      ],
      "choices": [
        [
          "커밋 경합으로 재시도가 소진됐다. 동시 커밋을 줄이거나 재시도 설정을 조정한다",
          "Commit contention exhausted retries; reduce concurrent commits or tune retry settings"
        ],
        [
          "데이터 파일이 손상됐다",
          "Data files are corrupted"
        ],
        [
          "스키마가 쓰기 데이터와 맞지 않는다",
          "The schema doesn't match the written data"
        ],
        [
          "카탈로그에서 테이블이 사라졌다",
          "The table vanished from the catalog"
        ]
      ],
      "explanation": [
        "낙관적 동시성에서는 기반 메타데이터가 계속 바뀌면 재시도가 실패할 수 있습니다. 근거에 데이터 오류나 스키마 문제가 없으므로 다른 원인을 단정할 수 없습니다.",
        "Under optimistic concurrency, retries can run out when base metadata keeps changing. The evidence shows no data or schema errors, so those causes are unsupported."
      ],
      "concept": "diagnose-commit-contention",
      "reference": "https://iceberg.apache.org/docs/latest/reliability/"
    },
    {
      "prompt": [
        "serializable 격리에서 MERGE가 '조건에 맞을 수 있는 충돌 파일 발견' 검증 오류로 실패했다. 동시에 다른 작업이 같은 파티션에 행을 추가했다. 해석은?",
        "Under serializable isolation, a MERGE fails validation with 'found conflicting files that may match the condition'. Concurrently, another job appended rows to the same partition. Interpretation?"
      ],
      "choices": [
        [
          "새로 추가된 데이터가 MERGE 결과를 바꿀 수 있어 커밋이 거부됐다. 새 상태에서 다시 실행한다",
          "New data could change the MERGE result, so the commit was rejected; rerun on the new state"
        ],
        [
          "MERGE 조건 문법이 틀렸다",
          "The MERGE condition has a syntax error"
        ],
        [
          "동시 추가된 행이 손상됐다",
          "The concurrently appended rows are corrupted"
        ],
        [
          "카탈로그 연결이 끊겼다",
          "The catalog connection dropped"
        ]
      ],
      "explanation": [
        "serializable 검증은 MERGE가 보지 못한 새 데이터가 조건에 걸릴 수 있으면 커밋을 막습니다. 이것은 정상적인 보호 동작이지 손상이 아닙니다.",
        "Serializable validation blocks the commit when new data the MERGE didn't see could match its condition. This is a normal safeguard, not corruption."
      ],
      "concept": "diagnose-serializable-conflict",
      "reference": "https://iceberg.apache.org/docs/latest/configuration/"
    },
    {
      "prompt": [
        "rewrite_data_files 압축 후에도 저장 용량이 줄지 않았다. snapshots 테이블에 replace 스냅샷들이 있고 expire_snapshots는 한 번도 실행되지 않았다. 원인은?",
        "Storage didn't shrink after rewrite_data_files. The snapshots table shows replace snapshots, and expire_snapshots has never run. Why?"
      ],
      "choices": [
        [
          "압축 전 파일을 옛 스냅샷이 아직 참조한다. 스냅샷을 만료해야 지워진다",
          "Old snapshots still reference the pre-compaction files; they are removed only when snapshots expire"
        ],
        [
          "압축이 조용히 실패했다",
          "The compaction silently failed"
        ],
        [
          "압축 파일이 원본보다 커졌다",
          "Compacted files are larger than the originals"
        ],
        [
          "고아 파일 정리가 새 파일을 막고 있다",
          "Orphan cleanup is blocking the new files"
        ]
      ],
      "explanation": [
        "압축은 새 스냅샷만 만들고 이전 파일을 바로 지우지 않습니다. replace 스냅샷이 있다는 것은 압축이 성공했다는 증거입니다.",
        "Compaction only creates a new snapshot and doesn't delete prior files immediately. The replace snapshots show the compaction succeeded."
      ],
      "concept": "diagnose-storage-after-compaction",
      "reference": "https://iceberg.apache.org/docs/latest/maintenance/"
    },
    {
      "prompt": [
        "두 작업이 객체 저장소 위 Hadoop(파일 시스템) 카탈로그 테이블에 동시에 쓰는데, 작업 A의 스냅샷이 B 커밋 뒤 사라졌다. 근거 있는 진단은?",
        "Two jobs write concurrently to a Hadoop (file-system) catalog table on object storage, and job A's snapshot disappeared after B committed. Supported diagnosis?"
      ],
      "choices": [
        [
          "이 카탈로그는 저장소가 제공하지 않는 원자적 rename에 의존한다. 원자적 커밋을 지원하는 카탈로그를 쓴다",
          "This catalog relies on atomic rename the storage lacks; use a catalog with atomic commits"
        ],
        [
          "Iceberg 스냅샷은 동시에 하나만 존재할 수 있다",
          "Iceberg allows only one snapshot at a time"
        ],
        [
          "작업 A의 스키마가 B와 달라 버려졌다",
          "A's schema differed from B's, so it was dropped"
        ],
        [
          "스냅샷 만료가 즉시 실행됐다",
          "Snapshot expiration ran instantly"
        ]
      ],
      "explanation": [
        "파일 시스템 테이블은 원자적 rename으로 커밋을 보장하는데, 이를 보장하지 않는 저장소에서는 동시 커밋이 서로를 덮을 수 있습니다. 스냅샷 수에는 제한이 없습니다.",
        "File-system tables rely on atomic rename to guarantee commits. On storage without that guarantee, concurrent commits can overwrite each other. Iceberg puts no limit on snapshot count."
      ],
      "concept": "diagnose-filesystem-catalog",
      "reference": "https://iceberg.apache.org/docs/latest/reliability/"
    },
    {
      "prompt": [
        "행이 있는 테이블에서 ALTER TABLE t ADD COLUMN c int NOT NULL이 '필수 열 추가 불가' 오류로 실패했다. 이유와 대안은?",
        "On a table with rows, ALTER TABLE t ADD COLUMN c int NOT NULL fails with a 'cannot add required column' error. Why, and what is the alternative?"
      ],
      "choices": [
        [
          "기존 행에 c 값이 없어 필수 조건을 만족할 수 없다. 선택(nullable) 열로 추가한다",
          "Existing rows have no c value, so it can't be required; add it as optional"
        ],
        [
          "int 타입은 추가할 수 없다",
          "int columns can't be added"
        ],
        [
          "파티션 열이 아니라서 거부됐다",
          "It was rejected for not being a partition column"
        ],
        [
          "테이블을 비우면 Iceberg가 자동으로 허용한다",
          "Iceberg allows it automatically once the table is emptied"
        ]
      ],
      "explanation": [
        "기존 파일에는 새 열 값이 없으므로 필수 열로 추가하면 기존 행이 규칙을 어기게 됩니다. 선택 열로 추가하면 안전합니다.",
        "Existing files have no value for a new column, so a required column would make existing rows invalid. Adding it as optional is safe."
      ],
      "concept": "diagnose-required-column",
      "reference": "https://iceberg.apache.org/docs/latest/evolution/"
    }
  ]
} satisfies AuthoredLesson;
