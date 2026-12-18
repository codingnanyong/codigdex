import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 셸 명령·설정·키 예시에서 HBase가 실제로 돌려줄 결과를 예측하고 적용한다.",
    "Predict and apply actual HBase results from small shell commands, settings and key examples."
  ],
  "example": "create 'events', 'd', SPLITS => ['g', 'p']\nscan 't', {STARTROW => 'b', STOPROW => 'd'}\nget 'users', 'u1', {COLUMN => 'd:x', VERSIONS => 3}",
  "questions": [
    {
      "prompt": [
        "행 키 a, b, c, d, e가 있다. scan 't', {STARTROW => 'b', STOPROW => 'd'}가 돌려주는 행은?",
        "Rows a, b, c, d and e exist. Which rows does scan 't', {STARTROW => 'b', STOPROW => 'd'} return?"
      ],
      "choices": [
        [
          "b, c",
          "b, c"
        ],
        [
          "b, c, d",
          "b, c, d"
        ],
        [
          "a, b, c, d",
          "a, b, c, d"
        ],
        [
          "c, d",
          "c, d"
        ]
      ],
      "explanation": [
        "시작 행은 포함되고 정지 행은 제외됩니다. 따라서 'd'는 빠지고 b, c만 반환됩니다.",
        "The start row is inclusive and the stop row is exclusive, so 'd' is left out and only b and c return."
      ],
      "concept": "scan-start-stop",
      "reference": "https://hbase.apache.org/book.html#scan"
    },
    {
      "prompt": [
        "웹 페이지를 저장한다. example.com의 모든 서브도메인 페이지를 한 번의 연속 스캔으로 읽으려면 행 키를 어떻게 만들까?",
        "Web pages are stored. To read all example.com subdomain pages in one contiguous scan, how should row keys be built?"
      ],
      "choices": [
        [
          "'com.example.www'처럼 도메인을 뒤집고 접두사 'com.example.'로 스캔",
          "Reverse the domain, e.g. 'com.example.www', and scan the prefix 'com.example.'"
        ],
        [
          "'www.example.com'을 그대로 쓰고 'www.'로 스캔",
          "Keep 'www.example.com' as-is and scan the prefix 'www.'"
        ],
        [
          "URL 전체의 해시를 키로 사용",
          "Use a hash of the whole URL as the key"
        ],
        [
          "수집 시각을 키 앞에 붙임",
          "Prefix the key with the crawl time"
        ]
      ],
      "explanation": [
        "행은 키 사전순으로 정렬되므로 도메인을 뒤집으면 같은 사이트의 페이지가 인접합니다. 원래 순서의 'www.' 접두사는 여러 사이트를 섞고, 해시나 시각 접두사는 사이트별 연속성을 없앱니다.",
        "Rows sort by key, so reversed domains place one site's pages together. A 'www.' prefix mixes many sites, and hashes or time prefixes destroy per-site contiguity."
      ],
      "concept": "reverse-domain-key",
      "reference": "https://hbase.apache.org/book.html#rowkey.design"
    },
    {
      "prompt": [
        "create 'events', 'd', SPLITS => ['g', 'p']로 만든 테이블에 행 'pear'를 쓴다. 이 행이 들어가는 리전은?",
        "A table is created with create 'events', 'd', SPLITS => ['g', 'p']. Row 'pear' is written. Which region receives it?"
      ],
      "choices": [
        [
          "'p'부터 끝까지인 세 번째 리전",
          "The third region, from 'p' to the end"
        ],
        [
          "'g'부터 'p' 직전까지인 두 번째 리전",
          "The second region, from 'g' up to 'p'"
        ],
        [
          "처음부터 'g' 직전까지인 첫 리전",
          "The first region, from the start up to 'g'"
        ],
        [
          "세 리전 모두에 복제",
          "All three regions, as copies"
        ]
      ],
      "explanation": [
        "분할 키 2개로 [시작,g), [g,p), [p,끝) 세 리전이 생깁니다. 'pear'는 사전순으로 'p' 이상이므로 세 번째 리전에 들어가며, 행은 여러 리전에 복제되지 않습니다.",
        "Two split keys create [start,g), [g,p) and [p,end). 'pear' sorts at or after 'p', so it lands in the third region; rows are not copied across regions."
      ],
      "concept": "pre-split-routing",
      "reference": "https://hbase.apache.org/book.html#rowkey.regionsplits"
    },
    {
      "prompt": [
        "패밀리가 VERSIONS => 2다. 같은 셀에 ts 10, 20, 30으로 차례로 썼다. get ..., {COLUMN => 'd:x', VERSIONS => 3}의 결과는?",
        "A family has VERSIONS => 2. One cell is written at ts 10, 20 and 30. What does get ..., {COLUMN => 'd:x', VERSIONS => 3} return?"
      ],
      "choices": [
        [
          "ts 30, 20의 값",
          "Values at ts 30 and 20"
        ],
        [
          "ts 30, 20, 10의 값",
          "Values at ts 30, 20 and 10"
        ],
        [
          "ts 30의 값 하나",
          "Only the value at ts 30"
        ],
        [
          "설정보다 많은 버전을 요청해 오류",
          "An error, since more versions were requested than configured"
        ]
      ],
      "explanation": [
        "패밀리가 버전 2개만 유지하므로 3개를 요청해도 최신 두 버전만 보입니다. 더 많이 요청하는 것은 오류가 아니며, 보관된 만큼만 반환됩니다.",
        "The family keeps only two versions, so requesting three still shows the newest two. Requesting more is not an error; only what is retained returns."
      ],
      "concept": "versions-retention",
      "reference": "https://hbase.apache.org/book.html#versions"
    },
    {
      "prompt": [
        "패밀리가 TTL => 86400(초)다. 이틀 전에 쓴 셀만 있는 행을 지금 Get하면?",
        "A family has TTL => 86400 (seconds). A row holds only a cell written two days ago. What does a Get return now?"
      ],
      "choices": [
        [
          "만료된 셀은 반환되지 않아 빈 결과",
          "An empty result, since the expired cell is not returned"
        ],
        [
          "셀 값과 만료 경고",
          "The cell value with an expiry warning"
        ],
        [
          "다음 메이저 컴팩션 전까지는 값 반환",
          "The value, until the next major compaction"
        ],
        [
          "TTL 위반 예외",
          "A TTL-violation exception"
        ]
      ],
      "explanation": [
        "TTL이 지난 셀은 읽기에서 제외됩니다. 물리적 삭제는 컴팩션 때 일어나지만, 그 전에도 조회 결과에는 나오지 않습니다.",
        "Cells past their TTL are excluded from reads. Physical removal happens during compaction, but the cell is already hidden from results."
      ],
      "concept": "ttl-expiry",
      "reference": "https://hbase.apache.org/book.html#ttl"
    },
    {
      "prompt": [
        "행 'u1'의 패밀리 p에 p:name, p:email, p:city 셀이 있다. get 'users', 'u1', {COLUMN => 'p'}의 결과는?",
        "Row 'u1' has cells p:name, p:email and p:city. What does get 'users', 'u1', {COLUMN => 'p'} return?"
      ],
      "choices": [
        [
          "p 패밀리의 세 셀 모두",
          "All three cells in family p"
        ],
        [
          "정렬상 첫 한정자인 p:city 하나",
          "Only p:city, the first qualifier in sort order"
        ],
        [
          "한정자를 지정하지 않아 오류",
          "An error, because no qualifier was given"
        ],
        [
          "행에 있는 모든 패밀리의 셀",
          "Cells from every family in the row"
        ]
      ],
      "explanation": [
        "패밀리만 지정하면 그 패밀리의 모든 한정자가 반환되고 다른 패밀리는 포함되지 않습니다.",
        "Naming only a family returns every qualifier in it and no other families."
      ],
      "concept": "get-by-family",
      "reference": "https://hbase.apache.org/apidocs/org/apache/hadoop/hbase/client/Get.html"
    },
    {
      "prompt": [
        "패밀리에 ROW 블룸 필터가 켜져 있고 리전에 StoreFile이 5개 있다. 존재하지 않는 행 키로 Get하면 기대할 효과는?",
        "A family has ROW Bloom filters and the region has five StoreFiles. A Get asks for a row key that does not exist. What is the expected effect?"
      ],
      "choices": [
        [
          "블룸이 '없음'으로 판정한 StoreFile은 읽지 않고 건너뜀",
          "StoreFiles whose Bloom filter says 'absent' are skipped without reading"
        ],
        [
          "블룸 필터가 '있을 수도 있음' 행을 결과로 반환",
          "The Bloom filter returns 'maybe present' rows as results"
        ],
        [
          "5개 파일을 항상 모두 읽음",
          "All five files are always read"
        ],
        [
          "존재하지 않는 키라 Get이 예외를 던짐",
          "The Get throws an exception for a missing key"
        ]
      ],
      "explanation": [
        "블룸 필터는 '확실히 없음'을 알려 주므로 해당 파일을 건너뛸 수 있습니다. 거짓 양성 때문에 일부 파일은 여전히 읽힐 수 있고, 없는 행에 대한 Get은 예외가 아니라 빈 결과입니다.",
        "A Bloom filter can say 'definitely absent', so those files can be skipped. False positives may still force some reads, and a Get for a missing row returns an empty result, not an exception."
      ],
      "concept": "bloom-filter-get",
      "reference": "https://hbase.apache.org/book.html#blooms"
    },
    {
      "prompt": [
        "cf:hits에 8바이트 long 값 5가 있다. 두 클라이언트가 동시에 각각 Increment +3을 보냈다. 둘 다 성공한 뒤 값은?",
        "cf:hits stores the 8-byte long 5. Two clients concurrently send Increment +3 each. After both succeed, what is the value?"
      ],
      "choices": [
        [
          "11",
          "11"
        ],
        [
          "8",
          "8"
        ],
        [
          "14",
          "14"
        ],
        [
          "문자열 '53'",
          "The string '53'"
        ]
      ],
      "explanation": [
        "Increment는 서버에서 행 단위로 원자적으로 실행되어 갱신이 사라지지 않습니다. 클라이언트가 읽고-더하고-쓰면 경쟁 때문에 8이 될 수 있습니다.",
        "Increment runs atomically on the server per row, so no update is lost. A client-side read-add-write could race and produce 8."
      ],
      "concept": "atomic-increment",
      "reference": "https://hbase.apache.org/apidocs/org/apache/hadoop/hbase/client/Table.html"
    },
    {
      "prompt": [
        "이벤트 키를 '<hash(id)%4>-<시각>-<id>'로 솔팅했다. 오늘 10시~11시의 모든 이벤트를 시각 순으로 읽으려면?",
        "Event keys are salted as '<hash(id)%4>-<time>-<id>'. How do you read all events from 10:00 to 11:00 today in time order?"
      ],
      "choices": [
        [
          "버킷 0~3마다 시각 범위로 4번 스캔한 뒤 병합",
          "Run four time-range scans, one per bucket 0-3, and merge"
        ],
        [
          "'10:00'부터 '11:00'까지 한 번 스캔",
          "Run one scan from '10:00' to '11:00'"
        ],
        [
          "버킷 0만 스캔",
          "Scan only bucket 0"
        ],
        [
          "id 해시로 Get 한 번",
          "Issue one Get using the id hash"
        ]
      ],
      "explanation": [
        "솔트 접두사 때문에 같은 시간대 이벤트가 4개 버킷에 흩어집니다. 쓰기는 분산되지만, 시간 범위 읽기는 버킷마다 스캔해 합쳐야 합니다.",
        "The salt prefix spreads one time window across four buckets. Writes spread out, but a time-range read must scan every bucket and merge."
      ],
      "concept": "salting-read-fanout",
      "reference": "https://hbase.apache.org/book.html#rowkey.design"
    },
    {
      "prompt": [
        "10억 행 테이블을 시작·정지 행 없이 SingleColumnValueFilter(status = 'OPEN')로 스캔한다. 일치하는 행은 1천 개다. 예상되는 서버 작업량은?",
        "A 1-billion-row table is scanned with SingleColumnValueFilter(status = 'OPEN') and no start/stop rows. 1,000 rows match. What server work should you expect?"
      ],
      "choices": [
        [
          "결과는 1천 행이지만 서버는 모든 행을 읽고 필터를 평가",
          "Only 1,000 rows return, but servers read and evaluate every row"
        ],
        [
          "내장 인덱스로 일치 행 1천 개만 읽음",
          "A built-in index lets servers read only the 1,000 matches"
        ],
        [
          "필터가 클라이언트에서 실행되어 모든 행이 전송됨",
          "The filter runs on the client, so every row is transferred"
        ],
        [
          "키 범위가 없어 필터 스캔이 거부됨",
          "The scan is rejected because filters require a key range"
        ]
      ],
      "explanation": [
        "필터는 서버에서 반환량을 줄이지만, 스캔 범위의 행은 모두 읽어야 합니다. 값에 대한 내장 보조 인덱스가 없으므로 자주 쓰는 조회는 행 키나 별도 인덱스로 설계합니다.",
        "Filters run server-side and cut what is returned, but every row in the scan range is still read. There is no built-in secondary index on values, so frequent lookups need key or index design."
      ],
      "concept": "filter-scan-cost",
      "reference": "https://hbase.apache.org/book.html#client.filter"
    }
  ]
} satisfies AuthoredLesson;
