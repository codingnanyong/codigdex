import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Prometheus 제약을 통합해 계획하고 검증한다.",
    "Plan and verify Prometheus under combined constraints."
  ],
  "example": "instrument -> scrape -> rule -> notification",
  "questions": [
    {
      "prompt": [
        "에러율 SLO와 관측기 장애를 함께 감시해야 한다. 주어진 상황에서 적절한 판정은?\n\nWindow W: requests series present, error series absent, up=0; no fallback source",
        "Both the error-rate SLO and observation failure must be monitored. Which assessment fits the evidence?\n\nWindow W: requests series present, error series absent, up=0; no fallback source"
      ],
      "choices": [
        [
          "SLO 관측 불가를 표시하고 수집 장애를 별도 경보",
          "Mark SLO observation unavailable and separately alert collection failure"
        ],
        [
          "에러율 0%로 성공 처리",
          "Record 0% errors and pass"
        ],
        [
          "요청 수를 오류 수로 대입",
          "Use request count as error count"
        ],
        [
          "누락 구간을 이전 성공률로 영구 채움",
          "Permanently fill the gap with the previous success rate"
        ]
      ],
      "explanation": [
        "서비스 성능과 관측 가능성을 분리해야 누락을 정상으로 숨기지 않습니다.",
        "Separate service performance from observability so missing observations cannot masquerade as health."
      ],
      "concept": "prometheus-l5-q1",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "두 인스턴스의 전체 p95를 구하면서 서비스별 비교도 유지해야 한다. 계획은?\n\nBoth expose classic histograms with identical buckets; service label must be retained.",
        "Global p95 is needed across instances while preserving per-service comparisons. Which plan fits?\n\nBoth expose classic histograms with identical buckets; service label must be retained."
      ],
      "choices": [
        [
          "service·le를 보존한 bucket rate 합산 후 분위수 계산 및 표본 검증",
          "Aggregate bucket rates retaining service/le, compute the quantile, and verify samples"
        ],
        [
          "인스턴스 p95의 단순 평균",
          "Average instance p95 values"
        ],
        [
          "le와 service를 먼저 모두 제거",
          "Drop both le and service first"
        ],
        [
          "가장 느린 인스턴스 값만 전체값으로 사용",
          "Use only the slowest instance as the global value"
        ]
      ],
      "explanation": [
        "호환 bucket은 합칠 수 있지만 분위수 자체는 합칠 수 없습니다. 필요한 집계 축과 경계를 유지해야 합니다.",
        "Compatible buckets can be aggregated; quantiles themselves cannot. Preserve required grouping and bucket boundaries."
      ],
      "concept": "prometheus-l5-q2",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
    },
    {
      "prompt": [
        "고객별 상세 분석은 필요하지만 metric은 5만 시계열 이하로 제한된다. 어떤 계측 계획이 맞는가?\n\n100000 customers; 10 routes; 5 statuses; business needs both SLOs and individual investigations.",
        "Per-customer analysis is needed but metrics are limited to 50,000 series. Which instrumentation plan fits?\n\n100000 customers; 10 routes; 5 statuses; business needs both SLOs and individual investigations."
      ],
      "choices": [
        [
          "SLO는 제한된 route/status 집계로, 상세 고객 조사는 권한 있는 이벤트 저장소로 분리",
          "Use bounded route/status metrics for SLOs and an authorized event store for detailed investigations"
        ],
        [
          "고객 ID를 모든 metric label에 추가",
          "Add customer IDs to every metric"
        ],
        [
          "metric에서 상태 label만 이름 변경",
          "Only rename the status label"
        ],
        [
          "고객 분석을 위해 모든 수집 중단",
          "Stop all collection for customer analysis"
        ]
      ],
      "explanation": [
        "집계 신호와 상세 이벤트의 목적을 나누면 폭발적인 시계열 조합 없이 두 요구를 충족합니다.",
        "Separating aggregate signals from detailed events serves both needs without explosive cardinality."
      ],
      "concept": "prometheus-l5-q3",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "알림 소음을 줄이면서 10분 이상 장애는 놓치면 안 된다. 어떤 변경을 검증해야 하는가?\n\nFalse spikes last <30s; real outages last >=10m; current for=0.",
        "Noise must shrink without missing outages lasting over ten minutes. Which change should be verified?\n\nFalse spikes last <30s; real outages last >=10m; current for=0."
      ],
      "choices": [
        [
          "관측 창·for 후보를 정하고 짧은 spike와 10분 장애 fixture에서 탐지 지연·미탐을 비교",
          "Compare detection delay/misses for window/for candidates using short-spike and ten-minute-outage fixtures"
        ],
        [
          "for를 30분으로 늘리고 정상 사례만 확인",
          "Set for to 30 minutes and test only healthy cases"
        ],
        [
          "알림을 모두 silence",
          "Silence every alert"
        ],
        [
          "threshold를 무한대로 변경",
          "Set the threshold to infinity"
        ]
      ],
      "explanation": [
        "소음 감소와 탐지 지연은 같이 평가해야 합니다. 실패 사례를 포함한 재현 자료로 요구를 확인합니다.",
        "Evaluate noise reduction and detection delay together against reproducible healthy and failing cases."
      ],
      "concept": "prometheus-l5-q4",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "새 결제 metric을 출시하려 한다. 이중 집계와 재시작 리셋을 놓치지 않는 인수 시험은?\n\nExpected type=counter; unit=payments; failed/retried payments have distinct business outcomes.",
        "A new payment metric is being released. Which acceptance test catches double counting and restart resets?\n\nExpected type=counter; unit=payments; failed/retried payments have distinct business outcomes."
      ],
      "choices": [
        [
          "고정 결제 시나리오·재시도·프로세스 재시작을 재현하고 영속 결과와 집계·label 비용을 대조",
          "Replay fixed payments, retries, and process restarts; reconcile durable outcomes, aggregates, and label cost"
        ],
        [
          "metric 존재 여부만 확인",
          "Check only metric existence"
        ],
        [
          "색상과 이름만 검토",
          "Review only color and name"
        ],
        [
          "최대값만 저장",
          "Store only the maximum"
        ]
      ],
      "explanation": [
        "실제 업무 결과와 metric 증가 의미를 대조하고 리셋·중복·비용을 함께 검증해야 합니다.",
        "Reconcile metric increments with business outcomes and jointly verify resets, duplicates, and cost."
      ],
      "concept": "prometheus-l5-q5",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "기존 SLO recording rule을 새 필터로 바꾼다. 추세 해석과 복구를 유지하는 방법은?\n\nOld rule includes bots; new rule excludes them; consumers still use the old series.",
        "An SLO recording rule gets a new filter. How should trend interpretation and recovery be preserved?\n\nOld rule includes bots; new rule excludes them; consumers still use the old series."
      ],
      "choices": [
        [
          "새 이름·정의 버전으로 병행 계산하고 같은 구간의 차이를 검증 후 소비자를 전환",
          "Compute a separately named/versioned rule in parallel, verify same-window differences, then migrate consumers"
        ],
        [
          "기존 이름으로 즉시 덮고 과거값과 직접 비교",
          "Overwrite the old name and directly compare history"
        ],
        [
          "필터가 바뀌었어도 의미가 같다고 표기",
          "Claim unchanged meaning despite the filter change"
        ],
        [
          "규칙 파일만 백업하고 결과 검증 생략",
          "Back up only the rule file and omit output checks"
        ]
      ],
      "explanation": [
        "분모 의미가 바뀌는 변경은 동일 지표처럼 이어 붙이면 안 됩니다. 병행 계산이 차이와 전환을 검증하게 합니다.",
        "A changed denominator must not be presented as one unchanged metric. Parallel computation supports comparison and migration checks."
      ],
      "concept": "prometheus-l5-q6",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "remote write backlog가 24000이고 매초 600개 유입, 초당 1000개 전송이 가능하다. 120초 보관 여유 안에 해소 가능한가?\n\nAssume constant rates and no further failures.",
        "Remote-write backlog is 24,000 with 600 samples/s arriving and 1,000/s transmission. Can it drain within a 120-second retention margin?\n\nAssume constant rates and no further failures."
      ],
      "choices": [
        [
          "60초, 가능",
          "60 seconds, yes"
        ],
        [
          "24초, 가능",
          "24 seconds, yes"
        ],
        [
          "240초, 불가",
          "240 seconds, no"
        ],
        [
          "유입이 있으므로 절대 불가",
          "Impossible with any incoming data"
        ]
      ],
      "explanation": [
        "순감소는 초당 400개이므로 24000/400=60초입니다. 전송률만으로 계산하면 유입을 빠뜨립니다.",
        "Net drain is 400/s, so 24,000/400=60 seconds. Using transmission alone ignores incoming samples."
      ],
      "concept": "prometheus-l5-q7",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "1000개 target을 추가한다. target당 2000개 시계열이며 scrape를 15초마다 한다. 수집 용량 검증의 출발점은?\n\nIgnore label churn for the initial estimate; storage and query headroom must also be checked.",
        "A thousand targets add 2,000 series each, scraped every 15 seconds. What is the capacity-planning starting point?\n\nIgnore label churn for the initial estimate; storage and query headroom must also be checked."
      ],
      "choices": [
        [
          "200만 시계열과 초당 약 13.3만 표본을 기준으로 부하·저장·질의를 시험",
          "Load-test about two million series and 133,000 samples/s plus storage/query headroom"
        ],
        [
          "1000개 표본만 저장한다고 가정",
          "Assume only 1,000 samples are stored"
        ],
        [
          "2000개 시계열로 전체 고정",
          "Assume only 2,000 total series"
        ],
        [
          "scrape 간격만 보고 저장 검증 생략",
          "Use only the interval and omit storage checks"
        ]
      ],
      "explanation": [
        "target 수와 target별 시계열을 곱하고 수집 주기로 나눠야 합니다. 초기 추정 뒤 실제 churn과 부하도 확인합니다.",
        "Multiply targets by series per target and divide by interval, then validate actual churn and load."
      ],
      "concept": "prometheus-l5-q8",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "관측이 20분 끊긴 뒤 up=1로 돌아왔다. 장애 보고와 알림 복구를 완료하려면?\n\nThe missing interval cannot be reconstructed from another source.",
        "Collection returns to up=1 after a twenty-minute gap. What completes the incident record and alert recovery check?\n\nThe missing interval cannot be reconstructed from another source."
      ],
      "choices": [
        [
          "공백을 명시하고 새 표본·규칙 평가·통지 경로를 시험하며 미관측 구간은 미확정으로 보존",
          "Mark the gap, test new samples/rules/notifications, and preserve the unobserved interval as unknown"
        ],
        [
          "up=1이면 공백도 성공으로 채움",
          "Fill the gap as success once up=1"
        ],
        [
          "과거 counter를 임의 생성",
          "Invent historical counter values"
        ],
        [
          "모든 이전 경보 삭제",
          "Delete all earlier alerts"
        ]
      ],
      "explanation": [
        "관측 재개는 과거 공백의 복원이 아닙니다. 현재 경로와 알 수 없는 기간을 구분해 기록해야 합니다.",
        "Resumed observation does not reconstruct the gap. Verify current paths and separately record unknown history."
      ],
      "concept": "prometheus-l5-q9",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "팀 A와 B의 SLO가 99.9%지만 한쪽은 봇을 포함하고 한쪽은 제외한다. 감사 가능한 비교를 위해 먼저 고정할 것은?\n\nBoth use the same wall-clock window; eligibility and missing-data rules differ.",
        "Teams A and B both report 99.9% SLOs, but only A includes bots. What must be fixed for an auditable comparison?\n\nBoth use the same wall-clock window; eligibility and missing-data rules differ."
      ],
      "choices": [
        [
          "분자·분모·대상·누락 정책과 규칙 버전을 맞추고 같은 입력을 재계산",
          "Align numerator, denominator, eligibility, missing policy, and rule version; recompute common input"
        ],
        [
          "대시보드 색상",
          "Dashboard colors"
        ],
        [
          "숫자가 같으니 바로 합산",
          "Combine immediately because the numbers match"
        ],
        [
          "더 높은 값만 채택",
          "Adopt only the higher value"
        ]
      ],
      "explanation": [
        "같은 숫자는 같은 의미를 보장하지 않습니다. 정의와 재현 가능한 계산 근거가 먼저입니다.",
        "Equal numbers do not establish equal meaning. Fix definitions and reproducible computation first."
      ],
      "concept": "prometheus-l5-q10",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    }
  ]
} satisfies AuthoredLesson;
