import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "경계값·창 길이·집계 가중치·실패 독립성을 주어진 가정에 맞춰 검증한다",
    "Verify boundary values, window lengths, aggregation weights and failure independence under stated assumptions."
  ],
  "example": "| row | burn_1h | burn_5m | rule: both > 14.4 |\n| A   | 16      | 2       | ?                 |\n| B   | 10      | 40      | ?                 |\n| C   | 15      | 20      | ?                 |",
  "questions": [
    {
      "prompt": [
        "SLO는 'SLI ≥ 99.9%'다. 창 종료 시 유효 요청 1,000,000건 중 1,000건이 실패했다. 판정은?",
        "The SLO is 'SLI ≥ 99.9%'. At window end, 1,000 of 1,000,000 valid requests failed. Verdict?"
      ],
      "choices": [
        [
          "충족이지만 예산이 0이라 다음 실패부터 위반이다",
          "Met, but the budget is at zero, so the next failure breaches"
        ],
        [
          "위반이다",
          "Breached"
        ],
        [
          "충족이며 예산이 절반 남았다",
          "Met with half the budget left"
        ],
        [
          "판정할 수 없다",
          "Cannot be determined"
        ]
      ],
      "explanation": [
        "999,000/1,000,000 = 99.9%로 ≥ 조건을 정확히 만족한다. 허용 1,000건을 모두 썼으니 여유는 없다.",
        "999,000/1,000,000 = 99.9%, exactly satisfying ≥. All 1,000 allowed failures are used, so no margin remains."
      ],
      "concept": "boundary-met",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "규칙: 1시간과 5분 소진율이 모두 14.4를 넘으면 호출. A(16, 2), B(10, 40), C(15, 20) 중 호출되는 행은?",
        "Rule: page when both the 1h and 5m burn rates exceed 14.4. Rows A (16, 2), B (10, 40), C (15, 20). Which rows page?"
      ],
      "choices": [
        [
          "C만",
          "Only C"
        ],
        [
          "A와 C",
          "A and C"
        ],
        [
          "B와 C",
          "B and C"
        ],
        [
          "A, B, C 모두",
          "A, B and C"
        ]
      ],
      "explanation": [
        "AND 조건이라 두 값이 모두 넘어야 한다. A는 이미 회복 중이고 B는 짧은 급등이라 각각 제외된다.",
        "It is an AND rule, so both must exceed. A is already recovering and B is a brief spike, so each is excluded."
      ],
      "concept": "multiwindow-and",
      "reference": "https://sre.google/workbook/alerting-on-slos/"
    },
    {
      "prompt": [
        "30일 창에서 '1시간에 예산 2% 소진'에 해당하는 소진율은 14.4다. 같은 기준을 28일 창에 적용하면 소진율 임계값은?",
        "On a 30-day window, 'spend 2% of budget in 1 hour' corresponds to burn rate 14.4. Applying the same rule to a 28-day window, what is the threshold?"
      ],
      "choices": [
        [
          "13.44",
          "13.44"
        ],
        [
          "14.4",
          "14.4"
        ],
        [
          "12",
          "12"
        ],
        [
          "16.8",
          "16.8"
        ]
      ],
      "explanation": [
        "28일은 672시간이고 0.02 × 672 = 13.44다. 창 길이가 바뀌면 같은 예산 비율이라도 임계값을 다시 계산해야 한다.",
        "28 days is 672 hours, and 0.02 × 672 = 13.44. When the window changes, the threshold for the same budget fraction must be recomputed."
      ],
      "concept": "threshold-by-window",
      "reference": "https://sre.google/workbook/alerting-on-slos/"
    },
    {
      "prompt": [
        "사용자 작업 단위 SLI: 가용성은 '최종 성공', 지연은 '2초 이내 완료'. 첫 시도가 실패하고 재시도로 2.5초에 성공한 작업은 어떻게 세나?",
        "Per-operation SLIs: availability = 'eventually succeeds', latency = 'completes within 2 s'. An operation fails once, then succeeds on retry at 2.5 s. How is it counted?"
      ],
      "choices": [
        [
          "가용성은 좋음, 지연은 나쁨",
          "Good for availability, bad for latency"
        ],
        [
          "둘 다 좋음",
          "Good for both"
        ],
        [
          "둘 다 나쁨",
          "Bad for both"
        ],
        [
          "가용성은 나쁨, 지연은 좋음",
          "Bad for availability, good for latency"
        ]
      ],
      "explanation": [
        "각 SLI는 자기 기준만 본다. 결국 성공했으니 가용성은 좋지만 완료가 2초를 넘었으니 지연은 나쁘다. 재시도는 실패를 지연으로 옮길 뿐이다.",
        "Each SLI applies only its own criterion. It eventually succeeded, so availability is good, but it finished after 2 s, so latency is bad. Retries shift failure into latency."
      ],
      "concept": "independent-slis",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "예산 소진으로 기능 배포가 동결됐다. 정책에는 'P0 장애 수정과 보안 수정은 동결 예외'라고 적혀 있다. 실제 악용 중인 취약점의 패치가 준비됐다. 맞는 처리는?",
        "The budget is exhausted and features are frozen. The policy states 'fixes for P0 incidents and security issues are exempt'. A patch for an actively exploited vulnerability is ready. What applies?"
      ],
      "choices": [
        [
          "예외 조항에 해당하므로 정상 검증을 거쳐 배포한다",
          "It falls under the exemption, so ship it through normal verification"
        ],
        [
          "예산이 회복될 때까지 보류한다",
          "Hold it until the budget recovers"
        ],
        [
          "대기 중인 기능도 함께 묶어 배포한다",
          "Bundle waiting features with the security patch"
        ],
        [
          "검증을 생략하고 즉시 배포한다",
          "Skip verification and deploy immediately"
        ]
      ],
      "explanation": [
        "동결은 위험한 기능 변경을 줄이려는 것이지 보안 수정을 막으려는 것이 아니다. 예외는 그 수정에만 적용되며, 기능을 끼워 넣거나 검증을 빼는 근거가 아니다.",
        "A freeze limits risky feature changes, not security fixes. The exemption covers only that fix; it does not justify bundling features or skipping verification."
      ],
      "concept": "freeze-exemptions",
      "reference": "https://sre.google/workbook/error-budget-policy/"
    },
    {
      "prompt": [
        "트래픽이 하루 최고치의 1%인 새벽 3시에 10분간 전체 장애가 났다. 30일 99.9% 목표에서 맞는 설명은?",
        "A 10-minute full outage happens at 3 a.m., when traffic is 1% of the daily peak. Under a 30-day 99.9% objective, which statement is correct?"
      ],
      "choices": [
        [
          "시간 기반 예산의 약 23%를 쓰며, 요청 기반 예산 사용률은 실패 요청 수와 전체 유효 요청 수에 달려 있다",
          "It uses about 23% of the time-based budget; request-based budget consumption depends on failed and total valid request counts"
        ],
        [
          "두 방식 모두 예산의 약 23%를 쓴다",
          "Both approaches spend about 23% of the budget"
        ],
        [
          "두 방식 모두 아무 영향이 없다",
          "Neither approach registers any impact"
        ],
        [
          "요청 기반이 더 크게 반영된다",
          "The request-based approach registers more"
        ]
      ],
      "explanation": [
        "시간 기반 30일 99.9% 예산은 43.2분이므로 10분은 약 23.1%입니다. 요청 기반 SLO에는 전체 평가 기간의 유효 요청 수가 필요해, 저부하 시간이라는 사실만으로 정확한 소비율을 정할 수 없습니다.",
        "A 30-day 99.9% time budget is 43.2 minutes, so 10 minutes consumes about 23.1%. A request-based SLO needs valid event counts across the evaluation window; low traffic alone does not determine its budget fraction."
      ],
      "concept": "time-vs-request",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "지역 A는 트래픽 10%에 성공률 99.0%, 지역 B는 90%에 99.98%다. 전체 요청 기반 SLI와 99.9% SLO 판정은?",
        "Region A carries 10% of traffic at 99.0% success; region B carries 90% at 99.98%. What is the global request-based SLI against a 99.9% SLO?"
      ],
      "choices": [
        [
          "99.882%로 미달",
          "99.882%, missed"
        ],
        [
          "99.49%로 미달",
          "99.49%, missed"
        ],
        [
          "99.98%로 충족",
          "99.98%, met"
        ],
        [
          "99.0%로 미달",
          "99.0%, missed"
        ]
      ],
      "explanation": [
        "트래픽 가중 평균: 0.1×0.99 + 0.9×0.9998 = 0.99882. 단순 평균(99.49%)은 트래픽이 같을 때만 맞고, 큰 지역만 보면 작은 지역의 피해를 놓친다.",
        "Traffic-weighted: 0.1×0.99 + 0.9×0.9998 = 0.99882. A simple mean (99.49%) holds only for equal traffic, and using the large region alone hides the small region's harm."
      ],
      "concept": "weighted-aggregation",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "지연 SLO 임계값은 300ms인데 히스토그램 버킷은 le=0.25와 le=0.5뿐이다. 정확한 '300ms 이내 비율'을 얻으려면?",
        "The latency threshold is 300 ms, but histogram buckets are only le=0.25 and le=0.5. How do you get an exact share within 300 ms?"
      ],
      "choices": [
        [
          "300ms(le=0.3) 버킷을 추가한다; 지금 값은 보간한 추정일 뿐이다",
          "Add a 300 ms (le=0.3) bucket; anything computed now is only an interpolated estimate"
        ],
        [
          "le=0.25 값을 그대로 쓰면 정확하다",
          "Using le=0.25 as is gives the exact value"
        ],
        [
          "le=0.5 값을 그대로 쓰면 정확하다",
          "Using le=0.5 as is gives the exact value"
        ],
        [
          "두 버킷 값의 평균이 정확한 값이다",
          "The average of the two bucket values is exact"
        ]
      ],
      "explanation": [
        "버킷 사이의 분포는 알 수 없다. le=0.25는 과소, le=0.5는 과대 추정이며 평균도 추정이다. 임계값과 같은 경계를 둬야 정확히 센다.",
        "The distribution between buckets is unknown: le=0.25 underestimates, le=0.5 overestimates, and their average is still a guess. A boundary at the threshold counts exactly."
      ],
      "concept": "bucket-boundary",
      "reference": "https://prometheus.io/docs/practices/histograms/"
    },
    {
      "prompt": [
        "SLI 정의: '배치 요청의 모든 항목이 처리되면 좋은 이벤트'. 항목 10개짜리 요청에서 1개가 실패했다. 이 요청은?",
        "SLI definition: 'a batch request is good only if every item is processed'. A 10-item request has one failed item. How is that request counted?"
      ],
      "choices": [
        [
          "나쁜 이벤트 1건",
          "One bad event"
        ],
        [
          "좋은 이벤트 0.9건",
          "0.9 of a good event"
        ],
        [
          "좋은 이벤트 1건",
          "One good event"
        ],
        [
          "유효 이벤트에서 제외",
          "Excluded from valid events"
        ]
      ],
      "explanation": [
        "이벤트 단위는 요청이고 기준은 전체 처리다. 항목 단위 비율(90%)은 다른 SLI이며, 그렇게 세려면 문서 정의를 바꿔야 한다.",
        "The event unit is the request and the criterion is full processing. A per-item ratio (90%) is a different SLI and requires changing the documented definition."
      ],
      "concept": "event-granularity",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "주 경로(99%)가 실패하면 대체 경로(99%)로 자동 전환된다. 합성 가용성이 약 99.99%가 되려면 어떤 가정이 필요한가?",
        "When the primary path (99%) fails, traffic automatically fails over to a fallback (99%). What assumption is required for about 99.99% combined availability?"
      ],
      "choices": [
        [
          "두 경로가 독립적으로 실패하고 전환 자체가 항상 성공한다",
          "The paths fail independently and the failover itself always succeeds"
        ],
        [
          "두 경로가 같은 가용 영역을 공유한다",
          "Both paths share the same availability zone"
        ],
        [
          "두 경로의 가용성을 곱한다",
          "The two availabilities are multiplied"
        ],
        [
          "대체 경로가 주 경로보다 빨라야 한다",
          "The fallback must be faster than the primary"
        ]
      ],
      "explanation": [
        "1 − 0.01×0.01 = 0.9999는 실패가 독립일 때만 성립한다. 같은 영역을 공유하면 함께 실패하고, 가용성을 곱하는 것은 직렬 의존성 계산이다.",
        "1 − 0.01×0.01 = 0.9999 holds only for independent failures. A shared zone makes them fail together, and multiplying availabilities is the serial-dependency formula."
      ],
      "concept": "redundancy-independence",
      "reference": "https://sre.google/sre-book/availability-table/"
    }
  ]
} satisfies AuthoredLesson;
