import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "오류 로그, 푸터 덤프, 설정 같은 구체적 증거에서 Parquet 문제의 가장 그럴듯한 원인을 찾고, 다음 확인 단계를 고른다.",
    "From concrete evidence such as error logs, footer dumps and settings, identify the most likely cause of a Parquet problem and the next check."
  ],
  "example": "ERROR read part-0007.parquet: not a Parquet file\n  expected magic number at tail [80, 65, 82, 49] (\"PAR1\")\n  found [0, 0, 17, 3]\nwriter job 7: status=KILLED (timeout)",
  "questions": [
    {
      "prompt": [
        "작성 작업이 타임아웃으로 종료된 뒤 리더가 'not a Parquet file: expected magic number at tail PAR1'로 실패한다. 증거와 가장 일치하는 진단은?",
        "After a writer job was killed by timeout, a reader fails with 'not a Parquet file: expected magic number at tail PAR1'. Which diagnosis best fits?"
      ],
      "choices": [
        [
          "파일이 끝까지 쓰이지 않아 푸터와 끝의 매직 바이트가 없다",
          "The file was never finished, so the footer and tail magic bytes are missing"
        ],
        [
          "질의한 열 이름이 스키마에 없다",
          "The queried column name is not in the schema"
        ],
        [
          "사전 페이지가 너무 커졌다",
          "The dictionary page grew too large"
        ],
        [
          "min/max 통계가 기록되지 않았다",
          "min/max statistics were not written"
        ]
      ],
      "explanation": [
        "리더는 파일 끝의 PAR1과 푸터를 먼저 확인한다. 작성이 중단되면 끝부분이 비어 있다. 열 이름이나 통계 문제라면 파일 형식 확인 단계는 통과한 뒤에 다른 오류가 난다.",
        "Readers check the trailing PAR1 and footer first, and an interrupted write leaves them missing. A column-name or statistics problem would pass the format check and fail later with a different error."
      ],
      "concept": "diagnose-truncated-file",
      "reference": "https://parquet.apache.org/docs/file-format/"
    },
    {
      "prompt": [
        "price > 100 필터인데도 모든 행 그룹을 읽는다. 푸터 덤프에서 price 열 청크에 statistics 필드가 없다. 가장 직접적인 원인은?",
        "A price > 100 filter still reads every row group. The footer dump shows no statistics on the price chunks. What is the most direct cause?"
      ],
      "choices": [
        [
          "통계가 없어 리더가 어떤 행 그룹도 제외할 근거가 없다",
          "With no statistics, the reader has no evidence to exclude any row group"
        ],
        [
          "열 프로젝션이 꺼져 있다",
          "Column projection is disabled"
        ],
        [
          "파일이 암호화되어 있다",
          "The file is encrypted"
        ],
        [
          "null이 특수 값으로 저장되어 있다",
          "Nulls are stored as sentinel values"
        ]
      ],
      "explanation": [
        "통계는 선택 사항이다. 통계가 없으면 리더는 행 그룹이 조건과 맞지 않는다고 증명할 수 없어서 모두 읽어야 한다. 프로젝션은 어떤 열을 읽을지에 관한 것으로, 행 그룹 제외와는 별개다.",
        "Statistics are optional. Without them a reader cannot prove that a row group misses the filter, so it reads them all. Projection decides which columns are read and has nothing to do with excluding row groups."
      ],
      "concept": "diagnose-missing-stats",
      "reference": "https://parquet.apache.org/docs/file-format/metadata/"
    },
    {
      "prompt": [
        "통계는 있지만 모든 행 그룹의 price 범위가 [0, 10000]으로 거의 같다. price BETWEEN 500 AND 510 질의는 행 그룹을 하나도 건너뛰지 못한다. 진단은?",
        "Stats exist, but every row group shows price ≈ [0, 10000]. A price BETWEEN 500 AND 510 query skips nothing. Diagnosis?"
      ],
      "choices": [
        [
          "데이터가 price 기준으로 정렬되지 않아 모든 범위가 조건과 겹친다",
          "Data is not ordered by price, so every range overlaps the filter"
        ],
        [
          "통계가 손상되어 무시되었다",
          "The statistics are corrupt and were ignored"
        ],
        [
          "정수 열에는 통계를 쓰지 않는다",
          "Statistics are never used for integer columns"
        ],
        [
          "행 그룹이 너무 작아서 건너뛰기가 꺼졌다",
          "Row groups are too small, so skipping is disabled"
        ]
      ],
      "explanation": [
        "값이 고르게 섞여 있으면 행 그룹마다 범위가 넓어 조건과 겹치고, 리더는 올바르게 모두 읽는다. 통계는 정상이다. 정렬하거나 클러스터링하면 범위가 좁아진다.",
        "Well-mixed values give every row group a wide range that overlaps the filter, so reading them all is correct behavior. The stats are fine; sorting or clustering narrows the ranges."
      ],
      "concept": "diagnose-overlapping-ranges",
      "reference": "https://parquet.apache.org/docs/file-format/metadata/"
    },
    {
      "prompt": [
        "푸터: ts INT64 TIMESTAMP(isAdjustedToUTC=false, MICROS). 작성 측은 서울 현지 시각을 썼는데, 한 소비자는 9시간 밀린 시각을 보여 준다. 가장 그럴듯한 원인은?",
        "Footer: ts INT64 TIMESTAMP(isAdjustedToUTC=false, MICROS). The writer stored Seoul wall-clock times, and one consumer shows times shifted by 9 hours. Likely cause?"
      ],
      "choices": [
        [
          "그 소비자가 현지 시각 값을 UTC 순간으로 해석한 뒤 다시 시간대를 변환했다",
          "That consumer treats the local-time values as UTC instants and converts the zone again"
        ],
        [
          "MICROS 단위 때문에 정밀도가 손실되었다",
          "Precision was lost because of the MICROS unit"
        ],
        [
          "INT64는 타임스탬프를 담을 수 없다",
          "INT64 cannot hold timestamps"
        ],
        [
          "파일의 사전 인코딩이 값을 바꾸었다",
          "Dictionary encoding altered the values"
        ]
      ],
      "explanation": [
        "isAdjustedToUTC=false는 시간대 없는 현지 시각을 뜻한다. 이를 UTC 순간으로 오인하면 시간대 차이만큼 밀린다. 단위나 인코딩은 값을 시간 단위로 이동시키지 않는다.",
        "isAdjustedToUTC=false means zone-less local time. Misreading it as a UTC instant shifts it by the zone offset. Neither the unit nor the encoding moves values by whole hours."
      ],
      "concept": "diagnose-timestamp-semantics",
      "reference": "https://github.com/apache/parquet-format/blob/master/LogicalTypes.md"
    },
    {
      "prompt": [
        "스키마 덤프에 created_at: INT96이 보이고, 일부 리더가 이 열을 경고와 함께 다르게 해석한다. 이 증거가 가리키는 것은?",
        "A schema dump shows created_at: INT96, and some readers interpret it differently with warnings. What does this evidence point to?"
      ],
      "choices": [
        [
          "사용이 중단된 레거시 INT96 타임스탬프 표현이다",
          "A deprecated legacy INT96 timestamp representation"
        ],
        [
          "96비트 정수 ID를 위한 표준 논리 타입이다",
          "A standard logical type for 96-bit integer IDs"
        ],
        [
          "DECIMAL 값을 저장하는 권장 방식이다",
          "The recommended way to store DECIMAL values"
        ],
        [
          "파일이 암호화되었다는 표시다",
          "A marker that the file is encrypted"
        ]
      ],
      "explanation": [
        "INT96 타임스탬프는 레거시 표현으로 사용이 중단되었다. 해석이 구현마다 다를 수 있다. 새 데이터는 INT64에 TIMESTAMP 논리 타입과 단위, UTC 여부를 명시한다.",
        "INT96 timestamps are a deprecated legacy representation, and implementations may read them differently. New data uses INT64 with a TIMESTAMP logical type that states the unit and UTC adjustment."
      ],
      "concept": "diagnose-int96",
      "reference": "https://github.com/apache/parquet-format/blob/master/LogicalTypes.md"
    },
    {
      "prompt": [
        "한 테이블이 평균 200KB짜리 파일 5,000개로 되어 있고 각 파일에는 행 그룹이 하나뿐이다. 스캔 시간 대부분이 파일 열기와 푸터 읽기에 쓰인다. 증거와 맞는 진단은?",
        "A table is 5,000 files of about 200KB, each with one row group. Most scan time goes to opening files and reading footers. Diagnosis?"
      ],
      "choices": [
        [
          "작은 파일이 너무 많아 파일당·행 그룹당 고정 오버헤드가 작업을 압도한다",
          "Too many small files, so per-file and per-row-group overhead dominates"
        ],
        [
          "열 압축이 너무 강해 해제가 느리다",
          "Column compression is too strong to decompress quickly"
        ],
        [
          "통계가 있어서 오히려 느려진다",
          "Having statistics makes reads slower"
        ],
        [
          "Parquet는 5,000개를 넘는 파일을 읽지 못한다",
          "Parquet cannot read more than 5,000 files"
        ]
      ],
      "explanation": [
        "파일마다 푸터를 읽고 작은 열 청크를 따로 가져와야 한다. 데이터 양에 비해 고정 비용이 커진다. 증거는 해제 시간이 아니라 열기와 메타데이터 비용을 가리키므로, 더 큰 파일로 합치는 것을 검토한다.",
        "Each file needs a footer read and separate fetches of tiny column chunks, so fixed costs outweigh the data. The evidence points to open and metadata cost, not decompression; consider compacting into larger files."
      ],
      "concept": "diagnose-small-files",
      "reference": "https://parquet.apache.org/docs/file-format/configurations/"
    },
    {
      "prompt": [
        "열이 300개인 테이블에서 행 그룹 크기를 2GB로 올린 뒤 작성기가 메모리 부족으로 죽는다. 읽기 쪽에는 문제가 없다. 가장 그럴듯한 원인은?",
        "After raising row group size to 2GB on a 300-column table, the writer dies out of memory. Reads are fine. Most likely cause?"
      ],
      "choices": [
        [
          "작성기가 행 그룹 하나를 마칠 때까지 모든 열의 데이터를 버퍼링해야 한다",
          "The writer must buffer every column's data until a row group is complete"
        ],
        [
          "리더가 2GB 행 그룹을 거부한다",
          "Readers reject 2GB row groups"
        ],
        [
          "행 그룹이 크면 통계가 계산되지 않는다",
          "Large row groups disable statistics"
        ],
        [
          "행 그룹이 크면 사전 인코딩이 실패한다",
          "Large row groups make dictionary encoding fail"
        ]
      ],
      "explanation": [
        "행 그룹이 크면 순차 I/O에는 유리하다. 하지만 작성 경로에서는 그만큼 더 많이 버퍼링해야 한다(또는 두 번에 나눠 써야 한다). 증거는 작성 측 메모리 문제만 보여 준다.",
        "Larger row groups help sequential I/O but require more buffering in the write path (or a two-pass write). The evidence shows only a write-side memory failure."
      ],
      "concept": "diagnose-row-group-memory",
      "reference": "https://parquet.apache.org/docs/file-format/configurations/"
    },
    {
      "prompt": [
        "status 열의 고유 값은 5개인데 크기가 예상보다 훨씬 크다. 푸터에는 encodings=[PLAIN]만 있고, 작성기 설정에는 dictionary=off가 있다. 진단은?",
        "A status column with 5 distinct values is far larger than expected. The footer shows encodings=[PLAIN] only, and the writer config has dictionary=off. Diagnosis?"
      ],
      "choices": [
        [
          "사전 인코딩이 꺼져 반복 문자열이 그대로 저장되었다",
          "Dictionary encoding was disabled, so repeated strings were stored as-is"
        ],
        [
          "고유 값이 많아 사전이 PLAIN으로 대체되었다",
          "Too many distinct values forced a fallback to PLAIN"
        ],
        [
          "BYTE_ARRAY는 사전 인코딩을 지원하지 않는다",
          "BYTE_ARRAY does not support dictionary encoding"
        ],
        [
          "통계가 없어서 크기가 커졌다",
          "Missing statistics made the column larger"
        ]
      ],
      "explanation": [
        "고유 값이 5개뿐이므로 대체(fallback)될 이유가 없다. 설정이 사전 인코딩을 직접 끈 것이다. 문자열 열도 사전 인코딩을 쓸 수 있고, 통계는 저장 크기에 거의 영향을 주지 않는다.",
        "With only 5 distinct values there is no reason to fall back; the config turned the dictionary off. String columns can be dictionary-encoded, and statistics barely affect size."
      ],
      "concept": "diagnose-dictionary-disabled",
      "reference": "https://parquet.apache.org/docs/file-format/data-pages/encodings/"
    },
    {
      "prompt": [
        "저장소에서 복사한 파일을 읽을 때 'page CRC checksum mismatch'가 나고, 원본 파일은 정상적으로 읽힌다. 가장 합리적인 해석은?",
        "Reading a copied file fails with 'page CRC checksum mismatch', while the original reads fine. Most reasonable interpretation?"
      ],
      "choices": [
        [
          "복사본의 페이지 바이트가 기록 이후 손상되었고 체크섬이 이를 감지했다",
          "The copy's page bytes changed after writing, and the checksum detected it"
        ],
        [
          "스키마가 원본과 달라졌다",
          "The schema differs from the original"
        ],
        [
          "리더가 해당 압축 코덱을 모른다",
          "The reader does not know the compression codec"
        ],
        [
          "체크섬은 압축 수준을 나타낸다",
          "The checksum reflects the compression level"
        ]
      ],
      "explanation": [
        "페이지 CRC는 데이터 손상을 감지하는 용도다. 같은 내용의 원본은 읽히므로 복사나 전송 중 바이트가 바뀌었을 가능성이 높다. 코덱을 몰랐다면 체크섬 오류가 아니라 지원하지 않는 코덱 오류가 난다.",
        "Page CRCs exist to detect corruption, and the identical original reads fine, so bytes likely changed during copy or transfer. An unknown codec would raise an unsupported-codec error, not a checksum mismatch."
      ],
      "concept": "diagnose-page-crc",
      "reference": "https://parquet.apache.org/docs/file-format/data-pages/checksumming/"
    },
    {
      "prompt": [
        "WHERE user_id = 'u-918273' 조회가 모든 행 그룹을 읽는다. user_id는 고유하고 정렬되지 않았다. 행 그룹 min/max는 거의 전체 범위이고, bloom_filter_offset은 없다. 진단은?",
        "WHERE user_id = 'u-918273' reads every row group. user_id is unique and unsorted, min/max span nearly everything, and bloom_filter_offset is absent. Diagnosis?"
      ],
      "choices": [
        [
          "min/max가 등호 조건을 배제하지 못하고, 이를 보완할 블룸 필터도 없다",
          "min/max cannot exclude the equality value, and no bloom filter exists to help"
        ],
        [
          "문자열 열에는 등호 조건 필터가 불가능하다",
          "Equality filters are impossible on string columns"
        ],
        [
          "user_id에 null이 너무 많다",
          "user_id contains too many nulls"
        ],
        [
          "행 그룹마다 사전 페이지가 없어서 읽을 수 없다",
          "Row groups lack dictionary pages, so they are unreadable"
        ]
      ],
      "explanation": [
        "카디널리티가 높고 정렬되지 않은 값은 행 그룹 범위가 넓어 어떤 값이든 '있을 수 있음'이 된다. 블룸 필터는 이런 등호 조건을 위한 보조 구조인데 기록되지 않았다. 사전 페이지는 읽기 가능 여부와 무관하다.",
        "High-cardinality unsorted values give wide ranges, so any value 'may be present'. A bloom filter is the aid meant for this equality case, and none was written. Dictionary pages have nothing to do with readability."
      ],
      "concept": "diagnose-equality-high-cardinality",
      "reference": "https://parquet.apache.org/docs/file-format/bloomfilter/"
    }
  ]
} satisfies AuthoredLesson;
