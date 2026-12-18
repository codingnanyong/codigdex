import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "의미 모델의 관계·세분성·측정값 오류를 진단합니다.",
    "Diagnose relationship, grain and measure defects in semantic models."
  ],
  "example": "dimensions (one) -> facts (many); explicit measures respect intended grain",
  "questions": [
    {
      "prompt": [
        "일별 실적에 월 목표를 월로 조인해 목표가 30배다. 원인은?",
        "Joining monthly targets to daily actuals by month makes targets 30 times larger. Why?"
      ],
      "choices": [
        [
          "서로 다른 세분성으로 목표가 반복 합산됐다",
          "Different grains repeated and summed each monthly target"
        ],
        [
          "목표가 반드시 30회 수정됐다",
          "The target was necessarily revised 30 times"
        ],
        [
          "모든 실적이 잘못됐다",
          "Every actual value is wrong"
        ],
        [
          "목표가 평균으로 집계됐다",
          "Targets were averaged"
        ]
      ],
      "explanation": [
        "월 목표가 일별 행마다 복제됐습니다.",
        "A monthly target was replicated on daily rows."
      ],
      "concept": "bi-model-grain-fanout",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "고객 차원에 같은 키가 두 행이고 조인 후 매출이 두 배다. 원인은?",
        "A customer dimension has duplicate keys and sales double after joining. Why?"
      ],
      "choices": [
        [
          "한 팩트가 여러 차원 행과 매칭됐다",
          "Each fact matched multiple dimension rows"
        ],
        [
          "매출이 자동 환산됐다",
          "Revenue was automatically converted"
        ],
        [
          "팩트가 모두 삭제됐다",
          "All facts were deleted"
        ],
        [
          "집계가 min으로 바뀌었다",
          "Aggregation changed to min"
        ]
      ],
      "explanation": [
        "한쪽 키의 유일성이 깨져 행 증폭이 생겼습니다.",
        "Broken uniqueness on the one side caused fanout."
      ],
      "concept": "bi-model-duplicate-dimension",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "지역 필터는 매출을 바꾸지만 목표는 그대로다. 목표 테이블은 지역 차원과 관계가 없다. 원인은?",
        "Region filters change sales but not targets; targets have no relationship to region. Why?"
      ],
      "choices": [
        [
          "필터가 목표로 전파될 경로가 없다",
          "There is no filter-propagation path to targets"
        ],
        [
          "목표가 항상 0이다",
          "Targets are always zero"
        ],
        [
          "지역이 숫자가 아니다",
          "Regions are not numeric"
        ],
        [
          "매출 필터가 반드시 틀렸다",
          "The sales filter must be wrong"
        ]
      ],
      "explanation": [
        "관계 경로가 없는 테이블은 같은 필터 문맥을 자동 받지 않습니다.",
        "An unrelated table does not automatically receive the same filter context."
      ],
      "concept": "bi-model-disconnected",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "행별 이익률을 단순 평균했더니 총이익/총매출과 다르다. 원인은?",
        "A mean of row-level margins differs from total profit divided by total revenue. Why?"
      ],
      "choices": [
        [
          "비율의 가중치를 반영하지 않았다",
          "The ratio aggregation ignored weighting"
        ],
        [
          "이익은 합할 수 없다",
          "Profit cannot be summed"
        ],
        [
          "통화가 반드시 달랐다",
          "Currencies must differ"
        ],
        [
          "모든 행 수가 같아야 한다",
          "Every group must have equal rows"
        ]
      ],
      "explanation": [
        "전체 비율은 전체 분자와 전체 분모로 계산해야 합니다.",
        "Compute an overall ratio from overall numerator and denominator."
      ],
      "concept": "bi-model-ratio-aggregation",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "주문일로 관계를 둔 모델에서 배송일 보고서가 주문일 기준으로 바뀐다. 원인은?",
        "A shipping-date report filters by order date because that is the active relationship. Why?"
      ],
      "choices": [
        [
          "의도한 날짜 역할과 사용 관계가 다르다",
          "The relationship uses the wrong date role"
        ],
        [
          "모든 날짜가 같은 시각이다",
          "All dates are the same instant"
        ],
        [
          "배송일은 차원일 수 없다",
          "Shipping date cannot be a dimension"
        ],
        [
          "모든 측정값은 무조건 정적이다",
          "Every measure is necessarily static"
        ]
      ],
      "explanation": [
        "날짜 차원의 역할과 측정값의 관계 선택을 맞춰야 합니다.",
        "Align the date role with the relationship used by the measure."
      ],
      "concept": "bi-model-date-role",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "현재 고객 지역만 저장해 과거 지역별 매출이 고객 이사 때 바뀐다. 원인은?",
        "Historical regional sales change when customers move because only current region is stored. Why?"
      ],
      "choices": [
        [
          "과거 시점의 차원 이력을 반영하지 못했다",
          "Historical dimension versions were not preserved"
        ],
        [
          "팩트 금액이 반드시 수정됐다",
          "Fact amounts were necessarily edited"
        ],
        [
          "RLS가 모든 과거를 삭제했다",
          "RLS deleted all history"
        ],
        [
          "날짜가 월 단위라 항상 틀렸다",
          "Monthly dates are always wrong"
        ]
      ],
      "explanation": [
        "역사적 귀속이 필요하면 시점에 맞는 차원 버전을 사용해야 합니다.",
        "Historical attribution needs dimension versions matching event time."
      ],
      "concept": "bi-model-history",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "관계 없는 상품은 보고서에서 사라져 합계가 줄었다. 조인은 inner다. 원인은?",
        "Products lacking a dimension match vanish and totals shrink under an inner join. Why?"
      ],
      "choices": [
        [
          "일치하지 않는 팩트가 제외됐다",
          "Unmatched facts were excluded"
        ],
        [
          "모든 중복이 두 배 됐다",
          "Every duplicate doubled"
        ],
        [
          "목표가 자동 필터됐다",
          "Targets were automatically filtered"
        ],
        [
          "단위가 반드시 변했다",
          "Units must have changed"
        ]
      ],
      "explanation": [
        "조인 종류가 미일치 행의 포함 여부를 결정합니다.",
        "Join type determines whether unmatched rows survive."
      ],
      "concept": "bi-model-unmatched",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "부서별 고유 사용자 수의 합이 전사 고유 수보다 크다. 원인은?",
        "Summed department distinct-user counts exceed company distinct users. Why?"
      ],
      "choices": [
        [
          "한 사용자가 여러 부서 집계에 포함됐다",
          "One user appears in multiple department counts"
        ],
        [
          "회사 집계가 항상 틀렸다",
          "The company count is always wrong"
        ],
        [
          "고유 수는 항상 가산적이다",
          "Distinct counts are always additive"
        ],
        [
          "사용자 ID는 합산해야 한다",
          "User IDs should be summed"
        ]
      ],
      "explanation": [
        "겹치는 집단의 고유 수를 더하면 중복 계산됩니다.",
        "Adding distinct counts of overlapping groups double-counts people."
      ],
      "concept": "bi-model-distinct-total",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "두 관계 경로가 같은 팩트로 이어져 필터가 예상과 다르다. 진단할 것은?",
        "Two relationship paths reach the same fact and filters behave unexpectedly. What needs investigation?"
      ],
      "choices": [
        [
          "활성 경로·방향·모호성",
          "Active paths, directions and ambiguity"
        ],
        [
          "차트 제목만",
          "Only the chart title"
        ],
        [
          "모든 차원을 무조건 삭제",
          "Unconditionally delete all dimensions"
        ],
        [
          "테이블 이름 길이만",
          "Only table-name length"
        ]
      ],
      "explanation": [
        "모델의 필터 전파 그래프를 확인해야 합니다.",
        "Inspect the model's filter-propagation graph."
      ],
      "concept": "bi-model-ambiguous-path",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "월말 재고를 모든 날짜로 합산해 과대 계산됐다. 원인은?",
        "End-of-day inventory is summed across dates and overstated. Why?"
      ],
      "choices": [
        [
          "잔액을 시간에 따라 가산 가능한 흐름처럼 취급했다",
          "A balance was treated as an additive flow over time"
        ],
        [
          "재고는 숫자일 수 없다",
          "Inventory cannot be numeric"
        ],
        [
          "날짜 키가 유일해서다",
          "The date key is unique"
        ],
        [
          "모든 관계가 끊겨서다",
          "Every relationship is disconnected"
        ]
      ],
      "explanation": [
        "재고 같은 스냅샷은 시간 집계 규칙이 별도 필요합니다.",
        "Snapshots such as inventory need specific time-aggregation rules."
      ],
      "concept": "bi-model-semiadditive",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    }
  ]
} satisfies AuthoredLesson;
