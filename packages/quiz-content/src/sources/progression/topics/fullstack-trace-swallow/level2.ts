import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "화면부터 서버까지 추적: 구체적인 입력으로 결과를 예측한다.",
    "Tracing from screen to server: Predict results from concrete inputs."
  ],
  "example": "trace_id=t1\nbrowser → API span → database span\ncompare one request; redact tokens and personal data",
  "questions": [
    {
      "prompt": [
        "브라우저와 API의 같은 요청을 찾으려 한다. 필요한 연결은?",
        "You need the same request across browser and API. What connects it?"
      ],
      "choices": [
        [
          "전파된 동일 추적 맥락을 사용한다",
          "Use the same propagated trace context"
        ],
        [
          "같은 초의 모든 요청을 합친다",
          "Merge every request in the same second"
        ],
        [
          "사용자 비밀번호로 연결한다",
          "Correlate using user passwords"
        ],
        [
          "각 서비스가 만든 독립 ID를 같다고 본다",
          "Treat independently generated IDs as identical"
        ]
      ],
      "explanation": [
        "전파된 동일 추적 맥락을 사용한다. 시각이 비슷하다는 사실만으로 같은 요청이라고 판단할 수 없다",
        "Use the same propagated trace context. Similar timestamps alone do not establish the same request"
      ],
      "concept": "fullstack-trace-swallow/trace-identifier",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "API 스팬 900ms 안에 DB 스팬 700ms가 포함된다. 단순 합산 시간은?",
        "A 900 ms API span contains a 700 ms database span. Should they simply total 1600 ms?"
      ],
      "choices": [
        [
          "아니다. 포함된 구간을 중복 합산하면 안 된다",
          "No; nested intervals should not be counted twice"
        ],
        [
          "1600ms로 합친다",
          "Add them to 1600 ms"
        ],
        [
          "700ms만 전체 시간으로 본다",
          "Treat only 700 ms as total time"
        ],
        [
          "두 구간을 빼서 200ms로 확정한다",
          "Subtract them and declare 200 ms total"
        ]
      ],
      "explanation": [
        "아니다. 포함된 구간을 중복 합산하면 안 된다. 중첩 또는 병렬 구간의 합은 사용자 대기 시간과 같지 않을 수 있다",
        "No; nested intervals should not be counted twice. Sums of nested or parallel intervals may differ from user waiting time"
      ],
      "concept": "fullstack-trace-swallow/span",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "화면은 2초 걸리는데 API는 100ms다. 다음 비교는?",
        "The screen takes two seconds but the API takes 100 ms. What should be compared next?"
      ],
      "choices": [
        [
          "브라우저 네트워크·대기·렌더링 구간을 나눈다",
          "Separate browser network, waiting and rendering intervals"
        ],
        [
          "API 실행 코드만 먼저 바꾼다",
          "Change only API execution code first"
        ],
        [
          "서버 평균만 더 수집한다",
          "Collect only more server averages"
        ],
        [
          "화면 총시간을 API 시간으로 바꿔 기록한다",
          "Replace recorded UI time with API time"
        ]
      ],
      "explanation": [
        "브라우저 네트워크·대기·렌더링 구간을 나눈다. 서버 응답 지연만으로 전체 사용자 대기를 설명할 수 없다",
        "Separate browser network, waiting and rendering intervals. Server response latency alone cannot explain all user waiting"
      ],
      "concept": "fullstack-trace-swallow/client-side-timing",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "동시에 주문 100건이 들어온다. 특정 실패 로그를 묶을 기준은?",
        "One hundred orders arrive concurrently. What should group logs for a particular failure?"
      ],
      "choices": [
        [
          "요청·추적 식별자와 사건 맥락을 함께 쓴다",
          "Use request or trace identifiers with event context"
        ],
        [
          "같은 시각의 모든 로그를 묶는다",
          "Group every log at the same time"
        ],
        [
          "로그 파일의 행 번호만 사용한다",
          "Use only log-file line numbers"
        ],
        [
          "성공 로그는 모두 제외한다",
          "Exclude all successful logs"
        ]
      ],
      "explanation": [
        "요청·추적 식별자와 사건 맥락을 함께 쓴다. 상관 식별자는 비밀번호나 세션 토큰을 기록하는 이유가 되지 않는다",
        "Use request or trace identifiers with event context. Correlation does not justify logging passwords or session tokens"
      ],
      "concept": "fullstack-trace-swallow/log-correlation",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "p95가 800ms다. 같은 측정 집합에 대한 해석은?",
        "The p95 is 800 ms. How should this measurement set be interpreted?"
      ],
      "choices": [
        [
          "약 95%가 800ms 이하이고 일부는 더 느리다",
          "About 95% are at or below 800 ms and some are slower"
        ],
        [
          "모든 응답이 정확히 800ms다",
          "Every response is exactly 800 ms"
        ],
        [
          "평균 지연이 반드시 800ms다",
          "Mean latency must be 800 ms"
        ],
        [
          "가장 느린 응답이 800ms다",
          "The slowest response is 800 ms"
        ]
      ],
      "explanation": [
        "약 95%가 800ms 이하이고 일부는 더 느리다. 백분위도 집계 대상과 기간이 같아야 비교가 의미 있다",
        "About 95% are at or below 800 ms and some are slower. Percentiles require comparable populations and windows for meaningful comparison"
      ],
      "concept": "fullstack-trace-swallow/percentile-latency",
      "reference": "https://opentelemetry.io/docs/concepts/signals/metrics/"
    },
    {
      "prompt": [
        "추적률이 10%이고 요청이 1000건이다. 표본 수의 기댓값은?",
        "Trace sampling is 10% for 1000 requests. What is the expected sample count?"
      ],
      "choices": [
        [
          "100건이며 실제 수는 달라질 수 있다",
          "100 traces, with possible variation in the actual count"
        ],
        [
          "정확히 항상 100건이다",
          "Exactly 100 traces every time"
        ],
        [
          "기댓값은 10건이다",
          "The expected count is 10"
        ],
        [
          "기댓값은 900건이다",
          "The expected count is 900"
        ]
      ],
      "explanation": [
        "1000 × 0.1 = 100건이 기댓값이다. 확률적 표본 수는 실행마다 달라질 수 있다.",
        "1000 × 0.1 = 100 expected traces. A probabilistic sample count can vary between runs."
      ],
      "concept": "fullstack-trace-swallow/trace-sampling",
      "reference": "https://opentelemetry.io/docs/concepts/sampling/"
    },
    {
      "prompt": [
        "DB 호출 1000ms 중 연결 대기 900ms, 쿼리 100ms다. 우선 구간은?",
        "A 1000 ms database call has 900 ms connection wait and 100 ms query time. Which segment comes first?"
      ],
      "choices": [
        [
          "연결 풀 대기를 우선 조사한다",
          "Investigate connection-pool waiting first"
        ],
        [
          "쿼리 계산 100ms만 조사한다",
          "Investigate only 100 ms of query computation"
        ],
        [
          "네트워크가 900ms라고 확정한다",
          "Declare 900 ms network delay"
        ],
        [
          "전체 DB 시간을 100ms로 기록한다",
          "Record total database time as 100 ms"
        ]
      ],
      "explanation": [
        "연결 풀 대기를 우선 조사한다. 큰 풀은 대기를 옮길 뿐 의존 서비스 용량을 늘리지는 않는다",
        "Investigate connection-pool waiting first. A larger pool can move the queue without increasing dependency capacity"
      ],
      "concept": "fullstack-trace-swallow/connection-pool-waiting",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "세 시도가 각각 100ms이고 사이 대기가 총 400ms다. 직렬 총 대기는?",
        "Three serial attempts take 100 ms each with 400 ms total between them. What is the total?"
      ],
      "choices": [
        [
          "700ms",
          "700 ms"
        ],
        [
          "300ms",
          "300 ms"
        ],
        [
          "400ms",
          "400 ms"
        ],
        [
          "1100ms",
          "1100 ms"
        ]
      ],
      "explanation": [
        "직렬 시도 3 × 100ms에 전체 백오프 400ms를 더해 700ms다.",
        "Three serial attempts × 100 ms plus 400 ms total backoff equals 700 ms."
      ],
      "concept": "fullstack-trace-swallow/retry-tracing",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "자식 로그가 부모보다 50ms 먼저 찍혔다. 즉시 인과 역전인가?",
        "A child's log is 50 ms earlier than its parent's. Is causality immediately reversed?"
      ],
      "choices": [
        [
          "아니다. 시계 차이와 추적 연결을 확인해야 한다",
          "No; check clock differences and trace relationships"
        ],
        [
          "인과관계가 뒤집혔다고 확정한다",
          "Declare reversed causality"
        ],
        [
          "부모 호출이 없었다고 확정한다",
          "Declare that the parent call did not occur"
        ],
        [
          "음수 시간을 실제 처리 속도로 쓴다",
          "Use negative time as actual processing speed"
        ]
      ],
      "explanation": [
        "아니다. 시계 차이와 추적 연결을 확인해야 한다. 벽시계 차이만으로 서비스 간 구간 시간을 단정하면 안 된다",
        "No; check clock differences and trace relationships. Wall-clock differences alone should not determine cross-service duration"
      ],
      "concept": "fullstack-trace-swallow/clock-skew",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "요청 헤더에 인증 토큰이 있다. 스팬 속성 저장 방침은?",
        "A request header contains an authentication token. What should span attributes do?"
      ],
      "choices": [
        [
          "토큰을 제외하고 필요한 비민감 속성만 기록한다",
          "Exclude the token and record only necessary nonsensitive attributes"
        ],
        [
          "헤더 전체를 원문 저장한다",
          "Store all raw headers"
        ],
        [
          "토큰을 추적 식별자로 사용한다",
          "Use the token as trace ID"
        ],
        [
          "오류가 날 때만 원문 토큰을 남긴다",
          "Keep raw tokens only on errors"
        ]
      ],
      "explanation": [
        "토큰을 제외하고 필요한 비민감 속성만 기록한다. 관측성을 위해 업무 맥락은 남기되 인증 비밀을 복제할 필요는 없다",
        "Exclude the token and record only necessary nonsensitive attributes. Useful operational context does not require duplicating authentication secrets"
      ],
      "concept": "fullstack-trace-swallow/telemetry-data-protection",
      "reference": "https://opentelemetry.io/docs/security/handling-sensitive-data/"
    }
  ]
} satisfies AuthoredLesson;
