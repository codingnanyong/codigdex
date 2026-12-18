import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "추출의 원천·범위·커서·원본을 구별합니다.",
    "Distinguish extraction sources, scope, cursors and raw data."
  ],
  "example": "source API -> paginated extract -> raw landing storage",
  "questions": [
    {
      "prompt": [
        "주문 API에서 원본 행을 읽는 작업은?",
        "What is reading original rows from an orders API called?"
      ],
      "choices": [
        [
          "추출",
          "Extraction"
        ],
        [
          "집계 변환",
          "Aggregation transform"
        ],
        [
          "목적지 적재",
          "Destination loading"
        ],
        [
          "차트 렌더링",
          "Chart rendering"
        ]
      ],
      "explanation": [
        "원천에서 데이터를 가져오는 단계입니다.",
        "This stage obtains data from the source."
      ],
      "concept": "extract-source",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "변경된 행만 읽는 방식은?",
        "Which approach reads only changed rows?"
      ],
      "choices": [
        [
          "증분 추출",
          "Incremental extraction"
        ],
        [
          "전체 스냅샷",
          "Full snapshot"
        ],
        [
          "전체 테이블 재작성",
          "Full-table rewrite"
        ],
        [
          "차원 집계",
          "Dimension aggregation"
        ]
      ],
      "explanation": [
        "이전 처리 이후의 변화에 범위를 제한합니다.",
        "It limits scope to changes since prior processing."
      ],
      "concept": "extract-incremental",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "페이지네이션의 next_cursor는 주로 무엇인가?",
        "What does next_cursor primarily identify in pagination?"
      ],
      "choices": [
        [
          "다음 조회 위치",
          "The next read position"
        ],
        [
          "최종 집계 매출",
          "Final aggregated revenue"
        ],
        [
          "목적지 비밀번호",
          "Destination password"
        ],
        [
          "변환 함수 버전",
          "Transformation version"
        ]
      ],
      "explanation": [
        "커서는 이어서 읽을 위치를 가리킵니다.",
        "A cursor points to where reading should resume."
      ],
      "concept": "extract-cursor",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "updated_at을 추출 기준으로 쓰는 이유는?",
        "Why use updated_at as an extraction criterion?"
      ],
      "choices": [
        [
          "변경 시각으로 대상을 좁히기 위해",
          "To select records by modification time"
        ],
        [
          "항상 행 수를 줄이기 위해",
          "To always reduce total row count"
        ],
        [
          "삭제를 자동 복구하기 위해",
          "To automatically restore deletions"
        ],
        [
          "중복 키를 자동 제거하기 위해",
          "To automatically remove duplicate keys"
        ]
      ],
      "explanation": [
        "변경 시각은 증분 범위의 기준이 될 수 있습니다.",
        "Modification time can define an incremental range."
      ],
      "concept": "extract-watermark",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "CDC가 주로 수집하는 것은?",
        "What does CDC primarily capture?"
      ],
      "choices": [
        [
          "원천 데이터 변경 이벤트",
          "Source-data change events"
        ],
        [
          "대시보드 색상",
          "Dashboard colors"
        ],
        [
          "변환 코드의 주석",
          "Transformation comments"
        ],
        [
          "최종 보고서 PDF",
          "Final report PDFs"
        ]
      ],
      "explanation": [
        "행 삽입·수정·삭제 같은 변경을 추적합니다.",
        "It tracks changes such as row inserts, updates and deletes."
      ],
      "concept": "extract-cdc",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "가공 전 원본을 남기는 이유는?",
        "Why retain data before transformation?"
      ],
      "choices": [
        [
          "새 로직으로 다시 처리하기 위해",
          "To reprocess with new logic"
        ],
        [
          "품질 검사가 항상 필요 없어져서",
          "Because quality checks become unnecessary"
        ],
        [
          "원천 접근 권한이 자동 늘어서",
          "Because source access automatically increases"
        ],
        [
          "중복이 자동 사라져서",
          "Because duplicates automatically disappear"
        ]
      ],
      "explanation": [
        "원본은 재처리의 입력을 보존합니다.",
        "Raw storage preserves inputs for reprocessing."
      ],
      "concept": "extract-raw",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "추출 계정의 적절한 기본 권한은?",
        "Which default access fits an extraction account?"
      ],
      "choices": [
        [
          "필요한 원천 데이터 읽기",
          "Read required source data"
        ],
        [
          "전체 운영 스키마 삭제",
          "Delete the production schema"
        ],
        [
          "모든 사용자 권한 부여",
          "Grant every user permission"
        ],
        [
          "목적지 관리자와 동일",
          "The same as destination administrator"
        ]
      ],
      "explanation": [
        "추출에 필요한 최소 접근 범위로 제한합니다.",
        "Limit access to the minimum scope extraction requires."
      ],
      "concept": "extract-read-access",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "API의 429 응답이 나타내는 추출 제약은?",
        "What extraction constraint does an API's 429 response signal?"
      ],
      "choices": [
        [
          "요청 속도 제한",
          "Request rate limiting"
        ],
        [
          "데이터 형식이 항상 XML",
          "Data is always XML"
        ],
        [
          "모든 행이 삭제됨",
          "All rows were deleted"
        ],
        [
          "변환이 완료됨",
          "Transformation completed"
        ]
      ],
      "explanation": [
        "요청 빈도를 제어해야 할 수 있습니다.",
        "Request frequency may need throttling."
      ],
      "concept": "extract-rate-limit",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "전체 스냅샷 추출이 담으려는 것은?",
        "What does a full snapshot aim to capture?"
      ],
      "choices": [
        [
          "정의된 시점·범위의 전체 상태",
          "The full state at a defined point and scope"
        ],
        [
          "마지막 변경 행 하나만",
          "Only the last changed row"
        ],
        [
          "최종 합계 숫자만",
          "Only the final total"
        ],
        [
          "실패한 요청만",
          "Only failed requests"
        ]
      ],
      "explanation": [
        "증분 변화와 달리 전체 상태를 읽습니다.",
        "It reads full state rather than only incremental changes."
      ],
      "concept": "extract-snapshot",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "추출 범위 [00:00, 01:00)가 포함하는 시각은?",
        "Which timestamp belongs to extraction interval [00:00, 01:00)?"
      ],
      "choices": [
        [
          "00:30",
          "00:30"
        ],
        [
          "01:00",
          "01:00"
        ],
        [
          "01:30",
          "01:30"
        ],
        [
          "전날 23:59",
          "23:59 on the prior day"
        ]
      ],
      "explanation": [
        "시작은 포함하고 끝은 제외합니다.",
        "The start is included and the end excluded."
      ],
      "concept": "extract-half-open",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    }
  ]
} satisfies AuthoredLesson;
