import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그, 타임라인, 설정 같은 증거에서 Hudi 문제의 가장 그럴듯한 원인을 진단한다.",
    "Diagnose the most likely cause of a Hudi problem from evidence such as logs, timeline entries and configs."
  ],
  "example": ".hoodie/\n  20261201090000.commit.requested\n  20261201090000.inflight\n  (no 20261201090000.commit)\nreader: latest rows from 20261201090000 missing",
  "questions": [
    {
      "prompt": [
        "증분 작업 로그: 실행 N은 begin=200 end=300, 실행 N+1도 begin=200. 매번 커밋 300의 레코드가 다시 처리된다. 원인은?",
        "Incremental job log: run N used begin=200 end=300, and run N+1 also used begin=200. Commit 300's records are reprocessed each time. Cause?"
      ],
      "choices": [
        [
          "처리한 마지막 인스턴트(300)로 체크포인트를 옮기지 않았다",
          "The checkpoint was not advanced to the last consumed instant (300)"
        ],
        [
          "클리너가 커밋 300을 지웠다",
          "The cleaner deleted commit 300"
        ],
        [
          "시작 인스턴트가 포함 범위여서 생긴 현상이다",
          "The begin instant is inclusive, causing the repeat"
        ],
        [
          "MOR 컴팩션이 밀려 생긴 현상이다",
          "A MOR compaction backlog caused it"
        ]
      ],
      "explanation": [
        "두 실행이 같은 begin을 썼다는 증거가 있으므로 체크포인트 갱신 누락입니다. 시작 인스턴트는 배타적이어서 원인이 될 수 없습니다.",
        "Both runs used the same begin value, which points to a checkpoint that was never advanced. The begin instant is exclusive, so it cannot be the cause."
      ],
      "concept": "hudi-incremental-checkpoint",
      "reference": "https://hudi.apache.org/docs/sql_queries"
    },
    {
      "prompt": [
        "대시보드가 orders_ro 테이블을 읽는데 orders_rt에는 보이는 최신 갱신이 빠진다. 테이블은 MOR이다. 가장 그럴듯한 원인은?",
        "A dashboard reads orders_ro and misses recent updates that orders_rt shows. The table is MOR. Most likely cause?"
      ],
      "choices": [
        [
          "_ro 뷰는 기본 파일만 읽어, 로그에 남은 갱신은 컴팩션 전까지 안 보인다",
          "The _ro view reads base files only, so updates still in logs are hidden until compaction"
        ],
        [
          "증분 체크포인트가 뒤처졌다",
          "The incremental checkpoint is behind"
        ],
        [
          "클리너가 최신 파일을 지웠다",
          "The cleaner deleted the newest files"
        ],
        [
          "잠금 공급자가 읽기를 막았다",
          "The lock provider blocked the read"
        ]
      ],
      "explanation": [
        "_ro는 읽기 최적화, _rt는 실시간 스냅샷 뷰입니다. 클리너는 오래된 버전을 지우므로 최신 파일 누락의 원인이 아닙니다.",
        "_ro is the read-optimized view and _rt the real-time snapshot view. The cleaner removes old versions, so it does not explain missing new data."
      ],
      "concept": "hudi-ro-vs-rt-views",
      "reference": "https://hudi.apache.org/docs/table_types"
    },
    {
      "prompt": [
        "같은 키 두 행 중 updated_at이 더 이른 값이 남았다. 설정은 precombine.field=version인데, 원천은 version을 항상 1로 보낸다. 진단은?",
        "Of two rows with the same key, the one with the earlier updated_at survived. Config: precombine.field=version, but the source always sends version=1. Diagnosis?"
      ],
      "choices": [
        [
          "precombine 필드가 최신성을 구분하지 못해 승자가 updated_at 기준이 아니다",
          "The precombine field cannot tell which row is newer, so the winner is not chosen by updated_at"
        ],
        [
          "레코드 키 필드가 잘못돼 두 행이 다른 레코드가 됐다",
          "The record key field is wrong, so the rows became different records"
        ],
        [
          "insert 작업이라 중복 제거가 안 됐다",
          "The insert operation skipped deduplication"
        ],
        [
          "클리너가 최신 행을 지웠다",
          "The cleaner deleted the newest row"
        ]
      ],
      "explanation": [
        "행이 하나만 남았으니 키와 중복 제거는 동작했습니다. 비교값이 모두 같아 최신 행이 선택될 근거가 없으니 updated_at 같은 순서 열을 써야 합니다.",
        "Only one row survived, so the key and deduplication worked. All comparison values are equal, so nothing favors the newest row; use an ordering column such as updated_at."
      ],
      "concept": "hudi-precombine-choice",
      "reference": "https://hudi.apache.org/docs/write_operations"
    },
    {
      "prompt": [
        "3주 멈췄던 증분 작업이 옛 시작 인스턴트로 재개하자 기본 파일을 찾지 못한다는 오류가 났다. 클리너는 최근 10개 커밋만 보존한다. 가장 그럴듯한 원인은?",
        "An incremental job paused for 3 weeks resumes from an old begin instant and fails because base files are missing. The cleaner retains only the last 10 commits. Most likely cause?"
      ],
      "choices": [
        [
          "그 범위의 파일 슬라이스가 이미 클리닝됐다",
          "File slices for that range were already cleaned"
        ],
        [
          "시작 인스턴트가 배타적이라 오류가 났다",
          "The exclusive begin instant caused the error"
        ],
        [
          "타임라인 아카이빙이 데이터 파일을 옮겼다",
          "Timeline archival moved the data files"
        ],
        [
          "읽기 최적화 쿼리로 실행됐다",
          "It ran as a read-optimized query"
        ]
      ],
      "explanation": [
        "보존 범위보다 오래된 구간을 읽으려 해 필요한 파일이 이미 지워졌을 가능성이 큽니다. 아카이빙은 타임라인 인스턴트를 옮길 뿐 데이터 파일을 옮기지 않습니다.",
        "The job reads a range older than retention, so the needed files were likely cleaned. Archival moves timeline instants, not data files."
      ],
      "concept": "hudi-incremental-retention",
      "reference": "https://hudi.apache.org/docs/cleaning"
    },
    {
      "prompt": [
        "예시의 .hoodie 목록처럼 인스턴트에 requested와 inflight만 있고 완료 파일이 없다. 독자에게 그 데이터가 안 보인다. 해석은?",
        "As in the example .hoodie listing, an instant has only requested and inflight files and no completed file. Readers do not see its data. Interpretation?"
      ],
      "choices": [
        [
          "쓰기가 완료되지 않아 독자는 그 인스턴트를 보지 않는다",
          "The write did not complete, so readers ignore that instant"
        ],
        [
          "클리너가 데이터를 숨겼다",
          "The cleaner hid the data"
        ],
        [
          "컴팩션을 돌려야 보인다",
          "It appears only after compaction"
        ],
        [
          "파티션 경로가 잘못됐다",
          "The partition path is wrong"
        ]
      ],
      "explanation": [
        "독자는 완료된 인스턴트만 봅니다. 쓰기가 진행 중이거나 실패한 상태이며, 실패했다면 이후 롤백이 부분 결과를 정리합니다.",
        "Readers see only completed instants. The write is in progress or failed; if it failed, a later rollback cleans up its partial output."
      ],
      "concept": "hudi-instant-states",
      "reference": "https://hudi.apache.org/docs/timeline",
      "includeExample": true
    },
    {
      "prompt": [
        "낙관적 동시성 제어와 잠금 공급자가 설정된 두 작업 중 하나가 '동시 커밋과 같은 파일 그룹을 수정해 충돌'로 중단됐다. 해석은?",
        "Two jobs run with optimistic concurrency control and a lock provider. One aborts with 'conflict: concurrent commit modified the same file group'. Interpretation?"
      ],
      "choices": [
        [
          "같은 파일 그룹을 고친 예상된 충돌이라 재시도하면 된다",
          "An expected conflict on a shared file group; retry the write"
        ],
        [
          "잠금 공급자가 없어 생긴 오류다",
          "The error means no lock provider is configured"
        ],
        [
          "테이블이 손상돼 복구가 필요하다",
          "The table is corrupted and needs a restore"
        ],
        [
          "클리너 보존 수가 너무 작다",
          "The cleaner retention is too small"
        ]
      ],
      "explanation": [
        "OCC는 겹치는 파일 그룹을 고친 쓰기 하나를 실패시키는 방식으로 정합성을 지킵니다. 잠금 공급자가 이미 설정됐다는 증거가 있으므로 그것이 원인은 아닙니다.",
        "OCC keeps data consistent by failing one of two writes that touch the same file group. The evidence says a lock provider is configured, so it is not the cause."
      ],
      "concept": "hudi-occ-conflict",
      "reference": "https://hudi.apache.org/docs/concurrency_control"
    },
    {
      "prompt": [
        "CDC 삭제 이벤트를 op='d' 열과 함께 upsert로 쓰는데 삭제된 주문이 남는다. _hoodie_is_deleted 매핑이나 delete 작업은 없다. 원인은?",
        "CDC delete events are written by upsert with an op='d' column, but deleted orders remain. There is no _hoodie_is_deleted mapping or delete operation. Cause?"
      ],
      "choices": [
        [
          "Hudi가 사용자 정의 op 열을 삭제 신호로 해석하지 않는다",
          "Hudi does not interpret a custom op column as a delete signal"
        ],
        [
          "클리닝이 아직 실행되지 않았다",
          "Cleaning has not run yet"
        ],
        [
          "precombine 필드가 없다",
          "The precombine field is missing"
        ],
        [
          "읽기 최적화 뷰를 조회하고 있다",
          "A read-optimized view is being queried"
        ]
      ],
      "explanation": [
        "삭제는 delete 작업이나 _hoodie_is_deleted 같은 인식되는 신호가 필요합니다. 클리닝은 오래된 파일 버전을 지울 뿐 현재 레코드를 삭제하지 않습니다.",
        "Deletes need a recognized signal, such as the delete operation or _hoodie_is_deleted. Cleaning removes old file versions and does not delete current records."
      ],
      "concept": "hudi-cdc-deletes",
      "reference": "https://hudi.apache.org/docs/write_operations"
    },
    {
      "prompt": [
        "매일 bulk_insert만으로 적재하는 COW 테이블에 작은 파일이 계속 늘어 쿼리가 느리다. 가장 그럴듯한 원인은?",
        "A COW table loaded daily with bulk_insert only keeps accumulating small files, and queries slow down. Most likely cause?"
      ],
      "choices": [
        [
          "bulk_insert는 기존 작은 파일을 채우는 처리를 하지 않는다",
          "bulk_insert does not route new data into existing small files"
        ],
        [
          "클리너 보존 수가 너무 크다",
          "The cleaner retention is too large"
        ],
        [
          "타임라인 아카이빙이 꺼져 있다",
          "Timeline archival is disabled"
        ],
        [
          "레코드 키가 너무 길다",
          "The record key is too long"
        ]
      ],
      "explanation": [
        "bulk_insert는 작은 파일 관리를 하지 않으므로 반복하면 작은 파일이 쌓입니다. 클러스터링으로 파일을 재배치하거나 작은 파일 처리를 하는 작업을 씁니다.",
        "bulk_insert skips small-file management, so repeated runs pile up small files. Use clustering to rewrite them, or an operation that handles small files."
      ],
      "concept": "hudi-small-files",
      "reference": "https://hudi.apache.org/docs/write_operations"
    },
    {
      "prompt": [
        "객체 저장소 위 수천 파티션 테이블에서 쿼리 계획 단계가 파일 목록 조회에 몇 분을 쓴다. 설정은 hoodie.metadata.enable=false다. 증거와 맞는 원인은?",
        "On a table with thousands of partitions on object storage, query planning spends minutes listing files. Config: hoodie.metadata.enable=false. Which cause fits the evidence?"
      ],
      "choices": [
        [
          "메타데이터 테이블이 꺼져 저장소 목록 조회에 의존한다",
          "The metadata table is off, so planning relies on storage listing"
        ],
        [
          "컴팩션이 너무 자주 실행된다",
          "Compaction runs too often"
        ],
        [
          "레코드 키가 비전역 인덱스다",
          "The record key uses a non-global index"
        ],
        [
          "증분 쿼리를 쓰고 있다",
          "An incremental query is being used"
        ]
      ],
      "explanation": [
        "메타데이터 테이블은 파일 목록을 저장해 저장소 목록 호출을 줄입니다. 인덱스 범위는 쓰기 시 키 조회에 관한 것이라 계획 단계의 목록 조회와 무관합니다.",
        "The metadata table stores file listings to avoid storage list calls. Index scope affects key lookups during writes, not file listing during planning."
      ],
      "concept": "hudi-metadata-table",
      "reference": "https://hudi.apache.org/docs/metadata"
    },
    {
      "prompt": [
        "MOR 로그 파일이 계속 커진다. 타임라인에 compaction.requested가 여럿 있지만 완료된 compaction은 없다. 비동기 컴팩션이 설정돼 있다. 원인은?",
        "MOR log files keep growing. The timeline has several compaction.requested instants but no completed compaction. Async compaction is configured. Cause?"
      ],
      "choices": [
        [
          "계획된 컴팩션을 실행하는 비동기 서비스가 돌고 있지 않다",
          "No async service is executing the scheduled compaction plans"
        ],
        [
          "클리너가 컴팩션 결과를 지운다",
          "The cleaner deletes compaction output"
        ],
        [
          "읽기 최적화 쿼리가 컴팩션을 막는다",
          "Read-optimized queries block compaction"
        ],
        [
          "레코드 키가 중복이다",
          "Record keys are duplicated"
        ]
      ],
      "explanation": [
        "requested만 쌓였다는 것은 계획은 만들어졌지만 실행되지 않았다는 뜻입니다. 비동기 모드에서는 계획을 실행할 별도 서비스나 작업이 필요합니다.",
        "Only requested instants piling up means plans were created but never executed. In async mode, a separate service or job must execute the plans."
      ],
      "concept": "hudi-async-compaction",
      "reference": "https://hudi.apache.org/docs/compaction"
    }
  ]
} satisfies AuthoredLesson;
