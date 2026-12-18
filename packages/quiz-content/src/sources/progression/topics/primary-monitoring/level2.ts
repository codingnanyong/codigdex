import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "구조화 로그의 필터·시간·상관관계를 적용합니다.",
    "Apply structured-log filtering, time and correlation."
  ],
  "example": "{\"time\":\"2026-01-01T00:00:00Z\",\"level\":\"ERROR\",\"request_id\":\"r7\",\"status\":503}",
  "questions": [
    {
      "prompt": [
        "위 로그에서 요청 r7의 실패만 찾는 필터는?",
        "Which filter selects failures for request r7 in the example?"
      ],
      "choices": [
        [
          "request_id=r7 AND status>=500",
          "request_id=r7 AND status>=500"
        ],
        [
          "request_id=r7 AND status<400",
          "request_id=r7 AND status<400"
        ],
        [
          "request_id!=r7 AND status>=500",
          "request_id!=r7 AND status>=500"
        ],
        [
          "level=INFO AND status=200",
          "level=INFO AND status=200"
        ]
      ],
      "explanation": [
        "요청 식별자와 실패 조건을 함께 적용합니다.",
        "Apply both request identity and failure criteria."
      ],
      "concept": "log-filter",
      "reference": "https://opentelemetry.io/docs/concepts/signals/logs/",
      "includeExample": true
    },
    {
      "prompt": [
        "서로 다른 서비스의 같은 요청 로그를 묶으려면?",
        "How should logs for one request across services be grouped?"
      ],
      "choices": [
        [
          "전파된 trace_id로 연결",
          "Join using a propagated trace_id"
        ],
        [
          "메시지 길이로 연결",
          "Join by message length"
        ],
        [
          "호스트 이름 하나로 연결",
          "Join only by host name"
        ],
        [
          "로그 수준만으로 연결",
          "Join only by severity"
        ]
      ],
      "explanation": [
        "공유 상관 식별자가 요청 경로를 연결합니다.",
        "A shared correlation identifier connects the request path."
      ],
      "concept": "log-correlation",
      "reference": "https://opentelemetry.io/docs/concepts/signals/logs/"
    },
    {
      "prompt": [
        "UTC 10:00 로그와 +09:00 19:00 로그의 시간 관계는?",
        "What is the relationship between UTC 10:00 and +09:00 19:00 logs?"
      ],
      "choices": [
        [
          "같은 순간",
          "The same instant"
        ],
        [
          "9시간 차이",
          "Nine hours apart"
        ],
        [
          "19시간 차이",
          "Nineteen hours apart"
        ],
        [
          "날짜와 무관하게 비교 불가",
          "Never comparable regardless of date"
        ]
      ],
      "explanation": [
        "같은 날짜라면 오프셋을 환산해 일치합니다.",
        "On the same date, offset conversion makes them equal."
      ],
      "concept": "log-timezone",
      "reference": "https://opentelemetry.io/docs/concepts/signals/logs/"
    },
    {
      "prompt": [
        "JSON 로그의 status가 문자열 '503'이다. 숫자 범위 검색을 쓰려면?",
        "A JSON log stores status as string '503'. What is needed for numeric range queries?"
      ],
      "choices": [
        [
          "숫자 필드로 파싱·정규화",
          "Parse and normalize it as a numeric field"
        ],
        [
          "메시지를 더 길게",
          "Make the message longer"
        ],
        [
          "필드 이름만 대문자",
          "Only uppercase the field name"
        ],
        [
          "검색 시간 범위를 삭제",
          "Remove the time range"
        ]
      ],
      "explanation": [
        "문자열 비교와 숫자 비교는 의미가 다를 수 있습니다.",
        "String comparisons can differ from numeric comparisons."
      ],
      "concept": "log-field-type",
      "reference": "https://opentelemetry.io/docs/concepts/signals/logs/"
    },
    {
      "prompt": [
        "오류 로그가 초당 1000건 반복된다. 첫 원인 찾기에 유용한 집계는?",
        "An error repeats 1,000 times per second. Which aggregation helps find its origin?"
      ],
      "choices": [
        [
          "오류 유형·버전별 수와 첫 발생 시각",
          "Counts and first occurrence by error type and version"
        ],
        [
          "전체 메시지 바이트만",
          "Only total message bytes"
        ],
        [
          "로그 파일명 길이",
          "Log filename length"
        ],
        [
          "정상 로그 수만",
          "Only successful log counts"
        ]
      ],
      "explanation": [
        "유형·변경 시점으로 범위를 좁힙니다.",
        "Narrow scope by error category and change timing."
      ],
      "concept": "log-first-occurrence",
      "reference": "https://opentelemetry.io/docs/concepts/signals/logs/"
    },
    {
      "prompt": [
        "사용자 토큰이 로그 필드에 기록된다. 수집 전 조치는?",
        "A user token appears in a log field. What should occur before collection?"
      ],
      "choices": [
        [
          "토큰 제거 또는 마스킹",
          "Remove or redact the token"
        ],
        [
          "DEBUG로 수준 변경만",
          "Only change the level to DEBUG"
        ],
        [
          "필드명을 credential로 변경",
          "Rename the field credential"
        ],
        [
          "보관 기간만 두 배",
          "Double retention only"
        ]
      ],
      "explanation": [
        "민감 값은 저장 전에 최소화해야 합니다.",
        "Minimize sensitive values before storing them."
      ],
      "concept": "log-redaction",
      "reference": "https://opentelemetry.io/docs/concepts/signals/logs/"
    },
    {
      "prompt": [
        "여러 줄 스택이 각각 별도 이벤트로 나뉜다. 수집 설정 개선은?",
        "Each line of a stack trace becomes a separate event. What should change?"
      ],
      "choices": [
        [
          "멀티라인 결합 또는 구조화된 예외 필드",
          "Multiline grouping or structured exception fields"
        ],
        [
          "로그 수준을 전부 INFO로",
          "Change every level to INFO"
        ],
        [
          "요청 ID 제거",
          "Remove request IDs"
        ],
        [
          "시간 필드 생략",
          "Omit timestamps"
        ]
      ],
      "explanation": [
        "한 오류의 문맥을 하나의 이벤트로 보존합니다.",
        "Preserve one error's context within an event."
      ],
      "concept": "log-multiline",
      "reference": "https://opentelemetry.io/docs/concepts/signals/logs/"
    },
    {
      "prompt": [
        "전체 로그가 아니라 ERROR만 수집했다. 성공 요청 수를 정확히 구할 수 있는가?",
        "Only ERROR logs are collected. Can they establish the exact count of successful requests?"
      ],
      "choices": [
        [
          "아니다. 성공 이벤트가 빠져 있다",
          "No; successful events are absent"
        ],
        [
          "그렇다. ERROR 수가 성공 수다",
          "Yes; ERROR count equals success count"
        ],
        [
          "그렇다. 로그당 성공 1건으로 센다",
          "Yes; count one success per log"
        ],
        [
          "그렇다. 시간 필드가 있으면 충분",
          "Yes; timestamps suffice"
        ]
      ],
      "explanation": [
        "수집 범위 밖 사건은 그 자료만으로 집계할 수 없습니다.",
        "Events outside collection scope cannot be counted from that data alone."
      ],
      "concept": "log-selection",
      "reference": "https://opentelemetry.io/docs/concepts/signals/logs/"
    },
    {
      "prompt": [
        "로그가 수집기에 늦게 도착했다. 사건 순서를 보려면 우선할 시간은?",
        "A log arrives late at the collector. Which time should primarily order the event?"
      ],
      "choices": [
        [
          "사건 발생 시각",
          "Event occurrence time"
        ],
        [
          "파일 업로드 완료 시각",
          "File upload completion time"
        ],
        [
          "검색을 실행한 시각",
          "Search execution time"
        ],
        [
          "대시보드 열기 시각",
          "Dashboard opening time"
        ]
      ],
      "explanation": [
        "수집 시각과 사건 시각을 구분해야 합니다.",
        "Distinguish ingestion time from event time."
      ],
      "concept": "log-event-time",
      "reference": "https://opentelemetry.io/docs/concepts/signals/logs/"
    },
    {
      "prompt": [
        "서비스 A와 B가 각각 request_id를 새로 만든다. 같은 요청 로그 연결 결과는?",
        "Services A and B each generate a fresh request_id. What happens to correlation?"
      ],
      "choices": [
        [
          "공유 식별자가 없어 직접 연결이 어려워진다",
          "Without a shared identifier, direct correlation becomes difficult"
        ],
        [
          "자동으로 같은 요청으로 합쳐진다",
          "They automatically merge into one request"
        ],
        [
          "B의 로그가 반드시 삭제된다",
          "B's logs are necessarily deleted"
        ],
        [
          "모든 로그가 ERROR가 된다",
          "Every log becomes ERROR"
        ]
      ],
      "explanation": [
        "상관 식별자는 경계를 넘어 전달해야 합니다.",
        "Correlation identifiers must propagate across boundaries."
      ],
      "concept": "log-id-propagation",
      "reference": "https://opentelemetry.io/docs/concepts/signals/logs/"
    }
  ]
} satisfies AuthoredLesson;
