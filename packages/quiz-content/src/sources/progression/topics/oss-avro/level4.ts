import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "주어진 가정 아래 호환성 경계와 예외 사례를 하나의 결론으로 검증한다",
    "Verify compatibility boundaries and edge cases to a single conclusion under stated assumptions"
  ],
  "example": "writer → reader | int→long ✓ | long→int ✗ | float→double ✓ | string↔bytes ✓ | double→float ✗",
  "questions": [
    {
      "prompt": [
        "다른 조건이 같을 때, 다음 쓰기 → 읽기 타입 쌍 중 오류 없이 해석되는 것은?",
        "All else being equal, which writer → reader type pair resolves without error?"
      ],
      "choices": [
        [
          "string → bytes",
          "string → bytes"
        ],
        [
          "double → float",
          "double → float"
        ],
        [
          "long → int",
          "long → int"
        ],
        [
          "boolean → int",
          "boolean → int"
        ]
      ],
      "explanation": [
        "string과 bytes는 서로 승격할 수 있습니다. double → float와 long → int는 좁히는 방향이라 허용되지 않고, boolean은 숫자로 승격되지 않습니다.",
        "string and bytes can be promoted to each other. double → float and long → int narrow and are not allowed, and boolean never promotes to a number."
      ],
      "concept": "promotion-table",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "v1 = {id: long}, v2 = v1 + {note: string, default \"\"}이고 다른 변경은 없다. 'v2로 v1 데이터 읽기'와 'v1으로 v2 데이터 읽기'의 결과는?",
        "v1 = {id: long}; v2 = v1 + {note: string, default \"\"}; nothing else changes. What happens when v2 reads v1 data, and when v1 reads v2 data?"
      ],
      "choices": [
        [
          "둘 다 성공 — 새 리더는 default를 쓰고 옛 리더는 note를 무시",
          "Both succeed: the new reader uses the default; the old reader ignores note"
        ],
        [
          "v2 리더만 성공",
          "Only the v2 reader succeeds"
        ],
        [
          "v1 리더만 성공",
          "Only the v1 reader succeeds"
        ],
        [
          "코드 생성 없이는 둘 다 실패",
          "Both fail without code generation"
        ]
      ],
      "explanation": [
        "쓰기 쪽에만 있는 필드는 무시되고, 읽기 쪽에만 있는 필드는 default로 채워집니다. default가 있는 필드 추가가 양방향 모두 안전한 이유입니다.",
        "Writer-only fields are ignored, and reader-only fields are filled from their defaults. That is why adding a field with a default works in both directions."
      ],
      "concept": "both-directions",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "v1에는 default 없는 weight: double이 있고, v2는 weight를 삭제했다. 어느 읽기 방향이 실패할까?",
        "v1 has weight: double with no default; v2 deletes weight. Which read direction fails?"
      ],
      "choices": [
        [
          "v1 리더로 v2 데이터 읽기",
          "A v1 reader reading v2 data"
        ],
        [
          "v2 리더로 v1 데이터 읽기",
          "A v2 reader reading v1 data"
        ],
        [
          "두 방향 모두",
          "Both directions"
        ],
        [
          "어느 방향도 실패하지 않음",
          "Neither direction"
        ]
      ],
      "explanation": [
        "v2 리더는 v1의 weight를 무시하면 됩니다. 하지만 v1 리더에게 weight는 쓰기 쪽에 없는 필드이고, default가 없어 채울 수 없습니다.",
        "A v2 reader simply ignores v1's weight. For a v1 reader, though, weight is missing from the writer and has no default to fill it."
      ],
      "concept": "field-removal",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "두 스키마가 필드의 doc 문구와 default 값만 다르다. 각 Parsing Canonical Form의 CRC-64-AVRO 지문을 비교하면?",
        "Two schemas differ only in a field's doc text and default value. How do the CRC-64-AVRO fingerprints of their Parsing Canonical Forms compare?"
      ],
      "choices": [
        [
          "같음 — 정규형은 doc과 default를 제거함",
          "Equal; the canonical form strips doc and default"
        ],
        [
          "다름 — default 변경은 정규형에 남음",
          "Different; default changes remain in the canonical form"
        ],
        [
          "다름 — doc 문구도 지문에 포함됨",
          "Different; doc text is part of the fingerprint"
        ],
        [
          "default가 있으면 지문을 계산할 수 없음",
          "A fingerprint cannot be computed when defaults exist"
        ]
      ],
      "explanation": [
        "Parsing Canonical Form은 바이트 해석에 필요한 type, name, fields, symbols, items, values, size만 남깁니다. 따라서 지문이 같아도 default까지 같다는 보장은 없습니다.",
        "Parsing Canonical Form keeps only the attributes needed to parse bytes: type, name, fields, symbols, items, values and size. Equal fingerprints therefore do not guarantee equal defaults."
      ],
      "concept": "canonical-form-fingerprint",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "쓰기 enum은 [RED, GREEN, BLUE], 읽기 enum은 [UNKNOWN, RED, GREEN]이고 \"default\": \"UNKNOWN\"이다. 쓰기 쪽 값이 BLUE인 레코드를 읽으면?",
        "The writer enum is [RED, GREEN, BLUE]; the reader enum is [UNKNOWN, RED, GREEN] with \"default\": \"UNKNOWN\". A record whose writer value is BLUE is read. Result?"
      ],
      "choices": [
        [
          "UNKNOWN",
          "UNKNOWN"
        ],
        [
          "오류",
          "An error"
        ],
        [
          "null",
          "null"
        ],
        [
          "GREEN — 같은 위치 2의 심볼",
          "GREEN, the symbol at the same index 2"
        ]
      ],
      "explanation": [
        "읽기 enum에 없는 쓰기 심볼은 enum의 default 심볼로 대체됩니다. 해석은 이름 기준이라 위치가 같은 GREEN이 되지 않으며, enum은 null을 돌려주지 않습니다.",
        "A writer symbol missing from the reader enum is replaced by the enum's default symbol. Resolution is by name, so the same-index GREEN is not chosen, and an enum never yields null."
      ],
      "concept": "enum-default",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "쓰기 필드는 int, 읽기 필드는 [\"null\", \"long\"]이다. 값 7로 기록된 레코드를 읽으면?",
        "The writer field is int; the reader field is [\"null\", \"long\"]. A record written with 7 is read. Result?"
      ],
      "choices": [
        [
          "long 분기의 7 — 쓰기 int와 일치하는 읽기 유니언의 첫 분기",
          "7 in the long branch, the first reader branch that matches the writer's int"
        ],
        [
          "쓰기가 유니언이 아니라서 오류",
          "An error, because the writer is not a union"
        ],
        [
          "null — 유니언의 첫 분기",
          "null, the union's first branch"
        ],
        [
          "int 분기가 없어서 오류",
          "An error, because there is no int branch"
        ]
      ],
      "explanation": [
        "읽기만 유니언이면, 쓰기 스키마와 일치하는 첫 읽기 분기로 해석합니다. 일치에는 int → long 승격이 포함되고, null 분기는 int와 맞지 않아 건너뜁니다.",
        "When only the reader is a union, the first reader branch that matches the writer schema is used. Matching includes the int → long promotion, and the null branch does not match int."
      ],
      "concept": "reader-union",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "array<int>의 바이트가 03 04 02 04 00이다. 첫 바이트 03은 음수 블록 개수다. 해석 결과는?",
        "An array<int> is encoded as 03 04 02 04 00, where the first byte 03 is a negative block count. What does it decode to?"
      ],
      "choices": [
        [
          "[1, 2] — 항목 수 2, 블록 크기 2바이트, 항목들, 끝 블록",
          "[1, 2]: count 2, a 2-byte block size, the items, then the end block"
        ],
        [
          "[2, 1, 2] — 03을 항목 수 3으로 사용",
          "[2, 1, 2], treating 03 as an item count of 3"
        ],
        [
          "오류 — 블록 개수는 음수일 수 없음",
          "An error; block counts cannot be negative"
        ],
        [
          "[2, 1] — 04를 첫 항목으로 읽음",
          "[2, 1], reading 04 as the first item"
        ]
      ],
      "explanation": [
        "03은 zigzag로 -2입니다. 음수 개수면 절댓값이 항목 수이고, 바로 뒤에 블록의 바이트 크기(04 → 2)가 옵니다. 이 크기 덕분에 리더는 항목을 해석하지 않고 블록을 건너뛸 수 있습니다.",
        "03 zigzag-decodes to -2. A negative count means the absolute value is the item count and the block's byte size (04 → 2) follows immediately. That size lets readers skip the block without decoding its items."
      ],
      "concept": "array-negative-count",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "type이 long인 필드의 default 선언 중 명세에 맞는 것은?",
        "For a field of type long, which default declaration follows the specification?"
      ],
      "choices": [
        [
          "\"default\": 0",
          "\"default\": 0"
        ],
        [
          "\"default\": \"0\"",
          "\"default\": \"0\""
        ],
        [
          "\"default\": null",
          "\"default\": null"
        ],
        [
          "\"default\": 0.5",
          "\"default\": 0.5"
        ]
      ],
      "explanation": [
        "default는 필드 타입에 맞는 JSON 값이어야 하며, long의 기본값은 JSON 정수입니다. 문자열 \"0\"은 타입이 다르고, null은 null 분기가 있는 유니언에서나 의미가 있습니다.",
        "A default must be a JSON value matching the field type, and for long that is a JSON integer. The string \"0\" is the wrong type, and null only makes sense for a union with a null branch."
      ],
      "concept": "default-json-type",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "record Node {value: int, next: [\"null\", \"Node\"]}로 연결 리스트를 만든다. 유효한가, 그리고 마지막 노드의 next는 어떻게 기록될까?",
        "A linked list uses record Node {value: int, next: [\"null\", \"Node\"]}. Is it valid, and how is the last node's next written?"
      ],
      "choices": [
        [
          "유효 — next는 null 분기 번호 0x00으로 기록",
          "Valid; next is written as the null branch index 0x00"
        ],
        [
          "무효 — record는 자기 자신을 참조할 수 없음",
          "Invalid; a record cannot refer to itself"
        ],
        [
          "유효하지만 끝을 표시하려면 default가 필요",
          "Valid, but a default is required to end the list"
        ],
        [
          "유효 — 마지막 next는 바이트에서 생략됨",
          "Valid; the last next is omitted from the bytes"
        ]
      ],
      "explanation": [
        "이름 있는 타입은 정의된 뒤 이름으로 참조할 수 있어 재귀 구조가 가능합니다. null도 분기 번호로 기록되므로 생략되지 않으며, default는 스키마 해석용이라 리스트 끝 표시와 무관합니다.",
        "A named type can be referenced by name once defined, so recursive structures are valid. Null is written as its branch index rather than omitted, and defaults serve schema resolution, not list termination."
      ],
      "concept": "recursive-record",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "record {a: int, b: string(\"order\": \"ignore\")}의 두 값 (1, \"x\")와 (1, \"y\")를 Avro 정렬 순서로 비교하면?",
        "Under Avro sort order, how do (1, \"x\") and (1, \"y\") compare for record {a: int, b: string with \"order\": \"ignore\"}?"
      ],
      "choices": [
        [
          "같음 — b는 비교에서 제외됨",
          "Equal; b is excluded from comparison"
        ],
        [
          "(1, \"x\")가 작음 — b를 사전순으로 비교",
          "(1, \"x\") is smaller; b is compared lexicographically"
        ],
        [
          "비교 불가 — ignore 필드가 있으면 오류",
          "Not comparable; an ignore field causes an error"
        ],
        [
          "레코드 전체의 바이트 길이로 비교",
          "Compared by total record byte length"
        ]
      ],
      "explanation": [
        "Avro 정렬은 필드를 스키마 순서로 비교하되, order가 ignore인 필드는 건너뜁니다. a가 같고 b는 무시되므로 두 레코드는 같다고 판단됩니다.",
        "Avro sort order compares fields in schema order but skips fields whose order is ignore. a is equal and b is ignored, so the records compare as equal."
      ],
      "concept": "sort-order-ignore",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    }
  ]
} satisfies AuthoredLesson;
