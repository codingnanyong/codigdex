import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Prometheus 경계 조건과 실패 의미를 판단한다.",
    "Reason about Prometheus limits and failure semantics."
  ],
  "example": "histogram_quantile(0.95, sum by(le) (rate(latency_seconds_bucket[5m])))",
  "questions": [
    {
      "prompt": [
        "두 인스턴스의 요청 수가 다르다. 아래 summary p99 두 값만으로 전체 p99를 구할 수 없는 이유는?\n\nA: requests=100, p99=0.1s\nB: requests=10000, p99=1s",
        "Instances have unequal request counts. Why cannot the two summary p99 values below determine global p99?\n\nA: requests=100, p99=0.1s\nB: requests=10000, p99=1s"
      ],
      "choices": [
        [
          "분포 정보가 없고 분위수 자체는 합산할 수 없다",
          "Distribution information is missing and quantiles cannot be combined directly"
        ],
        [
          "평균 0.55초가 항상 전체 p99다",
          "Their mean 0.55s is always global p99"
        ],
        [
          "요청 수로 가중하면 항상 정확하다",
          "Weighting the quantiles always gives the exact value"
        ],
        [
          "큰 p99가 항상 전체 p99다",
          "The larger p99 is always the global p99"
        ]
      ],
      "explanation": [
        "요청 수를 알아도 각 분포의 어느 위치에 관측이 있는지 모릅니다. 합산 가능한 호환 histogram이 필요합니다.",
        "Counts do not reveal where observations lie within each distribution. Use compatible aggregatable histograms."
      ],
      "concept": "prometheus-l4-q1",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "classic histogram에서 아래 중 bucket 경계를 보존하는 집계는?\n\nmetric=http_duration_seconds_bucket; required grouping=job",
        "Which aggregation preserves bucket boundaries for a classic histogram?\n\nmetric=http_duration_seconds_bucket; required grouping=job"
      ],
      "choices": [
        [
          "sum by(job,le)(rate(http_duration_seconds_bucket[5m]))",
          "sum by(job,le)(rate(http_duration_seconds_bucket[5m]))"
        ],
        [
          "sum by(job)(rate(http_duration_seconds_bucket[5m]))",
          "sum by(job)(rate(http_duration_seconds_bucket[5m]))"
        ],
        [
          "avg(http_duration_seconds_bucket)",
          "avg(http_duration_seconds_bucket)"
        ],
        [
          "sum without(le)(http_duration_seconds_bucket)",
          "sum without(le)(http_duration_seconds_bucket)"
        ]
      ],
      "explanation": [
        "classic bucket의 le를 잃으면 분위수 계산에 필요한 경계가 사라집니다.",
        "Losing le removes the boundaries required for a classic-histogram quantile."
      ],
      "concept": "prometheus-l4-q2",
      "reference": "https://prometheus.io/docs/practices/histograms/"
    },
    {
      "prompt": [
        "카운터 표본은 아래 두 개뿐이다. 이 자료로 확정할 수 있는 것은?\n\nt=0s: 100\nt=60s: 160\nAssume no resets; individual event timestamps were not recorded.",
        "Only the two counter samples below exist. What can be concluded from these observations?\n\nt=0s: 100\nt=60s: 160\nAssume no resets; individual event timestamps were not recorded."
      ],
      "choices": [
        [
          "0초 직후와 60초 직전의 발생 분포는 알 수 없다",
          "The within-interval event distribution is unknown"
        ],
        [
          "60건 모두 t=30초에 발생",
          "All 60 occurred at t=30s"
        ],
        [
          "요청 간 간격이 정확히 1초",
          "Exactly one second separated each event"
        ],
        [
          "rate가 원래 이벤트 시각을 복원한다",
          "rate restores original event timestamps"
        ]
      ],
      "explanation": [
        "총 증가량과 개별 이벤트 시각은 다른 정보입니다. 표본 사이의 정확한 시각은 복원되지 않습니다.",
        "Total increase and individual event times are different information; exact times between samples are not recoverable."
      ],
      "concept": "prometheus-l4-q3",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
    },
    {
      "prompt": [
        "요청률은 있고 오류 시계열은 없다. 오류 계측기 고장도 가능한 조건에서 오류율을 0으로 표시하기 전 필요한 것은?\n\nrequests=100/s; errors=absent; exporter heartbeat=unknown",
        "Request rate exists but the error series is absent. Instrumentation failure is possible. What is needed before displaying zero error rate?\n\nrequests=100/s; errors=absent; exporter heartbeat=unknown"
      ],
      "choices": [
        [
          "계측·수집 상태와 누락의 의미를 확인하고 미확인 상태를 구분",
          "Verify instrumentation/collection and distinguish unknown from confirmed zero"
        ],
        [
          "누락을 무조건 0으로 치환",
          "Unconditionally replace absence with zero"
        ],
        [
          "분모를 0으로 변경",
          "Set the denominator to zero"
        ],
        [
          "데이터가 올 때까지 알림도 모두 삭제",
          "Delete all alerts until data returns"
        ]
      ],
      "explanation": [
        "누락은 실제 0일 수도 관측 실패일 수도 있습니다. 의미가 확인되기 전 정상으로 단정하면 안 됩니다.",
        "Absence can mean zero or observation failure. Do not claim health before establishing its meaning."
      ],
      "concept": "prometheus-l4-q4",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "remote write 큐가 재전송 중이다. 네트워크 장애가 보관 한도보다 오래 지속될 때 검증해야 할 한계는?\n\noutage=6h; recoverable buffered history=2h; no other copy",
        "Remote write is retrying queued samples. Which limit matters if the outage exceeds retention?\n\noutage=6h; recoverable buffered history=2h; no other copy"
      ],
      "choices": [
        [
          "최대 4시간의 관측 손실 가능성을 평가",
          "Evaluate loss of up to four hours of observations"
        ],
        [
          "재시도가 있으니 6시간 모두 보장",
          "Retries guarantee all six hours"
        ],
        [
          "큐 길이만 0이면 과거도 복원",
          "A zero queue restores all history"
        ],
        [
          "HTTP 연결만 복구하면 누락 없음",
          "Restoring HTTP prevents historical gaps"
        ]
      ],
      "explanation": [
        "재시도는 버퍼 한도를 늘리지 않습니다. 보관 밖으로 밀린 데이터를 별도로 복구할 수 있는지 확인해야 합니다.",
        "Retries do not extend retention. Determine whether data beyond the recoverable buffer has another recovery source."
      ],
      "concept": "prometheus-l4-q5",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "새 label이 사용자별 숫자 ID다. 서비스·상태 두 label에 추가하면 최대 시계열 조합은?\n\nusers=100000; services=20; statuses=5; all combinations are possible",
        "A proposed numeric user-ID label is added to service and status labels. What is the maximum series combination count?\n\nusers=100000; services=20; statuses=5; all combinations are possible"
      ],
      "choices": [
        [
          "10000000",
          "10000000"
        ],
        [
          "125",
          "125"
        ],
        [
          "100000",
          "100000"
        ],
        [
          "25",
          "25"
        ]
      ],
      "explanation": [
        "숫자형인지가 아니라 고유 값의 조합 수가 중요합니다. 100000×20×5입니다.",
        "Cardinality depends on distinct combinations, not numeric type: 100000×20×5."
      ],
      "concept": "prometheus-l4-q6",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "Alertmanager에서 알림을 silence했다. 장애 분석 때 계속 확보 가능한 자료는?\n\nScraping and rule evaluation remain enabled; only matching notifications are silenced.",
        "An Alertmanager notification is silenced. Which evidence can still be collected for diagnosis?\n\nScraping and rule evaluation remain enabled; only matching notifications are silenced."
      ],
      "choices": [
        [
          "수집 표본과 규칙 평가 결과",
          "Scraped samples and rule evaluation results"
        ],
        [
          "silence가 삭제한 과거 데이터",
          "History deleted by the silence"
        ],
        [
          "중지된 모든 scrape의 원시 이벤트",
          "Raw events from every stopped scrape"
        ],
        [
          "silence가 만든 복구 트랜잭션",
          "Recovery transactions created by the silence"
        ]
      ],
      "explanation": [
        "알림 억제와 수집·평가는 별개이므로 알림이 없다는 사실만으로 상태를 추정하면 안 됩니다.",
        "Notification suppression is separate from collection and evaluation; missing notifications do not establish health."
      ],
      "concept": "prometheus-l4-q7",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "for=3m인 규칙이 아래처럼 평가됐다. 4분에 해제된 뒤 8분에 다시 firing될 수 있는 이유는?\n\nminute: 0 1 2 3 4 5 6 7 8\ntrue?:  T T T T F T T T T\nIgnore any earlier firing state; consider the pending timer restarted after minute 4.",
        "A for=3m rule is evaluated as below. Why can it fire again at minute 8 after clearing at minute 4?\n\nminute: 0 1 2 3 4 5 6 7 8\ntrue?:  T T T T F T T T T\nIgnore any earlier firing state; consider the pending timer restarted after minute 4."
      ],
      "choices": [
        [
          "5분부터 연속 참이 3분 유지됐기 때문",
          "The condition stayed true for three minutes from minute 5"
        ],
        [
          "참인 평가 수를 전체 기간 합산하기 때문",
          "True evaluations are summed across the whole period"
        ],
        [
          "4분의 거짓도 참으로 취급하기 때문",
          "The false evaluation at minute 4 counts as true"
        ],
        [
          "for가 표본 수만 세기 때문",
          "for only counts samples"
        ]
      ],
      "explanation": [
        "연속 유지 시간은 거짓 평가 뒤 다시 시작합니다. 불연속인 참 구간들을 합산하면 안 됩니다.",
        "The continuous pending interval restarts after false; separated true intervals must not be accumulated."
      ],
      "concept": "prometheus-l4-q8",
      "reference": "https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/"
    },
    {
      "prompt": [
        "정산팀이 scrape 간격 30초인 counter만으로 결제 1건의 성공을 증명하려 한다. 추가로 필요한 것은?\n\nA process reset and a missing scrape are possible; payment ID is not a metric label.",
        "Settlement wants to prove one payment succeeded using only a counter scraped every 30 seconds. What additional evidence is required?\n\nA process reset and a missing scrape are possible; payment ID is not a metric label."
      ],
      "choices": [
        [
          "결제 ID에 연결된 영속 결과 기록",
          "A durable result tied to the payment ID"
        ],
        [
          "평균 counter 값",
          "The average counter value"
        ],
        [
          "scrape 간격을 보고 성공 추정",
          "Infer success from the scrape interval"
        ],
        [
          "대시보드 색만 확인",
          "Only check dashboard color"
        ]
      ],
      "explanation": [
        "표본 집계는 개별 결제의 결과와 동일하지 않습니다. 정산은 영속 업무 기록으로 대사해야 합니다.",
        "Sampled aggregates are not per-payment outcomes. Reconcile settlement against durable business records."
      ],
      "concept": "prometheus-l4-q9",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "아래 label 변경 뒤 이전·이후 값을 무조건 같은 counter로 이어 붙이면 위험한 이유는?\n\nbefore: requests_total{region=\"east\"}=900\nafter: requests_total{region=\"west\"}=20",
        "Why is it unsafe to concatenate the before/after values below as one counter without checking identity?\n\nbefore: requests_total{region=\"east\"}=900\nafter: requests_total{region=\"west\"}=20"
      ],
      "choices": [
        [
          "label 집합 변경은 다른 시계열을 식별하므로",
          "Changing the label set identifies a different series"
        ],
        [
          "값이 작아져서 모든 요청이 취소됐으므로",
          "A smaller value cancels all requests"
        ],
        [
          "counter는 label을 무시하므로",
          "Counters ignore labels"
        ],
        [
          "metric 이름이 같으면 반드시 동일 인스턴스이므로",
          "Equal metric names always mean one instance"
        ]
      ],
      "explanation": [
        "이름뿐 아니라 label 집합을 함께 식별자로 봐야 합니다. 이동·재시작·리셋의 의미를 따로 확인합니다.",
        "Series identity includes the label set. Investigate relocation, restart, and reset semantics separately."
      ],
      "concept": "prometheus-l4-q10",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    }
  ]
} satisfies AuthoredLesson;
