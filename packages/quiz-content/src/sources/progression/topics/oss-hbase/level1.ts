import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "HBase의 행 키·컬럼 패밀리·리전·버전·WAL의 역할과 기본 동작을 구분한다.",
    "Distinguish the roles and basic behavior of row keys, column families, regions, versions and the WAL."
  ],
  "example": "create 'orders', 'd'\nput 'orders', 'o-1001', 'd:status', 'PAID'\nget 'orders', 'o-1001'",
  "questions": [
    {
      "prompt": [
        "주문 테이블에서 주문 'o-1001' 한 건을 Get으로 바로 읽어야 한다. HBase가 행을 직접 찾는 기준은?",
        "An orders table must read order 'o-1001' directly with a Get. What does HBase use to locate that row?"
      ],
      "choices": [
        [
          "행 키 'o-1001'",
          "The row key 'o-1001'"
        ],
        [
          "컬럼 한정자 'd:status'",
          "The column qualifier 'd:status'"
        ],
        [
          "셀의 타임스탬프",
          "The cell timestamp"
        ],
        [
          "컬럼 패밀리 이름 'd'",
          "The column family name 'd'"
        ]
      ],
      "explanation": [
        "Get은 행 키로 행을 찾습니다. 패밀리·한정자·타임스탬프는 찾은 행 안의 셀을 고를 뿐 행 위치를 정하지 않습니다.",
        "A Get locates a row by its row key. Family, qualifier and timestamp select cells inside that row; they do not locate it."
      ],
      "concept": "hbase-row-key-lookup",
      "reference": "https://hbase.apache.org/book.html#datamodel"
    },
    {
      "prompt": [
        "패밀리 'd'만 있는 테이블에 스키마 변경 없이 'd:coupon' 셀을 처음 썼더니 성공했다. 이 결과가 보여 주는 것은?",
        "A table has only family 'd'. Writing a new 'd:coupon' cell without any schema change succeeds. What does this show?"
      ],
      "choices": [
        [
          "한정자는 쓰기 시점에 생기지만 패밀리는 스키마에 미리 정의된다",
          "Qualifiers appear at write time, while families are predefined in the schema"
        ],
        [
          "한정자도 미리 선언해야 하는데 자동으로 선언됐다",
          "Qualifiers must be predeclared and were auto-declared"
        ],
        [
          "Put이 새 컬럼 패밀리 'coupon'을 만들었다",
          "The Put created a new column family named 'coupon'"
        ],
        [
          "새 한정자마다 별도의 리전이 만들어졌다",
          "Each new qualifier created a separate region"
        ]
      ],
      "explanation": [
        "컬럼 패밀리는 테이블 스키마의 일부이고, 그 안의 한정자는 Put할 때 자유롭게 추가됩니다. 'coupon'은 새 패밀리가 아니라 'd' 안의 한정자입니다.",
        "Column families belong to the table schema; qualifiers inside them can be added freely by Puts. 'coupon' is a qualifier inside 'd', not a new family."
      ],
      "concept": "column-family-vs-qualifier",
      "reference": "https://hbase.apache.org/book.html#columnfamily"
    },
    {
      "prompt": [
        "테이블의 행 키 'a'부터 'm' 직전까지가 한 묶음으로 한 RegionServer에서 서비스된다. 이 단위는?",
        "A table's rows from key 'a' up to, but not including, 'm' are served together by one RegionServer. What is this unit?"
      ],
      "choices": [
        [
          "리전: 정렬된 연속 행 키 구간",
          "A region: a contiguous range of sorted row keys"
        ],
        [
          "컬럼 패밀리: 모든 서버에 복제된 열 묶음",
          "A column family copied to every server"
        ],
        [
          "네임스페이스: 테이블 이름 묶음",
          "A namespace: a grouping of table names"
        ],
        [
          "셀 버전: 같은 셀의 시점별 값",
          "A cell version: one cell's value at a point in time"
        ]
      ],
      "explanation": [
        "리전은 시작 키부터 끝 키 직전까지의 연속 행 범위이며, 한 시점에 RegionServer 하나가 담당합니다. 패밀리나 버전은 행 범위를 나누지 않습니다.",
        "A region is a contiguous row range from its start key up to its end key, served by one RegionServer at a time. Families and versions do not partition row ranges."
      ],
      "concept": "region-key-range",
      "reference": "https://hbase.apache.org/book.html#regions.arch"
    },
    {
      "prompt": [
        "HBase 테이블 안에서 행은 어떤 순서로 저장·조회되는가?",
        "In what order are rows stored and scanned within an HBase table?"
      ],
      "choices": [
        [
          "행 키 바이트의 사전순",
          "Lexicographic order of row key bytes"
        ],
        [
          "삽입된 시간 순서",
          "The order in which rows were inserted"
        ],
        [
          "각 행의 최신 셀 타임스탬프 순서",
          "The order of each row's newest cell timestamp"
        ],
        [
          "행 키를 숫자로 해석한 크기 순",
          "Numeric order of row keys read as numbers"
        ]
      ],
      "explanation": [
        "행은 행 키 바이트를 사전순으로 비교해 정렬됩니다. 입력 시각이나 숫자 의미는 고려되지 않으므로 숫자 키는 자릿수를 맞추는 등의 설계가 필요합니다.",
        "Rows sort by comparing row key bytes lexicographically. Insert time and numeric meaning are ignored, so numeric keys need design such as fixed width."
      ],
      "concept": "lexicographic-row-order",
      "reference": "https://hbase.apache.org/book.html#rowkey.design"
    },
    {
      "prompt": [
        "HBase에 저장된 값 하나를 정확히 지정하는 좌표 조합은?",
        "Which coordinates identify exactly one stored HBase value?"
      ],
      "choices": [
        [
          "행 키 + 패밀리:한정자 + 타임스탬프",
          "Row key + family:qualifier + timestamp"
        ],
        [
          "행 키만",
          "The row key alone"
        ],
        [
          "테이블 이름 + 컬럼 패밀리",
          "Table name + column family"
        ],
        [
          "리전 이름 + 한정자",
          "Region name + qualifier"
        ]
      ],
      "explanation": [
        "셀은 행, 컬럼(패밀리:한정자), 버전(타임스탬프)으로 지정됩니다. 행 키만으로는 여러 열과 버전이 남아 값 하나로 정해지지 않습니다.",
        "A cell is addressed by row, column (family:qualifier) and version (timestamp). A row key alone still leaves many columns and versions."
      ],
      "concept": "cell-coordinates",
      "reference": "https://hbase.apache.org/book.html#datamodel"
    },
    {
      "prompt": [
        "여러 버전이 저장된 셀을 버전 옵션 없이 Get하면 무엇을 돌려받는가?",
        "A cell has several stored versions. What does a Get without version options return?"
      ],
      "choices": [
        [
          "타임스탬프가 가장 큰 최신 버전 하나",
          "The single newest version, with the highest timestamp"
        ],
        [
          "저장된 모든 버전",
          "Every stored version"
        ],
        [
          "가장 오래된 버전 하나",
          "The single oldest version"
        ],
        [
          "버전이 여럿이라 오류",
          "An error, because several versions exist"
        ]
      ],
      "explanation": [
        "기본 Get은 최신 버전 하나만 반환합니다. 여러 버전이 필요하면 읽을 버전 수를 명시해야 하며, 버전이 여럿이라고 오류가 나지는 않습니다.",
        "By default a Get returns only the newest version. Reading more requires explicitly requesting them; multiple versions are never an error."
      ],
      "concept": "default-version-read",
      "reference": "https://hbase.apache.org/book.html#versions"
    },
    {
      "prompt": [
        "사용자 행 'u1'에는 'p:phone' 셀이 한 번도 쓰이지 않았다. HBase가 이 빈 열을 위해 저장하는 것은?",
        "No 'p:phone' cell was ever written for user row 'u1'. What does HBase store for this empty column?"
      ],
      "choices": [
        [
          "아무것도 저장하지 않는다",
          "Nothing at all"
        ],
        [
          "null을 표시하는 셀",
          "A placeholder cell holding null"
        ],
        [
          "빈 문자열 값을 가진 셀",
          "A cell holding an empty string"
        ],
        [
          "패밀리 크기만큼 예약된 공간",
          "Reserved space sized for the family"
        ]
      ],
      "explanation": [
        "HBase 테이블은 희소하게 저장되어 없는 셀은 공간을 차지하지 않습니다. 빈 값을 일부러 쓰지 않는 한 저장되는 것이 없습니다.",
        "HBase tables are sparse: absent cells take no storage. Nothing is stored unless an empty value is written explicitly."
      ],
      "concept": "sparse-storage",
      "reference": "https://hbase.apache.org/book.html#conceptual.view"
    },
    {
      "prompt": [
        "RegionServer의 WAL(Write-Ahead Log)이 맡는 역할은?",
        "What role does a RegionServer's Write-Ahead Log (WAL) play?"
      ],
      "choices": [
        [
          "아직 파일로 플러시되지 않은 편집을 장애 후 복구할 수 있게 기록",
          "Recording edits so those not yet flushed to files can be recovered after a crash"
        ],
        [
          "자주 읽는 블록을 메모리에 캐시",
          "Caching frequently read blocks in memory"
        ],
        [
          "각 리전이 어느 서버에 있는지 기록",
          "Recording which server hosts each region"
        ],
        [
          "컴팩션이 끝난 HFile을 영구 보관",
          "Permanently holding compacted HFiles"
        ]
      ],
      "explanation": [
        "쓰기는 WAL에 기록된 뒤 MemStore에 반영됩니다. 서버가 죽으면 WAL을 재생해 MemStore에만 있던 편집을 복구합니다. 읽기 캐시와 리전 위치 기록은 다른 구성요소의 역할입니다.",
        "Writes go to the WAL and then the MemStore. After a crash, the WAL is replayed to recover MemStore-only edits. Read caching and region locations belong to other components."
      ],
      "concept": "write-ahead-log",
      "reference": "https://hbase.apache.org/book.html#wal"
    },
    {
      "prompt": [
        "클라이언트가 행 'k42'를 담당하는 RegionServer를 처음 찾을 때 조회하는 카탈로그는?",
        "A client looks up, for the first time, which RegionServer hosts row 'k42'. Which catalog does it consult?"
      ],
      "choices": [
        [
          "hbase:meta 테이블(결과는 클라이언트가 캐시)",
          "The hbase:meta table, whose results the client caches"
        ],
        [
          "해당 서버의 WAL",
          "The server's WAL"
        ],
        [
          "컬럼 패밀리 설정",
          "The column family descriptor"
        ],
        [
          "리전의 MemStore",
          "The region's MemStore"
        ]
      ],
      "explanation": [
        "hbase:meta에는 각 리전의 키 범위와 서버 위치가 있습니다. 클라이언트는 이를 캐시하고 리전이 옮겨지면 다시 조회합니다.",
        "hbase:meta records each region's key range and server. Clients cache it and look it up again when a region moves."
      ],
      "concept": "hbase-meta-catalog",
      "reference": "https://hbase.apache.org/book.html#arch.catalog"
    },
    {
      "prompt": [
        "기본 설정의 HBase에서 원자적으로(전부 또는 전무) 적용되는 쓰기는?",
        "With default settings, which HBase write is applied atomically (all or nothing)?"
      ],
      "choices": [
        [
          "같은 행의 여러 열을 바꾸는 Put 하나",
          "One Put changing several columns of the same row"
        ],
        [
          "서로 다른 두 행을 담은 배치 쓰기",
          "A batch containing Puts to two different rows"
        ],
        [
          "범위를 스캔하며 행마다 고치는 작업",
          "A scan that updates each row in a range"
        ],
        [
          "두 테이블에 나눠 쓰는 갱신",
          "An update split across two tables"
        ]
      ],
      "explanation": [
        "HBase는 한 행 안의 변경을 원자적으로 보장합니다. 여러 행이나 여러 테이블에 걸친 쓰기는 일부만 성공할 수 있습니다.",
        "HBase guarantees atomicity for mutations within one row. Writes spanning several rows or tables can partially succeed."
      ],
      "concept": "row-atomicity",
      "reference": "https://hbase.apache.org/acid-semantics.html"
    }
  ]
} satisfies AuthoredLesson;
