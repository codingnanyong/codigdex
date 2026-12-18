import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "일관된 지표 정의: 기본 역할을 구분한다.",
    "Consistent metric definitions: Distinguish basic roles."
  ],
  "example": "conversion = distinct converted eligible users / distinct eligible users\nwindow=[start,end); timezone=Asia/Seoul\nalign grain, filters, attribution and late-data policy",
  "questions": [
    {
      "prompt": [
        "지표 분모의 역할은?",
        "What is the role of a metric denominator?"
      ],
      "choices": [
        [
          "비율의 기준이 되는 대상 집합이다",
          "The reference population for a ratio"
        ],
        [
          "무엇을 한 개로 세는지 정한다",
          "Define what is counted as one unit"
        ],
        [
          "이벤트를 어느 기간에 포함하는지 정한다",
          "Define which events belong to a period"
        ],
        [
          "지연 도착이 과거 지표를 어떻게 바꾸는지 정한다",
          "Define how delayed arrivals affect historical metrics"
        ]
      ],
      "explanation": [
        "비율의 기준이 되는 대상 집합이다. 비율은 분자뿐 아니라 분모의 단위와 포함 기준에 달려 있다",
        "The reference population for a ratio. A ratio depends on denominator units and eligibility as well as its numerator"
      ],
      "concept": "analytics-metric-lanternfish/metric-denominator",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "집계 단위의 역할은?",
        "What is the role of metric grain?"
      ],
      "choices": [
        [
          "무엇을 한 개로 세는지 정한다",
          "Define what is counted as one unit"
        ],
        [
          "분자와 분모의 대상 범위를 맞춘다",
          "Align numerator and denominator scope"
        ],
        [
          "날짜와 기간을 계산할 지역 시간을 정한다",
          "Define the local time used for dates and periods"
        ],
        [
          "성과를 어느 접점이나 집단에 연결할지 정한다",
          "Define which touchpoint or group receives credit for an outcome"
        ]
      ],
      "explanation": [
        "무엇을 한 개로 세는지 정한다. 고유 수는 사용한 식별자와 병합 정책의 의미를 따른다",
        "Define what is counted as one unit. Distinct counts follow the meaning of the identifier and merge policy used"
      ],
      "concept": "analytics-metric-lanternfish/metric-grain",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "공통 필터의 역할은?",
        "What is the role of consistent metric filters?"
      ],
      "choices": [
        [
          "분자와 분모의 대상 범위를 맞춘다",
          "Align numerator and denominator scope"
        ],
        [
          "이벤트를 어느 기간에 포함하는지 정한다",
          "Define which events belong to a period"
        ],
        [
          "부분 비율 대신 공통 분자·분모 합으로 전체를 구한다",
          "Compute the overall ratio from summed numerators and denominators"
        ],
        [
          "취소·환불·세금 등의 포함 기준을 정한다",
          "Define inclusion of cancellations, refunds and taxes"
        ]
      ],
      "explanation": [
        "분자와 분모의 대상 범위를 맞춘다. 분모만 줄이면 같은 의미의 전환율을 유지하지 못할 수 있다",
        "Align numerator and denominator scope. Reducing only the denominator may change the meaning of conversion"
      ],
      "concept": "analytics-metric-lanternfish/consistent-metric-filters",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "기간 경계의 역할은?",
        "What is the role of a metric time-window boundary?"
      ],
      "choices": [
        [
          "이벤트를 어느 기간에 포함하는지 정한다",
          "Define which events belong to a period"
        ],
        [
          "날짜와 기간을 계산할 지역 시간을 정한다",
          "Define the local time used for dates and periods"
        ],
        [
          "지연 도착이 과거 지표를 어떻게 바꾸는지 정한다",
          "Define how delayed arrivals affect historical metrics"
        ],
        [
          "정의 변경과 영향·이행을 추적한다",
          "Track definition changes, impact and migration"
        ]
      ],
      "explanation": [
        "이벤트를 어느 기간에 포함하는지 정한다. 연속 기간은 겹침과 빈틈 없이 같은 사건 범위를 분할해야 한다",
        "Define which events belong to a period. Adjacent periods should partition the same event scope without overlaps or gaps"
      ],
      "concept": "analytics-metric-lanternfish/metric-time-window-boundary",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "시간대 정의의 역할은?",
        "What is the role of a metric timezone?"
      ],
      "choices": [
        [
          "날짜와 기간을 계산할 지역 시간을 정한다",
          "Define the local time used for dates and periods"
        ],
        [
          "부분 비율 대신 공통 분자·분모 합으로 전체를 구한다",
          "Compute the overall ratio from summed numerators and denominators"
        ],
        [
          "성과를 어느 접점이나 집단에 연결할지 정한다",
          "Define which touchpoint or group receives credit for an outcome"
        ],
        [
          "비율의 기준이 되는 대상 집합이다",
          "The reference population for a ratio"
        ]
      ],
      "explanation": [
        "날짜와 기간을 계산할 지역 시간을 정한다. 표시 시간대 변경은 집계 날짜를 바꿀 수도 있다",
        "Define the local time used for dates and periods. Changing the timezone can also change aggregate dates"
      ],
      "concept": "analytics-metric-lanternfish/metric-timezone",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "가중 비율의 역할은?",
        "What is the role of a weighted ratio?"
      ],
      "choices": [
        [
          "부분 비율 대신 공통 분자·분모 합으로 전체를 구한다",
          "Compute the overall ratio from summed numerators and denominators"
        ],
        [
          "지연 도착이 과거 지표를 어떻게 바꾸는지 정한다",
          "Define how delayed arrivals affect historical metrics"
        ],
        [
          "취소·환불·세금 등의 포함 기준을 정한다",
          "Define inclusion of cancellations, refunds and taxes"
        ],
        [
          "무엇을 한 개로 세는지 정한다",
          "Define what is counted as one unit"
        ]
      ],
      "explanation": [
        "부분 비율 대신 공통 분자·분모 합으로 전체를 구한다. 평균의 평균은 가중치와 정의가 맞을 때만 전체 지표가 된다",
        "Compute the overall ratio from summed numerators and denominators. An average of averages represents the whole only with appropriate weights and definitions"
      ],
      "concept": "analytics-metric-lanternfish/weighted-ratio",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "늦은 이벤트 정책의 역할은?",
        "What is the role of a late-event policy?"
      ],
      "choices": [
        [
          "지연 도착이 과거 지표를 어떻게 바꾸는지 정한다",
          "Define how delayed arrivals affect historical metrics"
        ],
        [
          "성과를 어느 접점이나 집단에 연결할지 정한다",
          "Define which touchpoint or group receives credit for an outcome"
        ],
        [
          "정의 변경과 영향·이행을 추적한다",
          "Track definition changes, impact and migration"
        ],
        [
          "분자와 분모의 대상 범위를 맞춘다",
          "Align numerator and denominator scope"
        ]
      ],
      "explanation": [
        "지연 도착이 과거 지표를 어떻게 바꾸는지 정한다. 언제 관측한 지표인지도 과거 값의 의미에 영향을 준다",
        "Define how delayed arrivals affect historical metrics. When a metric was observed can affect the meaning of its historical value"
      ],
      "concept": "analytics-metric-lanternfish/late-event-policy",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "귀속 규칙의 역할은?",
        "What is the role of an attribution rule?"
      ],
      "choices": [
        [
          "성과를 어느 접점이나 집단에 연결할지 정한다",
          "Define which touchpoint or group receives credit for an outcome"
        ],
        [
          "취소·환불·세금 등의 포함 기준을 정한다",
          "Define inclusion of cancellations, refunds and taxes"
        ],
        [
          "비율의 기준이 되는 대상 집합이다",
          "The reference population for a ratio"
        ],
        [
          "이벤트를 어느 기간에 포함하는지 정한다",
          "Define which events belong to a period"
        ]
      ],
      "explanation": [
        "성과를 어느 접점이나 집단에 연결할지 정한다. 귀속은 인과 효과 증명과 다른 계산 규칙이다",
        "Define which touchpoint or group receives credit for an outcome. Attribution is a calculation rule distinct from proof of causal effect"
      ],
      "concept": "analytics-metric-lanternfish/attribution-rule",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "매출 정의의 역할은?",
        "What is the role of a revenue definition?"
      ],
      "choices": [
        [
          "취소·환불·세금 등의 포함 기준을 정한다",
          "Define inclusion of cancellations, refunds and taxes"
        ],
        [
          "정의 변경과 영향·이행을 추적한다",
          "Track definition changes, impact and migration"
        ],
        [
          "무엇을 한 개로 세는지 정한다",
          "Define what is counted as one unit"
        ],
        [
          "날짜와 기간을 계산할 지역 시간을 정한다",
          "Define the local time used for dates and periods"
        ]
      ],
      "explanation": [
        "취소·환불·세금 등의 포함 기준을 정한다. 숫자 일치는 매출 구성 항목과 기간이 같을 때 의미 있다",
        "Define inclusion of cancellations, refunds and taxes. Numeric agreement matters when revenue components and periods align"
      ],
      "concept": "analytics-metric-lanternfish/revenue-definition",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "지표 버전 관리의 역할은?",
        "What is the role of metric versioning?"
      ],
      "choices": [
        [
          "정의 변경과 영향·이행을 추적한다",
          "Track definition changes, impact and migration"
        ],
        [
          "비율의 기준이 되는 대상 집합이다",
          "The reference population for a ratio"
        ],
        [
          "분자와 분모의 대상 범위를 맞춘다",
          "Align numerator and denominator scope"
        ],
        [
          "부분 비율 대신 공통 분자·분모 합으로 전체를 구한다",
          "Compute the overall ratio from summed numerators and denominators"
        ]
      ],
      "explanation": [
        "정의 변경과 영향·이행을 추적한다. 정의가 바뀐 수열을 설명 없이 이어 붙이면 추세를 오해할 수 있다",
        "Track definition changes, impact and migration. Joining series across definition changes without explanation can mislead trend interpretation"
      ],
      "concept": "analytics-metric-lanternfish/metric-versioning",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    }
  ]
} satisfies AuthoredLesson;
