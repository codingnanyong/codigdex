import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "화면부터 서버까지 추적: 기본 역할을 구분한다.",
    "Tracing from screen to server: Distinguish basic roles."
  ],
  "example": "trace_id=t1\nbrowser → API span → database span\ncompare one request; redact tokens and personal data",
  "questions": [
    {
      "prompt": [
        "추적 식별자의 역할은?",
        "What is the role of a trace identifier?"
      ],
      "choices": [
        [
          "하나의 분산 실행 흐름을 연결한다",
          "Connect one distributed execution flow"
        ],
        [
          "작업 한 구간의 시작·끝과 맥락을 나타낸다",
          "Represent one operation's start, end and context"
        ],
        [
          "사건 로그를 같은 요청 맥락으로 묶는다",
          "Associate event logs with the same request context"
        ],
        [
          "연결 확보 전 대기 시간을 나타낸다",
          "Represent waiting before acquiring a connection"
        ]
      ],
      "explanation": [
        "하나의 분산 실행 흐름을 연결한다. 시각이 비슷하다는 사실만으로 같은 요청이라고 판단할 수 없다",
        "Connect one distributed execution flow. Similar timestamps alone do not establish the same request"
      ],
      "concept": "fullstack-trace-swallow/trace-identifier",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "스팬의 역할은?",
        "What is the role of a span?"
      ],
      "choices": [
        [
          "작업 한 구간의 시작·끝과 맥락을 나타낸다",
          "Represent one operation's start, end and context"
        ],
        [
          "네트워크와 화면 작업을 포함한 사용자 대기를 본다",
          "Observe user waiting including network and UI work"
        ],
        [
          "응답 분포의 특정 위치를 나타낸다",
          "Represent a position in the response-time distribution"
        ],
        [
          "한 작업의 여러 시도를 구분해 연결한다",
          "Link and distinguish multiple attempts of one operation"
        ]
      ],
      "explanation": [
        "작업 한 구간의 시작·끝과 맥락을 나타낸다. 중첩 또는 병렬 구간의 합은 사용자 대기 시간과 같지 않을 수 있다",
        "Represent one operation's start, end and context. Sums of nested or parallel intervals may differ from user waiting time"
      ],
      "concept": "fullstack-trace-swallow/span",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "클라이언트 시간의 역할은?",
        "What is the role of client-side timing?"
      ],
      "choices": [
        [
          "네트워크와 화면 작업을 포함한 사용자 대기를 본다",
          "Observe user waiting including network and UI work"
        ],
        [
          "사건 로그를 같은 요청 맥락으로 묶는다",
          "Associate event logs with the same request context"
        ],
        [
          "일부 실행의 상세 추적을 보존한다",
          "Retain detailed traces for a subset of executions"
        ],
        [
          "시스템 시각 차이로 순서 해석이 흔들리는 현상이다",
          "Differences in system clocks that distort time ordering"
        ]
      ],
      "explanation": [
        "네트워크와 화면 작업을 포함한 사용자 대기를 본다. 서버 응답 지연만으로 전체 사용자 대기를 설명할 수 없다",
        "Observe user waiting including network and UI work. Server response latency alone cannot explain all user waiting"
      ],
      "concept": "fullstack-trace-swallow/client-side-timing",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "로그 상관관계의 역할은?",
        "What is the role of log correlation?"
      ],
      "choices": [
        [
          "사건 로그를 같은 요청 맥락으로 묶는다",
          "Associate event logs with the same request context"
        ],
        [
          "응답 분포의 특정 위치를 나타낸다",
          "Represent a position in the response-time distribution"
        ],
        [
          "연결 확보 전 대기 시간을 나타낸다",
          "Represent waiting before acquiring a connection"
        ],
        [
          "추적에서 비밀과 불필요한 개인정보를 제한한다",
          "Limit secrets and unnecessary personal data in telemetry"
        ]
      ],
      "explanation": [
        "사건 로그를 같은 요청 맥락으로 묶는다. 상관 식별자는 비밀번호나 세션 토큰을 기록하는 이유가 되지 않는다",
        "Associate event logs with the same request context. Correlation does not justify logging passwords or session tokens"
      ],
      "concept": "fullstack-trace-swallow/log-correlation",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "백분위 지연의 역할은?",
        "What is the role of percentile latency?"
      ],
      "choices": [
        [
          "응답 분포의 특정 위치를 나타낸다",
          "Represent a position in the response-time distribution"
        ],
        [
          "일부 실행의 상세 추적을 보존한다",
          "Retain detailed traces for a subset of executions"
        ],
        [
          "한 작업의 여러 시도를 구분해 연결한다",
          "Link and distinguish multiple attempts of one operation"
        ],
        [
          "하나의 분산 실행 흐름을 연결한다",
          "Connect one distributed execution flow"
        ]
      ],
      "explanation": [
        "응답 분포의 특정 위치를 나타낸다. 백분위도 집계 대상과 기간이 같아야 비교가 의미 있다",
        "Represent a position in the response-time distribution. Percentiles require comparable populations and windows for meaningful comparison"
      ],
      "concept": "fullstack-trace-swallow/percentile-latency",
      "reference": "https://opentelemetry.io/docs/concepts/signals/metrics/"
    },
    {
      "prompt": [
        "추적 표본 추출의 역할은?",
        "What is the role of trace sampling?"
      ],
      "choices": [
        [
          "일부 실행의 상세 추적을 보존한다",
          "Retain detailed traces for a subset of executions"
        ],
        [
          "연결 확보 전 대기 시간을 나타낸다",
          "Represent waiting before acquiring a connection"
        ],
        [
          "시스템 시각 차이로 순서 해석이 흔들리는 현상이다",
          "Differences in system clocks that distort time ordering"
        ],
        [
          "작업 한 구간의 시작·끝과 맥락을 나타낸다",
          "Represent one operation's start, end and context"
        ]
      ],
      "explanation": [
        "일부 실행의 상세 추적을 보존한다. 표본이 전체 요청을 대표하는지 정책에 따라 달라질 수 있다",
        "Retain detailed traces for a subset of executions. Whether a sample represents all requests depends on the sampling policy"
      ],
      "concept": "fullstack-trace-swallow/trace-sampling",
      "reference": "https://opentelemetry.io/docs/concepts/sampling/"
    },
    {
      "prompt": [
        "연결 풀 대기의 역할은?",
        "What is the role of connection-pool waiting?"
      ],
      "choices": [
        [
          "연결 확보 전 대기 시간을 나타낸다",
          "Represent waiting before acquiring a connection"
        ],
        [
          "한 작업의 여러 시도를 구분해 연결한다",
          "Link and distinguish multiple attempts of one operation"
        ],
        [
          "추적에서 비밀과 불필요한 개인정보를 제한한다",
          "Limit secrets and unnecessary personal data in telemetry"
        ],
        [
          "네트워크와 화면 작업을 포함한 사용자 대기를 본다",
          "Observe user waiting including network and UI work"
        ]
      ],
      "explanation": [
        "연결 확보 전 대기 시간을 나타낸다. 큰 풀은 대기를 옮길 뿐 의존 서비스 용량을 늘리지는 않는다",
        "Represent waiting before acquiring a connection. A larger pool can move the queue without increasing dependency capacity"
      ],
      "concept": "fullstack-trace-swallow/connection-pool-waiting",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "재시도 추적의 역할은?",
        "What is the role of retry tracing?"
      ],
      "choices": [
        [
          "한 작업의 여러 시도를 구분해 연결한다",
          "Link and distinguish multiple attempts of one operation"
        ],
        [
          "시스템 시각 차이로 순서 해석이 흔들리는 현상이다",
          "Differences in system clocks that distort time ordering"
        ],
        [
          "하나의 분산 실행 흐름을 연결한다",
          "Connect one distributed execution flow"
        ],
        [
          "사건 로그를 같은 요청 맥락으로 묶는다",
          "Associate event logs with the same request context"
        ]
      ],
      "explanation": [
        "한 작업의 여러 시도를 구분해 연결한다. 한 시도의 지연과 전체 작업 지연은 다르다",
        "Link and distinguish multiple attempts of one operation. One attempt's duration differs from the entire operation's duration"
      ],
      "concept": "fullstack-trace-swallow/retry-tracing",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "시계 오차의 역할은?",
        "What is the role of clock skew?"
      ],
      "choices": [
        [
          "시스템 시각 차이로 순서 해석이 흔들리는 현상이다",
          "Differences in system clocks that distort time ordering"
        ],
        [
          "추적에서 비밀과 불필요한 개인정보를 제한한다",
          "Limit secrets and unnecessary personal data in telemetry"
        ],
        [
          "작업 한 구간의 시작·끝과 맥락을 나타낸다",
          "Represent one operation's start, end and context"
        ],
        [
          "응답 분포의 특정 위치를 나타낸다",
          "Represent a position in the response-time distribution"
        ]
      ],
      "explanation": [
        "시스템 시각 차이로 순서 해석이 흔들리는 현상이다. 벽시계 차이만으로 서비스 간 구간 시간을 단정하면 안 된다",
        "Differences in system clocks that distort time ordering. Wall-clock differences alone should not determine cross-service duration"
      ],
      "concept": "fullstack-trace-swallow/clock-skew",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "관측 정보 보호의 역할은?",
        "What is the role of telemetry data protection?"
      ],
      "choices": [
        [
          "추적에서 비밀과 불필요한 개인정보를 제한한다",
          "Limit secrets and unnecessary personal data in telemetry"
        ],
        [
          "하나의 분산 실행 흐름을 연결한다",
          "Connect one distributed execution flow"
        ],
        [
          "네트워크와 화면 작업을 포함한 사용자 대기를 본다",
          "Observe user waiting including network and UI work"
        ],
        [
          "일부 실행의 상세 추적을 보존한다",
          "Retain detailed traces for a subset of executions"
        ]
      ],
      "explanation": [
        "추적에서 비밀과 불필요한 개인정보를 제한한다. 관측성을 위해 업무 맥락은 남기되 인증 비밀을 복제할 필요는 없다",
        "Limit secrets and unnecessary personal data in telemetry. Useful operational context does not require duplicating authentication secrets"
      ],
      "concept": "fullstack-trace-swallow/telemetry-data-protection",
      "reference": "https://opentelemetry.io/docs/security/handling-sensitive-data/"
    }
  ]
} satisfies AuthoredLesson;
