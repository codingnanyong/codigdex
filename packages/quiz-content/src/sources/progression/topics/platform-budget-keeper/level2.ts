import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 수치·설정·창을 적용해 예산과 소진 결과를 예측한다",
    "Apply small numbers, configurations and windows to predict budgets and burn outcomes."
  ],
  "example": "window = 30d (720h)   slo = 0.999   budget = 1 - 0.999 = 0.001\nburn_rate      = error_ratio / budget\nhours_to_empty = 720 / burn_rate\nbudget_used    = burn_rate * hours / 720",
  "questions": [
    {
      "prompt": [
        "시간 기반 가용성 SLO가 30일 동안 99.9%다. 전체 장애로 쓸 수 있는 최대 시간은?",
        "A time-based availability SLO is 99.9% over 30 days. How much full downtime fits in the budget?"
      ],
      "choices": [
        [
          "43.2분",
          "43.2 minutes"
        ],
        [
          "4.32분",
          "4.32 minutes"
        ],
        [
          "7.2시간",
          "7.2 hours"
        ],
        [
          "8.76시간",
          "8.76 hours"
        ]
      ],
      "explanation": [
        "30일은 43,200분이고 그 0.1%는 43.2분이다. 4.32분은 99.99%, 7.2시간은 99%, 8.76시간은 1년 기준 99.9%의 값이다.",
        "30 days is 43,200 minutes; 0.1% is 43.2. 4.32 min is 99.99%, 7.2 h is 99%, and 8.76 h is 99.9% over a year."
      ],
      "concept": "time-based-budget",
      "reference": "https://sre.google/sre-book/availability-table/"
    },
    {
      "prompt": [
        "28일 동안 유효 요청 2,000,000건이 예상되고 SLO는 99.95%다. 허용되는 실패 요청 수는?",
        "2,000,000 valid requests are expected over 28 days with a 99.95% SLO. How many failed requests does the budget allow?"
      ],
      "choices": [
        [
          "1,000건",
          "1,000"
        ],
        [
          "100건",
          "100"
        ],
        [
          "10,000건",
          "10,000"
        ],
        [
          "500건",
          "500"
        ]
      ],
      "explanation": [
        "1 − 0.9995 = 0.0005이고 2,000,000을 곱하면 1,000건이다. 10,000건은 99.5%, 100건은 99.995%, 500건은 99.975%에 해당한다.",
        "1 − 0.9995 = 0.0005, times 2,000,000 is 1,000. 10,000 corresponds to 99.5%, 100 to 99.995%, and 500 to 99.975%."
      ],
      "concept": "request-based-budget",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "집계: 전체 10,000건 중 /healthz 프로브 200건은 SLI 제외 대상이고, 나머지 중 9,751건이 성공했다. SLI는?",
        "Totals: 10,000 requests, of which 200 are /healthz probes excluded from the SLI; 9,751 of the rest succeeded. What is the SLI?"
      ],
      "choices": [
        [
          "99.5% (9,751/9,800)",
          "99.5% (9,751/9,800)"
        ],
        [
          "97.51% (9,751/10,000)",
          "97.51% (9,751/10,000)"
        ],
        [
          "99.51% (프로브를 성공으로 셈)",
          "99.51% (probes counted as good)"
        ],
        [
          "98.0% (9,800/10,000)",
          "98.0% (9,800/10,000)"
        ]
      ],
      "explanation": [
        "분모는 유효 이벤트 9,800건이다. 제외 대상 프로브를 분모에 넣거나 성공으로 세면 결과가 왜곡된다.",
        "The denominator is the 9,800 valid events. Putting excluded probes in the denominator, or counting them as good, distorts the result."
      ],
      "concept": "good-over-valid",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "SLO는 99.9%이고 지난 1시간 오류율은 1.44%다. 소진율은?",
        "The SLO is 99.9% and the last hour's error ratio is 1.44%. What is the burn rate?"
      ],
      "choices": [
        [
          "14.4",
          "14.4"
        ],
        [
          "1.44",
          "1.44"
        ],
        [
          "0.144",
          "0.144"
        ],
        [
          "144",
          "144"
        ]
      ],
      "explanation": [
        "1.44% ÷ 0.1% = 14.4. 오류율 숫자 1.44를 그대로 소진율로 읽는 실수가 흔하다.",
        "1.44% ÷ 0.1% = 14.4. A common slip is reading the error ratio 1.44 directly as the burn rate."
      ],
      "concept": "burn-rate-calc",
      "reference": "https://sre.google/workbook/alerting-on-slos/"
    },
    {
      "prompt": [
        "30일 시간 기반 가용성 SLO에서 예산이 온전히 남아 있고 burn rate 6이 지속된다. 예산 소진까지 걸리는 시간은?",
        "A time-based availability SLO has a 30-day window and a full budget. Burn rate 6 persists. When is the budget exhausted?"
      ],
      "choices": [
        [
          "5일 후",
          "After 5 days"
        ],
        [
          "6일 후",
          "After 6 days"
        ],
        [
          "30일 후",
          "After 30 days"
        ],
        [
          "180일 후",
          "After 180 days"
        ]
      ],
      "explanation": [
        "30일 ÷ 6 = 5일. 곱해서 180일로 계산하거나 소진율을 일수로 읽는 실수에 주의한다.",
        "30 days ÷ 6 = 5 days. Watch for multiplying (180 days) or reading the burn rate as a day count."
      ],
      "concept": "time-to-exhaustion",
      "reference": "https://sre.google/workbook/alerting-on-slos/"
    },
    {
      "prompt": [
        "30일(720시간) 시간 기반 가용성 SLO에서 burn rate 14.4가 1시간 지속됐다. 전체 오류 예산의 얼마를 사용했나?",
        "For a time-based availability SLO over 30 days (720 hours), burn rate 14.4 lasts one hour. What fraction of the total budget is used?"
      ],
      "choices": [
        [
          "2%",
          "2%"
        ],
        [
          "14.4%",
          "14.4%"
        ],
        [
          "0.2%",
          "0.2%"
        ],
        [
          "20%",
          "20%"
        ]
      ],
      "explanation": [
        "14.4 × 1/720 = 0.02. 소진율을 곧바로 퍼센트로 읽으면 14.4%라는 오답이 된다.",
        "14.4 × 1/720 = 0.02. Reading the burn rate directly as a percentage gives the wrong 14.4%."
      ],
      "concept": "budget-consumed",
      "reference": "https://sre.google/workbook/alerting-on-slos/"
    },
    {
      "prompt": [
        "달력 월 단위 창을 쓰는 팀이 1월 30일에 예산을 모두 썼다. 새 실패가 없다면 2월 1일 상태는?",
        "A team on a calendar-month window exhausted its budget on January 30. With no new failures, what is the state on February 1?"
      ],
      "choices": [
        [
          "새 달이 시작돼 예산이 전부 복원된다",
          "A new month starts and the full budget is restored"
        ],
        [
          "1월 실패가 30일 지나야 빠지므로 여전히 소진 상태다",
          "Still exhausted until January's failures are 30 days old"
        ],
        [
          "매일 1/30씩만 회복된다",
          "It recovers only 1/30 per day"
        ],
        [
          "정책 승인이 있어야만 복원된다",
          "It is restored only after a policy approval"
        ]
      ],
      "explanation": [
        "달력 창은 경계에서 초기화된다. 오래된 실패가 하나씩 빠지며 회복되는 것은 이동(rolling) 창의 동작이다.",
        "A calendar window resets at its boundary. Gradual recovery as old failures age out is how a rolling window behaves."
      ],
      "concept": "window-types",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "히스토그램: le=\"0.3\" 9,940 / le=\"+Inf\" 10,000. SLO는 '요청의 99%가 300ms 이내'다. 판정은?",
        "Histogram: le=\"0.3\" 9,940 and le=\"+Inf\" 10,000. The SLO is '99% of requests within 300 ms'. Verdict?"
      ],
      "choices": [
        [
          "SLI 99.4%로 목표 충족",
          "SLI 99.4%, so the target is met"
        ],
        [
          "느린 요청 60건이 있어 목표 미달",
          "Missed, because 60 requests were slow"
        ],
        [
          "평균 지연을 모르면 판정할 수 없다",
          "Cannot decide without the mean latency"
        ],
        [
          "SLI 0.6%로 목표 미달",
          "SLI 0.6%, so the target is missed"
        ]
      ],
      "explanation": [
        "누적 버킷이므로 9,940/10,000 = 99.4% ≥ 99%다. 느린 60건(0.6%)은 허용된 1% 안이며, 비율 SLI에는 평균이 필요 없다.",
        "Buckets are cumulative, so 9,940/10,000 = 99.4% ≥ 99%. The 60 slow requests (0.6%) fit within the allowed 1%, and a ratio SLI needs no mean."
      ],
      "concept": "histogram-sli",
      "reference": "https://prometheus.io/docs/practices/histograms/"
    },
    {
      "prompt": [
        "서비스가 성공하려면 독립적으로 실패하는 필수 의존성 두 개(각 99.9%)를 모두 호출해야 한다. 자체 실패가 없어도 기대할 수 있는 최대 가용성은?",
        "To succeed, a service must call two hard dependencies (99.9% each) that fail independently. Ignoring its own failures, what is the best achievable availability?"
      ],
      "choices": [
        [
          "약 99.8%",
          "About 99.8%"
        ],
        [
          "99.9%",
          "99.9%"
        ],
        [
          "99.95%",
          "99.95%"
        ],
        [
          "99.99%",
          "99.99%"
        ]
      ],
      "explanation": [
        "직렬 의존성은 곱해진다: 0.999 × 0.999 ≈ 0.998. 가장 약한 의존성 값(99.9%)을 그대로 쓰면 과대평가다.",
        "Serial dependencies multiply: 0.999 × 0.999 ≈ 0.998. Taking the weakest dependency's 99.9% overestimates."
      ],
      "concept": "serial-dependencies",
      "reference": "https://sre.google/sre-book/availability-table/"
    },
    {
      "prompt": [
        "30일 99.9% SLO, 예상 유효 요청 3,000,000건(예상대로 들어온다고 가정). 지금까지 실패 1,200건이다. 남은 예산은?",
        "A 30-day 99.9% SLO expects 3,000,000 valid requests (assume the forecast holds). 1,200 have failed so far. How much budget remains?"
      ],
      "choices": [
        [
          "60%",
          "60%"
        ],
        [
          "40%",
          "40%"
        ],
        [
          "99.96%",
          "99.96%"
        ],
        [
          "0%",
          "0%"
        ]
      ],
      "explanation": [
        "예산은 3,000건이고 1,200건을 써서 40% 사용, 60% 남았다. 사용량과 잔여량을 뒤바꾸기 쉽다.",
        "The budget is 3,000 failures; 1,200 used is 40%, leaving 60%. It is easy to swap used and remaining."
      ],
      "concept": "remaining-budget",
      "reference": "https://sre.google/workbook/implementing-slos/"
    }
  ]
} satisfies AuthoredLesson;
