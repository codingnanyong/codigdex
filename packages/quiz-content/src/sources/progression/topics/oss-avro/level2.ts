import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 스키마와 값으로 Avro 바이트와 읽기 결과를 직접 예측한다",
    "Predict Avro bytes and read results from small schemas and values"
  ],
  "example": "int 1 → 02 | int -1 → 01 | int 64 → 80 01 | string \"foo\" → 06 66 6F 6F | [\"null\",\"string\"] null → 00",
  "questions": [
    {
      "prompt": [
        "Avro 바이너리에서 int 값 3은 어떤 바이트가 될까? (zigzag 가변 길이 인코딩)",
        "In Avro binary, which bytes encode the int value 3? (zigzag variable-length encoding)"
      ],
      "choices": [
        [
          "06",
          "06"
        ],
        [
          "03",
          "03"
        ],
        [
          "05",
          "05"
        ],
        [
          "00 00 00 03",
          "00 00 00 03"
        ]
      ],
      "explanation": [
        "zigzag는 0, -1, 1, -2, 2…를 0, 1, 2, 3, 4…로 바꾸므로 3은 6(0x06) 한 바이트가 됩니다. 고정 4바이트 빅엔디언은 Avro의 int 인코딩이 아닙니다.",
        "Zigzag maps 0, -1, 1, -2, 2… to 0, 1, 2, 3, 4…, so 3 becomes 6 (0x06) in a single byte. Fixed 4-byte big-endian is not how Avro encodes int."
      ],
      "concept": "zigzag-positive",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "Avro 바이너리에서 int 값 -2는 어떤 바이트가 될까?",
        "In Avro binary, which bytes encode the int value -2?"
      ],
      "choices": [
        [
          "03",
          "03"
        ],
        [
          "04",
          "04"
        ],
        [
          "82",
          "82"
        ],
        [
          "FE",
          "FE"
        ]
      ],
      "explanation": [
        "-2는 zigzag로 3이 되어 0x03입니다. 0x04는 +2의 인코딩이고, 0xFE는 2의 보수 한 바이트일 뿐 zigzag가 아닙니다.",
        "-2 zigzag-maps to 3, which is 0x03. 0x04 encodes +2, and 0xFE is a one-byte two's-complement value, not zigzag."
      ],
      "concept": "zigzag-negative",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "string 값 \"hi\"의 Avro 바이너리 바이트는?",
        "Which Avro binary bytes encode the string \"hi\"?"
      ],
      "choices": [
        [
          "04 68 69",
          "04 68 69"
        ],
        [
          "02 68 69",
          "02 68 69"
        ],
        [
          "68 69 00",
          "68 69 00"
        ],
        [
          "00 02 68 69",
          "00 02 68 69"
        ]
      ],
      "explanation": [
        "string은 바이트 길이를 zigzag long으로 먼저 쓰고 UTF-8 바이트가 이어집니다. 길이 2는 0x04이며, 끝을 표시하는 0 바이트는 없습니다.",
        "A string writes its byte length as a zigzag long, then its UTF-8 bytes. Length 2 is 0x04, and there is no terminating zero byte."
      ],
      "concept": "string-encoding",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "타입이 [\"null\", \"string\"]인 필드에 \"a\"를 쓰면 바이트는?",
        "A field of type [\"null\", \"string\"] holds \"a\". Which bytes are written?"
      ],
      "choices": [
        [
          "02 02 61",
          "02 02 61"
        ],
        [
          "01 02 61",
          "01 02 61"
        ],
        [
          "02 61",
          "02 61"
        ],
        [
          "00 02 61",
          "00 02 61"
        ]
      ],
      "explanation": [
        "유니언은 분기 번호를 long으로 먼저 씁니다. string은 1번 분기라 zigzag로 0x02이고, 이어서 길이 1(0x02)과 'a'(0x61)가 옵니다. 0x01은 zigzag를 빼먹은 값이고, 0x00은 null 분기입니다.",
        "A union writes its branch index first, as a long. string is branch 1, zigzag 0x02, followed by length 1 (0x02) and 'a' (0x61). 0x01 forgets zigzag, and 0x00 is the null branch."
      ],
      "concept": "union-encoding",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "array<int> 값 [1, 2]를 한 블록으로 쓰면 바이트는?",
        "Which bytes encode the array<int> value [1, 2] written as one block?"
      ],
      "choices": [
        [
          "04 02 04 00",
          "04 02 04 00"
        ],
        [
          "02 02 04 00",
          "02 02 04 00"
        ],
        [
          "04 02 04",
          "04 02 04"
        ],
        [
          "02 04 00",
          "02 04 00"
        ]
      ],
      "explanation": [
        "배열은 블록 항목 수(2 → 0x04), 항목들(1 → 0x02, 2 → 0x04), 항목 수가 0인 끝 블록(0x00) 순서로 기록됩니다. 끝의 0x00이 없으면 리더는 배열이 끝났는지 알 수 없습니다.",
        "An array writes the block's item count (2 → 0x04), the items (1 → 0x02, 2 → 0x04), then an end block with count 0 (0x00). Without the final 0x00 a reader cannot tell the array has ended."
      ],
      "concept": "array-blocks",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "record 스키마가 {id: int, ok: boolean}이다. 값 {id: 1, ok: true}의 바이트는?",
        "A record schema is {id: int, ok: boolean}. Which bytes encode {id: 1, ok: true}?"
      ],
      "choices": [
        [
          "02 01",
          "02 01"
        ],
        [
          "01 01",
          "01 01"
        ],
        [
          "02 01 00",
          "02 01 00"
        ],
        [
          "69 64 02 6F 6B 01",
          "69 64 02 6F 6B 01"
        ]
      ],
      "explanation": [
        "record는 필드 값을 스키마 순서대로 이어 붙일 뿐입니다. id 1은 0x02, true는 0x01이며, 필드 이름 바이트(69 64…)나 레코드 끝 표시는 없습니다.",
        "A record simply concatenates its field values in schema order. id 1 is 0x02 and true is 0x01; there are no field-name bytes (69 64…) and no end-of-record marker."
      ],
      "concept": "record-encoding",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "쓰기 스키마는 qty: int, 읽기 스키마는 qty: long이다. qty = 5로 기록된 레코드를 읽으면?",
        "The writer schema has qty: int and the reader schema has qty: long. A record written with qty = 5 is read. What is the result?"
      ],
      "choices": [
        [
          "long 5 — int는 long으로 승격됨",
          "long 5; int is promoted to long"
        ],
        [
          "타입이 달라 오류",
          "An error, because the types differ"
        ],
        [
          "8바이트를 읽어 엉뚱한 값",
          "A wrong value, from reading 8 bytes"
        ],
        [
          "읽기 스키마의 기본값",
          "The reader schema's default value"
        ]
      ],
      "explanation": [
        "int → long은 스키마 해석에서 허용되는 승격입니다. 바이트는 쓰기 스키마(int)로 해석한 뒤 long으로 바뀌므로, 고정 8바이트를 읽는 일은 없습니다.",
        "int → long is an allowed promotion in schema resolution. The bytes are decoded with the writer's int type and then widened, so no fixed 8 bytes are read."
      ],
      "concept": "type-promotion",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "v1으로 쓴 레코드에는 color 필드가 없다. v2 읽기 스키마에는 {\"name\": \"color\", \"type\": \"string\", \"default\": \"green\"}이 있다. 읽은 color 값은?",
        "Records written with v1 have no color field. The v2 reader schema has {\"name\": \"color\", \"type\": \"string\", \"default\": \"green\"}. What color value is read?"
      ],
      "choices": [
        [
          "\"green\"",
          "\"green\""
        ],
        [
          "null",
          "null"
        ],
        [
          "빈 문자열 \"\"",
          "An empty string \"\""
        ],
        [
          "필드가 없어 오류",
          "An error, because the field is missing"
        ]
      ],
      "explanation": [
        "쓰기 스키마에 없는 읽기 필드는 읽기 스키마의 default로 채워집니다. 타입이 string뿐이라 null은 애초에 가능한 값이 아닙니다.",
        "A reader field absent from the writer schema is filled from the reader's default. The type is plain string, so null is not even a possible value."
      ],
      "concept": "reader-default",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "logicalType이 date인 필드에 1970-01-11을 저장하면 int 값은?",
        "A date logical-type field stores 1970-01-11. What int value is stored?"
      ],
      "choices": [
        [
          "10",
          "10"
        ],
        [
          "11",
          "11"
        ],
        [
          "864000000",
          "864000000"
        ],
        [
          "19700111",
          "19700111"
        ]
      ],
      "explanation": [
        "date는 1970-01-01을 0으로 센 날 수이므로 1월 11일은 10입니다. 864000000은 10일을 밀리초로 계산한 값이고, 19700111은 날짜 숫자를 이어 붙인 것일 뿐입니다.",
        "date counts days with 1970-01-01 as 0, so January 11 is 10. 864000000 is 10 days in milliseconds, and 19700111 just concatenates the date's digits."
      ],
      "concept": "date-value",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "bytes에 붙은 decimal(precision 6, scale 2)로 12.34를 저장한다. 길이 접두사를 뺀 값 바이트는?",
        "A decimal(precision 6, scale 2) on bytes stores 12.34. Excluding the length prefix, what are the value bytes?"
      ],
      "choices": [
        [
          "스케일 없는 정수 1234를 빅엔디언 2의 보수로: 04 D2",
          "The unscaled integer 1234 in big-endian two's complement: 04 D2"
        ],
        [
          "12와 34를 각각 int로",
          "12 and 34 as two separate ints"
        ],
        [
          "문자열 \"12.34\"의 UTF-8 바이트",
          "The UTF-8 bytes of the string \"12.34\""
        ],
        [
          "1234를 리틀엔디언으로: D2 04",
          "1234 in little-endian order: D2 04"
        ]
      ],
      "explanation": [
        "decimal은 값 × 10^scale인 정수를 빅엔디언 2의 보수로 저장하고, scale은 스키마에 둡니다. bytes 타입이라 길이 접두사(2 → 0x04)가 앞에 따로 붙습니다.",
        "decimal stores value × 10^scale as a big-endian two's-complement integer, with the scale kept in the schema. Because the type is bytes, a separate length prefix (2 → 0x04) comes first."
      ],
      "concept": "decimal-encoding",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    }
  ]
} satisfies AuthoredLesson;
