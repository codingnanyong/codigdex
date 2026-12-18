import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "사용자 목표·오류 예산·의사 결정을 결합합니다.",
    "Combine user objectives, error budgets and operational decisions."
  ],
  "example": "SLI = good eligible requests / all eligible requests; SLO = 99.9% over 30 days",
  "questions": [
    {
      "prompt": [
        "적격 요청 10000건 중 9990건이 성공했다. SLI와 99.9% 목표 판단은?",
        "9,990 of 10,000 eligible requests succeed. What is the SLI relative to a 99.9% target?"
      ],
      "choices": [
        [
          "99.9%로 목표 충족",
          "99.9%, meeting the target"
        ],
        [
          "99%로 미달",
          "99%, below target"
        ],
        [
          "99.99%로 초과",
          "99.99%, above target"
        ],
        [
          "오류 10%로 미달",
          "10% errors, below target"
        ]
      ],
      "explanation": [
        "9990 나누기 10000은 0.999입니다.",
        "9,990 divided by 10,000 is 0.999."
      ],
      "concept": "slo-success-ratio",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "99.9% SLO에서 100만 적격 요청의 오류 예산은?",
        "For a 99.9% SLO over one million eligible requests, what is the error budget?"
      ],
      "choices": [
        [
          "1000건, 소비량과 남은 기간도 추적",
          "1,000 errors; also track consumption and remaining time"
        ],
        [
          "100건만 허용",
          "Only 100 errors"
        ],
        [
          "10000건 허용",
          "10,000 errors"
        ],
        [
          "100만 건 모두 허용",
          "All one million errors"
        ]
      ],
      "explanation": [
        "허용 실패 비율 0.1%를 요청 수에 적용합니다.",
        "Apply the allowed 0.1% failure fraction to the request count."
      ],
      "concept": "slo-budget-count",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "HTTP 200이지만 빈 검색 결과 버그가 있다. SLI 설계는?",
        "HTTP returns 200, but a bug empties valid search results. How should the SLI improve?"
      ],
      "choices": [
        [
          "사용자에게 유효한 결과를 성공 정의에 포함",
          "Include valid user outcomes in the success definition"
        ],
        [
          "200 비율만 유지",
          "Keep only the 200 rate"
        ],
        [
          "CPU 평균으로 성공 대체",
          "Replace success with average CPU"
        ],
        [
          "오류 로그 수만 사용",
          "Use only error-log count"
        ]
      ],
      "explanation": [
        "목표는 전송 상태보다 실제 사용자 성공을 반영해야 합니다.",
        "The objective should reflect actual user success beyond transport status."
      ],
      "concept": "slo-user-outcome",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "오류 예산이 거의 소진됐고 위험한 기능 배포가 예정됐다. 합리적 정책은?",
        "The error budget is nearly spent before a risky feature release. Which policy fits?"
      ],
      "choices": [
        [
          "합의한 예산 정책으로 위험 배포 제한·신뢰성 우선",
          "Use agreed budget policy to limit risky rollout and prioritize reliability"
        ],
        [
          "남은 예산을 숨기고 배포",
          "Hide the remaining budget and deploy"
        ],
        [
          "SLO 기간을 임의로 초기화",
          "Arbitrarily reset the SLO window"
        ],
        [
          "실패 요청을 분모에서 삭제",
          "Remove failed requests from the denominator"
        ]
      ],
      "explanation": [
        "예산은 신뢰성과 변경 속도의 의사 결정에 쓰입니다.",
        "Budgets guide decisions about reliability and change velocity."
      ],
      "concept": "slo-release-policy",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "한 리전 장애가 전체 성공률에 가려진다. SLO 설계 보완은?",
        "A regional outage is hidden by global success rate. What refinement is useful?"
      ],
      "choices": [
        [
          "전체 목표와 사용자 집단별 보조 지표 병행",
          "Combine the global objective with cohort-specific supporting indicators"
        ],
        [
          "전체 평균만 더 오래 집계",
          "Only aggregate the global mean longer"
        ],
        [
          "장애 리전을 집계에서 제외",
          "Exclude the affected region"
        ],
        [
          "가장 좋은 리전만 대표",
          "Use only the best region"
        ]
      ],
      "explanation": [
        "중요 사용자 집단의 경험이 집계에 묻히지 않게 해야 합니다.",
        "Important user cohorts should not disappear inside aggregates."
      ],
      "concept": "slo-cohort",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "오류 예산 소모 속도가 정상 허용 속도의 10배다. 의미와 행동은?",
        "Error-budget consumption runs at ten times the allowed rate. What does this imply?"
      ],
      "choices": [
        [
          "지속되면 예산을 빨리 소진하므로 영향·지속 시간 기반 대응",
          "Sustained burn exhausts budget quickly; respond using impact and duration"
        ],
        [
          "성공률이 정확히 10%다",
          "Success rate is exactly 10%"
        ],
        [
          "남은 기간이 자동 열 배",
          "The remaining period automatically grows tenfold"
        ],
        [
          "모든 요청이 실패했다",
          "Every request failed"
        ]
      ],
      "explanation": [
        "소모 속도는 허용 실패 속도와 비교한 상대 값입니다.",
        "Burn rate compares observed failure speed with the allowed rate."
      ],
      "concept": "slo-burn",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "지연 SLO가 평균 200ms뿐인데 일부 사용자가 5초 기다린다. 개선은?",
        "Average latency meets 200ms, but some users wait five seconds. What objective helps?"
      ],
      "choices": [
        [
          "임계 시간 내 적격 요청 비율과 꼬리 지연 검증",
          "Use the fraction of eligible requests within a threshold and verify tail latency"
        ],
        [
          "평균을 반올림만",
          "Only round the mean"
        ],
        [
          "빠른 요청만 분모에 포함",
          "Include only fast requests in the denominator"
        ],
        [
          "요청 수를 줄여 보고",
          "Report fewer requests"
        ]
      ],
      "explanation": [
        "평균은 느린 소수 사용자의 경험을 숨길 수 있습니다.",
        "An average can conceal the experience of slow-request users."
      ],
      "concept": "slo-latency",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "클라이언트가 보낸 잘못된 요청을 SLI에 넣을지 논쟁한다. 필요한 합의는?",
        "A team debates whether invalid client requests count in the SLI. What agreement is needed?"
      ],
      "choices": [
        [
          "사용자 목표에 맞는 적격 범위·제외 규칙과 일관된 측정",
          "Eligible scope and exclusions aligned with user goals, measured consistently"
        ],
        [
          "실패면 모두 임의 제외",
          "Arbitrarily exclude anything that fails"
        ],
        [
          "팀마다 별도 분모 사용",
          "Use a different denominator per team"
        ],
        [
          "성공한 요청만 집계",
          "Count only successful requests"
        ]
      ],
      "explanation": [
        "분자·분모의 의미를 먼저 명시해야 공정하게 평가합니다.",
        "Define numerator and denominator semantics before evaluation."
      ],
      "concept": "slo-eligibility",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "관측 수집기 장애로 2시간 데이터가 없다. 목표 달성 주장 전 필요한 것은?",
        "Two hours of telemetry are missing. What is needed before claiming the SLO was met?"
      ],
      "choices": [
        [
          "관측 공백 공개·대체 증거·불확실성 평가",
          "Disclose the gap, use alternative evidence and assess uncertainty"
        ],
        [
          "누락을 모두 성공으로 간주",
          "Treat every missing event as success"
        ],
        [
          "누락을 모든 요청에서 삭제하고 완전하다고 주장",
          "Drop missing data and claim completeness"
        ],
        [
          "목표 값을 사후 낮추기",
          "Lower the target afterward"
        ]
      ],
      "explanation": [
        "측정 공백을 정상 서비스 증거로 대체할 수 없습니다.",
        "A measurement gap is not evidence of healthy service."
      ],
      "concept": "slo-data-gap",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "결제 API의 성공은 높지만 배치 정산이 하루 늦다. 목표 조합은?",
        "Payment API success is high, but batch settlement is a day late. What objective combination fits?"
      ],
      "choices": [
        [
          "API 성공 SLO와 정산 신선도·완결성 목표",
          "API success plus settlement freshness and completeness objectives"
        ],
        [
          "API CPU만 목표로",
          "Only an API CPU objective"
        ],
        [
          "모든 작업에 같은 요청 지연 분모",
          "Use one request-latency denominator for all work"
        ],
        [
          "정산 경로를 목표에서 제외",
          "Exclude settlement from objectives"
        ]
      ],
      "explanation": [
        "동기 요청과 비동기 결과는 각 사용자 약속에 맞는 지표가 필요합니다.",
        "Synchronous requests and async outcomes need indicators matching their promises."
      ],
      "concept": "slo-multi-workflow",
      "reference": "https://sre.google/workbook/implementing-slos/"
    }
  ]
} satisfies AuthoredLesson;
