import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "OpenTelemetry 코드와 설정의 결과를 예측한다.",
    "Predict OpenTelemetry code and configuration results."
  ],
  "example": "service:\n  pipelines:\n    traces:\n      receivers: [otlp]\n      processors: [batch]\n      exporters: [otlp/backend]",
  "questions": [
    {
      "prompt": [
        "부모 span 안에서 자식 span을 만들었다. trace ID는?",
        "A child span is created within active parent context. Trace ID?"
      ],
      "choices": [
        [
          "부모와 같음",
          "Same as parent"
        ],
        [
          "항상 새 ID",
          "Always new"
        ],
        [
          "서비스명과 같음",
          "Same as service name"
        ],
        [
          "Metric명과 같음",
          "Same as metric name"
        ]
      ],
      "explanation": [
        "부모 컨텍스트가 trace 연결을 유지한다.",
        "Parent context preserves trace linkage."
      ],
      "concept": "opentelemetry-l2-q1",
      "reference": "https://opentelemetry.io/docs/concepts/context-propagation/"
    },
    {
      "prompt": [
        "HTTP 호출에 context inject, 서버 extract를 했다. 기대 결과는?",
        "HTTP client injects context and server extracts it. Expected result?"
      ],
      "choices": [
        [
          "같은 trace로 연결 가능",
          "Can join the same trace"
        ],
        [
          "지연 자동 0",
          "Latency becomes zero"
        ],
        [
          "모든 로그 삭제",
          "All logs deleted"
        ],
        [
          "서버 메모리 공유",
          "Shared server memory"
        ]
      ],
      "explanation": [
        "전파는 상관관계를 만든다.",
        "Propagation creates correlation."
      ],
      "concept": "opentelemetry-l2-q2",
      "reference": "https://opentelemetry.io/docs/concepts/context-propagation/"
    },
    {
      "prompt": [
        "Collector에서 receiver만 정의하고 service pipeline에 넣지 않았다. 활성인가?",
        "A receiver is defined but absent from service pipelines. Active?"
      ],
      "choices": [
        [
          "아니며 pipeline 연결 필요",
          "No; wire it into a pipeline"
        ],
        [
          "정의만으로 활성",
          "Definition alone activates it"
        ],
        [
          "Exporter가 자동 추가",
          "Exporter auto-adds it"
        ],
        [
          "모든 신호에 자동 연결",
          "Auto-wired to all signals"
        ]
      ],
      "explanation": [
        "컴포넌트 정의와 활성화는 다르다.",
        "Definition differs from activation."
      ],
      "concept": "opentelemetry-l2-q3",
      "reference": "https://opentelemetry.io/docs/collector/configuration/"
    },
    {
      "prompt": [
        "traces pipeline에 batch를 넣었다. 주 효과는?",
        "A traces pipeline includes batch. Main effect?"
      ],
      "choices": [
        [
          "전송 묶음 처리",
          "Batching exported data"
        ],
        [
          "모든 trace 보존 보장",
          "Guarantee every trace survives"
        ],
        [
          "업무 요청 병렬화",
          "Parallelize business requests"
        ],
        [
          "Span 이름 자동 수정",
          "Automatically rename spans"
        ]
      ],
      "explanation": [
        "Batch는 전송 효율을 높인다.",
        "Batching improves export efficiency."
      ],
      "concept": "opentelemetry-l2-q4",
      "reference": "https://opentelemetry.io/docs/collector/configuration/"
    },
    {
      "prompt": [
        "Counter에 3,2를 add했다. 누적 증가량은?",
        "A counter receives add(3), add(2). Total increment?"
      ],
      "choices": [
        [
          "5",
          "5"
        ],
        [
          "2",
          "2"
        ],
        [
          "1",
          "1"
        ],
        [
          "6",
          "6"
        ]
      ],
      "explanation": [
        "단조 증가 counter는 증가량을 누적한다.",
        "A monotonic counter accumulates increments."
      ],
      "concept": "opentelemetry-l2-q5",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "요청 지연 histogram에 10,20ms를 기록했다. count는?",
        "A latency histogram records 10 and 20 ms. Count?"
      ],
      "choices": [
        [
          "2",
          "2"
        ],
        [
          "30",
          "30"
        ],
        [
          "15",
          "15"
        ],
        [
          "20",
          "20"
        ]
      ],
      "explanation": [
        "Count는 관측 횟수다.",
        "Count is the number of observations."
      ],
      "concept": "opentelemetry-l2-q6",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "service.name을 api로 설정했다. 구별하는 대상은?",
        "service.name is api. What does it identify?"
      ],
      "choices": [
        [
          "서비스 자원",
          "Service resource"
        ],
        [
          "각 사용자 비밀값",
          "Each user's secret"
        ],
        [
          "모든 요청 ID",
          "Every request ID"
        ],
        [
          "Metric bucket 경계",
          "Metric bucket boundary"
        ]
      ],
      "explanation": [
        "서비스 정체성과 요청 정체성은 다르다.",
        "Service identity differs from request identity."
      ],
      "concept": "opentelemetry-l2-q7",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "Span에 order.id를 넣었다. 범위는?",
        "order.id is added to one span. Scope?"
      ],
      "choices": [
        [
          "해당 작업 속성",
          "Attribute of that operation"
        ],
        [
          "자동 모든 서비스 resource",
          "Automatically every service resource"
        ],
        [
          "Metric 단위",
          "Metric unit"
        ],
        [
          "서버 권한",
          "Server permission"
        ]
      ],
      "explanation": [
        "Span 속성은 작업 정보를 기술한다.",
        "Span attributes describe operation details."
      ],
      "concept": "opentelemetry-l2-q8",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "Trace sampling을 줄였다. 일반적 직접 영향은?",
        "Trace sampling is reduced. Direct general effect?"
      ],
      "choices": [
        [
          "수집되는 trace 양 감소",
          "Fewer traces retained"
        ],
        [
          "앱 요청 수 감소",
          "Fewer business requests"
        ],
        [
          "모든 metric 감소 보장",
          "All metrics necessarily decrease"
        ],
        [
          "응답 코드 변경",
          "Response codes change"
        ]
      ],
      "explanation": [
        "Trace 선택과 업무 처리는 구분된다.",
        "Trace selection differs from business execution."
      ],
      "concept": "opentelemetry-l2-q9",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "명시적으로 span.end()를 호출하지 않았다. 문제는?",
        "A manually managed span is never ended. Problem?"
      ],
      "choices": [
        [
          "완료 구간이 기록되지 않을 수 있음",
          "The completed interval may never be recorded"
        ],
        [
          "Trace ID가 없음 확정",
          "Trace ID certainly absent"
        ],
        [
          "Counter 자동 초기화",
          "Counter resets automatically"
        ],
        [
          "서비스명 변경",
          "Service renamed"
        ]
      ],
      "explanation": [
        "수동 span은 생명주기를 닫아야 한다.",
        "Manually managed spans need lifecycle completion."
      ],
      "concept": "opentelemetry-l2-q10",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    }
  ]
} satisfies AuthoredLesson;
