import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "span 구조와 시간 증거로 분산 요청을 진단합니다.",
    "Diagnose distributed requests from span structure and timing."
  ],
  "example": "trace: HTTP 900ms -> DB 700ms; cache 20ms",
  "questions": [
    {
      "prompt": [
        "직렬 경로에서 HTTP 900ms 중 DB span이 700ms다. 우선 조사 대상은?",
        "On a serial path, a 900ms HTTP request includes a 700ms DB span. What should be investigated first?"
      ],
      "choices": [
        [
          "DB 호출의 대기·실행",
          "DB-call waiting and execution"
        ],
        [
          "20ms 캐시만",
          "Only the 20ms cache"
        ],
        [
          "HTTP 메서드 이름",
          "The HTTP method name"
        ],
        [
          "로그 파일 확장자",
          "The log file extension"
        ]
      ],
      "explanation": [
        "관측 지연에서 큰 비중을 차지하는 구간부터 조사합니다.",
        "Start with the segment contributing most observed latency."
      ],
      "concept": "trace-db-bottleneck",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "서비스 경계를 넘자 새 trace_id가 생긴다. 가장 유력한 원인은?",
        "A new trace_id appears at a service boundary. What is the likely cause?"
      ],
      "choices": [
        [
          "추적 문맥 전파 누락",
          "Missing trace-context propagation"
        ],
        [
          "CPU 코어 수 증가",
          "An increased CPU core count"
        ],
        [
          "모든 요청이 성공",
          "Every request succeeded"
        ],
        [
          "로그 보관 기간 증가",
          "Longer log retention"
        ]
      ],
      "explanation": [
        "공유 문맥이 없으면 별도 추적으로 시작할 수 있습니다.",
        "Without shared context, tracing may start a separate trace."
      ],
      "concept": "trace-propagation",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "상위 span은 500ms이고 동시에 실행된 하위 span이 각각 400ms다. 합계 800ms가 이상한가?",
        "A parent is 500ms; two concurrent child spans are 400ms each. Is their 800ms sum contradictory?"
      ],
      "choices": [
        [
          "아니다. 실행 구간이 겹친다",
          "No; their execution intervals overlap"
        ],
        [
          "그렇다. 추적이 항상 손상됐다",
          "Yes; tracing must be corrupted"
        ],
        [
          "그렇다. 부모는 항상 자식 합이다",
          "Yes; parents always equal child sums"
        ],
        [
          "아니다. 하위 span 시간은 의미 없다",
          "No; child durations are meaningless"
        ]
      ],
      "explanation": [
        "병렬 구간의 시간을 단순 합하면 경과 시간보다 클 수 있습니다.",
        "Adding parallel durations can exceed elapsed time."
      ],
      "concept": "trace-parallel",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "애플리케이션 지연은 큰데 하위 span이 전혀 없다. 결론은?",
        "Application latency is high, but there are no child spans. What is a valid conclusion?"
      ],
      "choices": [
        [
          "계측 누락 가능성이 있어 병목을 단정할 수 없다",
          "Instrumentation may be missing; the bottleneck is not established"
        ],
        [
          "외부 호출은 절대 없었다",
          "There were certainly no external calls"
        ],
        [
          "DB는 반드시 정상이다",
          "The DB is certainly healthy"
        ],
        [
          "네트워크 지연은 0이다",
          "Network delay is zero"
        ]
      ],
      "explanation": [
        "관측 부재가 동작 부재를 보장하지 않습니다.",
        "Absence of observation does not establish absence of activity."
      ],
      "concept": "trace-missing-instrumentation",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "표본 추적에는 오류가 없지만 메트릭 오류율은 2%다. 설명은?",
        "Sampled traces show no errors, but metrics report a 2% error rate. What may explain this?"
      ],
      "choices": [
        [
          "표본에 오류 요청이 포함되지 않았다",
          "The sample omitted error requests"
        ],
        [
          "메트릭은 항상 틀리다",
          "Metrics are always wrong"
        ],
        [
          "오류는 추적될 수 없다",
          "Errors cannot be traced"
        ],
        [
          "2%는 오류가 아니라 CPU다",
          "2% necessarily means CPU, not errors"
        ]
      ],
      "explanation": [
        "표본 추적은 모든 사건을 포함하지 않을 수 있습니다.",
        "Sampled traces need not include every event."
      ],
      "concept": "trace-sampling",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "재시도 span 세 개가 연속 보이고 마지막만 성공한다. 지연 증가 원인은?",
        "Three retry spans appear sequentially and only the last succeeds. What contributes to latency?"
      ],
      "choices": [
        [
          "실패 시도와 재시도 대기 누적",
          "Accumulated failed attempts and retry waits"
        ],
        [
          "성공 응답 크기만",
          "Only successful response size"
        ],
        [
          "서비스 이름 길이",
          "Service-name length"
        ],
        [
          "trace_id 중복 자체",
          "Trace ID reuse itself"
        ]
      ],
      "explanation": [
        "최종 성공도 이전 실패의 시간 비용을 없애지 않습니다.",
        "Final success does not erase the time cost of earlier failures."
      ],
      "concept": "trace-retry-cost",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "서로 다른 호스트의 span 시작 순서가 인과 순서와 반대다. 조사할 것은?",
        "Span start timestamps on different hosts contradict causal order. What should be investigated?"
      ],
      "choices": [
        [
          "호스트 시계 편차와 문맥 연결",
          "Host clock skew and context linkage"
        ],
        [
          "모든 DB 인덱스 삭제",
          "Deleting all DB indexes"
        ],
        [
          "HTTP 상태를 200으로 고정",
          "Forcing all statuses to 200"
        ],
        [
          "로그 색상 변경",
          "Changing log colors"
        ]
      ],
      "explanation": [
        "분산 시각 비교는 시계 편차의 영향을 받을 수 있습니다.",
        "Cross-host timestamp comparisons can be affected by clock skew."
      ],
      "concept": "trace-clock-skew",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "span 속성에 원문 비밀번호가 있다. 문제 진단은?",
        "A span attribute contains a raw password. What is the issue?"
      ],
      "choices": [
        [
          "관측 데이터로 민감 정보가 유출된다",
          "Sensitive data leaks through telemetry"
        ],
        [
          "비밀번호가 자동 해시됐다",
          "The password was automatically hashed"
        ],
        [
          "추적 표본 수만 부족하다",
          "Only the sample size is too small"
        ],
        [
          "span이 너무 짧다",
          "The span is too short"
        ]
      ],
      "explanation": [
        "추적 속성도 접근·저장되는 데이터입니다.",
        "Trace attributes are stored and accessed data too."
      ],
      "concept": "trace-sensitive",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "HTTP는 200인데 결제 span에 실패가 기록됐다. 조사 방향은?",
        "HTTP returns 200, but the payment span records failure. What needs investigation?"
      ],
      "choices": [
        [
          "업무 오류가 응답에 제대로 반영되는지",
          "Whether business failure is correctly reflected in the response"
        ],
        [
          "상태 200만 보고 정상 확정",
          "Declare health based only on status 200"
        ],
        [
          "추적이 반드시 잘못됐다고 확정",
          "Conclude tracing must be wrong"
        ],
        [
          "결제 span 삭제",
          "Delete the payment span"
        ]
      ],
      "explanation": [
        "전송 성공과 업무 성공은 다를 수 있습니다.",
        "Transport success can differ from business success."
      ],
      "concept": "trace-business-error",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "요청마다 같은 DB 쿼리 span이 100번 반복된다. 유력한 패턴은?",
        "One request repeats the same DB query span 100 times. What pattern is likely?"
      ],
      "choices": [
        [
          "반복 조회 또는 N+1 문제",
          "Repeated lookup or an N+1 query problem"
        ],
        [
          "단일 배치 조회",
          "A single batched lookup"
        ],
        [
          "CPU 메트릭 초기화",
          "A CPU metric reset"
        ],
        [
          "로그 파일 회전",
          "Log-file rotation"
        ]
      ],
      "explanation": [
        "요청 내 다수 반복 호출은 과도한 조회의 증거입니다.",
        "Repeated calls within one request suggest excessive querying."
      ],
      "concept": "trace-n-plus-one",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    }
  ]
} satisfies AuthoredLesson;
