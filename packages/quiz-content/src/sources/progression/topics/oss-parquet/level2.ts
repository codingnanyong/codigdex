import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 스키마·통계·값 예시로 Parquet가 무엇을 읽고 어떻게 저장하는지 직접 예측한다.",
    "Predict what Parquet reads and how values are stored, using small schemas, statistics and values."
  ],
  "example": "row_group  rows   price.min  price.max  email.null_count\n0          1,000  5          40         0\n1          1,000  30         90         1,000\n2          1,000  95         200        12",
  "questions": [
    {
      "prompt": [
        "price 통계가 RG0 [5,40], RG1 [30,90], RG2 [95,200]이다. 필터가 price > 100이면 반드시 읽어야 하는 행 그룹은?",
        "Price stats are RG0 [5,40], RG1 [30,90], RG2 [95,200]. With filter price > 100, which row groups must be read?"
      ],
      "choices": [
        [
          "RG2만",
          "RG2 only"
        ],
        [
          "RG1과 RG2",
          "RG1 and RG2"
        ],
        [
          "세 개 모두",
          "All three"
        ],
        [
          "없음, 통계만으로 결과가 나온다",
          "None; the stats alone produce the result"
        ]
      ],
      "explanation": [
        "max가 100 이하인 RG0과 RG1은 조건을 만족하는 행을 가질 수 없다. RG2는 범위가 겹치므로 읽어서 실제 값을 확인해야 한다. 통계로는 어떤 행이 맞는지 알 수 없다.",
        "RG0 and RG1 have max ≤ 100, so no row in them can match. RG2 overlaps the filter and must be read to find the actual rows; stats cannot say which rows match."
      ],
      "concept": "predict-row-group-skip",
      "reference": "https://parquet.apache.org/docs/file-format/metadata/"
    },
    {
      "prompt": [
        "열 청크 합계가 id 40MB, price 20MB, description 900MB다. SELECT sum(price)에서 읽는 데이터량은 대략?",
        "Column chunks total id 40MB, price 20MB, description 900MB. Roughly how much data does SELECT sum(price) read?"
      ],
      "choices": [
        [
          "약 20MB와 푸터",
          "About 20MB plus the footer"
        ],
        [
          "약 960MB",
          "About 960MB"
        ],
        [
          "약 60MB(id와 price)",
          "About 60MB (id and price)"
        ],
        [
          "약 900MB",
          "About 900MB"
        ]
      ],
      "explanation": [
        "프로젝션은 price 열 청크만 읽는다. id는 질의에 필요하지 않으므로 읽지 않는다. description 같은 큰 열이 있어도 비용이 늘지 않는다.",
        "Projection reads only the price column chunks. id is not needed by the query, and a large column such as description adds no cost."
      ],
      "concept": "predict-projection-cost",
      "reference": "https://parquet.apache.org/docs/overview/"
    },
    {
      "prompt": [
        "스키마: optional group address { optional binary city (STRING); }. address는 있고 city가 null인 레코드에서 city의 정의 수준은?",
        "Schema: optional group address { optional binary city (STRING); }. For a record with address present and city null, what is city's definition level?"
      ],
      "choices": [
        [
          "1",
          "1"
        ],
        [
          "0",
          "0"
        ],
        [
          "2",
          "2"
        ],
        [
          "3",
          "3"
        ]
      ],
      "explanation": [
        "경로의 optional 필드가 두 개이므로 최대 정의 수준은 2다. 0은 address가 null, 1은 address는 있고 city가 null, 2는 city 값이 있음을 뜻한다.",
        "Two optional fields in the path give a maximum definition level of 2. 0 means address is null, 1 means address exists but city is null, and 2 means city has a value."
      ],
      "concept": "predict-definition-level",
      "reference": "https://parquet.apache.org/docs/file-format/nestedencoding/"
    },
    {
      "prompt": [
        "최상위 필드 repeated binary tags가 있다. 레코드1 tags=[a,b,c], 레코드2 tags=[d]일 때 값 순서대로 반복 수준은?",
        "Top-level field: repeated binary tags. Record 1 has [a,b,c] and record 2 has [d]. What are the repetition levels in value order?"
      ],
      "choices": [
        [
          "0,1,1,0",
          "0,1,1,0"
        ],
        [
          "0,0,0,0",
          "0,0,0,0"
        ],
        [
          "1,1,1,1",
          "1,1,1,1"
        ],
        [
          "0,1,2,0",
          "0,1,2,0"
        ]
      ],
      "explanation": [
        "반복 수준 0은 새 레코드의 시작이고, 1은 같은 반복 필드 안에서 이어지는 값이다. 반복 필드가 하나뿐이므로 2는 나올 수 없다.",
        "Repetition level 0 starts a new record, and 1 continues the same repeated field. With only one repeated field, level 2 cannot occur."
      ],
      "concept": "predict-repetition-levels",
      "reference": "https://parquet.apache.org/docs/file-format/nestedencoding/"
    },
    {
      "prompt": [
        "사전 인코딩이 켜진 상태에서 고유 UUID 1,000만 개를 쓰다가 사전이 너무 커졌다. 이후 페이지는 어떻게 되는가?",
        "Dictionary encoding is on, and writing 10 million unique UUIDs makes the dictionary too large. What happens to later pages?"
      ],
      "choices": [
        [
          "PLAIN 인코딩으로 대체되어 기록된다",
          "They fall back to PLAIN encoding"
        ],
        [
          "쓰기가 오류로 중단된다",
          "The write aborts with an error"
        ],
        [
          "사전이 제한 없이 계속 커진다",
          "The dictionary keeps growing without limit"
        ],
        [
          "그 열이 파일에서 빠진다",
          "The column is dropped from the file"
        ]
      ],
      "explanation": [
        "사전의 크기나 고유 값 수가 너무 커지면 인코딩은 PLAIN으로 대체된다. 고유 값이 많으면 사전이 공간을 줄여 주지 못하기 때문이다. 쓰기 실패나 열 누락은 일어나지 않는다.",
        "When the dictionary grows too big in size or distinct count, encoding falls back to PLAIN, because a dictionary cannot save space on mostly unique values. The write neither fails nor drops the column."
      ],
      "concept": "dictionary-fallback",
      "reference": "https://parquet.apache.org/docs/file-format/data-pages/encodings/"
    },
    {
      "prompt": [
        "이벤트를 event_date 기준으로 정렬한 뒤 Parquet로 썼다. WHERE event_date = '2026-03-01' 질의에서 기대할 수 있는 변화는?",
        "Events are sorted by event_date before writing Parquet. What change can you expect for WHERE event_date = '2026-03-01'?"
      ],
      "choices": [
        [
          "행 그룹별 min/max 범위가 좁고 덜 겹쳐 대부분의 행 그룹을 건너뛴다",
          "Per-row-group min/max ranges become narrow and less overlapping, so most row groups are skipped"
        ],
        [
          "통계가 파일 단위로만 있어 정렬은 효과가 없다",
          "No effect, because statistics exist only per file"
        ],
        [
          "정렬하면 통계 기록이 꺼진다",
          "Sorting turns off statistics"
        ],
        [
          "정렬 순서에 따라 결과 행 집합이 달라진다",
          "The set of result rows changes with sort order"
        ]
      ],
      "explanation": [
        "통계는 행 그룹(과 페이지) 단위로 기록된다. 정렬하면 각 행 그룹이 날짜의 좁은 구간만 담게 된다. 정렬은 건너뛸 수 있는 양을 바꿀 뿐 결과 행 집합은 그대로다.",
        "Statistics are kept per row group (and per page). Sorting makes each row group cover a narrow date slice. It changes how much can be skipped, never which rows match."
      ],
      "concept": "sorting-improves-pruning",
      "reference": "https://parquet.apache.org/docs/file-format/metadata/"
    },
    {
      "prompt": [
        "DATE 논리 타입이 붙은 INT32 열의 값이 19723이다. 이 값이 나타내는 것은?",
        "An INT32 column annotated DATE holds 19723. What does the value represent?"
      ],
      "choices": [
        [
          "1970-01-01로부터 19723일, 즉 2024-01-01",
          "19723 days after 1970-01-01, i.e. 2024-01-01"
        ],
        [
          "1970-01-01 00:00로부터 19723초",
          "19723 seconds after 1970-01-01 00:00"
        ],
        [
          "1970-01-01로부터 19723밀리초",
          "19723 milliseconds after 1970-01-01"
        ],
        [
          "2000-01-01로부터 19723일",
          "19723 days after 2000-01-01"
        ]
      ],
      "explanation": [
        "DATE는 유닉스 기준일(1970-01-01)부터 센 일 수를 INT32로 저장한다. 초나 밀리초는 TIMESTAMP/TIME의 단위이고, 기준일은 2000년이 아니다.",
        "DATE stores days since the Unix epoch (1970-01-01) as INT32. Seconds and milliseconds are units of TIMESTAMP/TIME, and the epoch is not 2000."
      ],
      "concept": "date-logical-type",
      "reference": "https://github.com/apache/parquet-format/blob/master/LogicalTypes.md"
    },
    {
      "prompt": [
        "DECIMAL(9,2)로 주석된 INT32 열에 저장된 스케일 전 정수가 12345다. 읽은 값은?",
        "An INT32 column annotated DECIMAL(9,2) stores the unscaled integer 12345. What value does it read as?"
      ],
      "choices": [
        [
          "123.45",
          "123.45"
        ],
        [
          "12345.00",
          "12345.00"
        ],
        [
          "1.2345",
          "1.2345"
        ],
        [
          "1234500",
          "1234500"
        ]
      ],
      "explanation": [
        "DECIMAL은 스케일 전 정수를 저장하고 값 = 정수 × 10^-scale로 해석한다. scale 2이므로 12345는 123.45가 된다. 12345.00은 스케일을 적용하지 않은 해석이다.",
        "DECIMAL stores an unscaled integer read as integer × 10^-scale. With scale 2, 12345 becomes 123.45; 12345.00 ignores the scale."
      ],
      "concept": "decimal-unscaled",
      "reference": "https://github.com/apache/parquet-format/blob/master/LogicalTypes.md"
    },
    {
      "prompt": [
        "푸터에 id 열 청크는 codec=SNAPPY, payload 열 청크는 codec=ZSTD로 기록되어 있다. 정상 리더가 이 파일을 읽을 때 예상되는 결과는?",
        "The footer records codec=SNAPPY for the id chunk and codec=ZSTD for the payload chunk. What should a conforming reader do with this file?"
      ],
      "choices": [
        [
          "각 열 청크를 기록된 자신의 코덱으로 풀어 정상적으로 읽는다",
          "Decompress each column chunk with its own recorded codec and read normally"
        ],
        [
          "파일 전체가 하나의 코덱이어야 하므로 거부한다",
          "Reject it, since a file must use a single codec"
        ],
        [
          "첫 번째 열의 코덱을 모든 열에 적용한다",
          "Apply the first column's codec to every column"
        ],
        [
          "payload를 압축되지 않은 것으로 취급한다",
          "Treat payload as uncompressed"
        ]
      ],
      "explanation": [
        "압축 코덱은 열 청크 메타데이터마다 기록된다. 따라서 한 파일 안에서 열마다 코덱이 달라도 된다. 리더가 해당 코덱을 지원하기만 하면 읽을 수 있다.",
        "The codec is recorded in each column chunk's metadata, so columns in one file may use different codecs. A reader that supports those codecs reads the file normally."
      ],
      "concept": "per-column-codec",
      "reference": "https://parquet.apache.org/docs/file-format/data-pages/compression/"
    },
    {
      "prompt": [
        "어떤 행 그룹의 email 통계가 null_count = 1,000, num_values = 1,000이다. WHERE email IS NOT NULL 질의에서 이 행 그룹은?",
        "A row group has email null_count = 1,000 and num_values = 1,000. For WHERE email IS NOT NULL, what happens to this row group?"
      ],
      "choices": [
        [
          "모든 값이 null이므로 건너뛸 수 있다",
          "It can be skipped, since every value is null"
        ],
        [
          "min/max가 없어서 반드시 읽어야 한다",
          "It must be read, because min/max are absent"
        ],
        [
          "null 개수와 관계없이 항상 읽는다",
          "It is always read regardless of null count"
        ],
        [
          "행 그룹 전체가 오류로 처리된다",
          "The whole row group is treated as an error"
        ]
      ],
      "explanation": [
        "null 개수가 값 개수와 같으면 null이 아닌 값이 하나도 없다. 이 사실만으로 IS NOT NULL 조건에서는 제외할 수 있다. 모두 null인 청크에 min/max가 없는 것은 정상이다.",
        "When null_count equals the value count, no non-null value exists, so the row group is excluded for IS NOT NULL. A missing min/max is expected for an all-null chunk."
      ],
      "concept": "null-count-pruning",
      "reference": "https://parquet.apache.org/docs/file-format/metadata/"
    }
  ]
} satisfies AuthoredLesson;
