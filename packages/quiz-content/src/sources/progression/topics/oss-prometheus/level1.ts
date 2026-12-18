import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Prometheus의 구성 역할을 구분한다.",
    "Distinguish Prometheus component roles."
  ],
  "example": "http_requests_total",
  "questions": [
    {
      "prompt": [
        "주 저장 자료는?",
        "Primary stored data?"
      ],
      "choices": [
        [
          "라벨 시계열",
          "Labeled time series"
        ],
        [
          "완전한 trace",
          "Complete traces"
        ],
        [
          "모델 가중치",
          "Model weights"
        ],
        [
          "업무 문서",
          "Business documents"
        ]
      ],
      "explanation": [
        "시간과 라벨로 측정값을 구별한다.",
        "Time and labels distinguish measurements."
      ],
      "concept": "prometheus-l1-q1",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "Scrape란?",
        "What is scraping?"
      ],
      "choices": [
        [
          "Target metric 수집",
          "Collect target metrics"
        ],
        [
          "규칙 삭제",
          "Delete rules"
        ],
        [
          "경보 승인",
          "Approve alerts"
        ],
        [
          "Metric 재명명",
          "Rename metrics"
        ]
      ],
      "explanation": [
        "노출된 측정값을 주기적으로 읽는다.",
        "Read exposed measurements periodically."
      ],
      "concept": "prometheus-l1-q2",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "누적 요청 수의 타입은?",
        "Type for cumulative request count?"
      ],
      "choices": [
        [
          "Counter",
          "Counter"
        ],
        [
          "Gauge",
          "Gauge"
        ],
        [
          "Label",
          "Label"
        ],
        [
          "Quantile",
          "Quantile"
        ]
      ],
      "explanation": [
        "Counter는 증가하며 재시작 때 초기화될 수 있다.",
        "Counters increase and may reset on restart."
      ],
      "concept": "prometheus-l1-q3",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "현재 메모리의 타입은?",
        "Type for current memory usage?"
      ],
      "choices": [
        [
          "Gauge",
          "Gauge"
        ],
        [
          "Counter",
          "Counter"
        ],
        [
          "Bucket 경계",
          "Bucket boundary"
        ],
        [
          "Alert label",
          "Alert label"
        ]
      ],
      "explanation": [
        "Gauge는 오르내릴 수 있다.",
        "Gauges can rise and fall."
      ],
      "concept": "prometheus-l1-q4",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "클래식 histogram bucket은?",
        "What is a classic histogram bucket?"
      ],
      "choices": [
        [
          "경계 이하 누적 개수",
          "Cumulative count up to boundary"
        ],
        [
          "정확한 모든 값",
          "Every exact value"
        ],
        [
          "백분위수 자체",
          "The quantile itself"
        ],
        [
          "최대값만",
          "Maximum only"
        ]
      ],
      "explanation": [
        "Bucket은 누적 관측 횟수다.",
        "Buckets count observations cumulatively."
      ],
      "concept": "prometheus-l1-q5",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "PromQL의 목적은?",
        "Purpose of PromQL?"
      ],
      "choices": [
        [
          "시계열 선택·계산",
          "Select and compute time series"
        ],
        [
          "앱 배포",
          "Deploy apps"
        ],
        [
          "원장 갱신",
          "Update ledgers"
        ],
        [
          "비밀 키 발급",
          "Issue secret keys"
        ]
      ],
      "explanation": [
        "저장 측정값에 질의한다.",
        "It queries measurements."
      ],
      "concept": "prometheus-l1-q6",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "Label의 역할은?",
        "What do labels provide?"
      ],
      "choices": [
        [
          "시계열 차원",
          "Series dimensions"
        ],
        [
          "파일 압축",
          "File compression"
        ],
        [
          "요청 인증",
          "Request authentication"
        ],
        [
          "쿼리 서명",
          "Query signatures"
        ]
      ],
      "explanation": [
        "고유 라벨 집합이 시계열을 구별한다.",
        "Unique label sets distinguish series."
      ],
      "concept": "prometheus-l1-q7",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "up=0의 보통 뜻은?",
        "Usual meaning of up=0?"
      ],
      "choices": [
        [
          "Scrape 실패",
          "Scrape failed"
        ],
        [
          "CPU 0",
          "Zero CPU"
        ],
        [
          "모든 요청 실패",
          "All requests failed"
        ],
        [
          "데이터 삭제",
          "Data deleted"
        ]
      ],
      "explanation": [
        "수집 상태와 업무 상태는 다르다.",
        "Collection health differs from business health."
      ],
      "concept": "prometheus-l1-q8",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "Recording rule의 목적은?",
        "Purpose of a recording rule?"
      ],
      "choices": [
        [
          "식을 시계열로 사전 계산",
          "Precompute expressions as series"
        ],
        [
          "Target 재시작",
          "Restart targets"
        ],
        [
          "Metric 인증",
          "Authenticate metrics"
        ],
        [
          "보존 파일 삭제",
          "Delete retention files"
        ]
      ],
      "explanation": [
        "반복 계산 비용을 줄인다.",
        "It reduces repeated computation."
      ],
      "concept": "prometheus-l1-q9",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "Alertmanager의 역할은?",
        "Role of Alertmanager?"
      ],
      "choices": [
        [
          "그룹화·억제·알림 라우팅",
          "Group, inhibit and route notifications"
        ],
        [
          "Scrape",
          "Scrape"
        ],
        [
          "Metric 생성",
          "Generate metrics"
        ],
        [
          "앱 요청 재시도",
          "Retry business requests"
        ]
      ],
      "explanation": [
        "평가와 알림 전달을 구별한다.",
        "Evaluation differs from notification delivery."
      ],
      "concept": "prometheus-l1-q10",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    }
  ]
} satisfies AuthoredLesson;
