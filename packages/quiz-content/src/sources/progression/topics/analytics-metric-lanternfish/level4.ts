import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "일관된 지표 정의: 경계와 실패 조건을 검증한다.",
    "Consistent metric definitions: Verify boundaries and failure conditions."
  ],
  "example": "conversion = distinct converted eligible users / distinct eligible users\nwindow=[start,end); timezone=Asia/Seoul\nalign grain, filters, attribution and late-data policy",
  "questions": [
    {
      "prompt": [
        "보통 사례만 시험했다. 빠진 분모 경계 검증은?",
        "Only ordinary cases were tested. Which denominator boundary is missing?"
      ],
      "choices": [
        [
          "분모 0과 분자 대상이 분모에 속하지 않는 사례를 확인한다",
          "Check zero denominator and numerator members outside the denominator population"
        ],
        [
          "반복 구매·여러 기기·고객 키 병합에서 고유 수를 확인한다",
          "Check distinct counts for repeat purchases, multiple devices and customer-key merges"
        ],
        [
          "시작 직전·시작·종료 직전·종료의 포함 여부를 확인한다",
          "Check inclusion just before start, at start, just before end and at end"
        ],
        [
          "허용 지연 직전·직후와 정정 이벤트의 과거 반영을 확인한다",
          "Check historical handling just before and after lateness limits and for correction events"
        ]
      ],
      "explanation": [
        "분모 0과 분자 대상이 분모에 속하지 않는 사례를 확인한다. 비율은 분자뿐 아니라 분모의 단위와 포함 기준에 달려 있다",
        "Check zero denominator and numerator members outside the denominator population. A ratio depends on denominator units and eligibility as well as its numerator"
      ],
      "concept": "analytics-metric-lanternfish/metric-denominator",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "한 번 구매 사용자만 시험했다. 빠진 단위 경계는?",
        "Only users with one purchase were tested. Which grain boundary is missing?"
      ],
      "choices": [
        [
          "반복 구매·여러 기기·고객 키 병합에서 고유 수를 확인한다",
          "Check distinct counts for repeat purchases, multiple devices and customer-key merges"
        ],
        [
          "내부·봇·제외 계정의 분자·분모 포함 여부를 함께 확인한다",
          "Check numerator and denominator inclusion for internal, bot and excluded accounts"
        ],
        [
          "자정·월말·해당 지역 일광절약 전환의 날짜 분류를 확인한다",
          "Check date classification at midnight, month-end and applicable daylight-saving transitions"
        ],
        [
          "다중 접점·동시 시각·귀속 창 밖·접점 없음의 처리를 확인한다",
          "Check multiple touchpoints, timestamp ties, out-of-window and no-touchpoint cases"
        ]
      ],
      "explanation": [
        "반복 구매·여러 기기·고객 키 병합에서 고유 수를 확인한다. 고유 수는 사용한 식별자와 병합 정책의 의미를 따른다",
        "Check distinct counts for repeat purchases, multiple devices and customer-key merges. Distinct counts follow the meaning of the identifier and merge policy used"
      ],
      "concept": "analytics-metric-lanternfish/metric-grain",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "외부 사용자만 시험했다. 빠진 필터 경계는?",
        "Only external users were tested. Which filter boundary is missing?"
      ],
      "choices": [
        [
          "내부·봇·제외 계정의 분자·분모 포함 여부를 함께 확인한다",
          "Check numerator and denominator inclusion for internal, bot and excluded accounts"
        ],
        [
          "시작 직전·시작·종료 직전·종료의 포함 여부를 확인한다",
          "Check inclusion just before start, at start, just before end and at end"
        ],
        [
          "크기가 매우 다른 집단과 분모 0 집단의 합산 규칙을 확인한다",
          "Check aggregation rules for very unequal groups and zero-denominator groups"
        ],
        [
          "부분 환불·취소·세금·통화 환산의 포함과 기간을 확인한다",
          "Check inclusion and periods for partial refunds, cancellations, taxes and currency conversion"
        ]
      ],
      "explanation": [
        "내부·봇·제외 계정의 분자·분모 포함 여부를 함께 확인한다. 분모만 줄이면 같은 의미의 전환율을 유지하지 못할 수 있다",
        "Check numerator and denominator inclusion for internal, bot and excluded accounts. Reducing only the denominator may change the meaning of conversion"
      ],
      "concept": "analytics-metric-lanternfish/consistent-metric-filters",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "기간 내부만 시험했다. 빠진 경계 검증은?",
        "Only interior timestamps were tested. Which boundary verification is missing?"
      ],
      "choices": [
        [
          "시작 직전·시작·종료 직전·종료의 포함 여부를 확인한다",
          "Check inclusion just before start, at start, just before end and at end"
        ],
        [
          "자정·월말·해당 지역 일광절약 전환의 날짜 분류를 확인한다",
          "Check date classification at midnight, month-end and applicable daylight-saving transitions"
        ],
        [
          "허용 지연 직전·직후와 정정 이벤트의 과거 반영을 확인한다",
          "Check historical handling just before and after lateness limits and for correction events"
        ],
        [
          "같은 고정 기간에서 구·신 정의의 차이와 영향 대시보드를 확인한다",
          "Compare old and new definitions over the same fixed period and inspect affected dashboards"
        ]
      ],
      "explanation": [
        "시작 직전·시작·종료 직전·종료의 포함 여부를 확인한다. 연속 기간은 겹침과 빈틈 없이 같은 사건 범위를 분할해야 한다",
        "Check inclusion just before start, at start, just before end and at end. Adjacent periods should partition the same event scope without overlaps or gaps"
      ],
      "concept": "analytics-metric-lanternfish/metric-time-window-boundary",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "낮 시간만 시험했다. 빠진 시간대 경계는?",
        "Only daytime events were tested. Which timezone boundary is missing?"
      ],
      "choices": [
        [
          "자정·월말·해당 지역 일광절약 전환의 날짜 분류를 확인한다",
          "Check date classification at midnight, month-end and applicable daylight-saving transitions"
        ],
        [
          "크기가 매우 다른 집단과 분모 0 집단의 합산 규칙을 확인한다",
          "Check aggregation rules for very unequal groups and zero-denominator groups"
        ],
        [
          "다중 접점·동시 시각·귀속 창 밖·접점 없음의 처리를 확인한다",
          "Check multiple touchpoints, timestamp ties, out-of-window and no-touchpoint cases"
        ],
        [
          "분모 0과 분자 대상이 분모에 속하지 않는 사례를 확인한다",
          "Check zero denominator and numerator members outside the denominator population"
        ]
      ],
      "explanation": [
        "자정·월말·해당 지역 일광절약 전환의 날짜 분류를 확인한다. 표시 시간대 변경은 집계 날짜를 바꿀 수도 있다",
        "Check date classification at midnight, month-end and applicable daylight-saving transitions. Changing the timezone can also change aggregate dates"
      ],
      "concept": "analytics-metric-lanternfish/metric-timezone",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "같은 크기 집단만 시험했다. 빠진 집계 경계는?",
        "Only equally sized groups were tested. Which aggregation boundary is missing?"
      ],
      "choices": [
        [
          "크기가 매우 다른 집단과 분모 0 집단의 합산 규칙을 확인한다",
          "Check aggregation rules for very unequal groups and zero-denominator groups"
        ],
        [
          "허용 지연 직전·직후와 정정 이벤트의 과거 반영을 확인한다",
          "Check historical handling just before and after lateness limits and for correction events"
        ],
        [
          "부분 환불·취소·세금·통화 환산의 포함과 기간을 확인한다",
          "Check inclusion and periods for partial refunds, cancellations, taxes and currency conversion"
        ],
        [
          "반복 구매·여러 기기·고객 키 병합에서 고유 수를 확인한다",
          "Check distinct counts for repeat purchases, multiple devices and customer-key merges"
        ]
      ],
      "explanation": [
        "크기가 매우 다른 집단과 분모 0 집단의 합산 규칙을 확인한다. 평균의 평균은 가중치와 정의가 맞을 때만 전체 지표가 된다",
        "Check aggregation rules for very unequal groups and zero-denominator groups. An average of averages represents the whole only with appropriate weights and definitions"
      ],
      "concept": "analytics-metric-lanternfish/weighted-ratio",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "정시 데이터만 시험했다. 빠진 지연 경계는?",
        "Only on-time data were tested. Which lateness boundary is missing?"
      ],
      "choices": [
        [
          "허용 지연 직전·직후와 정정 이벤트의 과거 반영을 확인한다",
          "Check historical handling just before and after lateness limits and for correction events"
        ],
        [
          "다중 접점·동시 시각·귀속 창 밖·접점 없음의 처리를 확인한다",
          "Check multiple touchpoints, timestamp ties, out-of-window and no-touchpoint cases"
        ],
        [
          "같은 고정 기간에서 구·신 정의의 차이와 영향 대시보드를 확인한다",
          "Compare old and new definitions over the same fixed period and inspect affected dashboards"
        ],
        [
          "내부·봇·제외 계정의 분자·분모 포함 여부를 함께 확인한다",
          "Check numerator and denominator inclusion for internal, bot and excluded accounts"
        ]
      ],
      "explanation": [
        "허용 지연 직전·직후와 정정 이벤트의 과거 반영을 확인한다. 언제 관측한 지표인지도 과거 값의 의미에 영향을 준다",
        "Check historical handling just before and after lateness limits and for correction events. When a metric was observed can affect the meaning of its historical value"
      ],
      "concept": "analytics-metric-lanternfish/late-event-policy",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "접점 하나만 시험했다. 빠진 귀속 경계는?",
        "Only single-touchpoint cases were tested. Which attribution boundary is missing?"
      ],
      "choices": [
        [
          "다중 접점·동시 시각·귀속 창 밖·접점 없음의 처리를 확인한다",
          "Check multiple touchpoints, timestamp ties, out-of-window and no-touchpoint cases"
        ],
        [
          "부분 환불·취소·세금·통화 환산의 포함과 기간을 확인한다",
          "Check inclusion and periods for partial refunds, cancellations, taxes and currency conversion"
        ],
        [
          "분모 0과 분자 대상이 분모에 속하지 않는 사례를 확인한다",
          "Check zero denominator and numerator members outside the denominator population"
        ],
        [
          "시작 직전·시작·종료 직전·종료의 포함 여부를 확인한다",
          "Check inclusion just before start, at start, just before end and at end"
        ]
      ],
      "explanation": [
        "다중 접점·동시 시각·귀속 창 밖·접점 없음의 처리를 확인한다. 귀속은 인과 효과 증명과 다른 계산 규칙이다",
        "Check multiple touchpoints, timestamp ties, out-of-window and no-touchpoint cases. Attribution is a calculation rule distinct from proof of causal effect"
      ],
      "concept": "analytics-metric-lanternfish/attribution-rule",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "판매만 시험했다. 빠진 매출 경계는?",
        "Only sales were tested. Which revenue boundary is missing?"
      ],
      "choices": [
        [
          "부분 환불·취소·세금·통화 환산의 포함과 기간을 확인한다",
          "Check inclusion and periods for partial refunds, cancellations, taxes and currency conversion"
        ],
        [
          "같은 고정 기간에서 구·신 정의의 차이와 영향 대시보드를 확인한다",
          "Compare old and new definitions over the same fixed period and inspect affected dashboards"
        ],
        [
          "반복 구매·여러 기기·고객 키 병합에서 고유 수를 확인한다",
          "Check distinct counts for repeat purchases, multiple devices and customer-key merges"
        ],
        [
          "자정·월말·해당 지역 일광절약 전환의 날짜 분류를 확인한다",
          "Check date classification at midnight, month-end and applicable daylight-saving transitions"
        ]
      ],
      "explanation": [
        "부분 환불·취소·세금·통화 환산의 포함과 기간을 확인한다. 숫자 일치는 매출 구성 항목과 기간이 같을 때 의미 있다",
        "Check inclusion and periods for partial refunds, cancellations, taxes and currency conversion. Numeric agreement matters when revenue components and periods align"
      ],
      "concept": "analytics-metric-lanternfish/revenue-definition",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "새 정의의 최근 기간만 시험했다. 빠진 버전 검증은?",
        "Only a recent window of the new definition was tested. Which version verification is missing?"
      ],
      "choices": [
        [
          "같은 고정 기간에서 구·신 정의의 차이와 영향 대시보드를 확인한다",
          "Compare old and new definitions over the same fixed period and inspect affected dashboards"
        ],
        [
          "분모 0과 분자 대상이 분모에 속하지 않는 사례를 확인한다",
          "Check zero denominator and numerator members outside the denominator population"
        ],
        [
          "내부·봇·제외 계정의 분자·분모 포함 여부를 함께 확인한다",
          "Check numerator and denominator inclusion for internal, bot and excluded accounts"
        ],
        [
          "크기가 매우 다른 집단과 분모 0 집단의 합산 규칙을 확인한다",
          "Check aggregation rules for very unequal groups and zero-denominator groups"
        ]
      ],
      "explanation": [
        "같은 고정 기간에서 구·신 정의의 차이와 영향 대시보드를 확인한다. 정의가 바뀐 수열을 설명 없이 이어 붙이면 추세를 오해할 수 있다",
        "Compare old and new definitions over the same fixed period and inspect affected dashboards. Joining series across definition changes without explanation can mislead trend interpretation"
      ],
      "concept": "analytics-metric-lanternfish/metric-versioning",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    }
  ]
} satisfies AuthoredLesson;
