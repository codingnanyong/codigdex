import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "OpenTelemetry 관측 증거로 원인을 진단한다.",
    "Diagnose OpenTelemetry from observed evidence."
  ],
  "example": "compare receiver accepted spans and exporter failures",
  "questions": [
    {
      "prompt": [
        "서비스마다 새 trace ID이고 HTTP 전파 헤더가 없다. 진단은?",
        "Each service has a new trace ID; propagation headers are absent. Diagnosis?"
      ],
      "choices": [
        [
          "Context 전파 누락",
          "Missing context propagation"
        ],
        [
          "Histogram 경계 문제",
          "Histogram boundary issue"
        ],
        [
          "Resource 이름 길이",
          "Resource-name length"
        ],
        [
          "Metric 단위 불일치",
          "Metric-unit mismatch"
        ]
      ],
      "explanation": [
        "경계에서 부모 컨텍스트가 끊겼다.",
        "Parent context was lost at the boundary."
      ],
      "concept": "opentelemetry-l3-q1",
      "reference": "https://opentelemetry.io/docs/concepts/context-propagation/"
    },
    {
      "prompt": [
        "Collector receiver는 받지만 exporter 오류가 증가한다. 확인은?",
        "Collector receiver accepts data but exporter errors rise. Check?"
      ],
      "choices": [
        [
          "목적지·인증·연결",
          "Destination, authentication and connectivity"
        ],
        [
          "앱 정답률",
          "Application answer accuracy"
        ],
        [
          "Span 표시명만",
          "Span display name only"
        ],
        [
          "사용자 화면 새로고침",
          "User page refresh"
        ]
      ],
      "explanation": [
        "입력 성공은 출력 성공이 아니다.",
        "Successful reception does not prove export success."
      ],
      "concept": "opentelemetry-l3-q2",
      "reference": "https://opentelemetry.io/docs/collector/configuration/"
    },
    {
      "prompt": [
        "한 서비스만 unknown_service로 보인다. 확인은?",
        "One service appears as unknown_service. Check?"
      ],
      "choices": [
        [
          "Resource service.name 설정",
          "Resource service.name configuration"
        ],
        [
          "Span duration만",
          "Span duration only"
        ],
        [
          "Trace ID 길이",
          "Trace ID length"
        ],
        [
          "Metric bucket 수만",
          "Bucket count only"
        ]
      ],
      "explanation": [
        "자원 식별 설정을 확인한다.",
        "Inspect resource identity configuration."
      ],
      "concept": "opentelemetry-l3-q3",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "앱 종료 직전 span이 사라진다. 우선 수정은?",
        "Spans vanish when a short-lived app exits. First fix?"
      ],
      "choices": [
        [
          "SDK flush/shutdown 완료 대기",
          "Await SDK flush/shutdown"
        ],
        [
          "Sampling만 증가",
          "Increase sampling only"
        ],
        [
          "Span명 변경",
          "Rename span"
        ],
        [
          "Metric 단위 변경",
          "Change metric unit"
        ]
      ],
      "explanation": [
        "비동기 exporter 버퍼를 비워야 한다.",
        "Drain asynchronous exporter buffers."
      ],
      "concept": "opentelemetry-l3-q4",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "Metric 시계열이 사용자 수만큼 폭증했다. 속성이 user.id다. 원인은?",
        "Metric series explode with users; attribute is user.id. Cause?"
      ],
      "choices": [
        [
          "고카디널리티 차원",
          "High-cardinality dimension"
        ],
        [
          "낮은 span 수",
          "Low span count"
        ],
        [
          "짧은 서비스명",
          "Short service name"
        ],
        [
          "적은 batch 크기만",
          "Only small batch size"
        ]
      ],
      "explanation": [
        "차원 조합이 시계열 수를 늘린다.",
        "Attribute combinations increase series count."
      ],
      "concept": "opentelemetry-l3-q5",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "Trace에 DB span이 없고 DB instrumentation을 설치하지 않았다. 다음은?",
        "DB spans are absent and DB instrumentation is not installed. Next?"
      ],
      "choices": [
        [
          "지원 instrumentation 구성",
          "Configure supported instrumentation"
        ],
        [
          "Metric만 삭제",
          "Delete metrics only"
        ],
        [
          "모든 span parent 제거",
          "Remove all parents"
        ],
        [
          "서비스명 변경",
          "Rename service"
        ]
      ],
      "explanation": [
        "계측 없는 작업은 저절로 span이 되지 않는다.",
        "Uninstrumented work does not automatically become spans."
      ],
      "concept": "opentelemetry-l3-q6",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "로그와 trace가 연결 안 되고 로그에 trace ID가 없다. 확인은?",
        "Logs lack trace IDs and cannot correlate with traces. Check?"
      ],
      "choices": [
        [
          "로깅 연동·활성 컨텍스트",
          "Logging integration and active context"
        ],
        [
          "Histogram quantile",
          "Histogram quantile"
        ],
        [
          "Counter 단위만",
          "Counter unit only"
        ],
        [
          "원격 보존 기간만",
          "Retention only"
        ]
      ],
      "explanation": [
        "로그 상관관계는 컨텍스트 연동이 필요하다.",
        "Log correlation needs context integration."
      ],
      "concept": "opentelemetry-l3-q7",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "Exporter queue가 차고 목적지가 느리다. 가장 타당한 조치는?",
        "Exporter queue fills while destination is slow. Best action?"
      ],
      "choices": [
        [
          "목적지 처리량·backpressure 진단",
          "Diagnose destination throughput and backpressure"
        ],
        [
          "앱 실패율을 0으로 기록",
          "Record zero app failures"
        ],
        [
          "무제한 큐만",
          "Only unbounded queue"
        ],
        [
          "서비스명 제거",
          "Remove service name"
        ]
      ],
      "explanation": [
        "병목을 해결하지 않은 큐 증가는 한계가 있다.",
        "Larger queues alone do not fix bottlenecks."
      ],
      "concept": "opentelemetry-l3-q8",
      "reference": "https://opentelemetry.io/docs/collector/configuration/"
    },
    {
      "prompt": [
        "HTTP 전파는 되지만 비동기 작업에서 부모가 사라진다. 확인은?",
        "HTTP propagation works but asynchronous tasks lose parents. Check?"
      ],
      "choices": [
        [
          "비동기 컨텍스트 전달",
          "Async context propagation"
        ],
        [
          "Metrics unit",
          "Metrics unit"
        ],
        [
          "Exporter 이름만",
          "Exporter name only"
        ],
        [
          "Histogram sum",
          "Histogram sum"
        ]
      ],
      "explanation": [
        "실행 문맥을 새 비동기 경계로 이어야 한다.",
        "Carry context across async boundaries."
      ],
      "concept": "opentelemetry-l3-q9",
      "reference": "https://opentelemetry.io/docs/concepts/context-propagation/"
    },
    {
      "prompt": [
        "민감 이메일이 exporter payload에 보인다. 조치는?",
        "Sensitive emails appear in exported payloads. Action?"
      ],
      "choices": [
        [
          "발생 지점 제거·필터 검증",
          "Remove at source and verify filtering"
        ],
        [
          "Span명만 변경",
          "Rename span only"
        ],
        [
          "Sampling 100%",
          "Sampling 100%"
        ],
        [
          "보존 기간 증가",
          "Increase retention"
        ]
      ],
      "explanation": [
        "계측 속성의 실제 내용을 검토한다.",
        "Review actual instrumented attribute contents."
      ],
      "concept": "opentelemetry-l3-q10",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    }
  ]
} satisfies AuthoredLesson;
