import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "원자성 경계, 키 범위 경계, 버전·만료 규칙, 내구성 옵션의 예외 상황을 정확히 검증한다.",
    "Verify edge cases at atomicity boundaries, key-range boundaries, version and expiry rules, and durability options."
  ],
  "example": "region  start  end\nR1      ''     'g'\nR2      'g'    'p'\nR3      'p'    ''",
  "questions": [
    {
      "prompt": [
        "한 배치에 행 A의 Put과 행 B의 Put을 보냈다. B를 담당한 서버가 실패해 재시도도 소진됐다. 가능한 최종 상태는?",
        "One batch sends a Put for row A and a Put for row B. B's server fails and retries are exhausted. What final state is possible?"
      ],
      "choices": [
        [
          "A는 기록되고 B는 기록되지 않음",
          "A is written and B is not"
        ],
        [
          "A도 자동 롤백되어 둘 다 없음이 보장됨",
          "A is guaranteed rolled back, so neither exists"
        ],
        [
          "B가 실패해도 배치 전체가 성공으로 보고됨",
          "The whole batch reports success despite B"
        ],
        [
          "두 행이 한 트랜잭션으로 묶여 함께 재시도됨",
          "Both rows retry together as one transaction"
        ]
      ],
      "explanation": [
        "원자성은 행 단위입니다. 다른 행의 쓰기는 각자 성공·실패하므로 부분 성공을 감지하고 처리해야 합니다.",
        "Atomicity is per row. Writes to different rows succeed or fail independently, so partial success must be detected and handled."
      ],
      "concept": "cross-row-non-atomic",
      "reference": "https://hbase.apache.org/acid-semantics.html"
    },
    {
      "prompt": [
        "긴 스캔 도중 다른 클라이언트가 행 r5와 r50을 갱신했다(스캔은 이미 r5를 지났다). 스캔 결과에 대해 보장되는 것은?",
        "During a long scan, another client updates rows r5 and r50; the scan has already passed r5. What is guaranteed about the scan results?"
      ],
      "choices": [
        [
          "반환된 각 행은 일관되지만 테이블 전체의 한 시점 모습은 아니다",
          "Each returned row is consistent, but the scan is not a point-in-time view of the table"
        ],
        [
          "스캔 시작 시점의 테이블 전체 스냅샷",
          "A table-wide snapshot as of scan start"
        ],
        [
          "한 행 안에서 한 변경의 일부 열만 새 값일 수 있다",
          "One row may show only some columns of a single mutation"
        ],
        [
          "갱신이 끝날 때까지 스캔이 멈춘다",
          "The scan blocks until the updates finish"
        ]
      ],
      "explanation": [
        "HBase 스캔은 행마다 일관된 상태를 반환하지만, 행들 사이에서 한 시점을 보장하지 않습니다. 따라서 r5는 이전 값, r50은 새 값으로 보일 수 있습니다.",
        "A scan returns each row in a consistent state but guarantees no single point in time across rows, so r5 may be old while r50 is new."
      ],
      "concept": "scan-row-consistency",
      "reference": "https://hbase.apache.org/acid-semantics.html"
    },
    {
      "prompt": [
        "리전 R2의 시작 키는 'g', 끝 키는 'p'다. 행 'g', 'oz', 'p' 중 R2에 속하는 것은?",
        "Region R2 has start key 'g' and end key 'p'. Which of rows 'g', 'oz' and 'p' belong to R2?"
      ],
      "choices": [
        [
          "'g', 'oz'",
          "'g', 'oz'"
        ],
        [
          "'oz'만",
          "'oz' only"
        ],
        [
          "'g', 'oz', 'p'",
          "'g', 'oz', 'p'"
        ],
        [
          "'oz', 'p'",
          "'oz', 'p'"
        ]
      ],
      "explanation": [
        "리전은 시작 키를 포함하고 끝 키는 포함하지 않습니다. 'p'는 다음 리전의 시작이라 R2에 속하지 않습니다.",
        "A region includes its start key and excludes its end key. 'p' starts the next region, so it is not in R2."
      ],
      "concept": "region-boundary-inclusivity",
      "reference": "https://hbase.apache.org/book.html#regions.arch"
    },
    {
      "prompt": [
        "VERSIONS => 3인 패밀리에서 한 셀에 명시적 타임스탬프 1000으로 'A'를 쓰고, 같은 타임스탬프로 'B'를 썼다. 모든 버전을 읽으면?",
        "With VERSIONS => 3, 'A' is written to one cell at explicit timestamp 1000, then 'B' at the same timestamp. Reading all versions of that cell returns?"
      ],
      "choices": [
        [
          "ts 1000의 'B' 하나",
          "Only 'B' at ts 1000"
        ],
        [
          "ts 1000의 'A'와 'B' 두 버전",
          "Two versions, 'A' and 'B', at ts 1000"
        ],
        [
          "ts 1000의 'A' 하나",
          "Only 'A' at ts 1000"
        ],
        [
          "두 번째 쓰기가 중복 타임스탬프 오류로 실패",
          "The second write fails with a duplicate-timestamp error"
        ]
      ],
      "explanation": [
        "버전은 타임스탬프로 구분됩니다. 같은 좌표·타임스탬프의 쓰기는 별도 버전이 되지 않고 마지막에 쓴 값만 읽힙니다.",
        "Versions are distinguished by timestamp. Writes at the same coordinate and timestamp do not form separate versions; only the last written value is readable."
      ],
      "concept": "same-timestamp-overwrite",
      "reference": "https://hbase.apache.org/book.html#versions"
    },
    {
      "prompt": [
        "Durability.SKIP_WAL로 쓴 Put이 성공 응답을 받았고, MemStore 플러시 전에 RegionServer가 크래시했다. 이 Put은?",
        "A Put written with Durability.SKIP_WAL was acknowledged, and the RegionServer crashed before flushing the MemStore. What happens to that Put?"
      ],
      "choices": [
        [
          "WAL 재생으로 복구할 수 없어 잃을 수 있다",
          "It can be lost, since WAL replay cannot recover it"
        ],
        [
          "WAL 재생으로 반드시 복구된다",
          "WAL replay always recovers it"
        ],
        [
          "클라이언트가 자동으로 다시 보낸다",
          "The client automatically resends it"
        ],
        [
          "다른 리전 복제본에서 항상 읽힌다",
          "It is always readable from another region replica"
        ]
      ],
      "explanation": [
        "WAL을 건너뛰면 MemStore에만 있던 편집은 크래시 뒤 복구할 수단이 없습니다. 성공 응답은 내구성을 보장하지 않으므로, 잃어도 되는 데이터에만 써야 합니다.",
        "Skipping the WAL leaves MemStore-only edits with no recovery path after a crash. The acknowledgment is not a durability guarantee, so use it only for data you can afford to lose."
      ],
      "concept": "skip-wal-durability",
      "reference": "https://hbase.apache.org/book.html#wal"
    },
    {
      "prompt": [
        "한 행에 열이 계속 추가되어 그 행 하나만으로 리전 분할 크기를 넘었다. HBase는 이 행을 어떻게 다루는가?",
        "Columns keep being added to one row until that row alone exceeds the region split size. How does HBase handle the row?"
      ],
      "choices": [
        [
          "행을 여러 리전으로 나누지 않으므로 그 행은 한 리전에 남는다",
          "It never splits a row across regions, so the row stays in one region"
        ],
        [
          "열 기준으로 행을 두 리전에 나눈다",
          "It splits the row across two regions by column"
        ],
        [
          "새 열 쓰기를 즉시 거부한다",
          "It immediately rejects writes of new columns"
        ],
        [
          "오래된 열을 자동 삭제해 크기를 맞춘다",
          "It deletes old columns to fit the size"
        ]
      ],
      "explanation": [
        "리전 경계는 행 키 사이에만 생기므로 한 행은 항상 한 리전에 있습니다. 무한히 커지는 행은 분산될 수 없으므로 행 설계로 막아야 합니다.",
        "Region boundaries fall only between row keys, so a row always lives in one region. Unbounded rows cannot be spread out and must be prevented by row design."
      ],
      "concept": "row-never-splits",
      "reference": "https://hbase.apache.org/book.html#regions.arch"
    },
    {
      "prompt": [
        "패밀리에 TTL => 1일, MIN_VERSIONS => 1이 설정됐다. 어떤 셀의 유일한 버전이 3일 전에 쓰였다. Get 결과는?",
        "A family has TTL => 1 day and MIN_VERSIONS => 1. A cell's only version was written three days ago. What does a Get return?"
      ],
      "choices": [
        [
          "그 버전이 반환된다(최소 버전은 TTL이 지나도 유지)",
          "That version, because minimum versions are kept past TTL"
        ],
        [
          "만료되어 빈 결과",
          "An empty result, since it expired"
        ],
        [
          "두 설정이 충돌해 오류",
          "A configuration-conflict error"
        ],
        [
          "다음 메이저 컴팩션 전까지만 반환",
          "Returned only until the next major compaction"
        ]
      ],
      "explanation": [
        "MIN_VERSIONS는 TTL로 만료되더라도 최소 그 수만큼 최신 버전을 남깁니다. 따라서 유일한 버전은 컴팩션 뒤에도 남고 계속 조회됩니다.",
        "MIN_VERSIONS keeps at least that many newest versions even past TTL, so the only version survives compaction and stays readable."
      ],
      "concept": "min-versions-with-ttl",
      "reference": "https://hbase.apache.org/book.html#schema.minversions"
    },
    {
      "prompt": [
        "분할 키 없이 만든 새 테이블에, RegionServer 10대 클러스터에서 대량 쓰기를 시작했다. 첫 분할 전의 쓰기 분포는?",
        "A new table created without split keys receives a heavy write load on a 10-RegionServer cluster. Before the first split, how are writes distributed?"
      ],
      "choices": [
        [
          "리전이 하나뿐이라 서버 한 대가 모든 쓰기를 받는다",
          "There is one region, so one server takes all writes"
        ],
        [
          "10대에 균등하게 나뉜다",
          "They are spread evenly across all 10 servers"
        ],
        [
          "패밀리 수만큼의 서버로 나뉜다",
          "They are split across as many servers as there are families"
        ],
        [
          "행 키 해시로 자동 분산된다",
          "They are auto-distributed by row-key hash"
        ]
      ],
      "explanation": [
        "새 테이블은 기본적으로 리전 하나로 시작해 커져야 분할됩니다. 초기 부하를 나누려면 키 분포에 맞게 미리 분할해야 합니다.",
        "A new table starts with one region and splits only as it grows. To spread the initial load, pre-split to match the key distribution."
      ],
      "concept": "single-initial-region",
      "reference": "https://hbase.apache.org/book.html#rowkey.regionsplits"
    },
    {
      "prompt": [
        "한 셀에 ts 10, 20, 30 버전이 있다(VERSIONS => 3). 시간 범위 [10, 30)을 준 Get으로 최신 1개를 읽으면?",
        "A cell has versions at ts 10, 20 and 30 (VERSIONS => 3). A Get with time range [10, 30) reads the newest one. What returns?"
      ],
      "choices": [
        [
          "ts 20의 값",
          "The value at ts 20"
        ],
        [
          "ts 30의 값",
          "The value at ts 30"
        ],
        [
          "ts 10의 값",
          "The value at ts 10"
        ],
        [
          "ts 10과 20의 값",
          "Values at ts 10 and 20"
        ]
      ],
      "explanation": [
        "시간 범위는 최솟값을 포함하고 최댓값을 제외합니다. ts 30은 빠지므로 범위 안의 최신 버전인 20이 반환됩니다.",
        "A time range includes its minimum and excludes its maximum. ts 30 is excluded, so the newest version in range, 20, returns."
      ],
      "concept": "time-range-bounds",
      "reference": "https://hbase.apache.org/apidocs/org/apache/hadoop/hbase/client/Get.html"
    },
    {
      "prompt": [
        "스냅샷 snap1을 찍은 뒤 행 100개를 삭제했다. 이후 clone_snapshot 'snap1', 'orders_copy'로 만든 테이블에는?",
        "Snapshot snap1 is taken, then 100 rows are deleted. A table is then created with clone_snapshot 'snap1', 'orders_copy'. What does it contain?"
      ],
      "choices": [
        [
          "삭제 전 상태 그대로, 100개 행 포함",
          "The pre-delete state, including the 100 rows"
        ],
        [
          "삭제가 반영되어 100개 행이 없음",
          "The deletes applied, so the 100 rows are missing"
        ],
        [
          "스냅샷 이후에 쓴 행까지 포함",
          "Also rows written after the snapshot"
        ],
        [
          "빈 테이블 구조만",
          "Only an empty table structure"
        ]
      ],
      "explanation": [
        "스냅샷은 찍은 시점의 파일을 참조하므로, 이후의 삭제와 쓰기는 클론에 반영되지 않습니다.",
        "A snapshot references the files as of when it was taken, so later deletes and writes do not appear in the clone."
      ],
      "concept": "snapshot-clone-point-in-time",
      "reference": "https://hbase.apache.org/book.html#ops.snapshots"
    }
  ]
} satisfies AuthoredLesson;
