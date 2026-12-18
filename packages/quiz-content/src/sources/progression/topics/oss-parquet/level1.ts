import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Parquet 파일의 역할과 구성 단위(행 그룹·열 청크·페이지·푸터)를 구분하고, 열 단위 저장이 읽기와 null·중첩 표현에 주는 의미를 안다.",
    "Distinguish Parquet's role and units (row group, column chunk, page, footer), and know what column storage means for reads, nulls and nesting."
  ],
  "example": "file.parquet\n├─ PAR1\n├─ row group 0\n│   ├─ column chunk: id    → pages\n│   └─ column chunk: price → pages\n├─ row group 1 …\n├─ footer (FileMetaData: schema, row groups, stats)\n└─ footer length (4B) + PAR1",
  "questions": [
    {
      "prompt": [
        "팀이 '분석용으로 Parquet를 도입하자'고 한다. Parquet 자체는 무엇인가?",
        "A team says 'let's adopt Parquet for analytics.' What is Parquet itself?"
      ],
      "choices": [
        [
          "값을 열 단위로 모아 저장하는 파일 형식",
          "A file format that stores values grouped by column"
        ],
        [
          "SQL 질의에 응답하는 상시 실행 데이터베이스 서버",
          "An always-running database server that answers SQL queries"
        ],
        [
          "이벤트마다 한 행씩 덧붙이는 행 지향 로그 형식",
          "A row-oriented log format that appends one row per event"
        ],
        [
          "질의 결과를 메모리에 보관하는 캐시 계층",
          "A cache layer that keeps query results in memory"
        ]
      ],
      "explanation": [
        "Parquet는 파일 형식이다. 질의 실행은 Parquet를 읽는 엔진이 맡는다. 데이터를 행이 아니라 열 단위로 배치한다는 점이 행 지향 로그와 다르다.",
        "Parquet is a file format. Query execution belongs to the engines that read it. It lays data out by column, not row by row, which is what separates it from a row-oriented log."
      ],
      "concept": "parquet-file-format-role",
      "reference": "https://parquet.apache.org/docs/overview/"
    },
    {
      "prompt": [
        "Parquet 파일 구조에서 '하나의 행 그룹 안에서 한 열의 데이터'를 담는 단위는?",
        "In a Parquet file, which unit holds one column's data within one row group?"
      ],
      "choices": [
        [
          "열 청크(column chunk)",
          "Column chunk"
        ],
        [
          "페이지(page)",
          "Page"
        ],
        [
          "행 그룹(row group)",
          "Row group"
        ],
        [
          "푸터(footer)",
          "Footer"
        ]
      ],
      "explanation": [
        "행 그룹은 모든 열을 포함하는 수평 분할이다. 그 안의 열마다 열 청크가 하나씩 있고, 열 청크는 다시 여러 페이지로 나뉜다. 페이지는 열 청크의 일부일 뿐이다.",
        "A row group is a horizontal slice that contains every column. It holds one column chunk per column, and each chunk is split into pages. A page is only part of a column chunk."
      ],
      "concept": "column-chunk-unit",
      "reference": "https://parquet.apache.org/docs/concepts/"
    },
    {
      "prompt": [
        "Parquet 리더가 스키마와 각 행 그룹의 위치를 알아내려면 파일의 어느 부분을 먼저 읽는가?",
        "Where does a Parquet reader first look to learn the schema and where each row group is?"
      ],
      "choices": [
        [
          "데이터 뒤, 파일 끝에 있는 푸터의 파일 메타데이터",
          "The file metadata in the footer, after the data at the end of the file"
        ],
        [
          "데이터 앞, 파일 시작 부분의 헤더",
          "A header at the start of the file, before the data"
        ],
        [
          "항상 함께 있어야 하는 별도의 사이드카 파일",
          "A separate sidecar file that must always accompany it"
        ],
        [
          "모든 페이지 헤더에 반복 저장된 전체 스키마",
          "A full schema copy repeated in every page header"
        ]
      ],
      "explanation": [
        "메타데이터는 데이터를 다 쓴 뒤 파일 끝에 기록된다. 그래서 한 번의 순차 쓰기로 파일을 만들 수 있다. 파일 앞부분에는 매직 바이트만 있고 스키마는 없다.",
        "Metadata is written at the end, after the data, so a file can be produced in a single sequential pass. The start of the file holds only the magic bytes, not the schema."
      ],
      "concept": "footer-metadata",
      "reference": "https://parquet.apache.org/docs/file-format/"
    },
    {
      "prompt": [
        "열 100개짜리 Parquet 파일에서 SELECT sum(price)만 실행한다. 리더가 데이터로 읽어야 하는 것은?",
        "SELECT sum(price) runs on a 100-column Parquet file. Which data must the reader actually read?"
      ],
      "choices": [
        [
          "푸터와 각 행 그룹의 price 열 청크",
          "The footer plus the price column chunk in each row group"
        ],
        [
          "모든 행 그룹의 100개 열 청크 전부",
          "All 100 column chunks in every row group"
        ],
        [
          "첫 번째 행 그룹의 모든 열만",
          "Every column of the first row group only"
        ],
        [
          "price가 들어 있는 행 전체를 행 단위로",
          "Whole rows that contain price, read row by row"
        ]
      ],
      "explanation": [
        "푸터에 열 청크마다 위치가 적혀 있으므로 필요한 열 청크만 골라 읽을 수 있다(열 프로젝션). 행 단위로 읽는다는 생각은 행 지향 형식의 습관이다.",
        "The footer records each column chunk's location, so the reader fetches only the needed chunks (column projection). Reading whole rows is a habit carried over from row-oriented formats."
      ],
      "concept": "column-projection",
      "reference": "https://parquet.apache.org/docs/overview/"
    },
    {
      "prompt": [
        "optional 열의 null 값은 Parquet에 어떻게 표현되는가?",
        "How are null values in an optional column represented in Parquet?"
      ],
      "choices": [
        [
          "정의 수준(definition level)으로 표시되고 값 영역에는 저장되지 않는다",
          "By definition levels; nothing is stored in the value data"
        ],
        [
          "-1 같은 약속된 특수 값이 값 영역에 저장된다",
          "A sentinel such as -1 is stored in the value data"
        ],
        [
          "null 위치만 담은 별도 파일에 기록된다",
          "They are recorded in a separate file listing null positions"
        ],
        [
          "Parquet는 null을 지원하지 않아 빈 문자열로 바뀐다",
          "Parquet has no nulls, so they become empty strings"
        ]
      ],
      "explanation": [
        "null은 정의 수준이 최대값보다 작은 것으로 표현된다. 값 데이터에는 null이 아닌 값만 들어 있다. 특수 값을 쓰면 실제 값 -1과 구분할 수 없게 된다.",
        "A null is a definition level below the maximum, and the value data holds only non-null values. A sentinel could not be told apart from a real -1."
      ],
      "concept": "nulls-definition-levels",
      "reference": "https://parquet.apache.org/docs/file-format/nulls/"
    },
    {
      "prompt": [
        "한 레코드가 태그를 0개 이상 가질 수 있다. Parquet 스키마에서 이 필드에 맞는 반복 속성은?",
        "One record can carry zero or more tags. Which repetition does this field need in a Parquet schema?"
      ],
      "choices": [
        [
          "repeated",
          "repeated"
        ],
        [
          "optional",
          "optional"
        ],
        [
          "required",
          "required"
        ],
        [
          "반복 속성으로는 표현할 수 없어 문자열로 이어 붙여야 한다",
          "It cannot be expressed; tags must be joined into one string"
        ]
      ],
      "explanation": [
        "required는 정확히 한 번, optional은 0번 또는 1번, repeated는 0번 이상을 뜻한다. optional로는 값을 하나까지만 담을 수 있다.",
        "required means exactly once, optional means zero or one, and repeated means zero or more. optional can hold at most one value."
      ],
      "concept": "field-repetition",
      "reference": "https://parquet.apache.org/docs/concepts/"
    },
    {
      "prompt": [
        "country 열에는 서로 다른 값이 10개뿐이고 같은 값이 수백만 번 반복된다. 이 특성을 가장 직접적으로 활용하는 인코딩은?",
        "A country column has only 10 distinct values repeated millions of times. Which encoding exploits this most directly?"
      ],
      "choices": [
        [
          "사전(dictionary) 인코딩",
          "Dictionary encoding"
        ],
        [
          "DELTA_BINARY_PACKED",
          "DELTA_BINARY_PACKED"
        ],
        [
          "BYTE_STREAM_SPLIT",
          "BYTE_STREAM_SPLIT"
        ],
        [
          "항상 가장 작다고 알려진 PLAIN",
          "PLAIN, because it is always the smallest"
        ]
      ],
      "explanation": [
        "사전 인코딩은 고유 값을 사전 페이지에 한 번만 두고, 각 값을 작은 인덱스로 바꾼다. DELTA_BINARY_PACKED는 정수의 차이값을, BYTE_STREAM_SPLIT은 부동소수 바이트 배치를 노린다. PLAIN은 반복을 줄여 주지 않는다.",
        "Dictionary encoding stores each distinct value once in a dictionary page and replaces values with small indexes. DELTA_BINARY_PACKED targets integer deltas and BYTE_STREAM_SPLIT targets floating-point byte layout. PLAIN does nothing to shrink repetition."
      ],
      "concept": "dictionary-encoding",
      "reference": "https://parquet.apache.org/docs/file-format/data-pages/encodings/"
    },
    {
      "prompt": [
        "열 청크 메타데이터의 min, max, null_count 통계는 리더에게 주로 무엇을 가능하게 하는가?",
        "What do column-chunk statistics such as min, max and null_count mainly let a reader do?"
      ],
      "choices": [
        [
          "조건을 만족할 수 없는 행 그룹을 데이터를 읽지 않고 건너뛰기",
          "Skip row groups that cannot match a filter without reading their data"
        ],
        [
          "질의 결과를 통계만으로 정확히 계산하기",
          "Compute any query result exactly from the statistics alone"
        ],
        [
          "파일 전체에 대한 보조 인덱스로 단일 행 위치 찾기",
          "Locate any single row through a file-wide secondary index"
        ],
        [
          "압축 코덱을 자동으로 고르기",
          "Pick the compression codec automatically"
        ]
      ],
      "explanation": [
        "min과 max 범위가 조건과 겹치지 않으면 그 행 그룹은 결과에 기여할 수 없다. 통계는 건너뛸 근거일 뿐이다. 겹치는 행 그룹은 여전히 읽어야 하고, 행 위치를 가리키는 인덱스도 아니다.",
        "If the min/max range cannot overlap the filter, the row group cannot contribute. Statistics only justify skipping: overlapping row groups must still be read, and they are not a row-locating index."
      ],
      "concept": "statistics-pruning",
      "reference": "https://parquet.apache.org/docs/file-format/metadata/"
    },
    {
      "prompt": [
        "UTF-8 이름 열은 Parquet에서 어떤 물리 타입과 주석으로 저장되는가?",
        "How is a UTF-8 name column stored in Parquet, by physical type and annotation?"
      ],
      "choices": [
        [
          "BYTE_ARRAY 물리 타입 + STRING 논리 타입",
          "BYTE_ARRAY physical type with the STRING logical type"
        ],
        [
          "STRING이라는 전용 물리 타입",
          "A dedicated physical type named STRING"
        ],
        [
          "주석 없는 FIXED_LEN_BYTE_ARRAY",
          "FIXED_LEN_BYTE_ARRAY with no annotation"
        ],
        [
          "INT96 물리 타입",
          "The INT96 physical type"
        ]
      ],
      "explanation": [
        "물리 타입은 일부 저장 형태로 한정되어 있고, 의미는 논리 타입 주석이 더한다. 문자열은 BYTE_ARRAY에 STRING을 붙인다. STRING이라는 물리 타입은 없다.",
        "Physical types are a small set of storage shapes, and logical-type annotations add meaning. Strings are BYTE_ARRAY annotated as STRING; there is no physical STRING type."
      ],
      "concept": "physical-vs-logical-types",
      "reference": "https://parquet.apache.org/docs/file-format/types/"
    },
    {
      "prompt": [
        "Parquet에서 인코딩과 압축이 독립적으로 적용되는 가장 작은 단위는?",
        "In Parquet, what is the smallest unit that is encoded and compressed on its own?"
      ],
      "choices": [
        [
          "페이지",
          "Page"
        ],
        [
          "열 청크",
          "Column chunk"
        ],
        [
          "행 그룹",
          "Row group"
        ],
        [
          "파일 전체",
          "The whole file"
        ]
      ],
      "explanation": [
        "페이지는 압축과 인코딩 측면에서 더 쪼갤 수 없는 단위다. 열 청크와 행 그룹은 여러 페이지를 담는 상위 단위다.",
        "The page is indivisible for compression and encoding. Column chunks and row groups are larger containers that hold many pages."
      ],
      "concept": "page-unit",
      "reference": "https://parquet.apache.org/docs/concepts/"
    }
  ]
} satisfies AuthoredLesson;
