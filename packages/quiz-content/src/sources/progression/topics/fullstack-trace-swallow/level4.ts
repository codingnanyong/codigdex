import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "화면부터 서버까지 추적: 경계와 실패 조건을 검증한다.",
    "Tracing from screen to server: Verify boundaries and failure conditions."
  ],
  "example": "trace_id=t1\nbrowser → API span → database span\ncompare one request; redact tokens and personal data",
  "questions": [
    {
      "prompt": [
        "HTTP 추적 연결만 통과했다. 메시지 큐 뒤 연결의 빠진 검증은?",
        "Only HTTP trace propagation passed. What verification is missing after a message queue?"
      ],
      "choices": [
        [
          "HTTP와 메시지 경계를 지나 동일 흐름의 부모·자식 연결을 확인한다",
          "Cross HTTP and message boundaries and check parent-child links for one flow"
        ],
        [
          "알려진 중첩·병렬 작업을 만들어 전체 시간과 구간 합산 차이를 확인한다",
          "Create known nested and parallel tasks and check wall time against interval sums"
        ],
        [
          "동시 요청에 서로 다른 식별자를 주고 각 오류 로그의 연결을 확인한다",
          "Run concurrent requests with distinct IDs and check each error log's association"
        ],
        [
          "동시 요청을 풀 크기 전후로 늘려 대기·제한 시간·DB 부하를 측정한다",
          "Increase concurrency around pool capacity and measure waits, timeouts and database load"
        ]
      ],
      "explanation": [
        "HTTP와 메시지 경계를 지나 동일 흐름의 부모·자식 연결을 확인한다. 시각이 비슷하다는 사실만으로 같은 요청이라고 판단할 수 없다",
        "Cross HTTP and message boundaries and check parent-child links for one flow. Similar timestamps alone do not establish the same request"
      ],
      "concept": "fullstack-trace-swallow/trace-identifier",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "직렬 스팬만 시험했다. 중첩·병렬 시간 중복 합산의 빠진 검증은?",
        "Only serial spans were tested. What verification is missing for nested and parallel double-counting?"
      ],
      "choices": [
        [
          "알려진 중첩·병렬 작업을 만들어 전체 시간과 구간 합산 차이를 확인한다",
          "Create known nested and parallel tasks and check wall time against interval sums"
        ],
        [
          "느린 네트워크와 느린 렌더링을 따로 주입해 구간 측정이 구분하는지 본다",
          "Inject slow network and slow rendering separately and check timing separation"
        ],
        [
          "빠른 다수와 느린 소수의 알려진 분포로 평균과 백분위를 대조한다",
          "Use a known distribution of many fast and a few slow requests to compare mean and percentiles"
        ],
        [
          "처음 두 시도를 실패시켜 시도 식별자·대기·총 제한 시간을 확인한다",
          "Fail the first two attempts and check attempt IDs, delays and total deadline"
        ]
      ],
      "explanation": [
        "알려진 중첩·병렬 작업을 만들어 전체 시간과 구간 합산 차이를 확인한다. 중첩 또는 병렬 구간의 합은 사용자 대기 시간과 같지 않을 수 있다",
        "Create known nested and parallel tasks and check wall time against interval sums. Sums of nested or parallel intervals may differ from user waiting time"
      ],
      "concept": "fullstack-trace-swallow/span",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "서버 지연만 주입했다. 네트워크와 화면 지연 구분의 빠진 검증은?",
        "Only server delay was injected. What verification is missing for distinguishing network and UI delay?"
      ],
      "choices": [
        [
          "느린 네트워크와 느린 렌더링을 따로 주입해 구간 측정이 구분하는지 본다",
          "Inject slow network and slow rendering separately and check timing separation"
        ],
        [
          "동시 요청에 서로 다른 식별자를 주고 각 오류 로그의 연결을 확인한다",
          "Run concurrent requests with distinct IDs and check each error log's association"
        ],
        [
          "드문 오류와 느린 요청을 넣어 보존 여부와 편향을 확인한다",
          "Inject rare errors and slow requests and check retention and bias"
        ],
        [
          "알려진 시계 차이를 주고 인과 연결과 단일 프로세스 지속 시간을 대조한다",
          "Inject known clock offsets and compare causal links with within-process durations"
        ]
      ],
      "explanation": [
        "느린 네트워크와 느린 렌더링을 따로 주입해 구간 측정이 구분하는지 본다. 서버 응답 지연만으로 전체 사용자 대기를 설명할 수 없다",
        "Inject slow network and slow rendering separately and check timing separation. Server response latency alone cannot explain all user waiting"
      ],
      "concept": "fullstack-trace-swallow/client-side-timing",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "동시성이 없는 로그만 대조했다. 병렬 요청 상관의 빠진 검증은?",
        "Only nonconcurrent logs were reconciled. What verification is missing for concurrent request correlation?"
      ],
      "choices": [
        [
          "동시 요청에 서로 다른 식별자를 주고 각 오류 로그의 연결을 확인한다",
          "Run concurrent requests with distinct IDs and check each error log's association"
        ],
        [
          "빠른 다수와 느린 소수의 알려진 분포로 평균과 백분위를 대조한다",
          "Use a known distribution of many fast and a few slow requests to compare mean and percentiles"
        ],
        [
          "동시 요청을 풀 크기 전후로 늘려 대기·제한 시간·DB 부하를 측정한다",
          "Increase concurrency around pool capacity and measure waits, timeouts and database load"
        ],
        [
          "합성 비밀을 요청에 넣어 스팬·로그·오류 본문 어디에도 남지 않는지 본다",
          "Insert synthetic secrets and verify absence from spans, logs and error bodies"
        ]
      ],
      "explanation": [
        "동시 요청에 서로 다른 식별자를 주고 각 오류 로그의 연결을 확인한다. 상관 식별자는 비밀번호나 세션 토큰을 기록하는 이유가 되지 않는다",
        "Run concurrent requests with distinct IDs and check each error log's association. Correlation does not justify logging passwords or session tokens"
      ],
      "concept": "fullstack-trace-swallow/log-correlation",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "모든 응답이 100ms인 자료만 시험했다. 느린 꼬리 계산의 빠진 검증은?",
        "Only data with every response at 100 ms were tested. What verification is missing for slow-tail calculation?"
      ],
      "choices": [
        [
          "빠른 다수와 느린 소수의 알려진 분포로 평균과 백분위를 대조한다",
          "Use a known distribution of many fast and a few slow requests to compare mean and percentiles"
        ],
        [
          "드문 오류와 느린 요청을 넣어 보존 여부와 편향을 확인한다",
          "Inject rare errors and slow requests and check retention and bias"
        ],
        [
          "처음 두 시도를 실패시켜 시도 식별자·대기·총 제한 시간을 확인한다",
          "Fail the first two attempts and check attempt IDs, delays and total deadline"
        ],
        [
          "HTTP와 메시지 경계를 지나 동일 흐름의 부모·자식 연결을 확인한다",
          "Cross HTTP and message boundaries and check parent-child links for one flow"
        ]
      ],
      "explanation": [
        "빠른 다수와 느린 소수의 알려진 분포로 평균과 백분위를 대조한다. 백분위도 집계 대상과 기간이 같아야 비교가 의미 있다",
        "Use a known distribution of many fast and a few slow requests to compare mean and percentiles. Percentiles require comparable populations and windows for meaningful comparison"
      ],
      "concept": "fullstack-trace-swallow/percentile-latency",
      "reference": "https://opentelemetry.io/docs/concepts/signals/metrics/"
    },
    {
      "prompt": [
        "흔한 성공 요청만 추적했다. 드문 오류 보존의 빠진 검증은?",
        "Only common successful requests were traced. What verification is missing for rare-error retention?"
      ],
      "choices": [
        [
          "드문 오류와 느린 요청을 넣어 보존 여부와 편향을 확인한다",
          "Inject rare errors and slow requests and check retention and bias"
        ],
        [
          "동시 요청을 풀 크기 전후로 늘려 대기·제한 시간·DB 부하를 측정한다",
          "Increase concurrency around pool capacity and measure waits, timeouts and database load"
        ],
        [
          "알려진 시계 차이를 주고 인과 연결과 단일 프로세스 지속 시간을 대조한다",
          "Inject known clock offsets and compare causal links with within-process durations"
        ],
        [
          "알려진 중첩·병렬 작업을 만들어 전체 시간과 구간 합산 차이를 확인한다",
          "Create known nested and parallel tasks and check wall time against interval sums"
        ]
      ],
      "explanation": [
        "드문 오류와 느린 요청을 넣어 보존 여부와 편향을 확인한다. 표본이 전체 요청을 대표하는지 정책에 따라 달라질 수 있다",
        "Inject rare errors and slow requests and check retention and bias. Whether a sample represents all requests depends on the sampling policy"
      ],
      "concept": "fullstack-trace-swallow/trace-sampling",
      "reference": "https://opentelemetry.io/docs/concepts/sampling/"
    },
    {
      "prompt": [
        "요청 수가 풀 크기보다 적은 시험만 했다. 포화 대기의 빠진 검증은?",
        "Tests used fewer requests than pool slots. What verification is missing for saturation waiting?"
      ],
      "choices": [
        [
          "동시 요청을 풀 크기 전후로 늘려 대기·제한 시간·DB 부하를 측정한다",
          "Increase concurrency around pool capacity and measure waits, timeouts and database load"
        ],
        [
          "처음 두 시도를 실패시켜 시도 식별자·대기·총 제한 시간을 확인한다",
          "Fail the first two attempts and check attempt IDs, delays and total deadline"
        ],
        [
          "합성 비밀을 요청에 넣어 스팬·로그·오류 본문 어디에도 남지 않는지 본다",
          "Insert synthetic secrets and verify absence from spans, logs and error bodies"
        ],
        [
          "느린 네트워크와 느린 렌더링을 따로 주입해 구간 측정이 구분하는지 본다",
          "Inject slow network and slow rendering separately and check timing separation"
        ]
      ],
      "explanation": [
        "동시 요청을 풀 크기 전후로 늘려 대기·제한 시간·DB 부하를 측정한다. 큰 풀은 대기를 옮길 뿐 의존 서비스 용량을 늘리지는 않는다",
        "Increase concurrency around pool capacity and measure waits, timeouts and database load. A larger pool can move the queue without increasing dependency capacity"
      ],
      "concept": "fullstack-trace-swallow/connection-pool-waiting",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "첫 시도 성공만 추적했다. 재시도·백오프·총 한도의 빠진 검증은?",
        "Only first-attempt success was traced. What verification is missing for retries, backoff and total limits?"
      ],
      "choices": [
        [
          "처음 두 시도를 실패시켜 시도 식별자·대기·총 제한 시간을 확인한다",
          "Fail the first two attempts and check attempt IDs, delays and total deadline"
        ],
        [
          "알려진 시계 차이를 주고 인과 연결과 단일 프로세스 지속 시간을 대조한다",
          "Inject known clock offsets and compare causal links with within-process durations"
        ],
        [
          "HTTP와 메시지 경계를 지나 동일 흐름의 부모·자식 연결을 확인한다",
          "Cross HTTP and message boundaries and check parent-child links for one flow"
        ],
        [
          "동시 요청에 서로 다른 식별자를 주고 각 오류 로그의 연결을 확인한다",
          "Run concurrent requests with distinct IDs and check each error log's association"
        ]
      ],
      "explanation": [
        "처음 두 시도를 실패시켜 시도 식별자·대기·총 제한 시간을 확인한다. 한 시도의 지연과 전체 작업 지연은 다르다",
        "Fail the first two attempts and check attempt IDs, delays and total deadline. One attempt's duration differs from the entire operation's duration"
      ],
      "concept": "fullstack-trace-swallow/retry-tracing",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "동기화된 로컬 시계만 시험했다. 리전 간 시계 오차의 빠진 검증은?",
        "Only synchronized local clocks were tested. What verification is missing for cross-region clock skew?"
      ],
      "choices": [
        [
          "알려진 시계 차이를 주고 인과 연결과 단일 프로세스 지속 시간을 대조한다",
          "Inject known clock offsets and compare causal links with within-process durations"
        ],
        [
          "합성 비밀을 요청에 넣어 스팬·로그·오류 본문 어디에도 남지 않는지 본다",
          "Insert synthetic secrets and verify absence from spans, logs and error bodies"
        ],
        [
          "알려진 중첩·병렬 작업을 만들어 전체 시간과 구간 합산 차이를 확인한다",
          "Create known nested and parallel tasks and check wall time against interval sums"
        ],
        [
          "빠른 다수와 느린 소수의 알려진 분포로 평균과 백분위를 대조한다",
          "Use a known distribution of many fast and a few slow requests to compare mean and percentiles"
        ]
      ],
      "explanation": [
        "알려진 시계 차이를 주고 인과 연결과 단일 프로세스 지속 시간을 대조한다. 벽시계 차이만으로 서비스 간 구간 시간을 단정하면 안 된다",
        "Inject known clock offsets and compare causal links with within-process durations. Wall-clock differences alone should not determine cross-service duration"
      ],
      "concept": "fullstack-trace-swallow/clock-skew",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "정상 헤더만 시험했다. 인증 토큰이 포함된 요청의 빠진 누출 검증은?",
        "Only ordinary headers were tested. What leakage verification is missing when requests contain authentication tokens?"
      ],
      "choices": [
        [
          "합성 비밀을 요청에 넣어 스팬·로그·오류 본문 어디에도 남지 않는지 본다",
          "Insert synthetic secrets and verify absence from spans, logs and error bodies"
        ],
        [
          "HTTP와 메시지 경계를 지나 동일 흐름의 부모·자식 연결을 확인한다",
          "Cross HTTP and message boundaries and check parent-child links for one flow"
        ],
        [
          "느린 네트워크와 느린 렌더링을 따로 주입해 구간 측정이 구분하는지 본다",
          "Inject slow network and slow rendering separately and check timing separation"
        ],
        [
          "드문 오류와 느린 요청을 넣어 보존 여부와 편향을 확인한다",
          "Inject rare errors and slow requests and check retention and bias"
        ]
      ],
      "explanation": [
        "합성 비밀을 요청에 넣어 스팬·로그·오류 본문 어디에도 남지 않는지 본다. 관측성을 위해 업무 맥락은 남기되 인증 비밀을 복제할 필요는 없다",
        "Insert synthetic secrets and verify absence from spans, logs and error bodies. Useful operational context does not require duplicating authentication secrets"
      ],
      "concept": "fullstack-trace-swallow/telemetry-data-protection",
      "reference": "https://opentelemetry.io/docs/security/handling-sensitive-data/"
    }
  ]
} satisfies AuthoredLesson;
