import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "예외·로그·지표 같은 구체적 증거에서 HBase 문제의 원인을 근거 있게 진단한다.",
    "Diagnose HBase problems from concrete evidence such as exceptions, logs and metrics, without unsupported leaps."
  ],
  "example": "RegionTooBusyException: Over memstore limit, regionName=orders,...\nNoSuchColumnFamilyException: Column family meta does not exist in region orders,...",
  "questions": [
    {
      "prompt": [
        "패밀리 'd'만 있는 orders 테이블에서 put 'orders', 'o1', 'meta:src', 'web'이 NoSuchColumnFamilyException으로 실패했다. 원인은?",
        "The orders table has only family 'd'. put 'orders', 'o1', 'meta:src', 'web' fails with NoSuchColumnFamilyException. What is the cause?"
      ],
      "choices": [
        [
          "'meta' 패밀리가 테이블 스키마에 없다",
          "Family 'meta' is not in the table schema"
        ],
        [
          "한정자 'src'를 먼저 선언하지 않았다",
          "Qualifier 'src' was not declared first"
        ],
        [
          "행 'o1'이 아직 없다",
          "Row 'o1' does not exist yet"
        ],
        [
          "값 'web'이 너무 짧다",
          "The value 'web' is too short"
        ]
      ],
      "explanation": [
        "Put 대상 패밀리는 테이블에 정의되어 있어야 합니다. 한정자는 선언이 필요 없고 새 행에 대한 Put도 정상입니다. alter로 패밀리를 추가하거나 기존 'd'를 써야 합니다.",
        "A Put's family must exist in the table. Qualifiers need no declaration, and Puts to new rows are normal. Add the family with alter or use 'd'."
      ],
      "concept": "missing-column-family",
      "reference": "https://hbase.apache.org/book.html#columnfamily"
    },
    {
      "prompt": [
        "지표상 RS1이 쓰기 요청의 95%를 처리하고 다른 서버는 한가하다. 행 키 예: '20261218T101500-sensor7'. 가장 근거 있는 진단은?",
        "Metrics: RS1 handles 95% of write requests while the others idle. Sample key: '20261218T101500-sensor7'. Which diagnosis is best supported?"
      ],
      "choices": [
        [
          "시각으로 시작하는 증가 키라 새 쓰기가 마지막 리전 하나에 몰린다",
          "Keys start with an increasing time, so new writes pile into the last region"
        ],
        [
          "VERSIONS가 너무 작아 쓰기가 몰린다",
          "VERSIONS is too small, concentrating writes"
        ],
        [
          "블록 캐시가 꺼져 있다",
          "The block cache is disabled"
        ],
        [
          "패밀리가 하나뿐이라 서버 한 대만 쓸 수 있다",
          "With one family, only one server can accept writes"
        ]
      ],
      "explanation": [
        "단조 증가 키는 항상 키 공간 끝으로 들어가, 그 구간 리전을 가진 서버 하나에 몰립니다. 버전 수, 캐시, 패밀리 수는 쓰기 분포를 이렇게 치우치게 하지 않습니다.",
        "Monotonically increasing keys always land at the end of the key space, on the one server hosting that region. Versions, caching and family count do not skew writes this way."
      ],
      "concept": "monotonic-key-hotspot",
      "reference": "https://hbase.apache.org/book.html#rowkey.design"
    },
    {
      "prompt": [
        "스캐너 캐싱이 1000행이고, 행마다 외부 API(약 100ms)를 호출한다. 수 분 뒤 다음 next()에서 스캐너 리스 만료 오류가 난다. 원인은?",
        "Scanner caching is 1000 rows, and each row triggers an external API call (~100 ms). Minutes later, the next next() fails with a scanner lease-expired error. What is the cause?"
      ],
      "choices": [
        [
          "next() 호출 사이 간격이 스캐너 타임아웃을 넘었다",
          "The gap between next() calls exceeded the scanner timeout"
        ],
        [
          "리전 분할로 데이터가 삭제됐다",
          "A region split deleted the data"
        ],
        [
          "WAL이 손상됐다",
          "The WAL is corrupted"
        ],
        [
          "필터 문법이 잘못됐다",
          "The filter syntax is wrong"
        ]
      ],
      "explanation": [
        "1000행 × 100ms ≈ 100초 동안 next()를 호출하지 않아 서버 쪽 스캐너 리스가 만료됩니다. 캐싱을 줄이거나 처리를 스캔 루프 밖으로 빼야 하며, 분할이나 WAL과는 무관합니다.",
        "1000 rows × 100 ms ≈ 100 s without calling next(), so the server-side scanner lease expires. Lower caching or move the work out of the scan loop; splits and the WAL are unrelated."
      ],
      "concept": "scanner-lease-timeout",
      "reference": "https://hbase.apache.org/book.html#trouble.client.scantimeout"
    },
    {
      "prompt": [
        "RegionServer 로그에 'Detected pause in JVM ... approximately 95000ms'가 찍힌 직후 ZooKeeper 세션이 만료되고 서버가 중단됐다. 가장 근거 있는 진단은?",
        "A RegionServer log shows 'Detected pause in JVM ... approximately 95000ms', then a ZooKeeper session expiry and the server aborts. Which diagnosis is best supported?"
      ],
      "choices": [
        [
          "긴 GC 정지가 ZooKeeper 세션 시간을 넘어 서버가 죽은 것으로 처리됐다",
          "A long GC pause outlasted the ZooKeeper session, so the server was declared dead"
        ],
        [
          "행 키 핫스폿 때문에 데이터가 손실됐다",
          "A row-key hotspot caused data loss"
        ],
        [
          "TTL 만료로 리전이 닫혔다",
          "TTL expiry closed the regions"
        ],
        [
          "블룸 필터 거짓 양성이 중단을 일으켰다",
          "Bloom filter false positives caused the abort"
        ]
      ],
      "explanation": [
        "95초 정지 동안 하트비트가 끊겨 세션이 만료되면, 마스터는 리전을 재할당하고 서버는 스스로 중단합니다. 다음 단계는 GC와 힙 설정 점검이며, TTL이나 블룸 필터는 이 증거와 연결되지 않습니다.",
        "During a 95 s pause, heartbeats stop and the session expires; the master reassigns regions and the server aborts. Next, inspect GC and heap settings; TTL and Bloom filters do not fit this evidence."
      ],
      "concept": "gc-pause-session-expiry",
      "reference": "https://hbase.apache.org/book.html#trouble.rs.runtime.zkexpired"
    },
    {
      "prompt": [
        "오늘 행 r1을 삭제한 뒤, 백업에서 지난주 타임스탬프를 명시해 r1을 다시 Put했다. Put은 성공했지만 Get은 비어 있다. 원인은?",
        "Row r1 was deleted today. Then r1 was re-Put from a backup with an explicit last-week timestamp. The Put succeeds, but Get is empty. Why?"
      ],
      "choices": [
        [
          "삭제 마커가 그 시각 이하 타임스탬프의 Put을 가린다",
          "The delete marker masks Puts with timestamps at or before it"
        ],
        [
          "Put이 비동기라 아직 반영되지 않았다",
          "Puts are asynchronous and not applied yet"
        ],
        [
          "삭제된 행 키는 다시 쓸 수 없다",
          "Deleted row keys can never be reused"
        ],
        [
          "백업 값의 길이가 달라 버려졌다",
          "The backup value was dropped for its length"
        ]
      ],
      "explanation": [
        "삭제는 툼스톤을 남기고, 메이저 컴팩션이 툼스톤을 없앨 때까지 그 타임스탬프 이하의 셀을 가립니다. 현재 시각으로 쓰면 보이며, 성공한 Put은 즉시 읽을 수 있습니다.",
        "A delete leaves a tombstone that masks cells with older-or-equal timestamps until major compaction removes it. Writing with a current timestamp makes the data visible; acknowledged Puts are readable immediately."
      ],
      "concept": "delete-masks-puts",
      "reference": "https://hbase.apache.org/book.html#versions"
    },
    {
      "prompt": [
        "쓰기 폭주 중 'RegionTooBusyException: Over memstore limit'이 반복된다. 이 증거로 말할 수 있는 것은?",
        "During a write burst, 'RegionTooBusyException: Over memstore limit' repeats. What does this evidence support?"
      ],
      "choices": [
        [
          "리전 MemStore가 차단 한도에 닿아 플러시가 따라잡을 때까지 쓰기가 막혔다",
          "The region's MemStore hit its blocking limit, so writes stall until flushes catch up"
        ],
        [
          "테이블이 비활성화됐다",
          "The table was disabled"
        ],
        [
          "행 키가 최대 길이를 넘었다",
          "A row key exceeded the maximum length"
        ],
        [
          "클라이언트의 메타 캐시가 낡았다",
          "The client's meta cache is stale"
        ]
      ],
      "explanation": [
        "이 예외는 MemStore가 차단 크기를 넘었다는 신호입니다. 쓰기 속도, 플러시·컴팩션 지연, 쓰기 분산을 살펴야 하며, 비활성 테이블이나 낡은 위치 정보는 다른 오류를 냅니다.",
        "This exception signals the MemStore exceeded its blocking size. Examine write rate, flush and compaction lag, and write distribution; disabled tables and stale locations raise different errors."
      ],
      "concept": "memstore-blocking",
      "reference": "https://hbase.apache.org/book.html#store.memstore"
    },
    {
      "prompt": [
        "밸런서가 리전을 옮긴 직후 일부 요청에 NotServingRegionException이 기록됐지만, 재시도 후 모두 성공했다. 해석은?",
        "Right after the balancer moved regions, some requests logged NotServingRegionException, yet all succeeded on retry. How should this be read?"
      ],
      "choices": [
        [
          "클라이언트가 캐시한 리전 위치가 낡아 meta를 다시 조회했다",
          "The client's cached region location was stale, so it re-read meta"
        ],
        [
          "옮겨진 리전의 데이터가 손실됐다",
          "Data in the moved regions was lost"
        ],
        [
          "테이블이 영구적으로 비활성화됐다",
          "The table was permanently disabled"
        ],
        [
          "행 키 형식이 잘못됐다",
          "The row key format is invalid"
        ]
      ],
      "explanation": [
        "리전이 이동하면 이전 서버는 요청을 거부하고, 클라이언트는 위치를 갱신해 재시도합니다. 재시도가 성공했다는 점은 데이터 손실이나 키 오류가 아니라는 근거입니다.",
        "After a move, the old server rejects requests and the client refreshes the location and retries. Successful retries argue against data loss or key errors."
      ],
      "concept": "stale-region-location",
      "reference": "https://hbase.apache.org/book.html#architecture.client"
    },
    {
      "prompt": [
        "패밀리를 COMPRESSION => 'SNAPPY'로 바꾼 뒤 일부 서버에서만 리전 열기가 실패하고, 그 서버 로그에 압축 코덱 테스트 실패가 있다. 진단은?",
        "After altering a family to COMPRESSION => 'SNAPPY', regions fail to open only on some servers, and their logs show a compression codec test failure. Diagnosis?"
      ],
      "choices": [
        [
          "해당 서버들이 Snappy 코덱(네이티브 라이브러리)을 불러오지 못한다",
          "Those servers cannot load the Snappy codec (native library)"
        ],
        [
          "Snappy는 행 키에만 적용된다",
          "Snappy applies only to row keys"
        ],
        [
          "압축을 바꾸면 VERSIONS가 0이 된다",
          "Changing compression sets VERSIONS to 0"
        ],
        [
          "모든 서버의 데이터가 손상됐다",
          "Data is corrupted on every server"
        ]
      ],
      "explanation": [
        "실패가 일부 서버에만 있고 코덱 테스트가 실패했으므로, 그 서버들의 코덱 설치가 의심됩니다. 압축을 바꾸기 전에 모든 서버에서 CompressionTest로 확인해야 합니다.",
        "Failures limited to some servers with a failed codec test point to codec installation there. Verify with CompressionTest on every server before changing compression."
      ],
      "concept": "compression-codec-availability",
      "reference": "https://hbase.apache.org/book.html#compression"
    },
    {
      "prompt": [
        "'user1'의 행만 읽으려고 STARTROW => 'user1', STOPROW => 'user2'로 스캔했더니 'user10', 'user15' 행도 섞였다. 원인은?",
        "To read only user 'user1', a scan used STARTROW => 'user1', STOPROW => 'user2', but rows 'user10' and 'user15' also appeared. Why?"
      ],
      "choices": [
        [
          "사전순으로 'user10'이 'user1'과 'user2' 사이에 오고 키에 구분자가 없다",
          "Lexicographically 'user10' sorts between 'user1' and 'user2', and keys lack a delimiter"
        ],
        [
          "정지 행이 포함 범위라서",
          "The stop row is inclusive"
        ],
        [
          "리전 분할로 행이 복제돼서",
          "A region split duplicated rows"
        ],
        [
          "블룸 필터 거짓 양성 때문에",
          "Bloom filter false positives"
        ]
      ],
      "explanation": [
        "바이트 비교에서 'user10'은 'user1'로 시작하므로 범위 안에 듭니다. 'user1#'처럼 구분자를 두거나 고정 폭 ID를 쓰고 그 접두사로 스캔해야 합니다.",
        "Byte comparison places 'user10' inside the range because it starts with 'user1'. Use a delimiter such as 'user1#' or fixed-width IDs, and scan that prefix."
      ],
      "concept": "prefix-delimiter",
      "reference": "https://hbase.apache.org/book.html#rowkey.design"
    },
    {
      "prompt": [
        "야간 전체 테이블 MapReduce 스캔 동안 온라인 Get의 블록 캐시 적중률이 급락하고 지연이 커진다. 먼저 확인할 것은?",
        "During a nightly full-table MapReduce scan, online Gets' block cache hit ratio drops sharply and latency rises. What should be checked first?"
      ],
      "choices": [
        [
          "스캔이 읽은 블록으로 캐시를 채우는지(setCacheBlocks)",
          "Whether the scan fills the block cache with what it reads (setCacheBlocks)"
        ],
        [
          "패밀리의 VERSIONS 값",
          "The family's VERSIONS value"
        ],
        [
          "테이블의 네임스페이스",
          "The table's namespace"
        ],
        [
          "행의 TTL 설정",
          "The rows' TTL setting"
        ]
      ],
      "explanation": [
        "한 번만 읽는 대량 스캔이 블록을 캐시하면, 온라인 조회에 필요한 자주 쓰는 블록이 밀려납니다. MapReduce 스캔에서는 블록 캐시를 끄도록 권장합니다.",
        "A one-pass bulk scan that caches blocks evicts the hot blocks online reads need. Disabling block caching is recommended for MapReduce scans."
      ],
      "concept": "scan-block-cache-pollution",
      "reference": "https://hbase.apache.org/book.html#mapreduce.example"
    }
  ]
} satisfies AuthoredLesson;
