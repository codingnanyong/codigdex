import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "수치 신호의 종류·단위·집계 대상을 구별합니다.",
    "Distinguish metric types, units and aggregation targets."
  ],
  "example": "requests_total = counter; active_connections = gauge; request_duration = histogram",
  "questions": [
    {
      "prompt": [
        "처리한 요청의 누적 수에 맞는 메트릭은?",
        "Which metric type fits the cumulative number of handled requests?"
      ],
      "choices": [
        [
          "카운터",
          "Counter"
        ],
        [
          "게이지",
          "Gauge"
        ],
        [
          "추적 span",
          "Trace span"
        ],
        [
          "로그 심각도",
          "Log severity"
        ]
      ],
      "explanation": [
        "카운터는 증가하는 누적량을 기록하며 재시작 시 초기화될 수 있습니다.",
        "Counters record increasing totals and may reset on restart."
      ],
      "concept": "metric-counter",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "현재 활성 연결 수에 맞는 메트릭은?",
        "Which metric type fits the current active-connection count?"
      ],
      "choices": [
        [
          "게이지",
          "Gauge"
        ],
        [
          "누적 카운터",
          "Cumulative counter"
        ],
        [
          "추적 ID",
          "Trace ID"
        ],
        [
          "로그 이벤트",
          "Log event"
        ]
      ],
      "explanation": [
        "게이지는 현재 값이 오르내리는 양에 맞습니다.",
        "Gauges suit current quantities that rise or fall."
      ],
      "concept": "metric-gauge",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "요청 지연의 분포를 버킷으로 기록하는 것은?",
        "What records request-latency distributions in buckets?"
      ],
      "choices": [
        [
          "히스토그램",
          "Histogram"
        ],
        [
          "단일 누적 요청 수",
          "A single cumulative request count"
        ],
        [
          "호스트 이름",
          "Host name"
        ],
        [
          "로그 수준",
          "Log level"
        ]
      ],
      "explanation": [
        "히스토그램은 관측치를 구간별로 집계합니다.",
        "A histogram groups observations into ranges."
      ],
      "concept": "metric-histogram",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "초 단위 지연 메트릭 0.25는 몇 ms인가?",
        "A latency metric in seconds is 0.25. How many milliseconds is that?"
      ],
      "choices": [
        [
          "250",
          "250"
        ],
        [
          "25",
          "25"
        ],
        [
          "2500",
          "2500"
        ],
        [
          "0.25",
          "0.25"
        ]
      ],
      "explanation": [
        "1초는 1000ms입니다.",
        "One second equals 1000 milliseconds."
      ],
      "concept": "metric-unit",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "요청 수를 상태 코드별로 나누는 레이블은?",
        "Which label separates request counts by status code?"
      ],
      "choices": [
        [
          "status",
          "status"
        ],
        [
          "request_id",
          "request_id"
        ],
        [
          "user_email",
          "user_email"
        ],
        [
          "session_token",
          "session_token"
        ]
      ],
      "explanation": [
        "상태 코드는 집계 범주이며 요청별 식별자와 다릅니다.",
        "Status codes form aggregation categories rather than per-request identities."
      ],
      "concept": "metric-label",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "CPU 사용률 60%가 나타내는 것은?",
        "What does 60% CPU utilization describe?"
      ],
      "choices": [
        [
          "정의된 CPU 용량 대비 사용 비율",
          "Usage relative to the defined CPU capacity"
        ],
        [
          "전체 요청 중 실패 비율",
          "The proportion of failed requests"
        ],
        [
          "디스크의 남은 바이트",
          "Remaining disk bytes"
        ],
        [
          "현재 연결 개수",
          "Current connection count"
        ]
      ],
      "explanation": [
        "메트릭 의미는 측정 대상과 분모에 달려 있습니다.",
        "Metric meaning depends on the measured quantity and denominator."
      ],
      "concept": "metric-utilization",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "오류율을 계산하려면 필요한 두 수는?",
        "Which two counts are needed to calculate request error rate?"
      ],
      "choices": [
        [
          "오류 요청 수와 전체 요청 수",
          "Error requests and total requests"
        ],
        [
          "CPU 코어 수와 메모리",
          "CPU cores and memory"
        ],
        [
          "로그 줄 수와 span 수",
          "Log lines and span count"
        ],
        [
          "배포 수와 서버 수",
          "Deployments and servers"
        ]
      ],
      "explanation": [
        "비율은 같은 범위의 부분과 전체로 계산합니다.",
        "A rate uses a subset and total from the same scope."
      ],
      "concept": "metric-error-ratio",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "처리량 메트릭의 예는?",
        "Which is an example of throughput?"
      ],
      "choices": [
        [
          "초당 처리 요청 수",
          "Requests processed per second"
        ],
        [
          "요청 한 건의 지연",
          "Latency of one request"
        ],
        [
          "현재 디스크 여유 공간",
          "Current free disk space"
        ],
        [
          "가장 최근 오류 문자열",
          "The latest error message"
        ]
      ],
      "explanation": [
        "처리량은 단위 시간당 완료한 작업량입니다.",
        "Throughput is completed work per unit time."
      ],
      "concept": "metric-throughput",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "p95 지연의 의미는?",
        "What does p95 latency mean?"
      ],
      "choices": [
        [
          "관측 지연의 약 95%가 그 값 이하",
          "About 95% of observed latencies are at or below it"
        ],
        [
          "요청의 95%가 실패",
          "95% of requests failed"
        ],
        [
          "평균 지연의 95배",
          "95 times the mean latency"
        ],
        [
          "가장 빠른 요청 지연",
          "Latency of the fastest request"
        ]
      ],
      "explanation": [
        "백분위수는 분포 내 위치를 나타냅니다.",
        "A percentile describes a location within a distribution."
      ],
      "concept": "metric-percentile",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "디스크 부족을 파악할 직접 메트릭은?",
        "Which direct metric helps detect disk exhaustion?"
      ],
      "choices": [
        [
          "남은 바이트 또는 사용 비율",
          "Free bytes or used fraction"
        ],
        [
          "요청 추적 ID",
          "Request trace ID"
        ],
        [
          "앱 버전 문자열",
          "Application version string"
        ],
        [
          "로그 수준 이름",
          "Log-level name"
        ]
      ],
      "explanation": [
        "저장 공간 여유를 직접 측정합니다.",
        "It directly measures storage headroom."
      ],
      "concept": "metric-disk",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    }
  ]
} satisfies AuthoredLesson;
