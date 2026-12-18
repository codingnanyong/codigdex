import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "사용자 영향·정책·비용·검증을 함께 따져 실행 가능한 SLO 운영 계획을 고른다",
    "Weigh user impact, policy, cost and verification to choose an actionable SLO operating plan."
  ],
  "example": "slo: availability 99.9% / 28d rolling\nalerts:\n  page:   burn>14.4 (1h & 5m), burn>6 (6h & 30m)\n  ticket: burn>1 (3d & 6h)\npolicy: freeze features when remaining_budget <= 0",
  "questions": [
    {
      "prompt": [
        "신규 예약 서비스의 지난 6주 실적은 99.95%이고, 사용자 불만은 2초 넘게 기다릴 때 시작된다. PM은 99.99%를 원한다. 가장 실행 가능한 계획은?",
        "A new booking service achieved 99.95% over six weeks, and complaints begin when waits exceed 2 s. The PM wants 99.99%. Most actionable plan?"
      ],
      "choices": [
        [
          "실적과 사용자 허용치를 근거로 가용성 99.9%와 '2초 이내 비율' SLO로 시작하고 정해진 주기로 재검토한다",
          "Start from history and user tolerance—99.9% availability plus a 'within 2 s' SLO—and review on a set schedule"
        ],
        [
          "PM 요청대로 99.99%를 즉시 확정한다",
          "Adopt 99.99% immediately as requested"
        ],
        [
          "지난 6주 실적 99.95%를 영구 목표로 고정한다",
          "Lock in the observed 99.95% permanently"
        ],
        [
          "지연은 평균으로만 관리하고 가용성 목표는 생략한다",
          "Track only mean latency and skip an availability target"
        ]
      ],
      "explanation": [
        "실적보다 높은 목표는 시작부터 예산이 없어 정책이 무력해진다. 실적을 영구 고정하면 사용자 필요와 무관해진다. 사용자 신호를 담은 지연 SLI와 재검토가 핵심이다.",
        "A target above history starts with no budget and makes the policy unworkable; freezing history ignores user needs. A user-grounded latency SLI plus regular review is the key."
      ],
      "concept": "initial-slo",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "분기 중반에 예산이 소진돼 정책상 기능이 동결됐다. 영업은 2주 뒤 출시를 약속했다. 가장 적절한 계획은?",
        "Mid-quarter the budget is exhausted and policy freezes features. Sales promised a launch in two weeks. Best plan?"
      ],
      "choices": [
        [
          "정책대로 신뢰성 작업을 우선하고, 예외가 필요하면 정책에 정한 결정권자에게 올리며, 소진율 회복으로 검증한다",
          "Follow the policy and prioritize reliability work; escalate any exception to the decision-maker named in the policy, and verify recovery via burn rate"
        ],
        [
          "실패 일부를 SLI에서 조용히 빼서 예산을 되살린다",
          "Quietly drop some failures from the SLI to revive the budget"
        ],
        [
          "동결을 무시하고 예정대로 출시한다",
          "Ignore the freeze and launch as scheduled"
        ],
        [
          "SLO를 소급해 낮춰 지난 위반을 없앤다",
          "Retroactively lower the SLO to erase the breach"
        ]
      ],
      "explanation": [
        "정책의 가치는 압박 속에서도 일관되게 적용되는 데 있다. 사업상 예외는 합의된 절차로 결정할 수 있지만, 지표를 조작하거나 소급 변경하면 SLO가 신뢰를 잃는다.",
        "A policy is valuable because it holds under pressure. Business exceptions can go through the agreed escalation, but editing data or retroactive changes destroy trust in the SLO."
      ],
      "concept": "policy-escalation",
      "reference": "https://sre.google/workbook/error-budget-policy/"
    },
    {
      "prompt": [
        "30일 99.9% SLO에서 빠른 소진은 호출, 느린 소진은 티켓으로 받고 싶다. 가장 적절한 설계와 검증은?",
        "For a 30-day 99.9% SLO the team wants pages for fast burn and tickets for slow burn. Best design and verification?"
      ],
      "choices": [
        [
          "호출: 14.4(1h·5m), 6(6h·30m) / 티켓: 1(3d·6h). 과거 장애 데이터를 재생해 탐지·해제 시간을 확인한다",
          "Page on 14.4 (1h & 5m) and 6 (6h & 30m); ticket on 1 (3d & 6h); replay past incidents to check detection and reset times"
        ],
        [
          "1분 오류율이 0.1%를 넘으면 모두 호출한다",
          "Page on any 1-minute error ratio above 0.1%"
        ],
        [
          "CPU·메모리 경보로 대체한다",
          "Replace them with CPU and memory alerts"
        ],
        [
          "모든 소진 조건을 티켓으로만 받는다",
          "Send every burn condition as a ticket only"
        ]
      ],
      "explanation": [
        "다중 창·다중 소진율 조합은 급한 장애는 즉시, 느린 소진은 업무 시간에 다룬다. 1분 임계값은 소음이고, 원인 지표는 사용자 영향과 어긋나며, 티켓만 쓰면 급한 장애 대응이 늦어진다.",
        "Multiwindow, multi-burn-rate rules handle urgent burns now and slow burns in working hours. A 1-minute threshold is noisy, cause metrics miss user impact, and tickets alone delay urgent response."
      ],
      "concept": "multiwindow-multiburn",
      "reference": "https://sre.google/workbook/alerting-on-slos/"
    },
    {
      "prompt": [
        "전체 SLI는 99.95%로 양호하지만, 트래픽의 3%인 결제는 2%씩 실패 중이다. 나머지 대부분은 조회다. 가장 적절한 조치는?",
        "The overall SLI is a healthy 99.95%, but checkout—3% of traffic—is failing 2% of the time; most traffic is browsing. Best action?"
      ],
      "choices": [
        [
          "결제 여정에 별도 SLI/SLO를 두어 전체 평균에 묻히지 않게 하고, 그 소진율로 개선을 검증한다",
          "Give the checkout journey its own SLI/SLO so the overall average can't dilute it, and verify fixes with its burn rate"
        ],
        [
          "전체 SLI가 목표 이상이므로 조치하지 않는다",
          "No action, since the overall SLI exceeds the target"
        ],
        [
          "전체 SLO를 99.999%로 올린다",
          "Raise the overall SLO to 99.999%"
        ],
        [
          "조회 요청을 SLI에서 빼서 숫자를 맞춘다",
          "Drop browsing from the SLI to make the numbers match"
        ]
      ],
      "explanation": [
        "3% × 2% = 0.06%라 전체 평균에서는 거의 보이지 않는다. 중요한 사용자 여정을 따로 재야 영향이 드러나며, 전체 목표를 올리면 조회까지 불필요하게 엄격해진다.",
        "3% × 2% = 0.06%, nearly invisible in the overall average. Measuring the critical journey separately exposes it; raising the overall target makes browsing needlessly strict."
      ],
      "concept": "critical-user-journey",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "분기마다 예산을 5%만 쓰는데, 수동 승인 단계가 많아 배포가 주 1회로 느리다. 사용자는 현재 신뢰성에 만족한다. 가장 적절한 방향은?",
        "The team spends only 5% of its budget each quarter, while heavy manual gates limit releases to weekly. Users are satisfied with current reliability. Best direction?"
      ],
      "choices": [
        [
          "불필요한 수동 관문을 검토·자동화하되 보안 검증과 카나리 배포를 유지하고 burn rate로 영향을 확인한다",
          "Review and automate redundant manual gates while retaining security checks and canary guardrails; verify the effect with burn rate"
        ],
        [
          "모든 변경을 멈춰 남은 예산을 완충재로 쌓아 둔다",
          "Freeze all changes to bank the surplus as a buffer"
        ],
        [
          "SLO를 99.999%로 올려 남는 예산을 없앤다",
          "Raise the SLO to 99.999% to eliminate the surplus"
        ],
        [
          "아무것도 바꾸지 않는다",
          "Change nothing"
        ]
      ],
      "explanation": [
        "남는 예산은 더 빠른 변경에 쓸 수 있는 여유다. 사용자가 만족하는데 SLO를 올리면 비용만 늘고, 예산은 다음 창으로 이월되지 않으므로 쌓아 둘 수도 없다.",
        "Surplus budget is room for faster change. Raising the SLO when users are satisfied only adds cost, and unspent budget does not carry into the next window."
      ],
      "concept": "budget-surplus",
      "reference": "https://sre.google/sre-book/embracing-risk/"
    },
    {
      "prompt": [
        "실패의 40%가 한 고객사의 잘못된 입력(400 검증 오류)이다. 같은 시기 5xx 실패도 있다. 가장 적절한 SLI 조치는?",
        "40% of failures are one customer's malformed input (400 validation errors); 5xx failures also occur. Best SLI action?"
      ],
      "choices": [
        [
          "'잘못된 클라이언트 입력은 서비스 실패가 아님'을 문서에 명시하고 적용 시점을 공지하되, 5xx는 나쁜 이벤트로 유지한다",
          "Document that invalid client input is not a service failure, announce the effective date, and keep 5xx as bad events"
        ],
        [
          "모든 4xx를 좋은 이벤트로 바꾼다",
          "Reclassify every 4xx as good"
        ],
        [
          "해당 고객사의 요청을 모든 SLI에서 영구 삭제한다",
          "Permanently remove that customer's requests from every SLI"
        ],
        [
          "정의는 그대로 두고 이번 달만 수동으로 빼 준다",
          "Manually exclude them this month without changing the definition"
        ]
      ],
      "explanation": [
        "입력 검증 실패는 서비스가 올바르게 동작한 결과다. 하지만 4xx에는 과부하로 인한 거부도 섞일 수 있어 일괄 처리는 위험하다. 정의는 문서로 바꾸고 일관되게 적용한다.",
        "Rejecting invalid input is correct service behavior. But 4xx can include load-related rejections, so blanket rules are risky. Change the definition in the document and apply it consistently."
      ],
      "concept": "sli-classification",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "검색 지연 SLO를 만들려는데 자동완성(보통 50ms)과 전체 검색(보통 800ms)이 섞여 있다. 가장 적절한 설계는?",
        "You're creating a search latency SLO, but autocomplete (typically 50 ms) and full search (typically 800 ms) are mixed. Best design?"
      ],
      "choices": [
        [
          "요청 종류별로 SLI와 임계값을 나누고 종류별 히스토그램으로 검증한다",
          "Split SLIs and thresholds by request class and verify with per-class histograms"
        ],
        [
          "둘을 합쳐 500ms 임계값 하나를 쓴다",
          "Combine them under a single 500 ms threshold"
        ],
        [
          "둘을 합쳐 평균 지연만 본다",
          "Combine them and track only the mean"
        ],
        [
          "전체 검색은 느리니 SLO에서 뺀다",
          "Leave full search out of the SLO because it is slow"
        ]
      ],
      "explanation": [
        "임계값 하나로는 자동완성의 악화가 묻히고 전체 검색은 늘 실패로 잡힌다. 사용자가 기대하는 속도가 다르면 SLI도 나눠야 한다.",
        "One threshold hides autocomplete regressions and marks most full searches as failures. When users expect different speeds, the SLIs must differ too."
      ],
      "concept": "request-classes",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "시간 기반 99.9%(30일, 43.2분) 예산 중 20분을 이미 썼다. 30분 중단이 필요한 유지보수가 있다. 가장 적절한 계획은?",
        "On a time-based 99.9% (30-day, 43.2 min) budget, 20 minutes are spent. A maintenance needs 30 minutes of downtime. Best plan?"
      ],
      "choices": [
        [
          "20+30=50분은 예산 초과이므로 무중단 방식으로 줄이거나, 정책 절차로 초과를 승인받고 기록한다",
          "20+30 = 50 min exceeds the budget, so reduce downtime (e.g., a rolling migration) or get the overrun approved and recorded under the policy"
        ],
        [
          "계획된 작업이므로 SLI에서 조용히 제외한다",
          "It's planned, so silently exclude it from the SLI"
        ],
        [
          "23.2분이 남았으니 그대로 진행해도 충족한다",
          "23.2 minutes remain, so proceeding still meets the SLO"
        ],
        [
          "다음 달로 미루면 언제나 문제없다",
          "Postponing to next month is always fine"
        ]
      ],
      "explanation": [
        "남은 23.2분보다 30분이 크다. 계획된 중단도 사용자에게는 장애라서 몰래 빼면 SLO가 거짓이 된다. 다음 달 이동은 달력 창일 때만 새 예산이 생긴다.",
        "30 minutes exceeds the remaining 23.2. Planned downtime is still an outage to users, so hiding it falsifies the SLO. Postponing yields fresh budget only on a calendar window."
      ],
      "concept": "planned-downtime",
      "reference": "https://sre.google/workbook/error-budget-policy/"
    },
    {
      "prompt": [
        "모바일 앱 서비스다. LB 지표는 정밀하지만 기기 네트워크 실패를 못 보고, 클라이언트 측정은 더 넓게 보지만 잡음이 크다. 가장 적절한 계획은?",
        "A mobile app service: LB metrics are precise but miss device-network failures; client measurements see more but are noisy. Best plan?"
      ],
      "choices": [
        [
          "LB 기반 SLI로 경보하고, 클라이언트 측정과 주기적으로 비교해 사각지대를 찾는다",
          "Alert on the LB-based SLI and periodically compare it with client data to find blind spots"
        ],
        [
          "클라이언트 원시 측정만으로 호출 경보를 건다",
          "Page only on raw client measurements"
        ],
        [
          "LB 지표만 쓰고 클라이언트 데이터는 버린다",
          "Use LB metrics only and discard client data"
        ],
        [
          "둘 다 서버 CPU로 대체한다",
          "Replace both with server CPU"
        ]
      ],
      "explanation": [
        "클라이언트 데이터는 사용자에 가깝지만 서비스가 통제할 수 없는 잡음이 섞여 호출 근거로 쓰기 어렵다. LB만 보면 사각지대를 모른다. 두 출처의 차이 비교가 검증 수단이다.",
        "Client data is close to users but includes noise the service can't control, making it a poor paging source. LB data alone hides blind spots; comparing the two is the verification."
      ],
      "concept": "measurement-tradeoff",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "정책: '한 사건이 28일 예산의 20%를 넘게 쓰면 사후 분석과 최우선 조치 항목을 만든다'. 99.9%(28일, 40.32분) 서비스에 30분 전체 장애가 났다. 다음 행동은?",
        "Policy: 'If one incident uses over 20% of the 28-day budget, write a postmortem with a top-priority action item.' A 99.9% (28-day, 40.32 min) service had a 30-minute full outage. Next step?"
      ],
      "choices": [
        [
          "약 74%를 썼으니 비난 없는 사후 분석과 최우선 조치를 만들고, 남은 예산이 다른 정책 단계를 촉발하는지 확인한다",
          "About 74% was used, so write a blameless postmortem with a top-priority action, and check whether the remaining budget triggers further policy steps"
        ],
        [
          "예산이 아직 남았으니 조치가 필요 없다",
          "Budget remains, so no action is needed"
        ],
        [
          "담당자를 문책하고 종결한다",
          "Discipline the responsible engineer and close it"
        ],
        [
          "기능만 동결하고 사후 분석은 생략한다",
          "Freeze features but skip the postmortem"
        ]
      ],
      "explanation": [
        "30/40.32 ≈ 74%로 20% 기준을 넘는다. 예산이 남았는지와 사후 분석 의무는 별개이며, 사후 분석은 개인 비난이 아니라 시스템 개선을 위한 것이다.",
        "30/40.32 ≈ 74%, above the 20% trigger. Remaining budget does not cancel the postmortem duty, and postmortems aim at system fixes, not individual blame."
      ],
      "concept": "incident-threshold",
      "reference": "https://sre.google/workbook/error-budget-policy/"
    }
  ]
} satisfies AuthoredLesson;
