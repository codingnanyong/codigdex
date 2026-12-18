import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "블룸 필터, 중첩 null, 타입 범위, 동시 쓰기, 레거시 통계, 암호화처럼 경계와 호환성이 걸린 상황에서 Parquet가 보장하는 것과 보장하지 않는 것을 검증한다.",
    "Verify what Parquet does and does not guarantee at boundaries: bloom filters, nested nulls, type ranges, concurrent writes, legacy statistics and encryption."
  ],
  "example": "message order {\n  required int64 id;\n  optional group tags (LIST) {\n    repeated group list { optional binary element (STRING); }\n  }\n  optional int32 amount (DECIMAL(9,2));\n}",
  "questions": [
    {
      "prompt": [
        "user_id 열에 블룸 필터가 있다. 결과를 어떻게 다뤄야 정확성을 해치지 않는가?",
        "A bloom filter exists on user_id. How must its answers be handled to stay correct?"
      ],
      "choices": [
        [
          "'없음'이면 그 행 그룹을 건너뛰어도 되지만, '있을 수 있음'이면 실제로 읽어 확인해야 한다",
          "'Absent' allows skipping the row group; 'may be present' still requires reading to confirm"
        ],
        [
          "'있을 수 있음'이면 값이 반드시 존재하므로 읽지 않고 결과에 포함한다",
          "'May be present' guarantees the value exists, so include it without reading"
        ],
        [
          "'없음'도 틀릴 수 있으니 블룸 필터로는 아무것도 건너뛸 수 없다",
          "'Absent' can also be wrong, so nothing can be skipped with it"
        ],
        [
          "블룸 필터는 범위 조건에서만 정확하다",
          "Bloom filters are exact only for range predicates"
        ]
      ],
      "explanation": [
        "블룸 필터는 거짓 양성은 있을 수 있지만 거짓 음성은 없다. 그래서 '없음' 판정만 건너뛰기에 안전하다. 범위 조건이 아니라 등호 조건 확인용이다.",
        "A bloom filter can give false positives but never false negatives, so only an 'absent' answer is safe to skip on. It serves equality checks, not ranges."
      ],
      "concept": "verify-bloom-semantics",
      "reference": "https://parquet.apache.org/docs/file-format/bloomfilter/"
    },
    {
      "prompt": [
        "예시 스키마의 optional LIST 필드 tags에 대해, 레코드 A는 tags=null, 레코드 B는 tags=[]다. 다시 읽었을 때 둘이 구분되는가?",
        "Using the example's optional LIST field tags, record A has tags=null and record B has tags=[]. Do they stay distinct after reading back?"
      ],
      "choices": [
        [
          "예, 정의 수준이 다르게 기록되어(A=0, B=1) 구분된다",
          "Yes; they get different definition levels (A=0, B=1)"
        ],
        [
          "아니요, 둘 다 값이 없어서 같은 것으로 저장된다",
          "No; both have no values, so they are stored identically"
        ],
        [
          "아니요, 빈 리스트는 저장할 수 없어 쓰기가 실패한다",
          "No; empty lists cannot be stored, so the write fails"
        ],
        [
          "예, 하지만 빈 리스트는 특수 값 원소 하나로 바뀐다",
          "Yes, but the empty list becomes one sentinel element"
        ]
      ],
      "explanation": [
        "이 스키마의 최대 정의 수준은 3이다. 0은 리스트가 null, 1은 리스트는 있지만 원소가 없음, 2는 원소가 null, 3은 값이 있음을 뜻한다. 그래서 null 리스트와 빈 리스트가 구분된다.",
        "The maximum definition level here is 3: 0 is a null list, 1 a present but empty list, 2 a null element, and 3 a value. That is how a null list and an empty list stay distinct."
      ],
      "concept": "verify-null-vs-empty-list",
      "reference": "https://parquet.apache.org/docs/file-format/nestedencoding/",
      "includeExample": true
    },
    {
      "prompt": [
        "스키마의 id는 required int64다. 쓰려는 배치에 id=null인 행이 섞여 있다. 형식 관점에서 올바른 기대는?",
        "In the schema, id is required int64, and a batch to be written contains a row with id=null. What is the correct expectation from the format's view?"
      ],
      "choices": [
        [
          "required 열에는 null을 표현할 방법이 없어 정상 작성기는 그 행을 거부한다",
          "A required column cannot represent null, so a conforming writer rejects the row"
        ],
        [
          "작성기가 id를 0으로 바꿔 저장한다",
          "The writer stores id as 0"
        ],
        [
          "작성기가 해당 열을 자동으로 optional로 바꾼다",
          "The writer silently changes the column to optional"
        ],
        [
          "null을 정의 수준 0으로 저장한다",
          "The null is stored as definition level 0"
        ]
      ],
      "explanation": [
        "required 열은 최대 정의 수준이 0이라 수준 자체가 저장되지 않는다. null을 표시할 수단이 없다. 0으로 바꾸면 데이터가 조용히 왜곡되고, 스키마는 작성기가 임의로 바꾸지 않는다.",
        "A required column has maximum definition level 0, so no levels are stored and there is no way to mark a null. Writing 0 would silently corrupt data, and writers do not change the schema on their own."
      ],
      "concept": "verify-required-null",
      "reference": "https://parquet.apache.org/docs/file-format/nulls/"
    },
    {
      "prompt": [
        "두 작업이 동시에 같은 경로의 Parquet 파일 하나에 각자 행 그룹을 덧붙이려 한다. 파일 구조로 볼 때 맞는 판단은?",
        "Two jobs try to append their own row groups to the same Parquet file path at the same time. What does the file structure imply?"
      ],
      "choices": [
        [
          "파일당 푸터가 하나이고 모든 행 그룹 위치를 담으므로 안전하지 않다. 작업마다 별도 파일을 써야 한다",
          "It is unsafe: one footer lists every row group, so each job should write its own file"
        ],
        [
          "행 그룹은 독립적이므로 동시에 덧붙여도 안전하다",
          "It is safe, because row groups are independent"
        ],
        [
          "끝에 있는 PAR1이 잠금 역할을 해서 충돌을 막는다",
          "The trailing PAR1 acts as a lock and prevents conflicts"
        ],
        [
          "리더가 두 푸터를 자동으로 합쳐 읽는다",
          "Readers automatically merge the two footers"
        ]
      ],
      "explanation": [
        "파일의 유일한 푸터가 모든 행 그룹의 오프셋을 기록한다. 동시에 쓰면 서로의 데이터나 푸터를 덮어쓴다. 매직 바이트는 형식 표지일 뿐 잠금이 아니다.",
        "A file's single footer records every row group's offset, so concurrent writers overwrite each other's data or footer. The magic bytes only identify the format; they are not a lock."
      ],
      "concept": "verify-concurrent-writers",
      "reference": "https://parquet.apache.org/docs/file-format/"
    },
    {
      "prompt": [
        "작성기가 아직 파일을 닫지 않았는데 리더가 같은 경로를 연다. 리더 입장에서 보장되는 것은?",
        "A reader opens a path while the writer has not yet closed the file. What can the reader rely on?"
      ],
      "choices": [
        [
          "푸터가 아직 없을 수 있어 유효한 파일로 읽힌다는 보장이 없다",
          "Nothing: the footer may not exist yet, so the file may not read as valid"
        ],
        [
          "지금까지 쓴 행 그룹은 항상 읽을 수 있다",
          "Row groups written so far are always readable"
        ],
        [
          "리더는 작성이 끝날 때까지 자동으로 기다린다",
          "The reader automatically waits until writing ends"
        ],
        [
          "처음의 PAR1만 있으면 전체를 읽을 수 있다",
          "The leading PAR1 alone is enough to read everything"
        ]
      ],
      "explanation": [
        "행 그룹의 위치와 스키마는 파일을 닫을 때 쓰는 푸터에만 있다. 닫히기 전에는 이미 쓴 행 그룹도 찾을 수 없다. 형식 자체에는 대기나 잠금 기능이 없다.",
        "Row group locations and the schema live only in the footer, which is written on close. Until then, even finished row groups cannot be located, and the format itself has no waiting or locking."
      ],
      "concept": "verify-read-before-close",
      "reference": "https://parquet.apache.org/docs/file-format/"
    },
    {
      "prompt": [
        "비 ASCII 문자열 열의 통계가 사용이 중단된 min/max 필드에만 있고 min_value/max_value와 column_orders는 없다. 이 통계로 행 그룹을 건너뛰어도 되는가?",
        "Stats for a non-ASCII string column exist only in the deprecated min/max fields, with no min_value/max_value or column_orders. Is it safe to prune with them?"
      ],
      "choices": [
        [
          "아니요. 레거시 필드는 부호 있는 바이트 비교를 사용해 비 ASCII 문자열의 부호 없는 순서와 다를 수 있다",
          "No. The legacy fields use signed byte comparison, which can disagree with the unsigned order of non-ASCII strings"
        ],
        [
          "예, min/max는 어떤 버전이든 같은 의미다",
          "Yes; min/max mean the same in every version"
        ],
        [
          "예, 문자열은 항상 바이트 사전순으로 비교된다",
          "Yes; strings are always compared bytewise lexicographically"
        ],
        [
          "아니요, 문자열 열에는 통계 자체가 정의되지 않는다",
          "No; statistics are undefined for any string column"
        ]
      ],
      "explanation": [
        "사용이 중단된 min/max는 부호 있는 비교로만 정해졌다. 바이트 배열의 순서와 어긋날 수 있다. 새 파일은 열의 정렬 순서를 밝힌 min_value/max_value를 쓰므로 문자열에도 통계가 존재한다.",
        "The deprecated min/max were defined by signed comparison and can disagree with byte-array order. New files use min_value/max_value with a declared column order, so string statistics do exist."
      ],
      "concept": "verify-legacy-stat-order",
      "reference": "https://github.com/apache/parquet-format/blob/master/src/main/thrift/parquet.thrift"
    },
    {
      "prompt": [
        "금액 열을 DECIMAL(12,2)로 정의하면서 물리 타입을 INT32로 지정하려 한다. 유효한가?",
        "A money column is to be DECIMAL(12,2) on the INT32 physical type. Is that valid?"
      ],
      "choices": [
        [
          "아니요, INT32는 정밀도 9까지만 허용하므로 INT64나 고정 길이 바이트 배열을 써야 한다",
          "No; INT32 allows precision up to 9, so use INT64 or a fixed-length byte array"
        ],
        [
          "예, 정밀도는 표시용일 뿐 물리 타입과 무관하다",
          "Yes; precision is display-only and unrelated to the physical type"
        ],
        [
          "예, scale이 2 이하면 INT32로 충분하다",
          "Yes; INT32 is enough whenever scale is 2 or less"
        ],
        [
          "아니요, DECIMAL은 BYTE_ARRAY에만 쓸 수 있다",
          "No; DECIMAL can only annotate BYTE_ARRAY"
        ]
      ],
      "explanation": [
        "INT32는 정밀도 1~9, INT64는 1~18까지 담을 수 있다. 12자리 스케일 전 정수는 INT32 범위를 넘는다. DECIMAL은 INT32, INT64, FIXED_LEN_BYTE_ARRAY, BYTE_ARRAY에 붙일 수 있다.",
        "INT32 supports precision 1–9 and INT64 1–18, and a 12-digit unscaled value overflows INT32. DECIMAL may annotate INT32, INT64, FIXED_LEN_BYTE_ARRAY or BYTE_ARRAY."
      ],
      "concept": "verify-decimal-precision",
      "reference": "https://github.com/apache/parquet-format/blob/master/LogicalTypes.md"
    },
    {
      "prompt": [
        "고문서 날짜(1500년대)를 INT64 TIMESTAMP(NANOS)로 저장하려 한다. 1970년 기준 INT64 나노초가 약 ±292년을 표현한다고 가정할 때 판단은?",
        "Archive dates from the 1500s are to be stored as INT64 TIMESTAMP(NANOS). Given INT64 nanoseconds span about ±292 years around 1970, what holds?"
      ],
      "choices": [
        [
          "표현 범위(약 1677~2262년)를 벗어나므로 MICROS나 MILLIS 단위를 써야 한다",
          "They fall outside the range (about 1677–2262), so use MICROS or MILLIS"
        ],
        [
          "NANOS가 가장 정밀하므로 모든 날짜에 안전하다",
          "NANOS is the most precise, so it is safe for any date"
        ],
        [
          "1970년 이전 날짜는 어떤 단위로도 저장할 수 없다",
          "Dates before 1970 cannot be stored in any unit"
        ],
        [
          "INT96으로 바꾸는 것이 권장되는 해결책이다",
          "Switching to INT96 is the recommended fix"
        ]
      ],
      "explanation": [
        "정밀도와 표현 범위는 서로 맞바꾸는 관계다. 나노초 INT64는 약 1677~2262년만 담는다. 음수 값으로 1970년 이전도 표현할 수 있고, INT96은 사용이 중단된 표현이다.",
        "Precision trades against range: nanosecond INT64 covers only about 1677–2262. Negative values represent pre-1970 dates, and INT96 is deprecated."
      ],
      "concept": "verify-timestamp-range",
      "reference": "https://github.com/apache/parquet-format/blob/master/LogicalTypes.md"
    },
    {
      "prompt": [
        "파일 A의 푸터에는 discount 열이 있고, 파일 B의 푸터에는 없다. 파일 B만 놓고 볼 때 확실히 말할 수 있는 것은?",
        "File A's footer has a discount column, and file B's footer does not. Looking at file B alone, what is certain?"
      ],
      "choices": [
        [
          "B에는 discount 데이터가 없다. null로 채울지 오류로 볼지는 읽는 엔진이 정한다",
          "B has no discount data; whether to fill nulls or error is the reading engine's decision"
        ],
        [
          "B는 discount를 기본값 0으로 저장한 것이다",
          "B stores discount with a default of 0"
        ],
        [
          "B는 A의 스키마를 상속하므로 discount를 null로 담고 있다",
          "B inherits A's schema and therefore holds discount as null"
        ],
        [
          "B는 손상된 파일이다",
          "B is a corrupt file"
        ]
      ],
      "explanation": [
        "각 Parquet 파일은 자기 푸터에 자기 스키마만 담는다. 다른 파일의 스키마나 기본값을 상속하지 않는다. 열이 빠진 것은 손상이 아니며, 여러 파일을 합치는 규칙은 엔진의 몫이다.",
        "Each Parquet file carries only its own schema in its footer and inherits no schema or defaults from other files. A missing column is not corruption; merging rules across files belong to the engine."
      ],
      "concept": "verify-self-describing-schema",
      "reference": "https://parquet.apache.org/docs/file-format/metadata/"
    },
    {
      "prompt": [
        "ssn 열만 열 키로 암호화하고 푸터는 평문 모드로 둔 파일이 있다. 키가 없는 기존 리더는 이 파일에서 무엇을 할 수 있는가?",
        "A file encrypts only the ssn column with a column key and uses plaintext-footer mode. What can a legacy reader without keys do?"
      ],
      "choices": [
        [
          "암호화되지 않은 열은 읽을 수 있지만 ssn은 읽을 수 없다",
          "Read the unencrypted columns, but not ssn"
        ],
        [
          "ssn을 포함해 모든 열을 읽는다",
          "Read every column, including ssn"
        ],
        [
          "푸터조차 해석하지 못해 아무 열도 읽지 못한다",
          "Read no column, because even the footer is unreadable"
        ],
        [
          "ssn을 null로 바꾼 형태로 자동 복호화한다",
          "Automatically decrypt ssn into nulls"
        ]
      ],
      "explanation": [
        "평문 푸터 모드는 키 없는 기존 리더가 암호화되지 않은 열을 읽도록 하기 위한 방식이다. 암호화된 열은 키 없이 읽을 수 없다. 푸터까지 암호화하는 모드라면 기존 리더는 파일을 읽지 못한다.",
        "Plaintext-footer mode exists so keyless legacy readers can still read unencrypted columns, while encrypted columns stay unreadable without keys. In encrypted-footer mode a legacy reader could not read the file at all."
      ],
      "concept": "verify-plaintext-footer-encryption",
      "reference": "https://github.com/apache/parquet-format/blob/master/Encryption.md"
    }
  ]
} satisfies AuthoredLesson;
