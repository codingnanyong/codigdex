import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "질의 패턴, 메모리, 정확성, 운영 제약을 함께 따져 Parquet 레이아웃과 타입, 인코딩 계획을 고르고, 그 효과를 확인할 검증 방법까지 정한다.",
    "Weigh query patterns, memory, correctness and operations together to choose a Parquet layout, type and encoding plan, plus a way to verify it worked."
  ],
  "example": "plan:\n  input: hourly 2MB files, 80 cols, queries filter event_date + read 3 cols\n  change: compact daily, sort by event_date, row groups ~512MB\n  verify: bytes_scanned, row_groups_skipped, footer row_group count",
  "questions": [
    {
      "prompt": [
        "매시간 2MB 파일이 쌓이고, 대시보드는 event_date로 필터링하며 80개 열 중 3개만 읽는다. 가장 균형 잡힌 계획과 검증은?",
        "Hourly 2MB files pile up. Dashboards filter on event_date and read 3 of 80 columns. Which plan and verification is best balanced?"
      ],
      "choices": [
        [
          "일 단위로 큰 파일로 합치며 event_date로 정렬하고, 스캔 바이트와 건너뛴 행 그룹 수를 전후 비교한다",
          "Compact daily into larger files sorted by event_date; compare bytes scanned and row groups skipped before and after"
        ],
        [
          "정렬 없이 날짜당 행 그룹 하나짜리 파일로 합치고, 파일 수만 확인한다",
          "Compact into one row group per date without sorting; check only file count"
        ],
        [
          "행 지향 형식으로 바꿔 쓰기를 빠르게 하고, 쓰기 시간만 측정한다",
          "Switch to a row-oriented format for faster writes; measure only write time"
        ],
        [
          "압축을 끄고 작은 파일을 그대로 두어 해제 비용을 없앤다",
          "Disable compression and keep the small files to avoid decompression"
        ]
      ],
      "explanation": [
        "작은 파일 문제는 합치기로, 날짜 필터는 정렬로 좁혀진 통계로, 3개 열 읽기는 열 프로젝션으로 해결한다. 검증은 실제로 줄어든 스캔 양으로 한다. 파일 수만 세면 건너뛰기 효과를 확인할 수 없다.",
        "Compaction fixes the small files, sorting narrows stats for the date filter, and projection keeps the 3-column read cheap. Verify with the actual reduction in scanned data; counting files alone cannot confirm skipping."
      ],
      "concept": "plan-compact-and-sort",
      "reference": "https://parquet.apache.org/docs/file-format/configurations/"
    },
    {
      "prompt": [
        "행 그룹은 대용량 스캔을 위해 크게(약 512MB) 유지해야 한다. 동시에 정렬된 ts 열의 좁은 범위 조회도 빨라야 한다. 무엇을 하고 어떻게 확인하는가?",
        "Row groups must stay large (~512MB) for big scans, yet narrow range lookups on sorted ts must be fast. What do you do and how do you verify it?"
      ],
      "choices": [
        [
          "페이지 인덱스(열 인덱스·오프셋 인덱스)를 기록해 행 그룹 안에서 페이지 단위로 건너뛰게 하고, 읽은 페이지 수를 측정한다",
          "Write the page index (column index and offset index) to skip pages inside row groups; measure pages read"
        ],
        [
          "행 그룹을 1MB로 줄이고, 대용량 스캔 성능은 확인하지 않는다",
          "Shrink row groups to 1MB and skip checking big-scan performance"
        ],
        [
          "ts에 블룸 필터만 추가하고 범위 조회 지연 시간을 본다",
          "Add only a bloom filter on ts and watch range-lookup latency"
        ],
        [
          "통계를 꺼서 메타데이터를 줄이고 푸터 크기를 본다",
          "Disable statistics to shrink metadata and check footer size"
        ]
      ],
      "explanation": [
        "페이지 인덱스는 페이지별 min/max와 위치를 제공한다. 그래서 큰 행 그룹을 유지하면서 범위 조회만 세밀하게 할 수 있다. 블룸 필터는 범위 조건에 쓸 수 없고, 행 그룹을 줄이면 스캔 효율이 희생된다.",
        "The page index gives per-page min/max and offsets, so big row groups stay while range lookups get finer. Bloom filters do not serve ranges, and shrinking row groups sacrifices scan efficiency."
      ],
      "concept": "plan-page-index",
      "reference": "https://parquet.apache.org/docs/file-format/pageindex/"
    },
    {
      "prompt": [
        "자주 조회하는 최근 데이터와 거의 읽지 않는 보관 데이터의 압축 코덱을 정해야 한다. 데이터에 따라 압축률과 속도가 다르다는 전제에서 가장 실행 가능한 방법은?",
        "You must pick codecs for frequently queried recent data and rarely read archives. Given that ratio and speed depend on the data, what is most actionable?"
      ],
      "choices": [
        [
          "대표 표본으로 후보 코덱의 크기와 해제 시간을 측정해 계층별로 고른다. 코덱은 열 청크마다 기록되므로 계층별로 달라도 된다",
          "Benchmark candidate codecs on a representative sample for size and decode time per tier; codecs are recorded per column chunk, so tiers may differ"
        ],
        [
          "한 코덱을 정해 모든 데이터에 강제하고 측정은 생략한다",
          "Force one codec everywhere and skip measurement"
        ],
        [
          "압축률이 가장 높다고 알려진 코덱을 측정 없이 최근 데이터에 쓴다",
          "Use the codec reputed to compress best on recent data, without measuring"
        ],
        [
          "보관 데이터는 압축하지 않아 나중의 해제 비용을 없앤다",
          "Leave archives uncompressed to avoid future decompression cost"
        ]
      ],
      "explanation": [
        "코덱 효과는 데이터에 따라 달라서 측정이 가장 확실한 근거다. 지원되는 코덱(SNAPPY, GZIP, ZSTD, LZ4_RAW 등)은 열 청크 단위로 기록되므로 계층별 선택이 가능하다. 거의 읽지 않는 데이터를 압축하지 않으면 저장 비용만 커진다.",
        "Codec effects depend on the data, so measurement is the reliable basis. Supported codecs (SNAPPY, GZIP, ZSTD, LZ4_RAW and others) are recorded per column chunk, so tiers can differ. Leaving rarely read data uncompressed only raises storage cost."
      ],
      "concept": "plan-codec-by-measurement",
      "reference": "https://parquet.apache.org/docs/file-format/data-pages/compression/"
    },
    {
      "prompt": [
        "DOUBLE 센서 측정값 열이 압축이 잘 되지 않는다. 모든 소비자가 쓰는 리더 버전이 확인되어 있다. 실험 계획으로 가장 적절한 것은?",
        "A DOUBLE sensor-reading column compresses poorly, and every consumer's reader version is known. Which experiment plan fits best?"
      ],
      "choices": [
        [
          "BYTE_STREAM_SPLIT 인코딩과 코덱 조합을 PLAIN과 크기로 비교하고, 각 소비자 리더의 지원 여부를 확인한 뒤 도입한다",
          "Compare BYTE_STREAM_SPLIT plus a codec against PLAIN by size, confirm each consumer reader supports it, then adopt"
        ],
        [
          "값을 문자열로 바꿔 사전 인코딩을 강제한다",
          "Convert values to strings to force dictionary encoding"
        ],
        [
          "DOUBLE을 INT96으로 바꿔 저장한다",
          "Store the DOUBLE values as INT96"
        ],
        [
          "새 인코딩을 바로 운영에 쓰고 읽기 실패가 생기면 되돌린다",
          "Use the new encoding in production immediately and roll back if reads fail"
        ]
      ],
      "explanation": [
        "BYTE_STREAM_SPLIT은 부동소수 값의 바이트를 스트림별로 나눠 코덱이 압축하기 쉽게 만든다. 효과는 데이터에 따라 다르므로 측정하고, 구현마다 지원 여부가 다르므로 먼저 확인한다. 문자열 변환이나 INT96은 의미와 크기를 해친다.",
        "BYTE_STREAM_SPLIT separates float bytes into streams so codecs compress better. The gain varies, so measure it, and implementation support varies, so confirm it first. String conversion or INT96 harms meaning and size."
      ],
      "concept": "plan-byte-stream-split",
      "reference": "https://parquet.apache.org/docs/file-format/implementationstatus/"
    },
    {
      "prompt": [
        "주문마다 품목 목록이 있고 분석은 품목 sku로 자주 필터링한다. 현재는 품목을 JSON 문자열 한 열에 담고 있다. 대안과 검증은?",
        "Each order has line items, and analysis often filters on item sku. Items are currently one JSON string column. What alternative and verification?"
      ],
      "choices": [
        [
          "품목을 구조체의 LIST로 모델링해 sku를 별도 리프 열로 두고, sku만 읽을 때 그 리프 열 청크만 읽히는지 확인한다",
          "Model items as a LIST of structs so sku is its own leaf column; verify a sku-only query reads just that leaf's chunks"
        ],
        [
          "JSON 문자열을 유지하고 그 열에 더 강한 압축을 건다",
          "Keep the JSON string and apply stronger compression to it"
        ],
        [
          "품목마다 열을 하나씩 만들어(item1_sku, item2_sku …) 넓은 테이블로 만든다",
          "Create one column per item position (item1_sku, item2_sku…) in a wide table"
        ],
        [
          "품목 목록을 required 단일 값으로 바꿔 첫 품목만 저장한다",
          "Make items a single required value and keep only the first item"
        ]
      ],
      "explanation": [
        "중첩 구조를 반복·정의 수준으로 저장하면 sku가 독립된 열이 된다. 그러면 프로젝션과 통계를 쓸 수 있다. JSON 문자열은 매번 전체를 읽어야 하고, 위치별 열은 품목 수가 바뀌면 깨지며, 첫 품목만 남기면 데이터를 잃는다.",
        "Storing the nesting with repetition and definition levels makes sku an independent column, enabling projection and statistics. A JSON string must be read whole every time, per-position columns break as item counts vary, and keeping only the first item loses data."
      ],
      "concept": "plan-nested-modeling",
      "reference": "https://parquet.apache.org/docs/file-format/nestedencoding/"
    },
    {
      "prompt": [
        "작성 작업이 가끔 중간에 죽고, 하류 작업은 디렉터리의 모든 파일을 바로 읽는다. 불완전한 파일이 노출되지 않게 하는 계획과 검증은?",
        "Writer jobs sometimes die midway, and downstream jobs read every file in the directory immediately. Which plan and check keep incomplete files hidden?"
      ],
      "choices": [
        [
          "스테이징 위치에 쓰고 파일을 정상적으로 닫은 뒤에만 게시하며, 게시 전에 끝의 PAR1과 푸터 행 수를 확인한다",
          "Write to staging, publish only after a successful close, and before publishing check the tail PAR1 and the footer row count"
        ],
        [
          "하류 리더가 실패하면 같은 파일을 반복해서 다시 읽게 한다",
          "Have downstream readers retry the same file repeatedly on failure"
        ],
        [
          "작성기가 행 그룹마다 푸터를 써서 언제든 읽히게 한다",
          "Make the writer emit a footer after every row group so the file is always readable"
        ],
        [
          "파일 앞의 PAR1이 보이면 완성된 것으로 간주한다",
          "Treat a file as complete once the leading PAR1 appears"
        ]
      ],
      "explanation": [
        "파일이 유효한지는 닫을 때 쓰는 푸터에 달려 있다. 그래서 정상적으로 닫힌 파일만 게시하는 것이 핵심이다. 앞의 PAR1은 쓰기 시작 직후에 이미 존재하므로 완성의 증거가 아니고, 다시 읽어도 잘린 파일은 고쳐지지 않는다.",
        "Validity depends on the footer written at close, so publishing only cleanly closed files is the key. The leading PAR1 exists right after writing starts and proves nothing, and retrying a truncated file never repairs it."
      ],
      "concept": "plan-safe-publish",
      "reference": "https://parquet.apache.org/docs/file-format/"
    },
    {
      "prompt": [
        "50GB 테이블을 쓰는 작성 작업자는 각각 메모리가 제한되어 있다. 동시에 읽기 쪽은 병렬 처리 단위가 충분해야 한다. 행 그룹 크기 결정과 검증은?",
        "Writers producing a 50GB table each have limited memory, and readers need enough units of parallelism. How do you decide row group size and verify it?"
      ],
      "choices": [
        [
          "작성기가 버퍼링할 수 있는 범위에서 큰 쪽을 고르고, 푸터의 행 그룹 수·크기와 작성기 최대 메모리를 확인한다",
          "Pick the largest size writers can buffer; check footer row group counts and sizes plus peak writer memory"
        ],
        [
          "가능한 가장 큰 행 그룹을 쓰고 메모리 부족이 나면 작업자를 늘린다",
          "Use the largest possible row group and add workers when memory runs out"
        ],
        [
          "읽기 병렬성을 위해 행 그룹을 수 KB로 아주 작게 만든다",
          "Make row groups a few KB to maximize read parallelism"
        ],
        [
          "행 그룹 수와 상관없이 파일 하나에 모든 데이터를 넣는다",
          "Put all data into one file regardless of row group count"
        ]
      ],
      "explanation": [
        "행 그룹이 크면 순차 I/O에 유리하지만 작성 시 그만큼 버퍼링해야 한다. 너무 작으면 메타데이터와 탐색 오버헤드가 커진다. 두 제약 사이에서 정하고, 결과를 푸터와 메모리 측정으로 확인한다.",
        "Larger row groups favor sequential I/O but need more write buffering, and tiny ones add metadata and seek overhead. Choose between the two limits and confirm with the footer and memory measurements."
      ],
      "concept": "plan-row-group-size",
      "reference": "https://parquet.apache.org/docs/file-format/configurations/"
    },
    {
      "prompt": [
        "매출 합계가 원천 시스템과 몇 원씩 어긋난다. 금액은 DOUBLE이고 소수점 둘째 자리까지 정확해야 하며, 최대 15자리다. 계획과 검증은?",
        "Revenue totals drift from the source by small amounts. Amounts are DOUBLE, must be exact to 2 decimals, and have up to 15 digits. Plan and verification?"
      ],
      "choices": [
        [
          "INT64 기반 DECIMAL(15,2)로 바꿔 다시 쓰고, 원천과 합계가 정확히 일치하는지 비교한다",
          "Rewrite as DECIMAL(15,2) on INT64 and check that totals exactly match the source"
        ],
        [
          "DOUBLE을 유지하고 보고서에서 반올림한다",
          "Keep DOUBLE and round in reports"
        ],
        [
          "INT32 기반 DECIMAL(15,2)로 바꾼다",
          "Switch to DECIMAL(15,2) on INT32"
        ],
        [
          "금액을 STRING으로 저장해 정밀도를 보존한다",
          "Store amounts as STRING to preserve precision"
        ]
      ],
      "explanation": [
        "DECIMAL은 스케일 전 정수로 저장되어 이진 부동소수 오차가 없다. 정밀도 15는 INT64 한도(18) 안이고 INT32 한도(9)는 넘는다. 문자열로 저장하면 정밀도는 남지만 숫자 의미와 통계를 잃는다.",
        "DECIMAL stores unscaled integers, so there is no binary floating-point error. Precision 15 fits INT64's limit of 18 but exceeds INT32's 9. Strings keep the digits but lose numeric meaning and statistics."
      ],
      "concept": "plan-decimal-for-money",
      "reference": "https://github.com/apache/parquet-format/blob/master/LogicalTypes.md"
    },
    {
      "prompt": [
        "CSV에서 Parquet로 이관한 뒤 원천 CSV를 지우려 한다. 지우기 전에 가장 설득력 있는 검증 계획은?",
        "After migrating CSV to Parquet, you plan to delete the source CSV. Which verification before deleting is most convincing?"
      ],
      "choices": [
        [
          "행 수, 열별 null 개수, 주요 합계를 원천과 비교하고, 푸터의 열 타입·논리 타입이 의도대로인지 확인한다",
          "Compare row counts, per-column null counts and key totals with the source, and check the footer's physical and logical types"
        ],
        [
          "Parquet 파일 크기가 CSV보다 작으면 성공으로 본다",
          "Count it a success if the Parquet files are smaller than the CSV"
        ],
        [
          "파일이 열리는지만 확인한다",
          "Check only that the files open"
        ],
        [
          "첫 10행을 눈으로 비교한다",
          "Eyeball the first 10 rows"
        ]
      ],
      "explanation": [
        "크기가 작은 것은 압축 효과일 뿐 내용이 맞다는 증거가 아니다. 파일이 열린다는 것은 형식이 맞다는 뜻일 뿐이다. 전체 수준의 개수와 합계, 그리고 타입 메타데이터를 비교해야 누락이나 타입 오인을 잡을 수 있다.",
        "Smaller size reflects compression, not correct content, and opening only proves a valid format. Whole-dataset counts, totals and type metadata catch missing rows and mistyped columns."
      ],
      "concept": "plan-migration-validation",
      "reference": "https://parquet.apache.org/docs/file-format/metadata/"
    },
    {
      "prompt": [
        "열이 2,000개인 테이블에서 파일을 열 때마다 수백 MB의 푸터를 읽느라 느리다. 행 그룹은 약 1MB씩 수천 개다. 계획과 검증은?",
        "On a 2,000-column table, opening each file is slow because it reads a footer of hundreds of MB. Row groups are ~1MB and number in the thousands. Plan and verification?"
      ],
      "choices": [
        [
          "행 그룹을 줄이고 크게 만들어 열 청크 메타데이터 수(행 그룹 × 열)를 줄이고, 끝 8바이트의 푸터 길이와 파일 열기 시간을 확인한다",
          "Use fewer, larger row groups to cut column-chunk metadata (row groups × columns); check the footer length in the last 8 bytes and file-open time"
        ],
        [
          "모든 열의 통계를 유지한 채 행 그룹을 더 잘게 쪼갠다",
          "Split row groups even finer while keeping all statistics"
        ],
        [
          "열 프로젝션을 끄고 모든 열을 한 번에 읽는다",
          "Disable projection and read all columns at once"
        ],
        [
          "압축 수준을 올려 푸터가 작아지길 기대한다",
          "Raise the compression level hoping the footer shrinks"
        ]
      ],
      "explanation": [
        "푸터에는 행 그룹마다 열 청크 메타데이터가 들어가므로 크기가 행 그룹 수 × 열 수에 비례한다. 행 그룹을 줄이는 것이 직접적인 해결책이다. 데이터 페이지 압축은 푸터 크기를 줄여 주지 않고, 끝 8바이트에서 푸터 길이를 바로 측정할 수 있다.",
        "The footer holds column-chunk metadata per row group, so it grows with row groups × columns, and fewer row groups is the direct fix. Data-page compression does not shrink the footer, and its length can be read directly from the last 8 bytes."
      ],
      "concept": "plan-wide-table-footer",
      "reference": "https://parquet.apache.org/docs/file-format/"
    }
  ]
} satisfies AuthoredLesson;
