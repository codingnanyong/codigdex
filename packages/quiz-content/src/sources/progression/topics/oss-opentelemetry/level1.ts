import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "OpenTelemetry의 구성 역할을 구분한다.",
    "Distinguish OpenTelemetry component roles."
  ],
  "example": "trace -> spans\nresource: service.name=api",
  "questions": [
    {
      "prompt": [
        "분산 요청의 경로를 표현하는 신호는?",
        "Which signal represents a distributed request path?"
      ],
      "choices": [
        [
          "Trace",
          "Trace"
        ],
        [
          "Gauge 하나",
          "One gauge"
        ],
        [
          "Resource만",
          "Resource only"
        ],
        [
          "설정 파일만",
          "Configuration only"
        ]
      ],
      "explanation": [
        "Trace는 관련 span을 묶는다.",
        "A trace groups related spans."
      ],
      "concept": "opentelemetry-l1-q1",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "작업 구간 하나를 기록하는 것은?",
        "What records one operation interval?"
      ],
      "choices": [
        [
          "Span",
          "Span"
        ],
        [
          "Metric unit",
          "Metric unit"
        ],
        [
          "Exporter 이름",
          "Exporter name"
        ],
        [
          "Resource schema",
          "Resource schema"
        ]
      ],
      "explanation": [
        "Span은 시작·종료와 작업 정보를 담는다.",
        "A span records timing and operation details."
      ],
      "concept": "opentelemetry-l1-q2",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "시계열 집계값에 맞는 신호는?",
        "Which signal suits aggregate measurements?"
      ],
      "choices": [
        [
          "Metrics",
          "Metrics"
        ],
        [
          "개별 span 이름",
          "Individual span names"
        ],
        [
          "Baggage만",
          "Baggage only"
        ],
        [
          "Trace ID 목록",
          "Trace ID list"
        ]
      ],
      "explanation": [
        "Metric은 측정값을 집계한다.",
        "Metrics aggregate measurements."
      ],
      "concept": "opentelemetry-l1-q3",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "서비스 이름은 보통 어디에 속하는가?",
        "Where does service.name normally belong?"
      ],
      "choices": [
        [
          "Resource attribute",
          "Resource attribute"
        ],
        [
          "Span duration",
          "Span duration"
        ],
        [
          "Metric 단위",
          "Metric unit"
        ],
        [
          "Sampling 확률",
          "Sampling probability"
        ]
      ],
      "explanation": [
        "Resource는 텔레메트리 발생 주체를 설명한다.",
        "Resources describe the telemetry source."
      ],
      "concept": "opentelemetry-l1-q4",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "프로세스 경계를 넘어 trace를 연결하는 것은?",
        "What connects traces across process boundaries?"
      ],
      "choices": [
        [
          "Context propagation",
          "Context propagation"
        ],
        [
          "파일 압축만",
          "File compression only"
        ],
        [
          "Metric 평균",
          "Metric average"
        ],
        [
          "로그 정렬",
          "Log sorting"
        ]
      ],
      "explanation": [
        "컨텍스트를 보내고 추출해 연결한다.",
        "Inject and extract context across boundaries."
      ],
      "concept": "opentelemetry-l1-q5",
      "reference": "https://opentelemetry.io/docs/concepts/context-propagation/"
    },
    {
      "prompt": [
        "Collector의 주 역할은?",
        "What does a Collector primarily do?"
      ],
      "choices": [
        [
          "수신·처리·내보내기",
          "Receive, process and export"
        ],
        [
          "앱 업무 로직 실행",
          "Execute business logic"
        ],
        [
          "모든 저장소 대체",
          "Replace all storage"
        ],
        [
          "요청 인증 전담",
          "Own all request authentication"
        ]
      ],
      "explanation": [
        "Collector는 관측 신호 파이프라인이다.",
        "The Collector is a telemetry pipeline."
      ],
      "concept": "opentelemetry-l1-q6",
      "reference": "https://opentelemetry.io/docs/collector/configuration/"
    },
    {
      "prompt": [
        "Receiver의 역할은?",
        "What does a receiver do?"
      ],
      "choices": [
        [
          "신호 수신",
          "Receive signals"
        ],
        [
          "모델 학습",
          "Train models"
        ],
        [
          "보관 기간 결정만",
          "Only decide retention"
        ],
        [
          "앱 요청 재시도",
          "Retry business requests"
        ]
      ],
      "explanation": [
        "수신기는 파이프라인의 입력이다.",
        "Receivers are pipeline inputs."
      ],
      "concept": "opentelemetry-l1-q7",
      "reference": "https://opentelemetry.io/docs/collector/configuration/"
    },
    {
      "prompt": [
        "Processor의 역할은?",
        "What does a processor do?"
      ],
      "choices": [
        [
          "수신 신호 변환·필터·집계",
          "Transform, filter or batch signals"
        ],
        [
          "업무 요청 라우팅",
          "Route business requests"
        ],
        [
          "항상 장기 보관",
          "Always store long-term"
        ],
        [
          "클라이언트 화면 생성",
          "Render client pages"
        ]
      ],
      "explanation": [
        "처리기는 파이프라인 안에서 신호를 다룬다.",
        "Processors handle signals within pipelines."
      ],
      "concept": "opentelemetry-l1-q8",
      "reference": "https://opentelemetry.io/docs/collector/configuration/"
    },
    {
      "prompt": [
        "Exporter의 역할은?",
        "What does an exporter do?"
      ],
      "choices": [
        [
          "목적지로 신호 전송",
          "Send signals to a destination"
        ],
        [
          "HTTP 업무 응답 생성",
          "Generate business HTTP responses"
        ],
        [
          "항상 디스크 보관",
          "Always store on disk"
        ],
        [
          "앱 설정 검증만",
          "Only validate app config"
        ]
      ],
      "explanation": [
        "Exporter는 출력 경로다.",
        "Exporters form output paths."
      ],
      "concept": "opentelemetry-l1-q9",
      "reference": "https://opentelemetry.io/docs/collector/configuration/"
    },
    {
      "prompt": [
        "Baggage는 무엇인가?",
        "What is baggage?"
      ],
      "choices": [
        [
          "경계를 전파하는 사용자 컨텍스트",
          "User-defined propagated context"
        ],
        [
          "자동 비밀 저장소",
          "Automatic secret store"
        ],
        [
          "모든 span 전체",
          "All complete spans"
        ],
        [
          "Metrics 데이터베이스",
          "Metrics database"
        ]
      ],
      "explanation": [
        "전파되는 값이므로 민감성에 주의한다.",
        "Propagated values require privacy consideration."
      ],
      "concept": "opentelemetry-l1-q10",
      "reference": "https://opentelemetry.io/docs/concepts/context-propagation/"
    }
  ]
} satisfies AuthoredLesson;
