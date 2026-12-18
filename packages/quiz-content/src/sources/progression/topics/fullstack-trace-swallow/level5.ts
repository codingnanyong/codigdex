import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "화면부터 서버까지 추적: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Tracing from screen to server: Combine constraints into an action and verification plan."
  ],
  "example": "trace_id=t1\nbrowser → API span → database span\ncompare one request; redact tokens and personal data",
  "questions": [
    {
      "prompt": [
        "여러 서비스와 비동기 큐를 연결해야 한다. 계획은?",
        "Several services and an asynchronous queue must be correlated. Which plan fits?"
      ],
      "choices": [
        [
          "경계마다 맥락 전달 규칙을 두고 샘플 요청의 전체 연결과 누락 구간을 검증한다",
          "Define propagation at each boundary and verify complete links and missing segments for sample requests"
        ],
        [
          "임계 경로와 자체 시간을 나눠 계산하고 알려진 타이밍 시험으로 중복 합산을 검증한다",
          "Separate critical-path and self time, then verify double-counting behavior with known timings"
        ],
        [
          "안전한 상관 식별자와 구조화 로그를 사용하고 병렬 요청 분리·마스킹을 시험한다",
          "Use safe correlation IDs and structured logs and test concurrent separation and redaction"
        ],
        [
          "연결 보유 시간과 DB 여유를 조사하고 제한적 조정 후 대기·포화를 함께 검증한다",
          "Investigate hold time and database headroom, make bounded changes and verify both waits and saturation"
        ]
      ],
      "explanation": [
        "경계마다 맥락 전달 규칙을 두고 샘플 요청의 전체 연결과 누락 구간을 검증한다. 시각이 비슷하다는 사실만으로 같은 요청이라고 판단할 수 없다",
        "Define propagation at each boundary and verify complete links and missing segments for sample requests. Similar timestamps alone do not establish the same request"
      ],
      "concept": "fullstack-trace-swallow/trace-identifier",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "중첩 호출이 많고 병목 예산을 배분해야 한다. 계획은?",
        "Many calls are nested and a latency budget must be allocated. Which plan fits?"
      ],
      "choices": [
        [
          "임계 경로와 자체 시간을 나눠 계산하고 알려진 타이밍 시험으로 중복 합산을 검증한다",
          "Separate critical-path and self time, then verify double-counting behavior with known timings"
        ],
        [
          "기기별 사용자 추적을 수집하고 렌더 작업 개선을 대표 기기에서 검증한다",
          "Collect device-segment user traces and verify rendering improvements on representative devices"
        ],
        [
          "구간별 p95·p99와 느린 추적을 연결하고 해당 고객 집단의 개선을 확인한다",
          "Correlate segment p95 and p99 with slow traces and verify improvement for the affected cohort"
        ],
        [
          "시도별 추적과 총 예산을 연결하고 백오프 포함 최악 경로가 한도 안인지 시험한다",
          "Link attempt traces to the total budget and test the worst path including backoff against the limit"
        ]
      ],
      "explanation": [
        "임계 경로와 자체 시간을 나눠 계산하고 알려진 타이밍 시험으로 중복 합산을 검증한다. 중첩 또는 병렬 구간의 합은 사용자 대기 시간과 같지 않을 수 있다",
        "Separate critical-path and self time, then verify double-counting behavior with known timings. Sums of nested or parallel intervals may differ from user waiting time"
      ],
      "concept": "fullstack-trace-swallow/span",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "저사양 기기만 느리고 서버 지표는 정상이다. 계획은?",
        "Only low-end devices are slow while server metrics look healthy. Which plan fits?"
      ],
      "choices": [
        [
          "기기별 사용자 추적을 수집하고 렌더 작업 개선을 대표 기기에서 검증한다",
          "Collect device-segment user traces and verify rendering improvements on representative devices"
        ],
        [
          "안전한 상관 식별자와 구조화 로그를 사용하고 병렬 요청 분리·마스킹을 시험한다",
          "Use safe correlation IDs and structured logs and test concurrent separation and redaction"
        ],
        [
          "오류·지연 보존 정책과 집계 지표를 조합하고 주입 오류의 관측 가능성을 시험한다",
          "Combine error and latency retention with aggregate metrics and test visibility of injected failures"
        ],
        [
          "오차를 기록하고 구간 지속 시간·부모 연결로 조사한 뒤 동기화와 측정을 검증한다",
          "Record skew, investigate using durations and parent links, then verify synchronization and measurement"
        ]
      ],
      "explanation": [
        "기기별 사용자 추적을 수집하고 렌더 작업 개선을 대표 기기에서 검증한다. 서버 응답 지연만으로 전체 사용자 대기를 설명할 수 없다",
        "Collect device-segment user traces and verify rendering improvements on representative devices. Server response latency alone cannot explain all user waiting"
      ],
      "concept": "fullstack-trace-swallow/client-side-timing",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "개인정보 없이 주문 문제를 조사해야 한다. 계획은?",
        "An order issue must be investigated without personal data. Which plan fits?"
      ],
      "choices": [
        [
          "안전한 상관 식별자와 구조화 로그를 사용하고 병렬 요청 분리·마스킹을 시험한다",
          "Use safe correlation IDs and structured logs and test concurrent separation and redaction"
        ],
        [
          "구간별 p95·p99와 느린 추적을 연결하고 해당 고객 집단의 개선을 확인한다",
          "Correlate segment p95 and p99 with slow traces and verify improvement for the affected cohort"
        ],
        [
          "연결 보유 시간과 DB 여유를 조사하고 제한적 조정 후 대기·포화를 함께 검증한다",
          "Investigate hold time and database headroom, make bounded changes and verify both waits and saturation"
        ],
        [
          "허용 속성과 안전한 식별자를 정하고 모든 수집 경로에서 합성 비밀 누출을 시험한다",
          "Define allowed attributes and safe identifiers and test synthetic-secret leakage across collection paths"
        ]
      ],
      "explanation": [
        "안전한 상관 식별자와 구조화 로그를 사용하고 병렬 요청 분리·마스킹을 시험한다. 상관 식별자는 비밀번호나 세션 토큰을 기록하는 이유가 되지 않는다",
        "Use safe correlation IDs and structured logs and test concurrent separation and redaction. Correlation does not justify logging passwords or session tokens"
      ],
      "concept": "fullstack-trace-swallow/log-correlation",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "전체 평균은 정상이나 일부 고객이 느리다고 한다. 계획은?",
        "The overall mean is healthy but some customers report slowness. Which plan fits?"
      ],
      "choices": [
        [
          "구간별 p95·p99와 느린 추적을 연결하고 해당 고객 집단의 개선을 확인한다",
          "Correlate segment p95 and p99 with slow traces and verify improvement for the affected cohort"
        ],
        [
          "오류·지연 보존 정책과 집계 지표를 조합하고 주입 오류의 관측 가능성을 시험한다",
          "Combine error and latency retention with aggregate metrics and test visibility of injected failures"
        ],
        [
          "시도별 추적과 총 예산을 연결하고 백오프 포함 최악 경로가 한도 안인지 시험한다",
          "Link attempt traces to the total budget and test the worst path including backoff against the limit"
        ],
        [
          "경계마다 맥락 전달 규칙을 두고 샘플 요청의 전체 연결과 누락 구간을 검증한다",
          "Define propagation at each boundary and verify complete links and missing segments for sample requests"
        ]
      ],
      "explanation": [
        "구간별 p95·p99와 느린 추적을 연결하고 해당 고객 집단의 개선을 확인한다. 백분위도 집계 대상과 기간이 같아야 비교가 의미 있다",
        "Correlate segment p95 and p99 with slow traces and verify improvement for the affected cohort. Percentiles require comparable populations and windows for meaningful comparison"
      ],
      "concept": "fullstack-trace-swallow/percentile-latency",
      "reference": "https://opentelemetry.io/docs/concepts/signals/metrics/"
    },
    {
      "prompt": [
        "비용 제한 속에서 드문 장애를 조사해야 한다. 계획은?",
        "Rare failures must be investigated under a cost limit. Which plan fits?"
      ],
      "choices": [
        [
          "오류·지연 보존 정책과 집계 지표를 조합하고 주입 오류의 관측 가능성을 시험한다",
          "Combine error and latency retention with aggregate metrics and test visibility of injected failures"
        ],
        [
          "연결 보유 시간과 DB 여유를 조사하고 제한적 조정 후 대기·포화를 함께 검증한다",
          "Investigate hold time and database headroom, make bounded changes and verify both waits and saturation"
        ],
        [
          "오차를 기록하고 구간 지속 시간·부모 연결로 조사한 뒤 동기화와 측정을 검증한다",
          "Record skew, investigate using durations and parent links, then verify synchronization and measurement"
        ],
        [
          "임계 경로와 자체 시간을 나눠 계산하고 알려진 타이밍 시험으로 중복 합산을 검증한다",
          "Separate critical-path and self time, then verify double-counting behavior with known timings"
        ]
      ],
      "explanation": [
        "오류·지연 보존 정책과 집계 지표를 조합하고 주입 오류의 관측 가능성을 시험한다. 표본이 전체 요청을 대표하는지 정책에 따라 달라질 수 있다",
        "Combine error and latency retention with aggregate metrics and test visibility of injected failures. Whether a sample represents all requests depends on the sampling policy"
      ],
      "concept": "fullstack-trace-swallow/trace-sampling",
      "reference": "https://opentelemetry.io/docs/concepts/sampling/"
    },
    {
      "prompt": [
        "풀을 키우면 DB 용량을 넘을 수 있다. 계획은?",
        "Increasing the pool could exceed database capacity. Which plan fits?"
      ],
      "choices": [
        [
          "연결 보유 시간과 DB 여유를 조사하고 제한적 조정 후 대기·포화를 함께 검증한다",
          "Investigate hold time and database headroom, make bounded changes and verify both waits and saturation"
        ],
        [
          "시도별 추적과 총 예산을 연결하고 백오프 포함 최악 경로가 한도 안인지 시험한다",
          "Link attempt traces to the total budget and test the worst path including backoff against the limit"
        ],
        [
          "허용 속성과 안전한 식별자를 정하고 모든 수집 경로에서 합성 비밀 누출을 시험한다",
          "Define allowed attributes and safe identifiers and test synthetic-secret leakage across collection paths"
        ],
        [
          "기기별 사용자 추적을 수집하고 렌더 작업 개선을 대표 기기에서 검증한다",
          "Collect device-segment user traces and verify rendering improvements on representative devices"
        ]
      ],
      "explanation": [
        "연결 보유 시간과 DB 여유를 조사하고 제한적 조정 후 대기·포화를 함께 검증한다. 큰 풀은 대기를 옮길 뿐 의존 서비스 용량을 늘리지는 않는다",
        "Investigate hold time and database headroom, make bounded changes and verify both waits and saturation. A larger pool can move the queue without increasing dependency capacity"
      ],
      "concept": "fullstack-trace-swallow/connection-pool-waiting",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "일시 오류와 사용자 시간 예산 1초가 있다. 계획은?",
        "Transient errors coexist with a one-second user deadline. Which plan fits?"
      ],
      "choices": [
        [
          "시도별 추적과 총 예산을 연결하고 백오프 포함 최악 경로가 한도 안인지 시험한다",
          "Link attempt traces to the total budget and test the worst path including backoff against the limit"
        ],
        [
          "오차를 기록하고 구간 지속 시간·부모 연결로 조사한 뒤 동기화와 측정을 검증한다",
          "Record skew, investigate using durations and parent links, then verify synchronization and measurement"
        ],
        [
          "경계마다 맥락 전달 규칙을 두고 샘플 요청의 전체 연결과 누락 구간을 검증한다",
          "Define propagation at each boundary and verify complete links and missing segments for sample requests"
        ],
        [
          "안전한 상관 식별자와 구조화 로그를 사용하고 병렬 요청 분리·마스킹을 시험한다",
          "Use safe correlation IDs and structured logs and test concurrent separation and redaction"
        ]
      ],
      "explanation": [
        "시도별 추적과 총 예산을 연결하고 백오프 포함 최악 경로가 한도 안인지 시험한다. 한 시도의 지연과 전체 작업 지연은 다르다",
        "Link attempt traces to the total budget and test the worst path including backoff against the limit. One attempt's duration differs from the entire operation's duration"
      ],
      "concept": "fullstack-trace-swallow/retry-tracing",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "여러 리전 시계 오차와 느린 요청이 있다. 계획은?",
        "Multi-region clock skew coexists with slow requests. Which plan fits?"
      ],
      "choices": [
        [
          "오차를 기록하고 구간 지속 시간·부모 연결로 조사한 뒤 동기화와 측정을 검증한다",
          "Record skew, investigate using durations and parent links, then verify synchronization and measurement"
        ],
        [
          "허용 속성과 안전한 식별자를 정하고 모든 수집 경로에서 합성 비밀 누출을 시험한다",
          "Define allowed attributes and safe identifiers and test synthetic-secret leakage across collection paths"
        ],
        [
          "임계 경로와 자체 시간을 나눠 계산하고 알려진 타이밍 시험으로 중복 합산을 검증한다",
          "Separate critical-path and self time, then verify double-counting behavior with known timings"
        ],
        [
          "구간별 p95·p99와 느린 추적을 연결하고 해당 고객 집단의 개선을 확인한다",
          "Correlate segment p95 and p99 with slow traces and verify improvement for the affected cohort"
        ]
      ],
      "explanation": [
        "오차를 기록하고 구간 지속 시간·부모 연결로 조사한 뒤 동기화와 측정을 검증한다. 벽시계 차이만으로 서비스 간 구간 시간을 단정하면 안 된다",
        "Record skew, investigate using durations and parent links, then verify synchronization and measurement. Wall-clock differences alone should not determine cross-service duration"
      ],
      "concept": "fullstack-trace-swallow/clock-skew",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "장애 조사에 맥락은 필요하고 토큰 수집은 금지다. 계획은?",
        "Investigation needs context but token collection is prohibited. Which plan fits?"
      ],
      "choices": [
        [
          "허용 속성과 안전한 식별자를 정하고 모든 수집 경로에서 합성 비밀 누출을 시험한다",
          "Define allowed attributes and safe identifiers and test synthetic-secret leakage across collection paths"
        ],
        [
          "경계마다 맥락 전달 규칙을 두고 샘플 요청의 전체 연결과 누락 구간을 검증한다",
          "Define propagation at each boundary and verify complete links and missing segments for sample requests"
        ],
        [
          "기기별 사용자 추적을 수집하고 렌더 작업 개선을 대표 기기에서 검증한다",
          "Collect device-segment user traces and verify rendering improvements on representative devices"
        ],
        [
          "오류·지연 보존 정책과 집계 지표를 조합하고 주입 오류의 관측 가능성을 시험한다",
          "Combine error and latency retention with aggregate metrics and test visibility of injected failures"
        ]
      ],
      "explanation": [
        "허용 속성과 안전한 식별자를 정하고 모든 수집 경로에서 합성 비밀 누출을 시험한다. 관측성을 위해 업무 맥락은 남기되 인증 비밀을 복제할 필요는 없다",
        "Define allowed attributes and safe identifiers and test synthetic-secret leakage across collection paths. Useful operational context does not require duplicating authentication secrets"
      ],
      "concept": "fullstack-trace-swallow/telemetry-data-protection",
      "reference": "https://opentelemetry.io/docs/security/handling-sensitive-data/"
    }
  ]
} satisfies AuthoredLesson;
