import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "지표의 단위·분자·분모·집계 의미를 구분합니다.",
    "Distinguish metric units, numerators, denominators and aggregation."
  ],
  "example": "conversion = completed eligible orders / eligible sessions",
  "questions": [
    {
      "prompt": [
        "매출 합계가 나타내는 것은?",
        "What does total revenue measure?"
      ],
      "choices": [
        [
          "정의된 범위의 판매 금액 합",
          "The sum of sales amounts in a defined scope"
        ],
        [
          "고객 수만",
          "Only customer count"
        ],
        [
          "상품 종류 수만",
          "Only the count of product types"
        ],
        [
          "방문자 이름 목록",
          "A list of visitor names"
        ]
      ],
      "explanation": [
        "금액 지표는 합산 범위와 통화 정의가 필요합니다.",
        "A monetary metric needs defined scope and currency."
      ],
      "concept": "bi-metric-revenue",
      "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures"
    },
    {
      "prompt": [
        "전환율의 분모가 세션이라면 필요한 분자는?",
        "If sessions are the conversion-rate denominator, which numerator fits a session-conversion definition?"
      ],
      "choices": [
        [
          "전환한 적격 세션 수",
          "Eligible sessions that converted"
        ],
        [
          "전체 상품 수",
          "All products"
        ],
        [
          "전체 재고 수",
          "All stock items"
        ],
        [
          "전환과 무관한 직원 수",
          "Employees unrelated to conversion"
        ]
      ],
      "explanation": [
        "분자와 분모는 같은 대상 범위를 가져야 합니다.",
        "Numerator and denominator must refer to the same scoped entities."
      ],
      "concept": "bi-metric-denominator",
      "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures"
    },
    {
      "prompt": [
        "주문 한 건당 평균 금액의 계산은?",
        "How is average value per order calculated?"
      ],
      "choices": [
        [
          "주문 금액 합 나누기 주문 수",
          "Total order amount divided by order count"
        ],
        [
          "고객 수 나누기 주문 금액",
          "Customer count divided by order amount"
        ],
        [
          "주문 수 곱하기 방문 수",
          "Order count times visits"
        ],
        [
          "가장 큰 주문 금액만",
          "Only the largest order amount"
        ]
      ],
      "explanation": [
        "같은 범위의 금액을 주문 수로 나눕니다.",
        "Divide amount by order count within the same scope."
      ],
      "concept": "bi-metric-aov",
      "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures"
    },
    {
      "prompt": [
        "고객 ID가 여러 주문에 반복된다. 고객 수 지표에 맞는 집계는?",
        "Customer IDs repeat across orders. Which aggregation fits a customer-count metric?"
      ],
      "choices": [
        [
          "고객 ID 고유 개수",
          "Distinct count of customer IDs"
        ],
        [
          "주문 행 수",
          "Order-row count"
        ],
        [
          "ID 숫자의 합",
          "Sum of numeric IDs"
        ],
        [
          "ID의 평균",
          "Average ID"
        ]
      ],
      "explanation": [
        "반복 거래와 고유 고객을 구별해야 합니다.",
        "Distinguish repeated transactions from unique customers."
      ],
      "concept": "bi-metric-distinct",
      "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures"
    },
    {
      "prompt": [
        "지표의 grain은 무엇을 말하는가?",
        "What does metric grain describe?"
      ],
      "choices": [
        [
          "한 행 또는 관측이 나타내는 세부 수준",
          "The level of detail represented by a row or observation"
        ],
        [
          "대시보드 글꼴 크기",
          "Dashboard font size"
        ],
        [
          "새로고침 담당자",
          "Refresh owner"
        ],
        [
          "시각화 팔레트",
          "Visualization palette"
        ]
      ],
      "explanation": [
        "주문별·일별 등 관측 단위를 정의합니다.",
        "It defines the observation unit, such as order or day."
      ],
      "concept": "bi-metric-grain",
      "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures"
    },
    {
      "prompt": [
        "정의된 KPI 목표 95%와 실제 92%를 비교할 때 차이는?",
        "A KPI target is 95% and actual is 92%. What is the difference?"
      ],
      "choices": [
        [
          "목표보다 3%p 낮다",
          "Three percentage points below target"
        ],
        [
          "목표보다 3% 높다",
          "Three percent above target"
        ],
        [
          "목표와 같다",
          "Equal to target"
        ],
        [
          "목표보다 92%p 낮다",
          "Ninety-two percentage points below target"
        ]
      ],
      "explanation": [
        "비율 간 뺄셈은 퍼센트포인트 차이입니다.",
        "Subtracting percentages yields percentage-point difference."
      ],
      "concept": "bi-metric-percent-point",
      "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures"
    },
    {
      "prompt": [
        "누적 매출과 일별 매출의 차이는?",
        "How does cumulative revenue differ from daily revenue?"
      ],
      "choices": [
        [
          "누적은 시작 시점부터 합산한다",
          "Cumulative revenue sums from the starting point"
        ],
        [
          "일별은 모든 과거를 항상 포함",
          "Daily revenue always includes all history"
        ],
        [
          "누적은 항상 평균이다",
          "Cumulative revenue is always an average"
        ],
        [
          "둘은 항상 같은 값이다",
          "They always have equal values"
        ]
      ],
      "explanation": [
        "집계 시간 범위가 다릅니다.",
        "Their aggregation time scopes differ."
      ],
      "concept": "bi-metric-cumulative",
      "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures"
    },
    {
      "prompt": [
        "이익률을 구하려면 필요한 계산은?",
        "Which calculation gives profit margin?"
      ],
      "choices": [
        [
          "이익 나누기 매출",
          "Profit divided by revenue"
        ],
        [
          "매출 나누기 고객 수",
          "Revenue divided by customers"
        ],
        [
          "주문 수 나누기 방문 수",
          "Orders divided by visits"
        ],
        [
          "이익과 재고 수 합",
          "Profit plus stock count"
        ]
      ],
      "explanation": [
        "이익이 매출에서 차지하는 비율입니다.",
        "It is profit as a proportion of revenue."
      ],
      "concept": "bi-metric-margin",
      "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures"
    },
    {
      "prompt": [
        "반품 포함 여부가 다른 두 매출 지표는?",
        "Two revenue metrics differ in whether returns are included. What is true?"
      ],
      "choices": [
        [
          "이름이 같아도 정의가 다를 수 있다",
          "They can differ in definition despite sharing a name"
        ],
        [
          "항상 같은 값이다",
          "They always have equal values"
        ],
        [
          "한쪽은 반드시 차원이다",
          "One must be a dimension"
        ],
        [
          "반품은 금액에 영향 없다",
          "Returns do not affect amounts"
        ]
      ],
      "explanation": [
        "포함·제외 규칙도 지표 정의에 속합니다.",
        "Inclusion and exclusion rules belong to metric definitions."
      ],
      "concept": "bi-metric-scope",
      "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures"
    },
    {
      "prompt": [
        "지표의 최신성 표시가 필요한 이유는?",
        "Why display a metric's freshness?"
      ],
      "choices": [
        [
          "수치가 어느 시점까지 반영됐는지 알기 위해",
          "To identify how current the represented data is"
        ],
        [
          "더 많은 소수점 생성",
          "To create more decimals"
        ],
        [
          "집계식을 자동 변경",
          "To automatically change the aggregation formula"
        ],
        [
          "권한을 자동 부여",
          "To automatically grant access"
        ]
      ],
      "explanation": [
        "화면을 연 시각과 자료가 갱신된 시각은 다를 수 있습니다.",
        "View time can differ from data refresh time."
      ],
      "concept": "bi-metric-freshness",
      "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures"
    }
  ]
} satisfies AuthoredLesson;
