import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "오류 메시지·바이트·스키마 차이를 근거로 원인을 좁힌다",
    "Narrow down causes from error messages, bytes and schema differences"
  ],
  "example": "AvroTypeException: Found farm.Seed, expecting farm.Seed, missing required field color\nfile head: 7B 22 69 64 …   (expected 4F 62 6A 01)",
  "questions": [
    {
      "prompt": [
        "v1으로 쓴 파일을 v2로 읽자 'missing required field color' 오류가 났다. v2에는 color: string이 새로 있고 v1에는 없다. 근거에 맞는 원인은?",
        "Reading v1 data with v2 fails with 'missing required field color'. v2 adds color: string, and v1 lacks it. Which cause fits the evidence?"
      ],
      "choices": [
        [
          "쓰기 스키마에 없는 읽기 필드 color에 default가 없음",
          "Reader field color is absent from the writer and has no default"
        ],
        [
          "v1에 v2보다 필드가 더 많음",
          "v1 has more fields than v2"
        ],
        [
          "두 스키마의 필드 순서가 다름",
          "The two schemas list their fields in different orders"
        ],
        [
          "파일의 압축 코덱을 지원하지 않음",
          "The file's compression codec is unsupported"
        ]
      ],
      "explanation": [
        "읽기 스키마에만 있는 필드는 default가 있어야 채울 수 있습니다. 필드는 이름으로 짝지으므로 순서 차이는 원인이 아니며, 쓰기 쪽에만 있는 필드는 무시됩니다.",
        "A field that exists only in the reader schema can be filled only from a default. Fields are matched by name, so order is not the cause, and writer-only fields are simply ignored."
      ],
      "concept": "missing-default",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "쓰기 스키마는 count: long, 읽기 스키마는 count: int다. 스키마 해석 단계에서 타입 불일치 오류가 난다. 원인은?",
        "The writer schema has count: long and the reader schema has count: int. Schema resolution fails with a type mismatch. What is the cause?"
      ],
      "choices": [
        [
          "long → int 축소는 허용된 승격이 아님",
          "Narrowing long to int is not an allowed promotion"
        ],
        [
          "int → long 방향이라 기본값이 필요함",
          "The int-to-long direction requires a default"
        ],
        [
          "zigzag 인코딩은 long에만 쓰임",
          "Zigzag encoding is used only for long"
        ],
        [
          "count가 예약된 이름임",
          "count is a reserved name"
        ]
      ],
      "explanation": [
        "승격은 int → long/float/double처럼 넓히는 방향만 허용됩니다. long 값은 int 범위를 넘을 수 있어 반대 방향은 맞지 않으며, zigzag는 int와 long 모두에 쓰입니다.",
        "Only widening promotions such as int → long/float/double are allowed. A long can exceed the int range, so the reverse direction does not resolve; zigzag is used for both int and long."
      ],
      "concept": "no-narrowing",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "쓰기 enum은 [RED, GREEN, BLUE], 읽기 enum은 [RED, GREEN]이고 default가 없다. BLUE가 담긴 레코드에서만 실패한다. 근거에 맞는 설명은?",
        "The writer enum is [RED, GREEN, BLUE]; the reader enum is [RED, GREEN] with no default. Only records holding BLUE fail. Which explanation fits?"
      ],
      "choices": [
        [
          "쓰기 쪽 심볼 BLUE가 읽기 enum에 없고, 대체할 default도 없음",
          "Writer symbol BLUE is missing from the reader enum, which has no default"
        ],
        [
          "BLUE의 위치 2가 읽기 쪽 범위를 넘어 조용히 GREEN이 됨",
          "BLUE's index 2 is out of range and silently becomes GREEN"
        ],
        [
          "enum은 해석할 수 없으므로 모든 레코드가 실패해야 함",
          "Enums cannot be resolved, so every record should fail"
        ],
        [
          "읽기 스키마의 심볼이 알파벳순이 아님",
          "The reader's symbols are not in alphabetical order"
        ]
      ],
      "explanation": [
        "enum은 위치가 아니라 심볼 이름으로 해석합니다. 읽기 쪽에 없는 심볼은 읽기 enum에 default가 있을 때만 대체되므로, RED·GREEN 레코드는 성공하고 BLUE만 실패합니다.",
        "Enums resolve by symbol name, not index. A symbol the reader lacks is replaced only when the reader enum has a default, so RED and GREEN records succeed and only BLUE fails."
      ],
      "concept": "enum-resolution",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "소비자가 쓰기 스키마를 받지 않고 최신 스키마만으로 원시 바이트를 디코딩했다. 오류는 없지만 일부 문자열이 잘리고 숫자가 엉뚱하다. 가장 근거 있는 진단은?",
        "A consumer decodes raw bytes with only the latest schema and never obtains the writer schema. There is no error, but some strings are cut and numbers look wrong. What is the best-supported diagnosis?"
      ],
      "choices": [
        [
          "실제 쓰기 스키마가 아닌 스키마로 바이트를 해석해 필드 경계가 어긋남",
          "The bytes were parsed with a schema other than the real writer schema, so field boundaries shifted"
        ],
        [
          "바이너리에 필드 이름이 있어 이름이 다른 필드를 건너뜀",
          "The binary carries field names, so fields with other names were skipped"
        ],
        [
          "동기화 마커가 문자열 중간에 끼어듦",
          "A sync marker was inserted inside the strings"
        ],
        [
          "zigzag 때문에 문자열 길이가 항상 잘림",
          "Zigzag always truncates string lengths"
        ]
      ],
      "explanation": [
        "원시 바이너리에는 이름이나 태그가 없어, 다른 스키마로 읽으면 오류 없이도 경계가 어긋날 수 있습니다. 올바른 방법은 실제 쓰기 스키마를 확보해 읽기 스키마와 해석하는 것입니다. 원시 레코드 바이트에는 동기화 마커가 없습니다.",
        "Raw binary has no names or tags, so reading it with a different schema can shift boundaries without raising an error. The fix is to obtain the actual writer schema and resolve it against the reader schema. Raw record bytes contain no sync markers."
      ],
      "concept": "wrong-writer-schema",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "v2 읽기 스키마는 qty를 quantity로 이름만 바꿨고 default와 aliases는 없다. v1 데이터를 읽자 quantity가 필요하다는 오류가 난다. 근거에 맞는 설명은?",
        "The v2 reader schema only renamed qty to quantity, with no default and no aliases. Reading v1 data fails because quantity is required. Which explanation fits?"
      ],
      "choices": [
        [
          "필드는 이름으로 짝지으므로 quantity가 쓰기 쪽 qty와 연결되지 않음",
          "Fields match by name, so quantity is not linked to the writer's qty"
        ],
        [
          "필드는 위치로 짝지으므로 이름 변경은 영향이 없어야 함",
          "Fields match by position, so a rename should not matter"
        ],
        [
          "qty와 quantity의 타입이 다름",
          "qty and quantity have different types"
        ],
        [
          "v1 파일의 코덱이 이름 변경을 지원하지 않음",
          "The v1 file's codec does not support renames"
        ]
      ],
      "explanation": [
        "스키마 해석은 필드 이름으로 짝을 지으므로 이름이 바뀌면 새 필드로 취급됩니다. 읽기 필드에 aliases: [\"qty\"]를 선언하면 쓰기 쪽의 옛 이름과 연결할 수 있습니다.",
        "Schema resolution pairs fields by name, so a renamed field looks new. Declaring aliases: [\"qty\"] on the reader field links it to the writer's old name."
      ],
      "concept": "field-aliases",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "리더가 '컨테이너 파일이 아님' 오류를 냈고, 파일 처음 4바이트는 7B 22 69 64({\"id)이다. 이 증거로 말할 수 있는 것은?",
        "A reader reports 'not a container file', and the file's first 4 bytes are 7B 22 69 64 ({\"id). What does this evidence show?"
      ],
      "choices": [
        [
          "매직 바이트 'O' 'b' 'j' 01로 시작하지 않으므로 컨테이너 파일이 아님",
          "It does not start with the magic bytes 'O' 'b' 'j' 01, so it is not a container file"
        ],
        [
          "읽기 스키마의 필드 기본값이 틀림",
          "A reader field default is wrong"
        ],
        [
          "뒤쪽 블록의 동기화 마커가 손상됨",
          "A later block's sync marker is damaged"
        ],
        [
          "헤더의 코덱을 지원하지 않음",
          "The header's codec is unsupported"
        ]
      ],
      "explanation": [
        "컨테이너 파일은 4바이트 매직으로 시작해야 하는데, 0x7B는 JSON 텍스트의 '{'입니다. 스키마·코덱·마커 검사는 매직 확인 다음 단계라 이 증거만으로는 판단할 수 없습니다.",
        "A container file must begin with the 4-byte magic, and 0x7B is the '{' of JSON text. Schema, codec and marker checks come after the magic check, so this evidence says nothing about them."
      ],
      "concept": "container-magic",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "헤더의 avro.codec이 snappy인 파일을 한 리더가 열자 지원하지 않는 코덱이라는 오류가 났다. 다른 리더는 같은 파일을 읽는다. 타당한 진단은?",
        "One reader fails on a file whose header avro.codec is snappy, saying the codec is unsupported. Another reader reads the same file. Which diagnosis is sound?"
      ],
      "choices": [
        [
          "snappy는 선택 코덱이라 이 리더 구현에 지원이 없음",
          "snappy is an optional codec that this reader implementation lacks"
        ],
        [
          "snappy는 명세에 없는 코덱이라 파일이 잘못됨",
          "snappy is not in the specification, so the file is invalid"
        ],
        [
          "읽기·쓰기 스키마가 호환되지 않음",
          "The reader and writer schemas are incompatible"
        ],
        [
          "압축은 레코드마다 따로 적용돼야 함",
          "Compression must be applied per record"
        ]
      ],
      "explanation": [
        "명세는 null과 deflate만 필수로 하고 snappy 등은 선택으로 둡니다. 다른 리더가 같은 파일을 읽으므로, 파일이나 스키마보다 이 리더의 코덱 지원 범위를 보는 것이 증거에 맞습니다.",
        "The specification requires only null and deflate; snappy and others are optional. Since another reader handles the same file, the evidence points at this reader's codec support rather than the file or the schemas."
      ],
      "concept": "optional-codecs",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "쓰기·읽기 스키마 모두 이름이 Digest인 fixed인데, 쓰기는 size 16, 읽기는 size 32다. 해석 단계에서 실패한다. 원인은?",
        "Writer and reader both define a fixed named Digest, but the writer's size is 16 and the reader's is 32. Resolution fails. What is the cause?"
      ],
      "choices": [
        [
          "fixed는 이름과 크기가 모두 같아야 짝지어짐",
          "fixed schemas match only when name and size are both equal"
        ],
        [
          "fixed는 bytes로 승격해야 함",
          "fixed must be promoted to bytes"
        ],
        [
          "size 32가 fixed 최대 크기를 넘음",
          "Size 32 exceeds the maximum fixed size"
        ],
        [
          "fixed 값 앞의 길이 접두사가 어긋남",
          "The length prefix before fixed values is misaligned"
        ]
      ],
      "explanation": [
        "fixed는 길이 접두사 없이 선언된 크기만큼 읽으므로, 크기가 다르면 해석할 수 없습니다. 이름이 같아도 크기가 달라 일치 조건을 만족하지 못합니다.",
        "fixed values are read by declared size with no length prefix, so differing sizes cannot be resolved. The names match, but the sizes do not, so the schemas do not match."
      ],
      "concept": "fixed-resolution",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "쓰기 필드는 [\"null\", \"string\"], 읽기 필드는 \"string\"이다. 값이 있는 레코드는 읽히고 null인 레코드만 실패한다. 설명은?",
        "The writer field is [\"null\", \"string\"]; the reader field is \"string\". Records with a value read fine; only null records fail. Why?"
      ],
      "choices": [
        [
          "쓰기 쪽이 고른 null 분기가 읽기 타입 string과 맞지 않음",
          "The writer's chosen null branch does not match the reader's string type"
        ],
        [
          "유니언을 non-union으로 읽으면 항상 실패해야 함",
          "Reading a union as a non-union should always fail"
        ],
        [
          "null 값은 바이트에서 생략돼 필드 경계가 어긋남",
          "Null values are omitted from the bytes, shifting field boundaries"
        ],
        [
          "읽기 string 필드에 default가 없어서",
          "The reader's string field has no default"
        ]
      ],
      "explanation": [
        "쓰기가 유니언이고 읽기가 아니면, 레코드마다 실제 선택된 분기가 읽기 타입과 맞을 때만 성공합니다. 그래서 실패는 null 레코드에만 나타납니다. default는 쓰기 쪽에 없는 필드에만 쓰입니다.",
        "When only the writer is a union, each record succeeds only if its chosen branch matches the reader type, so failures appear only for null records. Defaults apply only to fields missing from the writer."
      ],
      "concept": "union-to-single",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "스키마가 bytes에 decimal(precision 2, scale 4)을 선언했다. 오류 없이 읽히지만 앱에는 decimal이 아닌 원시 바이트가 전달된다. 근거 있는 설명은?",
        "A schema declares decimal(precision 2, scale 4) on bytes. Data reads without error, but the app gets raw bytes instead of decimals. What explains this?"
      ],
      "choices": [
        [
          "scale이 precision보다 커서 논리 타입이 무효이고, 바탕 타입 bytes로 처리됨",
          "scale exceeds precision, so the logical type is invalid and the underlying bytes type is used"
        ],
        [
          "decimal은 fixed에만 붙일 수 있음",
          "decimal can annotate only fixed"
        ],
        [
          "쓰기와 읽기 쪽 코덱이 다름",
          "The writer and reader use different codecs"
        ],
        [
          "decimal 값은 항상 문자열로 디코딩됨",
          "decimal values always decode as strings"
        ]
      ],
      "explanation": [
        "명세상 무효한 논리 타입은 무시되고 바탕 타입이 쓰입니다. decimal은 bytes와 fixed 모두에 붙일 수 있으므로, 원인은 scale > precision으로 선언한 것입니다.",
        "Per the specification, an invalid logical type is ignored and the underlying type is used. decimal can annotate both bytes and fixed, so the cause is declaring scale > precision."
      ],
      "concept": "invalid-logical-type",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    }
  ]
} satisfies AuthoredLesson;
