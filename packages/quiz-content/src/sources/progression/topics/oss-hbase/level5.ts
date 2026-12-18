import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "접근 패턴·분산·일관성·보존 같은 여러 제약을 함께 따져 실행 계획과 검증 방법을 고른다.",
    "Weigh access pattern, distribution, consistency and retention constraints together to choose an actionable plan and its verification."
  ],
  "example": "Plan: key = sensorId#yyyyMMddHHmm\nPre-split: by sensorId range\nVerify: per-RegionServer write requests, p99 scan latency",
  "questions": [
    {
      "prompt": [
        "센서 5만 개가 매초 값을 쓰고, 주 조회는 '센서 하나의 최근 1시간'이다. 가장 알맞은 키 설계와 검증은?",
        "50,000 sensors write every second; the main query is 'one sensor's last hour'. Which key design and verification fit best?"
      ],
      "choices": [
        [
          "키 '센서ID#시각', 센서 범위로 사전 분할, 서버별 쓰기 분포와 범위 스캔 지연 확인",
          "Key 'sensorId#time', pre-split by sensor range, then check per-server write distribution and range-scan latency"
        ],
        [
          "키 '시각#센서ID'로 두고 센서는 필터로 거름",
          "Key 'time#sensorId', selecting the sensor with a filter"
        ],
        [
          "키 전체를 해시해 고르게 분산",
          "Hash the entire key for even distribution"
        ],
        [
          "센서마다 컬럼 패밀리를 하나씩 생성",
          "Create one column family per sensor"
        ]
      ],
      "explanation": [
        "센서ID를 앞에 두면 많은 센서의 쓰기가 키 공간 전체로 퍼지고, 한 센서의 시간 범위는 연속 스캔이 됩니다. 시각 선두 키는 핫스폿을, 전체 해시는 범위 스캔 불가를, 패밀리 남발은 플러시·컴팩션 부담을 만듭니다.",
        "Leading with sensorId spreads many sensors' writes across the key space and makes one sensor's time range a contiguous scan. Time-first keys hotspot, full hashes break range scans and many families burden flushes and compactions."
      ],
      "concept": "time-series-key-plan",
      "reference": "https://hbase.apache.org/book.html#rowkey.design"
    },
    {
      "prompt": [
        "메시지함: 대부분 사용자는 메시지가 적지만 일부는 수백만 개다. 주 조회는 '최신 20개'다. 알맞은 설계와 검증은?",
        "Inbox: most users have few messages, but some have millions. The main query is 'newest 20'. Which design and verification fit?"
      ],
      "choices": [
        [
          "메시지마다 행 '사용자ID#역타임스탬프', 접두사 스캔 20개 제한, 가장 큰 사용자의 지연 측정",
          "One row per message keyed 'userId#reversedTimestamp', prefix scan limited to 20; measure latency for the largest users"
        ],
        [
          "사용자당 한 행에 메시지마다 한정자 추가",
          "One row per user with a qualifier per message"
        ],
        [
          "메시지를 한 셀의 버전으로 저장하고 VERSIONS 무제한",
          "Store messages as versions of one cell with unlimited VERSIONS"
        ],
        [
          "모든 메시지를 시각 선두 키로 저장하고 사용자로 필터",
          "Store all messages with time-first keys and filter by user"
        ]
      ],
      "explanation": [
        "길고 좁은 테이블에서는 큰 사용자도 여러 행·리전으로 나뉘고, 역타임스탬프로 최신 메시지가 접두사 맨 앞에 옵니다. 사용자당 한 행은 분할되지 않는 거대 행이 되고, 버전은 메시지 목록 용도가 아닙니다.",
        "In a tall-narrow table, heavy users span many rows and regions, and reversed timestamps put the newest first in the prefix. One row per user becomes an unsplittable giant row, and versions are not meant as message lists."
      ],
      "concept": "tall-vs-wide-rows",
      "reference": "https://hbase.apache.org/book.html#schema.smackdown.rowscols"
    },
    {
      "prompt": [
        "프로필(작고 자주 읽음)과 원시 클릭 로그(크고, 쓰기가 많고, 드물게 읽음)를 저장한다. 접근 패턴이 이렇게 다를 때 알맞은 계획은?",
        "Store profiles (small, read often) and raw click logs (large, write-heavy, rarely read). With such different access patterns, which plan fits?"
      ],
      "choices": [
        [
          "프로필은 작은 패밀리 하나로, 클릭 로그는 별도 테이블로 분리한 뒤 플러시·컴팩션 지표 비교",
          "Keep profiles in one small family, move click logs to a separate table, then compare flush and compaction metrics"
        ],
        [
          "속성마다 패밀리를 만들어 20개 사용",
          "Create one family per attribute, 20 in total"
        ],
        [
          "클릭 로그를 프로필 행의 한정자로 무한히 추가",
          "Append click logs as unbounded qualifiers in the profile row"
        ],
        [
          "둘을 한 패밀리에 넣고 VERSIONS를 크게",
          "Put both in one family with a large VERSIONS"
        ]
      ],
      "explanation": [
        "공식 가이드는 패밀리 수를 적게 유지하라고 권합니다. 크기와 접근 빈도가 크게 다른 데이터를 한 테이블에 두면 서로의 플러시·컴팩션에 영향을 줄 수 있습니다. 별도 테이블은 각자의 키를 접근 패턴에 맞출 수도 있습니다.",
        "The reference guide advises keeping families few. Data with very different sizes and access rates can affect each other's flushes and compactions in one table. Separate tables also let each key fit its own access pattern."
      ],
      "concept": "column-family-count-plan",
      "reference": "https://hbase.apache.org/book.html#number.of.cfs"
    },
    {
      "prompt": [
        "주문은 주문ID 행 키로 조회되는데, 이메일로도 빠르게 조회해야 한다. 알맞은 계획과 검증은?",
        "Orders are read by orderId row key, but must also be looked up quickly by email. Which plan and verification fit?"
      ],
      "choices": [
        [
          "앱이 '이메일#주문ID' 인덱스 테이블을 함께 쓰고, 테이블 간 비원자성은 정합성 점검 작업으로 확인",
          "Have the app also write an 'email#orderId' index table, and check cross-table non-atomicity with a reconciliation job"
        ],
        [
          "요청마다 이메일 값 필터로 전체 스캔",
          "Full-scan with an email value filter on each request"
        ],
        [
          "'email' 패밀리를 추가하면 자동으로 색인됨",
          "Add an 'email' family, which is indexed automatically"
        ],
        [
          "블룸 필터로 이메일 검색",
          "Search emails with a Bloom filter"
        ]
      ],
      "explanation": [
        "HBase에는 값에 대한 내장 보조 인덱스가 없어 다른 키로 정렬된 인덱스 테이블이 필요합니다. 두 테이블 쓰기는 원자적이지 않으므로 불일치를 찾는 검증이 계획에 포함돼야 합니다.",
        "HBase has no built-in secondary index on values, so an index table keyed differently is needed. Writes to two tables are not atomic, so the plan must include mismatch checks."
      ],
      "concept": "secondary-index-table",
      "reference": "https://hbase.apache.org/book.html#secondary.indexes"
    },
    {
      "prompt": [
        "운영 중인 클러스터에 5TB 과거 데이터를 새 테이블로 들여와야 한다. 서비스 영향을 줄이는 계획은?",
        "5 TB of historical data must be imported into a new table on a live cluster. Which plan minimizes service impact?"
      ],
      "choices": [
        [
          "키 분포에 맞춰 사전 분할하고 HFile을 만들어 벌크 로드한 뒤 리전 크기 분포와 행 수 검증",
          "Pre-split to the key distribution, generate HFiles and bulk load, then verify region sizes and row counts"
        ],
        [
          "분할 없이 단일 클라이언트가 키 순서대로 Put",
          "Insert with Puts from one client in key order, without splits"
        ],
        [
          "SKIP_WAL Put으로 최대한 빠르게 쓰기",
          "Write as fast as possible with SKIP_WAL Puts"
        ],
        [
          "입력하는 동안 컴팩션을 영구 비활성화",
          "Permanently disable compactions during the import"
        ]
      ],
      "explanation": [
        "벌크 로드는 미리 만든 HFile을 바로 넣어 일반 쓰기 경로의 부하를 피하고, 사전 분할은 파일을 여러 리전에 나눕니다. 정렬된 Put은 리전 하나에 몰리고, SKIP_WAL은 장애 시 손실 위험이 있습니다.",
        "Bulk loading adds prepared HFiles and avoids the normal write path, while pre-splitting spreads files across regions. Sorted Puts pile into one region, and SKIP_WAL risks loss on failure."
      ],
      "concept": "bulk-load-plan",
      "reference": "https://hbase.apache.org/book.html#arch.bulk.load"
    },
    {
      "prompt": [
        "규정상 이벤트는 90일 뒤 조회되지 않아야 하고 저장소에서도 제거돼야 한다. 알맞은 계획과 검증은?",
        "Policy: events must be unreadable after 90 days and removed from storage. Which plan and verification fit?"
      ],
      "choices": [
        [
          "패밀리 TTL 90일, 메이저 컴팩션이 실제로 실행되게 한 뒤 오래된 셀 조회와 파일 나이 확인",
          "Set family TTL to 90 days, ensure major compactions actually run, then check old-cell reads and file ages"
        ],
        [
          "VERSIONS => 90으로 설정",
          "Set VERSIONS => 90"
        ],
        [
          "TTL 90일과 MIN_VERSIONS => 1을 함께 설정",
          "Set TTL to 90 days together with MIN_VERSIONS => 1"
        ],
        [
          "매일 스냅샷을 찍어 보관",
          "Take and keep a daily snapshot"
        ]
      ],
      "explanation": [
        "TTL은 만료 셀을 즉시 읽기에서 숨기고, 물리적 제거는 컴팩션 때 일어나므로 컴팩션 실행을 검증해야 합니다. VERSIONS는 시간이 아니라 개수이고, MIN_VERSIONS는 만료 셀을 남기며, 스냅샷은 오래된 파일을 계속 보존합니다.",
        "TTL hides expired cells immediately, and physical removal happens in compaction, so verify that compactions run. VERSIONS counts versions, not time; MIN_VERSIONS retains expired cells; snapshots keep old files alive."
      ],
      "concept": "ttl-retention-plan",
      "reference": "https://hbase.apache.org/book.html#ttl"
    },
    {
      "prompt": [
        "인기 페이지 하나의 조회수 행에 초당 2만 번의 Increment가 몰려 리전 하나가 포화된다. 알맞은 계획은?",
        "One popular page's counter row receives 20,000 Increments per second, saturating one region. Which plan fits?"
      ],
      "choices": [
        [
          "'<샤드>#pageId' 행 N개로 나누고 샤드 접두사로 사전 분할, 무작위 샤드 증가 후 읽을 때 합산, 서버별 요청 분포 확인",
          "Split into N rows '<shard>#pageId', pre-split on the shard prefix, increment a random shard, sum on read, and check per-server request distribution"
        ],
        [
          "VERSIONS를 늘려 증가를 버전으로 분산",
          "Raise VERSIONS to spread increments across versions"
        ],
        [
          "한 셀을 checkAndPut 재시도 루프로 갱신",
          "Update the one cell with a checkAndPut retry loop"
        ],
        [
          "패밀리를 추가해 같은 행에 카운터 복제",
          "Add families to duplicate the counter within the same row"
        ]
      ],
      "explanation": [
        "한 행은 한 리전에만 있으므로 같은 행의 패밀리나 버전으로는 부하가 나뉘지 않습니다. 샤드 번호를 키 앞에 두고 분할하면 쓰기가 여러 리전으로 퍼지며, 대가는 읽을 때 N개 셀을 합산하는 것입니다.",
        "A row lives in one region, so families or versions in that row cannot spread load. Prefixing a shard number and splitting on it spreads writes across regions, at the cost of summing N cells on read."
      ],
      "concept": "counter-sharding",
      "reference": "https://hbase.apache.org/book.html#rowkey.design"
    },
    {
      "prompt": [
        "결제 서비스와 취소 서비스가 같은 주문 행의 status를 동시에 바꿀 수 있다. '결제 완료 후 취소'를 막는 계획은?",
        "Payment and cancel services may change the same order row's status concurrently. Which plan prevents cancelling after payment?"
      ],
      "choices": [
        [
          "status가 'NEW'일 때만 바꾸는 checkAndMutate를 쓰고, 동시 요청 테스트로 하나만 성공하는지 확인",
          "Use checkAndMutate that changes status only if it is 'NEW', and test concurrent requests to confirm only one succeeds"
        ],
        [
          "Get으로 확인한 뒤 일반 Put으로 변경",
          "Check with a Get, then change with a plain Put"
        ],
        [
          "결제와 취소를 다른 행에 기록하고 나중에 비교",
          "Record payment and cancel in different rows and compare later"
        ],
        [
          "status 버전 수를 늘려 마지막 값을 채택",
          "Increase status versions and accept the last value"
        ]
      ],
      "explanation": [
        "checkAndMutate는 한 행에서 조건 확인과 변경을 원자적으로 수행합니다. Get 뒤 Put은 그 사이에 다른 쓰기가 끼어들 수 있고, 다른 행에 나눈 기록에는 원자성이 없습니다.",
        "checkAndMutate atomically checks and changes within one row. A Get then Put lets another write slip in between, and records split across rows have no atomicity."
      ],
      "concept": "conditional-row-update",
      "reference": "https://hbase.apache.org/apidocs/org/apache/hadoop/hbase/client/Table.html"
    },
    {
      "prompt": [
        "재해 대비로 두 번째 클러스터에 HBase 복제를 구성한다. 계획에 반영할 전제와 검증은?",
        "HBase replication to a second cluster is set up for disaster recovery. Which assumption and verification belong in the plan?"
      ],
      "choices": [
        [
          "복제는 비동기라 장애 전환 시 최근 쓰기가 빠질 수 있으므로 복제 지연을 감시하고 전환 절차를 연습",
          "Replication is asynchronous, so recent writes may be missing on failover; monitor replication lag and rehearse failover"
        ],
        [
          "복제는 동기식이라 손실이 없으므로 감시가 필요 없음",
          "Replication is synchronous and lossless, so no monitoring is needed"
        ],
        [
          "복제가 있으니 스냅샷 백업은 필요 없음",
          "Replication makes snapshot backups unnecessary"
        ],
        [
          "복제가 원본 키 설계의 핫스폿을 해결",
          "Replication fixes hotspots in the source key design"
        ]
      ],
      "explanation": [
        "클러스터 간 복제는 WAL 편집을 비동기로 보내므로 대상 클러스터가 늦습니다. 실수로 지운 데이터도 그대로 복제되므로 백업을 대신하지 못합니다.",
        "Cluster replication ships WAL edits asynchronously, so the peer lags behind. Mistaken deletes replicate too, so replication does not replace backups."
      ],
      "concept": "async-replication-dr",
      "reference": "https://hbase.apache.org/book.html#_cluster_replication"
    },
    {
      "prompt": [
        "기존 테이블의 키를 '날짜#사용자'에서 '사용자#날짜'로 바꿔야 한다. 서비스 중단을 줄이는 계획은?",
        "An existing table's keys must change from 'date#user' to 'user#date'. Which plan reduces service disruption?"
      ],
      "choices": [
        [
          "새 키로 새 테이블을 만들어 이중 쓰기, 과거 데이터 이관, 행 수·샘플 비교 후 읽기 전환",
          "Create a new table with the new key, dual-write, backfill history, compare counts and samples, then switch reads"
        ],
        [
          "alter로 기존 행 키 형식을 변경",
          "Change the existing row key format with alter"
        ],
        [
          "행 키를 제자리에서 이름 변경",
          "Rename row keys in place"
        ],
        [
          "새 키를 한정자로 추가해 정렬 순서를 변경",
          "Add the new key as a qualifier to change sort order"
        ]
      ],
      "explanation": [
        "행 키는 제자리에서 바꿀 수 없어 삭제 후 다시 써야 하며, 정렬은 오직 행 키로 정해집니다. 새 테이블에 이중 쓰기하고 이관을 검증한 뒤 전환하는 방식이 안전합니다.",
        "Row keys cannot be changed in place; rows must be deleted and rewritten, and sort order follows only the row key. Dual-writing to a new table and verifying the backfill before switching is safer."
      ],
      "concept": "rowkey-migration",
      "reference": "https://hbase.apache.org/book.html#rowkey.design"
    }
  ]
} satisfies AuthoredLesson;
