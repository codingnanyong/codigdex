import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "화면부터 서버까지 추적: 관측 증거로 가능한 원인을 좁힌다.",
    "Tracing from screen to server: Narrow explanations using observed evidence."
  ],
  "example": "trace_id=t1\nbrowser → API span → database span\ncompare one request; redact tokens and personal data",
  "questions": [
    {
      "prompt": [
        "API trace=A, 하위 서비스 trace=B이며 부모 정보가 없다. 무엇을 조사할까?",
        "The API uses trace A and its downstream service trace B with no parent link. What needs investigation?"
      ],
      "choices": [
        [
          "서비스 경계의 추적 맥락 전파 누락이다",
          "Missing trace-context propagation across the service boundary"
        ],
        [
          "B 서비스가 호출되지 않았음이 증명됐다",
          "It is proven that B was not called"
        ],
        [
          "trace ID 차이가 단일 흐름을 보장한다",
          "Different trace IDs guarantee one flow"
        ],
        [
          "부모 연결이 없어도 전파는 검증됐다",
          "Propagation is verified without a parent link"
        ]
      ],
      "explanation": [
        "서비스 경계의 추적 맥락 전파 누락이다. 시각이 비슷하다는 사실만으로 같은 요청이라고 판단할 수 없다",
        "Missing trace-context propagation across the service boundary. Similar timestamps alone do not establish the same request"
      ],
      "concept": "fullstack-trace-swallow/trace-identifier",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "부모 400ms, 자식 350ms가 겹친다. 무엇을 알 수 있는가?",
        "A 400 ms parent overlaps its 350 ms child. What can be inferred?"
      ],
      "choices": [
        [
          "자식 시간이 부모 시간의 일부일 수 있다",
          "The child duration may be part of the parent's duration"
        ],
        [
          "전체 사용자 대기는 반드시 750ms다",
          "Total user wait must be 750 ms"
        ],
        [
          "부모·자식 시간은 항상 독립이다",
          "Parent and child durations are always independent"
        ],
        [
          "자식 시간은 부모 밖에서만 발생한다",
          "Child duration occurs only outside the parent"
        ]
      ],
      "explanation": [
        "자식 시간이 부모 시간의 일부일 수 있다. 중첩 또는 병렬 구간의 합은 사용자 대기 시간과 같지 않을 수 있다",
        "The child duration may be part of the parent's duration. Sums of nested or parallel intervals may differ from user waiting time"
      ],
      "concept": "fullstack-trace-swallow/span",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "브라우저 렌더 1.4초, API 80ms다. 증거가 지지하는 것은?",
        "Browser rendering takes 1.4 seconds and the API 80 ms. What is supported?"
      ],
      "choices": [
        [
          "이 요청에서는 렌더링 구간이 큰 지연 기여다",
          "Rendering contributes substantially to this request's latency"
        ],
        [
          "서버가 반드시 1.4초 원인이다",
          "The server necessarily caused 1.4 seconds"
        ],
        [
          "API 80ms가 전체 사용자 시간을 설명한다",
          "The 80 ms API explains all user time"
        ],
        [
          "화면 지연이 계측 오류임이 확정됐다",
          "UI delay is proven a measurement error"
        ]
      ],
      "explanation": [
        "이 요청에서는 렌더링 구간이 큰 지연 기여다. 서버 응답 지연만으로 전체 사용자 대기를 설명할 수 없다",
        "Rendering contributes substantially to this request's latency. Server response latency alone cannot explain all user waiting"
      ],
      "concept": "fullstack-trace-swallow/client-side-timing",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "같은 초에 성공과 오류 로그가 섞였지만 trace가 다르다. 결론은?",
        "Success and error logs share one second but have different traces. What follows?"
      ],
      "choices": [
        [
          "동일 요청의 모순된 결과라고 단정할 수 없다",
          "They cannot be assumed to be contradictory outcomes of one request"
        ],
        [
          "같은 초면 같은 요청이다",
          "The same second means the same request"
        ],
        [
          "다른 trace는 로그 누락을 증명한다",
          "Different traces prove missing logs"
        ],
        [
          "서로 다른 요청은 결과가 같아야 한다",
          "Different requests must have the same outcome"
        ]
      ],
      "explanation": [
        "동일 요청의 모순된 결과라고 단정할 수 없다. 상관 식별자는 비밀번호나 세션 토큰을 기록하는 이유가 되지 않는다",
        "They cannot be assumed to be contradictory outcomes of one request. Correlation does not justify logging passwords or session tokens"
      ],
      "concept": "fullstack-trace-swallow/log-correlation",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "평균 100ms는 같지만 p99가 300ms에서 3초로 늘었다. 무엇이 드러나는가?",
        "The mean stays 100 ms but p99 rises from 300 ms to three seconds. What is evident?"
      ],
      "choices": [
        [
          "평균이 느린 꼬리의 악화를 가렸다",
          "The mean hid deterioration in the slow tail"
        ],
        [
          "평균이 같아 지연 변화는 없다",
          "An unchanged mean means no latency change"
        ],
        [
          "모든 요청이 3초가 됐다",
          "Every request became three seconds"
        ],
        [
          "p99 변화가 평균 계산 오류를 증명한다",
          "A p99 change proves a mean-calculation error"
        ]
      ],
      "explanation": [
        "평균이 느린 꼬리의 악화를 가렸다. 백분위도 집계 대상과 기간이 같아야 비교가 의미 있다",
        "The mean hid deterioration in the slow tail. Percentiles require comparable populations and windows for meaningful comparison"
      ],
      "concept": "fullstack-trace-swallow/percentile-latency",
      "reference": "https://opentelemetry.io/docs/concepts/signals/metrics/"
    },
    {
      "prompt": [
        "오류 지표는 있지만 저장 추적은 없다. 표본 추출 중이라면 결론은?",
        "Error metrics exist but no stored trace does; sampling is enabled. What follows?"
      ],
      "choices": [
        [
          "추적 부재만으로 오류 부재를 뜻하지 않는다",
          "Missing traces do not imply missing errors"
        ],
        [
          "저장 추적이 없으니 오류도 없었다",
          "No stored trace means no error"
        ],
        [
          "오류 지표가 반드시 잘못됐다",
          "Error metrics must be wrong"
        ],
        [
          "표본 추출은 누락을 만들지 않는다",
          "Sampling does not omit traces"
        ]
      ],
      "explanation": [
        "추적 부재만으로 오류 부재를 뜻하지 않는다. 표본이 전체 요청을 대표하는지 정책에 따라 달라질 수 있다",
        "Missing traces do not imply missing errors. Whether a sample represents all requests depends on the sampling policy"
      ],
      "concept": "fullstack-trace-swallow/trace-sampling",
      "reference": "https://opentelemetry.io/docs/concepts/sampling/"
    },
    {
      "prompt": [
        "쿼리 시간은 일정한데 풀 대기만 증가했다. 근거 있는 해석은?",
        "Query duration stays stable while pool waits rise. Which interpretation is supported?"
      ],
      "choices": [
        [
          "관측된 추가 지연은 쿼리 실행보다 연결 확보에 있다",
          "The observed extra delay is in acquiring a connection rather than executing the query"
        ],
        [
          "추가 지연은 쿼리 실행에 있다",
          "The extra delay is query execution"
        ],
        [
          "쿼리 최적화만으로 원인이 확정된다",
          "Query optimization alone establishes the cause"
        ],
        [
          "풀 대기는 전체 응답에서 제외된다",
          "Pool waiting is excluded from total response"
        ]
      ],
      "explanation": [
        "관측된 추가 지연은 쿼리 실행보다 연결 확보에 있다. 큰 풀은 대기를 옮길 뿐 의존 서비스 용량을 늘리지는 않는다",
        "The observed extra delay is in acquiring a connection rather than executing the query. A larger pool can move the queue without increasing dependency capacity"
      ],
      "concept": "fullstack-trace-swallow/connection-pool-waiting",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "개별 호출은 빠르지만 retry=5이고 전체가 느리다. 무엇을 조사할까?",
        "Individual calls are fast but retry=5 and the overall action is slow. What needs investigation?"
      ],
      "choices": [
        [
          "시도 횟수와 백오프가 누적 지연을 만드는지 본다",
          "Check whether attempts and backoff create cumulative latency"
        ],
        [
          "빠른 한 시도가 전체 지연을 보장한다",
          "One fast attempt guarantees a fast whole operation"
        ],
        [
          "백오프는 사용자 시간에 포함되지 않는다",
          "Backoff is excluded from user time"
        ],
        [
          "재시도 횟수는 전체 지연과 무관하다",
          "Attempt count is irrelevant to overall latency"
        ]
      ],
      "explanation": [
        "시도 횟수와 백오프가 누적 지연을 만드는지 본다. 한 시도의 지연과 전체 작업 지연은 다르다",
        "Check whether attempts and backoff create cumulative latency. One attempt's duration differs from the entire operation's duration"
      ],
      "concept": "fullstack-trace-swallow/retry-tracing",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "서버 B 시계가 80ms 빠르다는 측정이 있다. 음수 전송 시간의 해석은?",
        "Server B's clock is measured 80 ms ahead. How should negative transit time be interpreted?"
      ],
      "choices": [
        [
          "시계 오차가 시간 차 계산을 왜곡했을 수 있다",
          "Clock skew may have distorted the duration calculation"
        ],
        [
          "음수 시간이 실제 역방향 전송을 증명한다",
          "Negative time proves reverse transmission"
        ],
        [
          "시계 오차는 시간 차에 영향이 없다",
          "Clock skew cannot affect time differences"
        ],
        [
          "벽시계 차이가 정확한 전송 시간을 보장한다",
          "Wall-clock subtraction guarantees exact transit time"
        ]
      ],
      "explanation": [
        "시계 오차가 시간 차 계산을 왜곡했을 수 있다. 벽시계 차이만으로 서비스 간 구간 시간을 단정하면 안 된다",
        "Clock skew may have distorted the duration calculation. Wall-clock differences alone should not determine cross-service duration"
      ],
      "concept": "fullstack-trace-swallow/clock-skew",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "trace 속성에 Authorization 원문이 보인다. 무엇이 확인되는가?",
        "A trace attribute contains the raw Authorization header. What is established?"
      ],
      "choices": [
        [
          "추적 저장소에 인증 비밀이 노출됐다",
          "An authentication secret was exposed to the trace store"
        ],
        [
          "Authorization은 비민감 식별자다",
          "Authorization is a nonsensitive identifier"
        ],
        [
          "추적 저장이 암호를 자동 제거한다",
          "Trace storage automatically removes secrets"
        ],
        [
          "토큰은 오류 조사라면 공개해도 된다",
          "Tokens may be exposed for error investigation"
        ]
      ],
      "explanation": [
        "추적 저장소에 인증 비밀이 노출됐다. 관측성을 위해 업무 맥락은 남기되 인증 비밀을 복제할 필요는 없다",
        "An authentication secret was exposed to the trace store. Useful operational context does not require duplicating authentication secrets"
      ],
      "concept": "fullstack-trace-swallow/telemetry-data-protection",
      "reference": "https://opentelemetry.io/docs/security/handling-sensitive-data/"
    }
  ]
} satisfies AuthoredLesson;
