import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "일관된 지표 정의: 관측 증거로 가능한 원인을 좁힌다.",
    "Consistent metric definitions: Narrow explanations using observed evidence."
  ],
  "example": "conversion = distinct converted eligible users / distinct eligible users\nwindow=[start,end); timezone=Asia/Seoul\nalign grain, filters, attribution and late-data policy",
  "questions": [
    {
      "prompt": [
        "분자는 구매자, 분모는 세션 수다. 어떤 문제가 있는가?",
        "The numerator counts buyers while the denominator counts sessions. What is the issue?"
      ],
      "choices": [
        [
          "사용자 전환율이라는 이름과 계산 단위가 맞지 않는다",
          "The units do not match the named user-conversion metric"
        ],
        [
          "분자·분모가 같은 단위다",
          "Numerator and denominator share the same unit"
        ],
        [
          "세션과 사용자는 항상 같은 개수다",
          "Sessions and users always have equal counts"
        ],
        [
          "비율 이름만으로 계산은 일치한다",
          "A metric name guarantees consistent computation"
        ]
      ],
      "explanation": [
        "사용자 전환율이라는 이름과 계산 단위가 맞지 않는다. 비율은 분자뿐 아니라 분모의 단위와 포함 기준에 달려 있다",
        "The units do not match the named user-conversion metric. A ratio depends on denominator units and eligibility as well as its numerator"
      ],
      "concept": "analytics-metric-lanternfish/metric-denominator",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "주문 30건을 구매자 30명이라고 표시했다. 무엇을 확인할까?",
        "Thirty orders are labeled thirty buyers. What should be checked?"
      ],
      "choices": [
        [
          "이벤트 수와 고유 사용자 수의 구분이다",
          "The distinction between event count and distinct-user count"
        ],
        [
          "주문 30건이 사용자 30명을 증명한다",
          "Thirty orders prove thirty users"
        ],
        [
          "고유 사용자 수는 이벤트 수와 같다",
          "Distinct users equal events"
        ],
        [
          "반복 구매는 고유 수에 영향이 없다",
          "Repeat purchases are irrelevant to distinct-count interpretation"
        ]
      ],
      "explanation": [
        "이벤트 수와 고유 사용자 수의 구분이다. 고유 수는 사용한 식별자와 병합 정책의 의미를 따른다",
        "The distinction between event count and distinct-user count. Distinct counts follow the meaning of the identifier and merge policy used"
      ],
      "concept": "analytics-metric-lanternfish/metric-grain",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "분자가 분모보다 크고 내부 계정 구매가 분자에 남았다. 진단은?",
        "The numerator exceeds the denominator and internal purchases remain in the numerator. What is supported?"
      ],
      "choices": [
        [
          "대상 필터 불일치를 조사해야 한다",
          "An eligibility-filter mismatch needs investigation"
        ],
        [
          "높은 비율이 실제 전환 개선을 증명한다",
          "The high ratio proves improved conversion"
        ],
        [
          "분모보다 큰 분자가 항상 유효하다",
          "A numerator above its denominator is always valid"
        ],
        [
          "내부 계정 필터는 비율과 무관하다",
          "Internal-account filters are irrelevant to the ratio"
        ]
      ],
      "explanation": [
        "대상 필터 불일치를 조사해야 한다. 분모만 줄이면 같은 의미의 전환율을 유지하지 못할 수 있다",
        "An eligibility-filter mismatch needs investigation. Reducing only the denominator may change the meaning of conversion"
      ],
      "concept": "analytics-metric-lanternfish/consistent-metric-filters",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "연속 구간 양끝을 모두 포함해 자정 이벤트가 두 번 집계됐다. 원인은?",
        "Both ends of adjacent windows are inclusive and a midnight event is counted twice. What is supported?"
      ],
      "choices": [
        [
          "경계 포함 규칙이 기간 간 중복을 만들었다",
          "Inclusive endpoint rules created overlap between periods"
        ],
        [
          "자정 사건이 반드시 두 번 발생했다",
          "The midnight event must have occurred twice"
        ],
        [
          "기간 경계는 중복에 영향이 없다",
          "Window boundaries cannot cause duplicates"
        ],
        [
          "중복은 모두 원천 중복이다",
          "All duplication is source duplication"
        ]
      ],
      "explanation": [
        "경계 포함 규칙이 기간 간 중복을 만들었다. 연속 기간은 겹침과 빈틈 없이 같은 사건 범위를 분할해야 한다",
        "Inclusive endpoint rules created overlap between periods. Adjacent periods should partition the same event scope without overlaps or gaps"
      ],
      "concept": "analytics-metric-lanternfish/metric-time-window-boundary",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "같은 이벤트가 UTC와 서울 보고서에서 다른 날짜다. 진단은?",
        "One event has different dates in UTC and Seoul reports. What is supported?"
      ],
      "choices": [
        [
          "시간대별 날짜 경계 차이를 확인해야 한다",
          "Timezone-specific date boundaries need checking"
        ],
        [
          "같은 사건이면 날짜도 같아야 한다",
          "The same event must have one calendar date"
        ],
        [
          "서울 집계가 반드시 잘못됐다",
          "Seoul aggregation must be wrong"
        ],
        [
          "표시 시간대는 집계에 영향이 없다",
          "Display timezone cannot affect aggregation"
        ]
      ],
      "explanation": [
        "시간대별 날짜 경계 차이를 확인해야 한다. 표시 시간대 변경은 집계 날짜를 바꿀 수도 있다",
        "Timezone-specific date boundaries need checking. Changing the timezone can also change aggregate dates"
      ],
      "concept": "analytics-metric-lanternfish/metric-timezone",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "크기 다른 집단의 전환율을 단순 평균했다. 어떤 한계인가?",
        "Conversion rates of unequal-size groups are averaged directly. What is the limitation?"
      ],
      "choices": [
        [
          "분모 크기를 무시해 전체 비율과 달라질 수 있다",
          "Ignoring denominator sizes can differ from the overall ratio"
        ],
        [
          "단순 평균이 전체 비율을 보장한다",
          "A simple mean guarantees the overall ratio"
        ],
        [
          "분모 크기는 비율 합산과 무관하다",
          "Denominator size is irrelevant to aggregation"
        ],
        [
          "집단 비중은 모두 동일하다",
          "All group weights are identical"
        ]
      ],
      "explanation": [
        "분모 크기를 무시해 전체 비율과 달라질 수 있다. 평균의 평균은 가중치와 정의가 맞을 때만 전체 지표가 된다",
        "Ignoring denominator sizes can differ from the overall ratio. An average of averages represents the whole only with appropriate weights and definitions"
      ],
      "concept": "analytics-metric-lanternfish/weighted-ratio",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "매일 같은 과거 매출이 달라지고 늦은 데이터가 들어온다. 무엇을 조사할까?",
        "Past daily revenue changes as late data arrive. What should be investigated?"
      ],
      "choices": [
        [
          "지연 도착·수정 정책과 재계산 범위를 확인한다",
          "Check late-arrival and correction policies and recomputation scope"
        ],
        [
          "과거 값 변화는 반드시 코드 오류다",
          "Historical changes necessarily prove a code defect"
        ],
        [
          "늦은 자료는 과거 지표에 영향이 없다",
          "Late data cannot affect past metrics"
        ],
        [
          "도착일과 사건일이 항상 같다",
          "Arrival date always equals event date"
        ]
      ],
      "explanation": [
        "지연 도착·수정 정책과 재계산 범위를 확인한다. 언제 관측한 지표인지도 과거 값의 의미에 영향을 준다",
        "Check late-arrival and correction policies and recomputation scope. When a metric was observed can affect the meaning of its historical value"
      ],
      "concept": "analytics-metric-lanternfish/late-event-policy",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "한 보고서는 첫 접점, 다른 보고서는 마지막 접점이다. 차이의 해석은?",
        "One report uses first touch and another last touch. How should the difference be interpreted?"
      ],
      "choices": [
        [
          "동일 성과도 서로 다른 귀속 정의로 나뉠 수 있다",
          "The same outcome can be allocated differently under different attribution definitions"
        ],
        [
          "동일 이름이 동일 귀속을 보장한다",
          "The same name guarantees the same attribution"
        ],
        [
          "첫 접점이 실제 인과 효과를 증명한다",
          "First touch proves causal effect"
        ],
        [
          "마지막 접점과 첫 접점은 항상 같다",
          "Last and first touch are always identical"
        ]
      ],
      "explanation": [
        "동일 성과도 서로 다른 귀속 정의로 나뉠 수 있다. 귀속은 인과 효과 증명과 다른 계산 규칙이다",
        "The same outcome can be allocated differently under different attribution definitions. Attribution is a calculation rule distinct from proof of causal effect"
      ],
      "concept": "analytics-metric-lanternfish/attribution-rule",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "한 팀은 총액, 다른 팀은 환불 후 금액을 매출이라 부른다. 진단은?",
        "One team calls gross amount revenue and another uses amount after refunds. What is supported?"
      ],
      "choices": [
        [
          "같은 이름에 서로 다른 업무 정의를 사용한다",
          "The same name is being used for different business definitions"
        ],
        [
          "계산 정의는 동일하고 데이터만 틀렸다",
          "Definitions match and only data are wrong"
        ],
        [
          "환불 포함 여부는 매출에 영향이 없다",
          "Refund inclusion cannot affect revenue"
        ],
        [
          "같은 지표 이름이 의미를 보장한다",
          "A shared name guarantees shared meaning"
        ]
      ],
      "explanation": [
        "같은 이름에 서로 다른 업무 정의를 사용한다. 숫자 일치는 매출 구성 항목과 기간이 같을 때 의미 있다",
        "The same name is being used for different business definitions. Numeric agreement matters when revenue components and periods align"
      ],
      "concept": "analytics-metric-lanternfish/revenue-definition",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "배포 날짜에 지표가 급증하고 정의도 바뀌었다. 원인 해석은?",
        "A metric surges on deployment day and its definition also changes. How should this be interpreted?"
      ],
      "choices": [
        [
          "실제 행동 변화와 정의 효과를 분리해야 한다",
          "Separate behavioral change from definition effects"
        ],
        [
          "급증이 행동 변화만을 증명한다",
          "The surge proves behavioral change alone"
        ],
        [
          "정의 변경은 시계열과 무관하다",
          "Definition changes are irrelevant to the series"
        ],
        [
          "새 정의가 구 추세를 자동 보존한다",
          "The new definition automatically preserves the old trend"
        ]
      ],
      "explanation": [
        "실제 행동 변화와 정의 효과를 분리해야 한다. 정의가 바뀐 수열을 설명 없이 이어 붙이면 추세를 오해할 수 있다",
        "Separate behavioral change from definition effects. Joining series across definition changes without explanation can mislead trend interpretation"
      ],
      "concept": "analytics-metric-lanternfish/metric-versioning",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    }
  ]
} satisfies AuthoredLesson;
