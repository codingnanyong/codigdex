import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "SLI·SLO·SLA·오류 예산·소진율의 역할을 구체적으로 구분한다",
    "Distinguish the concrete roles of SLIs, SLOs, SLAs, error budgets and burn rate."
  ],
  "example": "SLI    = good / valid = 99,950 / 100,000 = 99.95%\nSLO    = 99.9% over a rolling 28 days\nbudget = 0.1% of valid events\nSLA    = 99.5% monthly (service credits)",
  "questions": [
    {
      "prompt": [
        "계약서에는 월 99.5% 미만이면 고객에게 크레딧을 준다고 되어 있고, 팀 내부 목표는 99.9%다. 99.5% 약속은 무엇인가?",
        "A contract grants customers credits below 99.5% monthly; the team's internal target is 99.9%. What is the 99.5% commitment?"
      ],
      "choices": [
        [
          "SLA: 지키지 못하면 결과가 따르는 외부 계약",
          "An SLA: an external agreement with consequences when missed"
        ],
        [
          "SLO: 팀이 지키려는 내부 신뢰성 목표",
          "An SLO: the team's internal reliability target"
        ],
        [
          "SLI: 실제 측정된 성공 비율",
          "An SLI: the measured success ratio"
        ],
        [
          "오류 예산: 허용된 실패 몫",
          "An error budget: the allowed share of failure"
        ]
      ],
      "explanation": [
        "고객 보상이라는 결과가 붙은 약속은 SLA다. 내부 99.9%는 SLA보다 엄격하게 둔 SLO여서 계약 위반 전에 대응할 여유를 준다.",
        "A promise with customer consequences is an SLA. The internal 99.9% is an SLO set stricter than the SLA so the team can react before the contract is breached."
      ],
      "concept": "sli-slo-sla",
      "reference": "https://sre.google/sre-book/service-level-objectives/"
    },
    {
      "prompt": [
        "예약 API에서 SLI에 해당하는 것은?",
        "Which of these is an SLI for a booking API?"
      ],
      "choices": [
        [
          "유효 예약 요청 중 성공 응답을 받은 비율",
          "The proportion of valid booking requests that returned success"
        ],
        [
          "28일 동안 예약 요청 99.9% 성공",
          "99.9% of booking requests succeed over 28 days"
        ],
        [
          "클러스터에서 실행 중인 서버 수",
          "The number of servers running in the cluster"
        ],
        [
          "가용성이 99% 미만일 때 지급할 환불액",
          "The refund owed when availability falls below 99%"
        ]
      ],
      "explanation": [
        "SLI는 측정값 자체다. 목표치와 기간이 붙으면 SLO가 되고, 서버 수는 사용자 경험을 직접 나타내지 않으며, 환불액은 SLA 조건이다.",
        "An SLI is the measurement itself. Adding a target and window makes it an SLO; server count does not describe user experience; a refund is an SLA term."
      ],
      "concept": "sli-definition",
      "reference": "https://sre.google/sre-book/service-level-objectives/"
    },
    {
      "prompt": [
        "제품 책임자가 가용성 목표를 100%로 하자고 한다. SRE가 반대하는 핵심 이유는?",
        "A product owner wants a 100% availability target. What is the core SRE reason to push back?"
      ],
      "choices": [
        [
          "변경할 여지가 사라지고, 사용자는 기기·네트워크 한계 때문에 그 차이를 느끼기 어렵다",
          "It leaves no room for change, and users can't perceive the gain past their own device and network limits"
        ],
        [
          "100% 목표는 오류 예산을 오히려 키운다",
          "A 100% target actually enlarges the error budget"
        ],
        [
          "100%는 지연 시간 SLI에만 쓸 수 있다",
          "100% can only be used for latency SLIs"
        ],
        [
          "100% 목표는 달력 기준 창에서만 계산된다",
          "A 100% target can only be computed over calendar windows"
        ]
      ],
      "explanation": [
        "100%면 오류 예산이 0이라 모든 배포가 위반 위험이 된다. 비용은 급증하지만 사용자는 자기 네트워크 신뢰도 이상의 차이를 체감하지 못한다.",
        "At 100% the budget is zero, so every release risks a violation. Cost rises steeply while users cannot notice reliability beyond their own network's."
      ],
      "concept": "target-not-100",
      "reference": "https://sre.google/sre-book/embracing-risk/"
    },
    {
      "prompt": [
        "SLO가 99.9%다. 남는 0.1%는 무엇을 뜻하나?",
        "The SLO is 99.9%. What does the remaining 0.1% represent?"
      ],
      "choices": [
        [
          "기간 안에 배포·실험 등에 쓸 수 있는 허용 실패량",
          "The allowed unreliability in the window that can be spent on releases and experiments"
        ],
        [
          "일부러 버리는 요청의 비율",
          "A share of requests deliberately dropped"
        ],
        [
          "서버에 남겨 둔 여유 용량",
          "Spare server capacity held in reserve"
        ],
        [
          "경보가 울려도 되는 최대 횟수",
          "The maximum number of alerts allowed to fire"
        ]
      ],
      "explanation": [
        "오류 예산은 일부러 만드는 실패가 아니라, 목표를 지키면서 감수할 수 있는 위험의 양이다. 용량 여유나 경보 횟수와는 다른 개념이다.",
        "The budget is not failure you inject; it is how much risk you may take while still meeting the target. It is unrelated to spare capacity or alert counts."
      ],
      "concept": "error-budget",
      "reference": "https://sre.google/sre-book/embracing-risk/"
    },
    {
      "prompt": [
        "사용자 체감 지연을 가장 잘 반영하는 지연 SLI는?",
        "Which latency SLI best reflects what users experience?"
      ],
      "choices": [
        [
          "유효 요청 중 300ms 안에 응답한 비율",
          "The proportion of valid requests answered within 300 ms"
        ],
        [
          "전체 요청의 평균 응답 시간",
          "The mean response time of all requests"
        ],
        [
          "가장 빠른 요청의 응답 시간",
          "The response time of the fastest request"
        ],
        [
          "서버 CPU 사용률 평균",
          "Average server CPU utilization"
        ]
      ],
      "explanation": [
        "평균은 소수의 매우 느린 요청을 가린다. 임계값 이내 비율은 '충분히 빨랐던 사용자가 얼마나 되는가'를 직접 센다.",
        "A mean hides a minority of very slow requests. A share within a threshold directly counts how many users were fast enough."
      ],
      "concept": "latency-sli",
      "reference": "https://sre.google/sre-book/service-level-objectives/"
    },
    {
      "prompt": [
        "30일 창에서 소진율(burn rate)이 1이라는 뜻은?",
        "On a 30-day window, what does a burn rate of 1 mean?"
      ],
      "choices": [
        [
          "이 속도가 지속되면 예산이 정확히 창 끝에 다 쓰인다",
          "At this pace the budget is used up exactly at the end of the window"
        ],
        [
          "예산의 1%를 이미 썼다",
          "1% of the budget has already been spent"
        ],
        [
          "예산이 1시간 안에 사라진다",
          "The budget will be gone within one hour"
        ],
        [
          "분당 오류가 1건 발생한다",
          "One error occurs per minute"
        ]
      ],
      "explanation": [
        "소진율은 SLO가 허용하는 오류율 대비 현재 오류율의 배수다. 1이면 허용 속도와 같아 30일째에 예산이 0이 된다. 누적 사용량이나 오류 건수가 아니다.",
        "Burn rate is the current error rate divided by the rate the SLO allows. At 1 the budget reaches zero on day 30; it is neither cumulative spend nor an error count."
      ],
      "concept": "burn-rate",
      "reference": "https://sre.google/workbook/alerting-on-slos/"
    },
    {
      "prompt": [
        "오류 예산 정책(error budget policy)은 무엇인가?",
        "What is an error budget policy?"
      ],
      "choices": [
        [
          "예산이 위협받거나 소진될 때 할 행동을 제품·개발·SRE가 미리 합의한 문서",
          "A document where product, development and SRE agree in advance on actions when the budget is threatened or spent"
        ],
        [
          "경보를 어느 채널로 보낼지 정한 라우팅 설정",
          "A routing configuration deciding which channel receives alerts"
        ],
        [
          "SLA 위반 시 고객 보상 금액표",
          "A schedule of customer compensation for SLA breaches"
        ],
        [
          "모니터링 대시보드의 표시 설정",
          "Display settings for a monitoring dashboard"
        ]
      ],
      "explanation": [
        "정책의 가치는 사고 중 즉흥 협상 없이 미리 합의한 행동을 따르는 데 있다. 보상표는 SLA, 라우팅은 경보 설정의 영역이다.",
        "Its value is following pre-agreed actions instead of negotiating mid-incident. Compensation belongs to the SLA, routing to alert configuration."
      ],
      "concept": "error-budget-policy",
      "reference": "https://sre.google/workbook/error-budget-policy/"
    },
    {
      "prompt": [
        "SLO와 가장 직접 연결된 호출(page) 조건은?",
        "Which paging condition is most directly tied to the SLO?"
      ],
      "choices": [
        [
          "오류 예산이 빠르게 소진되고 있음을 보여 주는 소진율 조건",
          "A burn-rate condition showing the budget is being consumed quickly"
        ],
        [
          "노드 하나의 CPU가 80%를 넘음",
          "One node's CPU exceeds 80%"
        ],
        [
          "디스크 사용률이 70%를 넘음",
          "Disk usage exceeds 70%"
        ],
        [
          "파드 하나가 한 번 재시작됨",
          "A single pod restarted once"
        ]
      ],
      "explanation": [
        "원인 지표는 사용자 영향 없이도 울리거나, 영향이 있어도 조용할 수 있다. 소진율은 사용자가 겪는 실패를 SLO 기준으로 직접 잰다.",
        "Cause metrics can fire without user impact or stay quiet during it. Burn rate measures user-facing failure against the SLO directly."
      ],
      "concept": "symptom-alerting",
      "reference": "https://sre.google/workbook/alerting-on-slos/"
    },
    {
      "prompt": [
        "SLO 문서에 반드시 명시해야 하는 내용은?",
        "What must an SLO document state explicitly?"
      ],
      "choices": [
        [
          "좋은/유효 이벤트 정의, 측정 위치, 목표치와 측정 창",
          "The good/valid event definitions, measurement source, target and window"
        ],
        [
          "당직 엔지니어의 개인 연락처",
          "The personal phone numbers of on-call engineers"
        ],
        [
          "사용 중인 서버 모델과 수량",
          "The server models and counts in use"
        ],
        [
          "지난 분기 사후 분석 전문",
          "The full text of last quarter's postmortems"
        ]
      ],
      "explanation": [
        "같은 '99.9%'라도 무엇을 어디서 어떤 기간으로 셌는지 없으면 비교도 판단도 할 수 없다. 나머지 항목은 다른 문서의 역할이다.",
        "A bare '99.9%' cannot be compared or acted on without what was counted, where, and over which window. The other items belong in other documents."
      ],
      "concept": "slo-document",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "SLO 목표치는 누가 정하는 것이 바람직한가?",
        "Who should agree on an SLO target?"
      ],
      "choices": [
        [
          "사용자 필요를 근거로 제품 책임자와 개발·SRE가 함께",
          "Product owners together with development and SRE, based on user needs"
        ],
        [
          "당직 SRE 혼자서 경보 소음을 기준으로",
          "The on-call SRE alone, based on alert noise"
        ],
        [
          "모니터링 도구가 제시하는 기본값 그대로",
          "Whatever default the monitoring tool suggests"
        ],
        [
          "현재 가장 낮은 팀 실적에 자동으로 맞춰서",
          "Automatically matched to the weakest team's current result"
        ]
      ],
      "explanation": [
        "SLO는 기능 속도와 신뢰성 사이의 거래라서, 그 비용을 지는 양쪽이 합의해야 정책이 지켜진다. 도구 기본값은 우리 사용자의 기대를 모른다.",
        "An SLO trades feature velocity against reliability, so the people bearing both costs must agree for the policy to hold. Tool defaults don't know your users."
      ],
      "concept": "slo-stakeholders",
      "reference": "https://sre.google/workbook/implementing-slos/"
    }
  ]
} satisfies AuthoredLesson;
