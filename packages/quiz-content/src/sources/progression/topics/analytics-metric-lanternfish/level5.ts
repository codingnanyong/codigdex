import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "일관된 지표 정의: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Consistent metric definitions: Combine constraints into an action and verification plan."
  ],
  "example": "conversion = distinct converted eligible users / distinct eligible users\nwindow=[start,end); timezone=Asia/Seoul\nalign grain, filters, attribution and late-data policy",
  "questions": [
    {
      "prompt": [
        "분모 대상이 바뀌고 이전 지표와 비교해야 한다. 계획은?",
        "Eligibility changed and comparison with an earlier metric is needed. Which plan fits?"
      ],
      "choices": [
        [
          "정의 버전을 구분하고 공통 대상의 병행 계산으로 변화 원인을 검증한다",
          "Version the definition and verify differences by parallel computation on a common population"
        ],
        [
          "식별·병합 규칙을 명시하고 대표 교차 기기 사례의 고유 수를 검증한다",
          "Specify identification and merge rules and verify distinct counts on representative cross-device cases"
        ],
        [
          "반열린 공통 경계와 주 시작 기준을 정하고 경계 이벤트의 중복·누락을 대조한다",
          "Define shared half-open windows and week starts and reconcile duplicate or missing boundary events"
        ],
        [
          "잠정·확정·조정 정책을 구분하고 마감 전후 거래의 지표와 감사 기록을 검증한다",
          "Distinguish provisional, final and adjustment policies and verify metrics and audit records around close"
        ]
      ],
      "explanation": [
        "정의 버전을 구분하고 공통 대상의 병행 계산으로 변화 원인을 검증한다. 비율은 분자뿐 아니라 분모의 단위와 포함 기준에 달려 있다",
        "Version the definition and verify differences by parallel computation on a common population. A ratio depends on denominator units and eligibility as well as its numerator"
      ],
      "concept": "analytics-metric-lanternfish/metric-denominator",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "익명과 로그인 사용자가 섞이고 중복 기기가 있다. 계획은?",
        "Anonymous and logged-in users mix across duplicate devices. Which plan fits?"
      ],
      "choices": [
        [
          "식별·병합 규칙을 명시하고 대표 교차 기기 사례의 고유 수를 검증한다",
          "Specify identification and merge rules and verify distinct counts on representative cross-device cases"
        ],
        [
          "공유 적격 정의를 버전화하고 같은 입력에서 제외 집합과 비율을 대조한다",
          "Version a shared eligibility definition and reconcile excluded sets and ratios on identical input"
        ],
        [
          "지역·전사 시간대 정의를 구분하고 동일 사건의 변환·기간 포함을 검증한다",
          "Distinguish regional and company timezone definitions and verify conversion and inclusion for identical events"
        ],
        [
          "공유 창·접점 적격·동률 기준을 정하고 동일 여정의 귀속을 대조한다",
          "Define shared windows, eligible touches and tie rules and reconcile attribution on identical journeys"
        ]
      ],
      "explanation": [
        "식별·병합 규칙을 명시하고 대표 교차 기기 사례의 고유 수를 검증한다. 고유 수는 사용한 식별자와 병합 정책의 의미를 따른다",
        "Specify identification and merge rules and verify distinct counts on representative cross-device cases. Distinct counts follow the meaning of the identifier and merge policy used"
      ],
      "concept": "analytics-metric-lanternfish/metric-grain",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "팀마다 봇 제외 규칙이 다르다. 계획은?",
        "Teams use different bot-exclusion rules. Which plan fits?"
      ],
      "choices": [
        [
          "공유 적격 정의를 버전화하고 같은 입력에서 제외 집합과 비율을 대조한다",
          "Version a shared eligibility definition and reconcile excluded sets and ratios on identical input"
        ],
        [
          "반열린 공통 경계와 주 시작 기준을 정하고 경계 이벤트의 중복·누락을 대조한다",
          "Define shared half-open windows and week starts and reconcile duplicate or missing boundary events"
        ],
        [
          "분자·분모를 보존해 합산하고 원천 전체 계산과 일치하는지 검증한다",
          "Preserve and sum numerators and denominators and verify against a whole-source computation"
        ],
        [
          "환불 귀속 기간과 수정 정책을 정하고 교차 월 사례를 원장과 대조한다",
          "Define refund periods and correction policies and reconcile cross-month cases with the ledger"
        ]
      ],
      "explanation": [
        "공유 적격 정의를 버전화하고 같은 입력에서 제외 집합과 비율을 대조한다. 분모만 줄이면 같은 의미의 전환율을 유지하지 못할 수 있다",
        "Version a shared eligibility definition and reconcile excluded sets and ratios on identical input. Reducing only the denominator may change the meaning of conversion"
      ],
      "concept": "analytics-metric-lanternfish/consistent-metric-filters",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "일별·주별 합계를 일치시켜야 한다. 계획은?",
        "Daily and weekly totals must reconcile. Which plan fits?"
      ],
      "choices": [
        [
          "반열린 공통 경계와 주 시작 기준을 정하고 경계 이벤트의 중복·누락을 대조한다",
          "Define shared half-open windows and week starts and reconcile duplicate or missing boundary events"
        ],
        [
          "지역·전사 시간대 정의를 구분하고 동일 사건의 변환·기간 포함을 검증한다",
          "Distinguish regional and company timezone definitions and verify conversion and inclusion for identical events"
        ],
        [
          "잠정·확정·조정 정책을 구분하고 마감 전후 거래의 지표와 감사 기록을 검증한다",
          "Distinguish provisional, final and adjustment policies and verify metrics and audit records around close"
        ],
        [
          "병행 지표와 전환 주석을 제공하고 고정 기간의 차이·소비자 이행을 검증한다",
          "Provide parallel metrics and transition annotations and verify fixed-window differences and consumer migration"
        ]
      ],
      "explanation": [
        "반열린 공통 경계와 주 시작 기준을 정하고 경계 이벤트의 중복·누락을 대조한다. 연속 기간은 겹침과 빈틈 없이 같은 사건 범위를 분할해야 한다",
        "Define shared half-open windows and week starts and reconcile duplicate or missing boundary events. Adjacent periods should partition the same event scope without overlaps or gaps"
      ],
      "concept": "analytics-metric-lanternfish/metric-time-window-boundary",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "국가별 일 지표와 전사 보고가 필요하다. 계획은?",
        "Country-level daily metrics and company reporting are both required. Which plan fits?"
      ],
      "choices": [
        [
          "지역·전사 시간대 정의를 구분하고 동일 사건의 변환·기간 포함을 검증한다",
          "Distinguish regional and company timezone definitions and verify conversion and inclusion for identical events"
        ],
        [
          "분자·분모를 보존해 합산하고 원천 전체 계산과 일치하는지 검증한다",
          "Preserve and sum numerators and denominators and verify against a whole-source computation"
        ],
        [
          "공유 창·접점 적격·동률 기준을 정하고 동일 여정의 귀속을 대조한다",
          "Define shared windows, eligible touches and tie rules and reconcile attribution on identical journeys"
        ],
        [
          "정의 버전을 구분하고 공통 대상의 병행 계산으로 변화 원인을 검증한다",
          "Version the definition and verify differences by parallel computation on a common population"
        ]
      ],
      "explanation": [
        "지역·전사 시간대 정의를 구분하고 동일 사건의 변환·기간 포함을 검증한다. 표시 시간대 변경은 집계 날짜를 바꿀 수도 있다",
        "Distinguish regional and company timezone definitions and verify conversion and inclusion for identical events. Changing the timezone can also change aggregate dates"
      ],
      "concept": "analytics-metric-lanternfish/metric-timezone",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "국가별 비율로 전사 지표를 만들고 규모가 크게 다르다. 계획은?",
        "Country rates feed a company metric and sizes vary greatly. Which plan fits?"
      ],
      "choices": [
        [
          "분자·분모를 보존해 합산하고 원천 전체 계산과 일치하는지 검증한다",
          "Preserve and sum numerators and denominators and verify against a whole-source computation"
        ],
        [
          "잠정·확정·조정 정책을 구분하고 마감 전후 거래의 지표와 감사 기록을 검증한다",
          "Distinguish provisional, final and adjustment policies and verify metrics and audit records around close"
        ],
        [
          "환불 귀속 기간과 수정 정책을 정하고 교차 월 사례를 원장과 대조한다",
          "Define refund periods and correction policies and reconcile cross-month cases with the ledger"
        ],
        [
          "식별·병합 규칙을 명시하고 대표 교차 기기 사례의 고유 수를 검증한다",
          "Specify identification and merge rules and verify distinct counts on representative cross-device cases"
        ]
      ],
      "explanation": [
        "분자·분모를 보존해 합산하고 원천 전체 계산과 일치하는지 검증한다. 평균의 평균은 가중치와 정의가 맞을 때만 전체 지표가 된다",
        "Preserve and sum numerators and denominators and verify against a whole-source computation. An average of averages represents the whole only with appropriate weights and definitions"
      ],
      "concept": "analytics-metric-lanternfish/weighted-ratio",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "재무 마감 뒤 늦은 거래가 올 수 있다. 계획은?",
        "Late transactions can arrive after financial close. Which plan fits?"
      ],
      "choices": [
        [
          "잠정·확정·조정 정책을 구분하고 마감 전후 거래의 지표와 감사 기록을 검증한다",
          "Distinguish provisional, final and adjustment policies and verify metrics and audit records around close"
        ],
        [
          "공유 창·접점 적격·동률 기준을 정하고 동일 여정의 귀속을 대조한다",
          "Define shared windows, eligible touches and tie rules and reconcile attribution on identical journeys"
        ],
        [
          "병행 지표와 전환 주석을 제공하고 고정 기간의 차이·소비자 이행을 검증한다",
          "Provide parallel metrics and transition annotations and verify fixed-window differences and consumer migration"
        ],
        [
          "공유 적격 정의를 버전화하고 같은 입력에서 제외 집합과 비율을 대조한다",
          "Version a shared eligibility definition and reconcile excluded sets and ratios on identical input"
        ]
      ],
      "explanation": [
        "잠정·확정·조정 정책을 구분하고 마감 전후 거래의 지표와 감사 기록을 검증한다. 언제 관측한 지표인지도 과거 값의 의미에 영향을 준다",
        "Distinguish provisional, final and adjustment policies and verify metrics and audit records around close. When a metric was observed can affect the meaning of its historical value"
      ],
      "concept": "analytics-metric-lanternfish/late-event-policy",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "채널 성과 비교에서 귀속 창과 동률 규칙이 다르다. 계획은?",
        "Channel comparisons use different attribution windows and tie rules. Which plan fits?"
      ],
      "choices": [
        [
          "공유 창·접점 적격·동률 기준을 정하고 동일 여정의 귀속을 대조한다",
          "Define shared windows, eligible touches and tie rules and reconcile attribution on identical journeys"
        ],
        [
          "환불 귀속 기간과 수정 정책을 정하고 교차 월 사례를 원장과 대조한다",
          "Define refund periods and correction policies and reconcile cross-month cases with the ledger"
        ],
        [
          "정의 버전을 구분하고 공통 대상의 병행 계산으로 변화 원인을 검증한다",
          "Version the definition and verify differences by parallel computation on a common population"
        ],
        [
          "반열린 공통 경계와 주 시작 기준을 정하고 경계 이벤트의 중복·누락을 대조한다",
          "Define shared half-open windows and week starts and reconcile duplicate or missing boundary events"
        ]
      ],
      "explanation": [
        "공유 창·접점 적격·동률 기준을 정하고 동일 여정의 귀속을 대조한다. 귀속은 인과 효과 증명과 다른 계산 규칙이다",
        "Define shared windows, eligible touches and tie rules and reconcile attribution on identical journeys. Attribution is a calculation rule distinct from proof of causal effect"
      ],
      "concept": "analytics-metric-lanternfish/attribution-rule",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "환불은 다음 달에 발생하고 월별 순매출이 필요하다. 계획은?",
        "Refunds occur in the following month and monthly net revenue is required. Which plan fits?"
      ],
      "choices": [
        [
          "환불 귀속 기간과 수정 정책을 정하고 교차 월 사례를 원장과 대조한다",
          "Define refund periods and correction policies and reconcile cross-month cases with the ledger"
        ],
        [
          "병행 지표와 전환 주석을 제공하고 고정 기간의 차이·소비자 이행을 검증한다",
          "Provide parallel metrics and transition annotations and verify fixed-window differences and consumer migration"
        ],
        [
          "식별·병합 규칙을 명시하고 대표 교차 기기 사례의 고유 수를 검증한다",
          "Specify identification and merge rules and verify distinct counts on representative cross-device cases"
        ],
        [
          "지역·전사 시간대 정의를 구분하고 동일 사건의 변환·기간 포함을 검증한다",
          "Distinguish regional and company timezone definitions and verify conversion and inclusion for identical events"
        ]
      ],
      "explanation": [
        "환불 귀속 기간과 수정 정책을 정하고 교차 월 사례를 원장과 대조한다. 숫자 일치는 매출 구성 항목과 기간이 같을 때 의미 있다",
        "Define refund periods and correction policies and reconcile cross-month cases with the ledger. Numeric agreement matters when revenue components and periods align"
      ],
      "concept": "analytics-metric-lanternfish/revenue-definition",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "추세 연속성과 새 정의 도입이 모두 필요하다. 계획은?",
        "Trend continuity and a new definition are both needed. Which plan fits?"
      ],
      "choices": [
        [
          "병행 지표와 전환 주석을 제공하고 고정 기간의 차이·소비자 이행을 검증한다",
          "Provide parallel metrics and transition annotations and verify fixed-window differences and consumer migration"
        ],
        [
          "정의 버전을 구분하고 공통 대상의 병행 계산으로 변화 원인을 검증한다",
          "Version the definition and verify differences by parallel computation on a common population"
        ],
        [
          "공유 적격 정의를 버전화하고 같은 입력에서 제외 집합과 비율을 대조한다",
          "Version a shared eligibility definition and reconcile excluded sets and ratios on identical input"
        ],
        [
          "분자·분모를 보존해 합산하고 원천 전체 계산과 일치하는지 검증한다",
          "Preserve and sum numerators and denominators and verify against a whole-source computation"
        ]
      ],
      "explanation": [
        "병행 지표와 전환 주석을 제공하고 고정 기간의 차이·소비자 이행을 검증한다. 정의가 바뀐 수열을 설명 없이 이어 붙이면 추세를 오해할 수 있다",
        "Provide parallel metrics and transition annotations and verify fixed-window differences and consumer migration. Joining series across definition changes without explanation can mislead trend interpretation"
      ],
      "concept": "analytics-metric-lanternfish/metric-versioning",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    }
  ]
} satisfies AuthoredLesson;
