import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Avro의 스키마·타입·파일 구성 요소가 각각 무엇을 하는지 구별한다",
    "Distinguish what Avro's schemas, types and file building blocks each do"
  ],
  "example": "{\"type\":\"record\",\"name\":\"Seed\",\"namespace\":\"farm\",\"fields\":[{\"name\":\"id\",\"type\":\"long\"},{\"name\":\"tag\",\"type\":[\"null\",\"string\"],\"default\":null}]}",
  "questions": [
    {
      "prompt": [
        "스키마가 {id: long, tag: [\"null\", \"string\"]}인 레코드 하나를 Avro 바이너리로 쓰면 바이트에는 무엇이 들어갈까?",
        "A record with schema {id: long, tag: [\"null\", \"string\"]} is written in Avro binary. What do the bytes contain?"
      ],
      "choices": [
        [
          "스키마 필드 순서대로 이어 붙인 값들뿐(필드 이름·구분자 없음)",
          "Only the field values, concatenated in schema order (no names or delimiters)"
        ],
        [
          "필드마다 이름 문자열 뒤에 값",
          "Each field's name string followed by its value"
        ],
        [
          "필드마다 번호 태그 뒤에 값",
          "A numeric tag before each field's value"
        ],
        [
          "레코드마다 JSON 스키마 전체 뒤에 값",
          "The full JSON schema before every record's values"
        ]
      ],
      "explanation": [
        "Avro 바이너리는 필드 이름이나 태그를 쓰지 않아 작지만, 그래서 읽을 때 쓰기 스키마가 반드시 필요합니다. 필드별 번호 태그는 Avro 레코드 인코딩에 없습니다.",
        "Avro binary stores no field names or tags. That keeps it compact, but it means the writer schema is required to read it. Per-field numeric tags are not part of Avro record encoding."
      ],
      "concept": "binary-record-encoding",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "Avro 객체 컨테이너 파일을 연 프로그램이 쓰기 스키마를 찾을 곳은?",
        "A program opens an Avro object container file. Where does it find the writer schema?"
      ],
      "choices": [
        [
          "파일 헤더 메타데이터의 avro.schema 항목",
          "In the file header metadata, under avro.schema"
        ],
        [
          "각 데이터 블록 앞에 반복된 스키마",
          "In a copy repeated before every data block"
        ],
        [
          "파일에는 없으므로 항상 따로 받아야 함",
          "Nowhere in the file; it must always be supplied separately"
        ],
        [
          "16바이트 동기화 마커 안",
          "Inside the 16-byte sync marker"
        ]
      ],
      "explanation": [
        "컨테이너 파일은 헤더에 스키마를 한 번 저장하므로 파일만으로 읽을 수 있습니다. 동기화 마커는 블록 경계를 표시하는 무작위 바이트일 뿐 스키마를 담지 않습니다.",
        "A container file stores the schema once in its header, so the file describes itself. The sync marker is random bytes that mark block boundaries; it holds no schema."
      ],
      "concept": "container-file-header",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "v1 스키마로 기록된 파일을 v2 스키마를 쓰는 앱이 읽는다. 바이트가 실제로 어떻게 배치됐는지 알려 주는 스키마는?",
        "An app using schema v2 reads a file written with schema v1. Which schema describes how the bytes are actually laid out?"
      ],
      "choices": [
        [
          "v1 — 쓰기(writer) 스키마",
          "v1, the writer schema"
        ],
        [
          "v2 — 읽기(reader) 스키마",
          "v2, the reader schema"
        ],
        [
          "두 스키마 중 더 최근 것",
          "Whichever schema is newer"
        ],
        [
          "필드가 더 많은 스키마",
          "Whichever schema has more fields"
        ]
      ],
      "explanation": [
        "바이트 배치는 기록할 때 사용한 쓰기 스키마가 정합니다. 읽기 스키마는 앱이 원하는 모양을 정하고, 두 스키마의 차이는 스키마 해석(resolution) 규칙으로 맞춥니다.",
        "The writer schema used at write time fixes the byte layout. The reader schema states the shape the app wants, and schema resolution reconciles the two."
      ],
      "concept": "writer-vs-reader-schema",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "필드 타입이 [\"null\", \"string\"]이다. 이 필드의 의미로 옳은 것은?",
        "A field's type is [\"null\", \"string\"]. What does that mean?"
      ],
      "choices": [
        [
          "값은 null 또는 string이며, 바이너리에는 선택된 분기 번호가 먼저 기록됨",
          "The value is null or a string; the binary records the chosen branch index first"
        ],
        [
          "string 필드이며 기본값 null이 자동으로 생김",
          "It is a string field that automatically gets a null default"
        ],
        [
          "null이면 바이트에서 필드 자체가 생략됨",
          "When null, the field is omitted from the bytes entirely"
        ],
        [
          "null 여부 플래그와 string 값이 항상 둘 다 기록됨",
          "A null flag and a string value are both always written"
        ]
      ],
      "explanation": [
        "유니언은 여러 타입 중 하나를 고르며, 분기 번호(long) 뒤에 그 값이 옵니다. null도 분기 번호로 기록될 뿐 생략되지 않고, 기본값은 \"default\"를 직접 선언해야만 생깁니다.",
        "A union holds one of several types: a long branch index, then that branch's value. Null is still written as its index rather than omitted, and a default exists only if one is declared."
      ],
      "concept": "union-type",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "128비트 해시처럼 항상 16바이트인 값을 길이 접두사 없이 저장할 Avro 타입은?",
        "Which Avro type stores an always-16-byte value, such as a 128-bit hash, with no length prefix?"
      ],
      "choices": [
        [
          "size가 16인 fixed",
          "fixed with size 16"
        ],
        [
          "bytes",
          "bytes"
        ],
        [
          "string",
          "string"
        ],
        [
          "int 요소의 array",
          "an array of int"
        ]
      ],
      "explanation": [
        "fixed는 스키마에 크기를 선언하므로 값마다 길이를 쓰지 않습니다. bytes도 이진값을 담지만 값마다 길이(long)를 앞에 기록합니다.",
        "fixed declares its size in the schema, so no per-value length is written. bytes also holds binary data, but prefixes every value with a long length."
      ],
      "concept": "fixed-type",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "enum 심볼이 [\"RED\", \"GREEN\", \"BLUE\"]일 때 GREEN은 바이너리에 무엇으로 기록될까?",
        "An enum has symbols [\"RED\", \"GREEN\", \"BLUE\"]. How is GREEN written in binary?"
      ],
      "choices": [
        [
          "0부터 센 위치 1을 int로",
          "Its zero-based position, 1, as an int"
        ],
        [
          "문자열 \"GREEN\"",
          "The string \"GREEN\""
        ],
        [
          "1부터 센 위치 2를 int로",
          "Its one-based position, 2, as an int"
        ],
        [
          "심볼 이름의 해시값",
          "A hash of the symbol name"
        ]
      ],
      "explanation": [
        "enum 값은 심볼 목록에서 0부터 센 위치(int)로 기록됩니다. 그래서 위치를 이름으로 되돌리려면 쓰기 스키마의 심볼 목록이 필요합니다.",
        "An enum value is written as the zero-based index of its symbol, as an int. Turning the index back into a name therefore needs the writer schema's symbol list."
      ],
      "concept": "enum-encoding",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "Avro map 타입의 키에 대해 옳은 것은?",
        "What is true about keys in an Avro map type?"
      ],
      "choices": [
        [
          "키는 항상 string이고, 스키마에는 values 타입만 선언함",
          "Keys are always strings; the schema declares only the values type"
        ],
        [
          "keys 속성으로 어떤 타입이든 지정할 수 있음",
          "Any key type can be declared with a keys attribute"
        ],
        [
          "키는 항상 int",
          "Keys are always ints"
        ],
        [
          "키는 이름 있는 record여야 함",
          "Keys must be a named record"
        ]
      ],
      "explanation": [
        "map 스키마는 values만 받으며 키는 string으로 고정됩니다. 다른 타입의 키가 필요하면 record의 array 같은 다른 구조로 표현해야 합니다.",
        "A map schema takes only values; keys are fixed as strings. Keys of another type need a different structure, such as an array of records."
      ],
      "concept": "map-type",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "생성된 클래스 없이, 런타임에 받은 스키마만으로 Avro 데이터를 읽을 수 있을까?",
        "Can Avro data be read with only a schema obtained at runtime, without generated classes?"
      ],
      "choices": [
        [
          "가능 — generic API가 스키마를 보고 레코드를 다룸",
          "Yes; the generic API handles records using the schema"
        ],
        [
          "불가능 — 코드 생성이 반드시 필요함",
          "No; code generation is always required"
        ],
        [
          "JSON 인코딩 데이터일 때만 가능",
          "Only when the data uses JSON encoding"
        ],
        [
          "스키마에 record가 없을 때만 가능",
          "Only when the schema contains no records"
        ]
      ],
      "explanation": [
        "Avro에서 코드 생성은 선택 사항입니다. 런타임 스키마로 읽는 generic 방식은 바이너리 데이터에도 쓸 수 있고, 그래서 스키마를 데이터와 함께 두는 설계가 유용합니다.",
        "Code generation is optional in Avro. Generic reading with a runtime schema works for binary data too, which is why keeping schemas alongside data is useful."
      ],
      "concept": "generic-without-codegen",
      "reference": "https://avro.apache.org/docs/1.12.0/getting-started-java/"
    },
    {
      "prompt": [
        "logicalType이 date인 필드의 바탕 타입과 값의 의미는?",
        "A field has logicalType date. What is its underlying type, and what does the value mean?"
      ],
      "choices": [
        [
          "int — 1970-01-01부터 센 날 수",
          "int: the number of days since 1970-01-01"
        ],
        [
          "string — ISO 형식 날짜 문자열",
          "string: an ISO-format date text"
        ],
        [
          "long — 1970-01-01부터 센 밀리초",
          "long: milliseconds since 1970-01-01"
        ],
        [
          "fixed(8) — 연·월·일을 담은 바이트",
          "fixed(8): bytes holding year, month and day"
        ]
      ],
      "explanation": [
        "date는 int에 붙는 논리 타입으로 유닉스 기준일부터 센 날 수입니다. 밀리초 단위 long은 timestamp-millis의 표현이라 혼동하기 쉽습니다.",
        "date annotates an int that counts days from the Unix epoch. A long of milliseconds is the timestamp-millis representation, a common mix-up."
      ],
      "concept": "logical-type-date",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "컨테이너 파일의 데이터 블록마다 뒤에 붙는 16바이트 동기화 마커의 역할은?",
        "What is the 16-byte sync marker after each data block in a container file for?"
      ],
      "choices": [
        [
          "블록 경계를 표시해 파일 분할 처리와 손상 블록 감지를 도움",
          "Marking block boundaries so the file can be split and corrupt blocks detected"
        ],
        [
          "블록 안 각 레코드의 체크섬",
          "A checksum of each record in the block"
        ],
        [
          "이 블록을 쓸 때 사용한 스키마 버전 번호",
          "The schema version number used for the block"
        ],
        [
          "블록 압축을 풀 때 쓰는 키",
          "A key for decompressing the block"
        ]
      ],
      "explanation": [
        "동기화 마커는 파일마다 무작위로 정한 16바이트로, 블록 사이에 반복됩니다. 레코드 체크섬이나 스키마 버전이 아니며, 블록 크기·개수와 함께 경계를 확인하는 데 쓰입니다.",
        "The sync marker is 16 random bytes chosen per file and repeated between blocks. It is not a per-record checksum or a schema version; together with block size and count it confirms boundaries."
      ],
      "concept": "sync-marker",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    }
  ]
} satisfies AuthoredLesson;
