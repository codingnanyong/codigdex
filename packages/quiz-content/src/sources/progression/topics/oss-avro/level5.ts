import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "호환성·크기·배포 순서·검증을 함께 따져 실행할 수 있는 Avro 계획을 고른다",
    "Choose actionable Avro plans that weigh compatibility, size, rollout order and verification together"
  ],
  "example": "rollout plan\n1) readers: enum gains \"default\": \"UNKNOWN\"   (wait until 100% deployed)\n2) writers: add symbol PURPLE\n3) verify: decode PURPLE sample with a reader lacking PURPLE → UNKNOWN",
  "questions": [
    {
      "prompt": [
        "여러 시간대의 서비스가 이벤트를 보내고, 전 세계 기준 순서로 정렬해야 하며 마이크로초 정밀도가 필요하다. 알맞은 타입과 검증은?",
        "Services in several time zones send events that must be ordered on one global timeline with microsecond precision. Which type and verification fit?"
      ],
      "choices": [
        [
          "long 위 timestamp-micros로 UTC 기준 순간을 저장하고, 서로 다른 시간대의 같은 순간이 같은 값이 되는지 시험",
          "timestamp-micros on long for UTC instants; test that the same instant entered from two time zones yields the same value"
        ],
        [
          "local-timestamp-micros로 각 서비스의 현지 시각을 저장",
          "local-timestamp-micros holding each service's local wall time"
        ],
        [
          "timestamp-millis로 저장하고 마이크로초는 버림",
          "timestamp-millis, dropping the microseconds"
        ],
        [
          "date로 날짜만 저장하고 시간은 별도 string으로",
          "date for the day, plus a separate time string"
        ]
      ],
      "explanation": [
        "timestamp-micros는 시간대와 무관한 전역 순간을 마이크로초 단위로 나타냅니다. local-timestamp는 시간대 정보가 없는 현지 시각이라 서비스 간 순서를 비교할 수 없고, millis는 정밀도 요구를 채우지 못합니다.",
        "timestamp-micros represents a time-zone-independent instant in microseconds. local-timestamp holds local wall time with no zone, so it cannot order events across services, and millis misses the precision requirement."
      ],
      "concept": "timestamp-choice",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "메시지 하나가 수십 바이트인 스트림이다. 메시지마다 JSON 스키마 전체를 붙이기엔 너무 크고, 스키마는 계속 진화한다. 알맞은 설계와 검증은?",
        "A stream carries messages of a few dozen bytes each. Attaching the full JSON schema to every message is too large, and schemas keep evolving. Which design and check fit?"
      ],
      "choices": [
        [
          "단일 객체 인코딩(마커 + 스키마 지문 + 데이터)을 쓰고, 배포 전 모든 지문이 스키마 저장소에서 조회되는지 확인",
          "Use single-object encoding (marker + schema fingerprint + data); before deploying, verify every fingerprint resolves in the schema store"
        ],
        [
          "메시지마다 JSON 스키마 전문을 포함",
          "Embed the full JSON schema in every message"
        ],
        [
          "식별자 없이 원시 바이너리를 보내고 항상 최신 스키마로 읽음",
          "Send raw binary with no identifier and always read with the latest schema"
        ],
        [
          "메시지마다 별도의 컨테이너 파일로 감쌈",
          "Wrap each message in its own container file"
        ]
      ],
      "explanation": [
        "단일 객체 인코딩은 2바이트 마커와 8바이트 지문만 더해 쓰기 스키마를 찾게 해 줍니다. 식별자가 없으면 스키마가 진화한 뒤 잘못된 스키마로 읽게 되고, 메시지별 컨테이너 파일은 헤더와 마커 비용이 큽니다.",
        "Single-object encoding adds only a 2-byte marker and an 8-byte fingerprint that identifies the writer schema. Without an identifier, readers end up on the wrong schema after evolution, and a container file per message pays header and marker overhead every time."
      ],
      "concept": "single-object-encoding",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "앱 코드에서는 qty를 quantity라고 부르고 싶다. 외부 파트너의 옛 리더(qty, default 없음)는 끝내 업그레이드되지 않는다. 알맞은 계획은?",
        "App code should call qty 'quantity'. An external partner's old reader (qty, no default) will never be upgraded. Which plan fits?"
      ],
      "choices": [
        [
          "라이터는 qty로 계속 쓰고, 내부 읽기 스키마만 quantity + aliases [\"qty\"]로 둔 뒤, 같은 샘플을 두 리더로 검증",
          "Keep writing qty; give only internal reader schemas quantity with aliases [\"qty\"]; verify one sample with both readers"
        ],
        [
          "라이터를 quantity로 바꾸고 파트너 쪽 실패는 감수",
          "Switch writers to quantity and accept the partner's read failures"
        ],
        [
          "라이터를 quantity로 바꾸고 aliases는 쓰기 스키마에만 둠",
          "Switch writers to quantity and put the alias only in the writer schema"
        ],
        [
          "필드는 위치로 대응하니 양쪽 이름을 자유롭게 바꿈",
          "Rename freely on both sides, since fields match by position"
        ]
      ],
      "explanation": [
        "aliases는 읽기 스키마가 쓰기 쪽 이름을 찾을 때 쓰입니다. 바뀌지 않는 옛 리더가 있으면 전송 이름 qty를 유지하고, 새 이름은 내부 읽기 스키마에서만 써야 양쪽이 모두 동작합니다.",
        "Aliases are used by the reader schema to find the writer's name. With an old reader that never changes, keep qty as the transmitted name and use the new name only in internal reader schemas, so both sides keep working."
      ],
      "concept": "reader-side-rename",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "대용량 보관 파일을 여러 작업자가 구간별로 나눠 병렬로 읽는다. 일부 소비자의 Avro 구현은 선택 코덱을 지원하는지 확인할 수 없다. 알맞은 선택은?",
        "Many workers read large archive files in parallel by byte range. For some consumers' Avro implementations, optional codec support cannot be confirmed. Which choice fits?"
      ],
      "choices": [
        [
          "컨테이너 파일 + deflate 코덱을 쓰고, 파일 중간 구간에서 동기화 마커를 찾아 읽기 시작하는지 시험",
          "Container files with the deflate codec; test that a reader can start mid-file by finding a sync marker"
        ],
        [
          "컨테이너 파일 + 지원 여부를 확인하지 못한 선택 코덱",
          "Container files with an unconfirmed optional codec"
        ],
        [
          "압축률을 높이려 파일 전체를 한 블록으로 씀",
          "Write the whole file as one block to maximize compression"
        ],
        [
          "블록 없이 레코드를 이어 붙인 원시 바이트 파일",
          "A raw file of concatenated records with no blocks"
        ]
      ],
      "explanation": [
        "deflate는 null과 함께 모든 구현이 지원해야 하는 코덱입니다. 동기화 마커로 나뉜 여러 블록이 있어야 구간별 병렬 읽기가 가능하므로, 한 블록짜리 파일이나 원시 연결 파일은 분할의 이점을 잃습니다.",
        "deflate, together with null, is a codec every implementation must support. Parallel range reads need many blocks separated by sync markers, so a single-block file or a raw concatenation loses the ability to split."
      ],
      "concept": "codec-and-splitting",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "금액을 센트까지 정확하게, 그리고 Avro를 이해하는 도구가 decimal로 인식하는 타입으로 저장해야 한다. 알맞은 계획은?",
        "Money must be stored exactly to the cent, in a type that Avro-aware tools recognize as decimal. Which plan fits?"
      ],
      "choices": [
        [
          "bytes 위 decimal(precision 12, scale 2)로 고정하고, 음수·최댓값·0.01의 왕복 변환을 시험",
          "Use decimal(precision 12, scale 2) on bytes; test round trips of negatives, the maximum value and 0.01"
        ],
        [
          "double로 저장하고 읽을 때 반올림",
          "Store as double and round when reading"
        ],
        [
          "\"12.34\" 같은 string으로 저장",
          "Store as a string such as \"12.34\""
        ],
        [
          "공간을 아끼려 레코드마다 다른 scale 사용",
          "Use a different scale per record to save space"
        ]
      ],
      "explanation": [
        "decimal은 스케일된 정수라 이진 부동소수점 오차가 없습니다. scale은 스키마 속성이라 레코드마다 바꿀 수 없고, string은 정확하지만 decimal 타입으로 인식되지 않습니다.",
        "decimal stores a scaled integer, so there is no binary floating-point error. scale is a schema attribute and cannot vary per record, and a string is exact but is not recognized as a decimal type."
      ],
      "concept": "decimal-money-plan",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "enum에 PURPLE을 추가하려 한다. 옛 리더의 enum에는 default가 없고, 리더는 순차적으로 배포된다. 안전한 계획은?",
        "PURPLE must be added to an enum. Old readers' enums have no default, and readers deploy gradually. Which plan is safe?"
      ],
      "choices": [
        [
          "리더 enum에 default 심볼(UNKNOWN 등)을 먼저 넣어 배포를 끝낸 뒤 라이터에 PURPLE을 추가하고, PURPLE이 없는 리더가 PURPLE 샘플을 UNKNOWN으로 읽는지 확인",
          "First ship readers with a default symbol such as UNKNOWN; then add PURPLE to writers; verify a reader without PURPLE decodes a PURPLE sample as UNKNOWN"
        ],
        [
          "PURPLE을 목록 끝에 붙이면 기존 위치가 그대로이니 바로 배포",
          "Append PURPLE at the end so existing indexes stay, and deploy at once"
        ],
        [
          "라이터에 PURPLE을 먼저 넣고, 실패하는 리더는 나중에 고침",
          "Add PURPLE to writers first and fix failing readers later"
        ],
        [
          "심볼 검사를 피하려 enum을 int로 바꿈",
          "Change the enum to int to avoid symbol checks"
        ]
      ],
      "explanation": [
        "enum은 이름으로 해석하므로 끝에 추가해도 PURPLE을 모르는 리더는 default가 없으면 실패합니다. 리더의 default를 먼저 배포해 두어야 새 심볼이 대체값으로 읽힙니다.",
        "Enums resolve by name, so appending does not help a reader that lacks PURPLE and has no default. The readers' default must ship first so the new symbol reads as the fallback."
      ],
      "concept": "enum-evolution-plan",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "note: string을 [\"null\", \"string\"](default null)로 바꾸려 한다. 옛 리더는 note: string이다. 안전한 계획은?",
        "note: string is changing to [\"null\", \"string\"] with default null. Old readers still declare note: string. Which plan is safe?"
      ],
      "choices": [
        [
          "리더를 모두 유니언으로 올린 뒤에만 라이터가 null을 기록하게 하고, 옛 리더가 null 샘플에서 실패하는 경계를 시험으로 확인",
          "Writers emit null only after every reader uses the union; a test confirms that an old reader fails on a null sample"
        ],
        [
          "유니언에 string이 있으니 양방향 모두 안전하다고 보고 동시에 배포",
          "Assume both directions are safe because the union includes string, and deploy together"
        ],
        [
          "라이터를 먼저 바꾸고 null을 바로 기록",
          "Switch writers first and emit null immediately"
        ],
        [
          "null 대신 바이트에서 필드를 생략하도록 라이터 수정",
          "Change writers to omit the field instead of writing null"
        ]
      ],
      "explanation": [
        "새 리더는 옛 string 데이터를 유니언의 string 분기로 읽습니다. 반대로 옛 리더는 null 분기를 해석할 수 없으므로, null이 기록되기 전에 리더 배포가 끝나야 합니다. 필드 생략은 Avro 레코드 인코딩에 없습니다.",
        "New readers read old string data through the union's string branch. Old readers cannot resolve the null branch, so the reader rollout must finish before any null is written. Omitting a field is not possible in Avro record encoding."
      ],
      "concept": "nullable-migration",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "스키마 변경 PR을 CI에서 검사하려 한다. 배포 중에는 '새 리더-옛 데이터'와 '옛 리더-새 데이터'가 모두 생긴다. 알맞은 검사는?",
        "CI must check schema-change PRs. During rollout, both 'new reader, old data' and 'old reader, new data' occur. Which check fits?"
      ],
      "choices": [
        [
          "두 읽기-쓰기 쌍 모두 스키마 해석 호환성을 검사하고, 골든 샘플을 실제로 디코딩",
          "Check resolution compatibility for both reader-writer pairs, and actually decode golden samples"
        ],
        [
          "정규형 지문이 바뀌었는지만 비교",
          "Only compare whether the canonical-form fingerprints changed"
        ],
        [
          "새 스키마 JSON이 파싱되는지만 확인",
          "Only check that the new schema JSON parses"
        ],
        [
          "옛 스키마와 새 스키마의 텍스트 diff가 비어 있어야 통과",
          "Pass only when the old and new schema texts are identical"
        ]
      ],
      "explanation": [
        "호환성에는 방향이 있으므로 실제로 생기는 쌍마다 확인해야 합니다. 지문은 default 변경을 놓치고 호환되는 변경도 다르게 보며, 파싱 성공은 호환성을 보장하지 않습니다.",
        "Compatibility is directional, so each pair that will actually occur must be checked. Fingerprints miss default changes and flag compatible changes as different, and parsing successfully does not imply compatibility."
      ],
      "concept": "ci-compatibility-check",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    },
    {
      "prompt": [
        "여러 팀이 공통 Address 타입을 쓰는 스키마를 사람이 직접 편집하고, 도구는 JSON 스키마(.avsc)를 소비한다. 알맞은 방식은?",
        "Several teams hand-edit schemas that share an Address type, and tools consume JSON schemas (.avsc). Which approach fits?"
      ],
      "choices": [
        [
          "Avro IDL로 작성해 공통 타입을 import하고, 생성된 JSON 스키마를 해석 검사로 확인",
          "Author in Avro IDL, importing the shared type, and verify the generated JSON schemas with resolution checks"
        ],
        [
          "각 스키마에 Address JSON을 복사해 붙임",
          "Copy the Address JSON into every schema"
        ],
        [
          "같은 전체 이름의 Address를 파일마다 다르게 정의",
          "Define Address with the same fullname differently in each file"
        ],
        [
          "생성된 클래스 코드만 보관하고 스키마 파일은 버림",
          "Keep only generated classes and discard the schema files"
        ]
      ],
      "explanation": [
        "IDL은 사람이 읽기 쉬운 표기와 import를 제공하고 JSON 스키마로 변환됩니다. 복사한 정의는 서로 어긋나기 쉽고, 같은 전체 이름에 다른 정의를 두면 충돌이 생깁니다.",
        "IDL offers human-friendly syntax and imports, and converts to JSON schemas. Copied definitions drift apart, and different definitions under one fullname conflict."
      ],
      "concept": "idl-shared-types",
      "reference": "https://avro.apache.org/docs/1.12.0/idl-language/"
    },
    {
      "prompt": [
        "컨테이너 파일의 한 블록에서 크기와 동기화 마커가 맞지 않는다. 그 블록의 개수 필드는 읽히고, 나머지 블록은 정상이며, 원본 보존이 요구된다. 알맞은 복구 계획은?",
        "In a container file, one block's size and sync marker disagree. Its object count is still readable, the other blocks are intact, and the original must be preserved. Which recovery plan fits?"
      ],
      "choices": [
        [
          "원본을 보존하고, 마커로 다음 블록을 찾아 정상 블록만 새 파일로 옮기며, 잃은 레코드 수를 블록 개수로 기록",
          "Preserve the original; find the next block by its sync marker; copy only good blocks to a new file; record the lost rows from the block count"
        ],
        [
          "헤더의 스키마를 최신 스키마로 덮어쓰고 다시 읽음",
          "Overwrite the header schema with the latest one and reread"
        ],
        [
          "블록 하나가 손상됐으니 파일 전체를 삭제",
          "Delete the whole file because one block is bad"
        ],
        [
          "손상 지점부터 바이트 단위로 계속 레코드를 해석",
          "Keep decoding records byte by byte from the damaged point"
        ]
      ],
      "explanation": [
        "블록 크기·개수·동기화 마커의 조합은 손상 블록을 찾아 건너뛰게 해 줍니다. 스키마 교체는 손상과 무관하고, 경계가 깨진 지점부터 계속 해석하면 잘못된 레코드가 만들어질 수 있습니다.",
        "Block size, object count and sync markers together let a reader find and skip a corrupt block. Replacing the schema does not address corruption, and decoding on from a broken boundary can produce bogus records."
      ],
      "concept": "corrupt-block-recovery",
      "reference": "https://avro.apache.org/docs/1.12.0/specification/"
    }
  ]
} satisfies AuthoredLesson;
