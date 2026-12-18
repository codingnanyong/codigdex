import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "여러 제약을 함께 따져 Hudi 설계·운영 계획을 고르고, 맞는지 확인할 방법까지 정한다.",
    "Weigh several constraints together to choose a Hudi design or operations plan, including how to verify it."
  ],
  "example": "| Need | Constraint |\n|---|---|\n| CDC every 5 min | freshness < 10 min |\n| BI reads | fast scans |\n| consumers | may pause up to 3 days |",
  "questions": [
    {
      "prompt": [
        "CDC 갱신이 5분마다 오고 대시보드 신선도 목표는 10분 이내다. 읽기 성능도 유지해야 한다. 가장 맞는 계획과 검증은?",
        "CDC updates arrive every 5 min; dashboard freshness must be under 10 min, and read speed must hold. Which plan and verification fit best?"
      ],
      "choices": [
        [
          "MOR + 비동기 컴팩션; 델타 커밋 지연과 컴팩션 주기를 모니터링",
          "MOR with async compaction; monitor delta-commit lag and compaction cadence"
        ],
        [
          "COW로 5분마다 upsert; 파일 수만 확인",
          "COW upsert every 5 min; check only file counts"
        ],
        [
          "MOR + 읽기 최적화 쿼리만 사용; 컴팩션은 주 1회",
          "MOR, read-optimized queries only; compact weekly"
        ],
        [
          "5분마다 bulk_insert; 행 수만 확인",
          "bulk_insert every 5 min; check only row counts"
        ]
      ],
      "explanation": [
        "MOR은 잦은 갱신의 쓰기 비용을 줄이고 비동기 컴팩션이 읽기 성능을 지킵니다. 읽기 최적화만 쓰면 최신 갱신이 컴팩션 전까지 안 보여 신선도를 놓칩니다.",
        "MOR cuts the write cost of frequent updates, and async compaction protects read speed. Read-optimized-only reads hide updates until compaction, missing the freshness goal."
      ],
      "concept": "hudi-table-type-tradeoff",
      "reference": "https://hudi.apache.org/docs/table_types"
    },
    {
      "prompt": [
        "order_id는 매장 안에서만 유일하다. 매장 간 같은 order_id가 있어도 각각 따로 upsert돼야 한다. 계획과 검증은?",
        "order_id is unique only within a store. Same order_id values across stores must upsert separately. Plan and verification?"
      ],
      "choices": [
        [
          "(store_id, order_id) 복합 레코드 키; 키 조합의 중복 0건 확인",
          "Composite record key (store_id, order_id); verify zero duplicates per key pair"
        ],
        [
          "order_id 키에 precombine을 store_id로 설정",
          "Key on order_id with store_id as the precombine field"
        ],
        [
          "적재 시 UUID를 만들어 레코드 키로 사용",
          "Generate a UUID at ingestion and use it as the record key"
        ],
        [
          "order_id 키에 날짜 파티션만 추가",
          "Key on order_id and add only a date partition"
        ]
      ],
      "explanation": [
        "복합 키여야 매장별 주문이 서로 덮어쓰지 않습니다. 적재 시 UUID는 같은 주문의 다음 변경과 매칭되지 않아 upsert가 깨집니다.",
        "Only a composite key stops stores from overwriting each other's orders. An ingestion-time UUID never matches the next change to the same order, which breaks upserts."
      ],
      "concept": "hudi-composite-key",
      "reference": "https://hudi.apache.org/docs/key_generation"
    },
    {
      "prompt": [
        "커밋이 매시간 생기고, 증분 소비자는 최대 3일 멈출 수 있다. 재개 시 누락이 없어야 한다. 보존 계획과 검증은?",
        "Commits happen hourly, and incremental consumers may pause up to 3 days. They must resume without gaps. Retention plan and verification?"
      ],
      "choices": [
        [
          "클리너를 72개+여유 커밋 보존, 아카이빙 최소값은 그보다 크게; 소비자 체크포인트가 가장 오래된 보존 인스턴트보다 앞서면 경보",
          "Retain 72+ margin commits in the cleaner, archival minimum above that; alert if a checkpoint falls behind the oldest retained instant"
        ],
        [
          "클리닝을 끄고 저장소 증가는 무시",
          "Disable cleaning and ignore storage growth"
        ],
        [
          "클리너 보존을 3으로 설정",
          "Set cleaner retention to 3"
        ],
        [
          "아카이빙이 파일을 지켜 주므로 아카이빙만 늘림",
          "Raise archival only, since archival keeps the files"
        ]
      ],
      "explanation": [
        "3일은 72개 커밋이므로 그 이상을 보존하고, 아카이빙은 클리너 보존보다 길어야 합니다. 아카이빙은 타임라인만 다루므로 데이터 파일을 지켜 주지 않습니다.",
        "Three days is 72 hourly commits, so retain more than that and keep archival longer than cleaner retention. Archival handles only the timeline, so it does not protect data files."
      ],
      "concept": "hudi-retention-planning",
      "reference": "https://hudi.apache.org/docs/cleaning"
    },
    {
      "prompt": [
        "개인정보 삭제 요청은 24시간 안에 이전 버전까지 제거돼야 한다. 계획과 검증은?",
        "A privacy request requires removing a user's rows, including older versions, within 24 hours. Plan and verification?"
      ],
      "choices": [
        [
          "delete 작업 후 클리닝으로 옛 슬라이스 제거, 그 데이터를 잡는 세이브포인트 점검; 스냅샷과 남은 파일 버전 확인",
          "Delete, then clean old slices and check savepoints holding that data; verify the snapshot and remaining file versions"
        ],
        [
          "키 외 열만 null로 바꾸는 소프트 삭제",
          "Soft delete by nulling only the non-key columns"
        ],
        [
          "delete 후 아카이빙이 정리하기를 기다림",
          "Delete, then wait for archival to clean up"
        ],
        [
          "매일 테이블 전체를 insert_overwrite_table",
          "insert_overwrite_table on the whole table daily"
        ]
      ],
      "explanation": [
        "delete는 현재 스냅샷에서만 지우고, 이전 파일 슬라이스는 클리닝까지 남습니다. 세이브포인트가 그 슬라이스를 붙잡고 있을 수도 있습니다. 아카이빙은 데이터 파일을 지우지 않습니다.",
        "Delete removes rows from the current snapshot only; older file slices remain until cleaning, and a savepoint may still hold them. Archival does not delete data files."
      ],
      "concept": "hudi-hard-delete-compliance",
      "reference": "https://hudi.apache.org/docs/cleaning"
    },
    {
      "prompt": [
        "스트리밍 수집과 야간 백필이 같은 테이블에 쓴다. 둘 다 같은 파티션을 가끔 건드린다. 계획과 검증은?",
        "Streaming ingestion and a nightly backfill write the same table and sometimes touch the same partitions. Plan and verification?"
      ],
      "choices": [
        [
          "OCC와 잠금 공급자, 충돌 시 재시도, 백필은 겹침이 적은 범위로; 충돌·재시도 수와 완료 커밋 모니터링",
          "OCC with a lock provider, retry on conflict, scope the backfill to reduce overlap; monitor conflicts, retries and completed commits"
        ],
        [
          "기본 단일 작성자 모드로 두 작업을 동시에 실행",
          "Run both concurrently in default single-writer mode"
        ],
        [
          "백필을 bulk_insert로 바꿔 충돌 회피",
          "Switch the backfill to bulk_insert to avoid conflicts"
        ],
        [
          "충돌을 줄이려 클리닝을 끔",
          "Disable cleaning to reduce conflicts"
        ]
      ],
      "explanation": [
        "동시 작성자는 OCC와 잠금이 있어야 안전하고, 겹치는 파일 그룹은 재시도로 처리합니다. 백필을 bulk_insert로 바꾸면 인덱스 조회를 건너뛰어 중복이 생길 수 있습니다.",
        "Concurrent writers are safe only with OCC and a lock; overlapping file groups are handled by retrying. A bulk_insert backfill skips index lookups and can create duplicates."
      ],
      "concept": "hudi-multi-writer-plan",
      "reference": "https://hudi.apache.org/docs/concurrency_control"
    },
    {
      "prompt": [
        "3월 한 달 파티션 전체를 재계산한 결과로 교체한다. 재계산에서 사라진 행도 없어져야 하고, 독자가 빈 중간 상태를 보면 안 된다. 계획은?",
        "Replace all March partitions with recomputed data. Rows missing from the recomputation must disappear, and readers must not see an empty intermediate state. Plan?"
      ],
      "choices": [
        [
          "해당 파티션에 insert_overwrite 한 번; 파티션별 행 수와 다른 달 불변 확인",
          "One insert_overwrite on those partitions; verify per-partition counts and untouched other months"
        ],
        [
          "delete_partition 후 별도 커밋으로 bulk_insert",
          "delete_partition, then bulk_insert in a separate commit"
        ],
        [
          "재계산 결과로 upsert",
          "Upsert the recomputed data"
        ],
        [
          "insert_overwrite_table",
          "insert_overwrite_table"
        ]
      ],
      "explanation": [
        "insert_overwrite는 한 커밋에서 대상 파티션을 원자적으로 교체합니다. 삭제 후 별도 커밋으로 적재하면 사이에 빈 상태가 보이고, upsert는 사라진 행을 지우지 못합니다.",
        "insert_overwrite atomically replaces the target partitions in one commit. Deleting and loading in separate commits exposes an empty state between them, and upsert cannot remove missing rows."
      ],
      "concept": "hudi-insert-overwrite",
      "reference": "https://hudi.apache.org/docs/write_operations"
    },
    {
      "prompt": [
        "스트리밍 삽입으로 작은 파일이 많고, 쿼리는 주로 customer_id로 거른다. 쓰기 지연은 늘리면 안 된다. 계획과 검증은?",
        "Streaming inserts left many small files, and queries mostly filter on customer_id. Write latency must not grow. Plan and verification?"
      ],
      "choices": [
        [
          "customer_id 정렬 비동기 클러스터링; 파일 수·크기와 쿼리 스캔량 비교",
          "Async clustering sorted by customer_id; compare file counts and sizes plus query scan volume"
        ],
        [
          "클리너 보존 수를 늘림",
          "Increase cleaner retention"
        ],
        [
          "스트리밍 쓰기를 bulk_insert로 바꿈",
          "Switch streaming writes to bulk_insert"
        ],
        [
          "매 커밋마다 인라인으로 테이블 전체 재작성",
          "Rewrite the whole table inline on every commit"
        ]
      ],
      "explanation": [
        "비동기 클러스터링은 쓰기 경로를 막지 않고 파일을 합치고 정렬해 필터 성능을 높입니다. 매 커밋 인라인 재작성은 쓰기 지연을 크게 늘립니다.",
        "Async clustering merges and sorts files off the write path, improving filter performance. Inline rewrites on every commit would sharply increase write latency."
      ],
      "concept": "hudi-clustering-plan",
      "reference": "https://hudi.apache.org/docs/clustering"
    },
    {
      "prompt": [
        "버그 작업이 커밋 700에서 가격 여러 곳을 잘못 썼다. 정답 목록은 없고 650에 세이브포인트가 있으며 증분 소비자가 이미 700을 읽었다. 계획은?",
        "A buggy job wrote wrong prices in many places at commit 700. There is no list of correct values, a savepoint exists at 650, and incremental consumers already read 700. Plan?"
      ],
      "choices": [
        [
          "작성자 정지 후 650으로 복원; 650 이후를 읽은 소비자 체크포인트 재설정; 세이브포인트와 스냅샷 비교",
          "Stop writers, restore to 650, reset checkpoints of consumers past 650, and compare the snapshot to the savepoint"
        ],
        [
          ".hoodie에서 700 커밋 파일을 직접 삭제",
          "Delete commit 700's file from .hoodie by hand"
        ],
        [
          "클리닝을 돌려 700을 정리",
          "Run cleaning to remove commit 700"
        ],
        [
          "복원만 하고 소비자는 그대로 둠",
          "Restore only and leave consumers unchanged"
        ]
      ],
      "explanation": [
        "복원은 세이브포인트 이후 커밋을 안전하게 되돌립니다. 타임라인 파일을 직접 지우면 테이블 상태가 깨지고, 이미 700을 읽은 소비자는 잘못된 값을 계속 가집니다.",
        "Restore safely rolls back commits after the savepoint. Hand-deleting timeline files breaks table state, and consumers that read 700 would keep the wrong values."
      ],
      "concept": "hudi-restore-plan",
      "reference": "https://hudi.apache.org/docs/disaster_recovery"
    },
    {
      "prompt": [
        "CDC 이벤트가 순서 없이 올 수 있고, 최종 상태는 원천의 최신 LSN을 따라야 한다. 삭제도 포함된다. 계획과 검증은?",
        "CDC events may arrive out of order, and final state must follow the latest source LSN, deletes included. Plan and verification?"
      ],
      "choices": [
        [
          "PK를 레코드 키, LSN을 순서 필드로 이벤트 시간 병합, 삭제는 같은 순서의 _hoodie_is_deleted; 섞은 재생 테스트로 확인",
          "PK as record key, LSN as ordering field with event-time merge, deletes via _hoodie_is_deleted with the same ordering; verify by shuffled replay"
        ],
        [
          "적재 시각을 precombine 필드로 사용",
          "Use ingestion time as the precombine field"
        ],
        [
          "삭제만 모아 야간 delete 작업으로 처리",
          "Batch deletes into a nightly delete operation"
        ],
        [
          "LSN으로 파티션 분할",
          "Partition by LSN"
        ]
      ],
      "explanation": [
        "원천 LSN 순서로 갱신과 삭제를 함께 비교해야 늦게 온 옛 이벤트가 최신 상태를 덮지 않습니다. 적재 시각이나 야간 삭제는 원천 순서를 잃습니다.",
        "Comparing updates and deletes by source LSN stops a late old event from overwriting newer state. Ingestion time or nightly deletes lose the source order."
      ],
      "concept": "hudi-cdc-ordering-plan",
      "reference": "https://hudi.apache.org/docs/record_merger"
    },
    {
      "prompt": [
        "MOR 테이블을 두 소비자가 읽는다. ML 학습은 몇 시간 지연을 허용하지만 빠른 스캔이 필요하고, 운영 대시보드는 몇 분 신선도가 필요하다. 계획은?",
        "Two consumers read a MOR table. ML training tolerates hours of lag but needs fast scans; an ops dashboard needs minutes of freshness. Plan?"
      ],
      "choices": [
        [
          "ML은 읽기 최적화, 대시보드는 스냅샷 쿼리; 컴팩션 지연이 ML 허용 시간 안인지 모니터링",
          "ML uses read-optimized and the dashboard uses snapshot queries; monitor that compaction lag stays within ML's tolerance"
        ],
        [
          "둘 다 읽기 최적화 쿼리",
          "Both use read-optimized queries"
        ],
        [
          "둘 다 스냅샷 쿼리, 컴팩션 끔",
          "Both use snapshot queries, with compaction off"
        ],
        [
          "대시보드는 읽기 최적화, ML은 스냅샷",
          "Dashboard read-optimized, ML snapshot"
        ]
      ],
      "explanation": [
        "읽기 최적화는 빠르지만 컴팩션된 데이터만 보므로 지연을 허용하는 ML에 맞고, 스냅샷은 최신 로그까지 병합해 대시보드에 맞습니다. 컴팩션을 끄면 로그가 쌓여 스냅샷이 느려집니다.",
        "Read-optimized is fast but sees only compacted data, which suits lag-tolerant ML; snapshot merges the latest logs for the dashboard. Turning compaction off lets logs pile up and slows snapshots."
      ],
      "concept": "hudi-query-type-per-consumer",
      "reference": "https://hudi.apache.org/docs/table_types"
    }
  ]
} satisfies AuthoredLesson;
