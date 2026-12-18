import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "차원별 그룹·계층·교차 집계 결과를 계산합니다.",
    "Compute grouping, hierarchy and cross-tab results by dimension."
  ],
  "example": "facts: (East,A,10), (East,B,20), (West,A,5)",
  "questions": [
    {
      "prompt": [
        "예시를 지역 차원으로 합산하면 East는?",
        "Summing the example by region, what is East's total?"
      ],
      "choices": [
        [
          "30",
          "30"
        ],
        [
          "10",
          "10"
        ],
        [
          "20",
          "20"
        ],
        [
          "35",
          "35"
        ]
      ],
      "explanation": [
        "East의 두 상품 금액을 더합니다.",
        "Add the two product amounts in East."
      ],
      "concept": "bi-dimension-group",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
      "includeExample": true
    },
    {
      "prompt": [
        "지역 차원과 매출 측정값으로 보고서를 만든다. 집계가 아니라 표시 대상을 East로 제한하는 조작은?\n\nfacts: (East,A,10), (East,B,20), (West,A,5)",
        "A report uses region as a dimension and sales as a measure. Which operation limits displayed records to East rather than changing aggregation?\n\nfacts: (East,A,10), (East,B,20), (West,A,5)"
      ],
      "choices": [
        [
          "region=East 필터",
          "Filter region=East"
        ],
        [
          "sales를 COUNT로 변경",
          "Change sales to COUNT"
        ],
        [
          "상품별로 GROUP BY",
          "Group by product"
        ],
        [
          "전체 합계를 평균으로 변경",
          "Change total SUM to AVG"
        ]
      ],
      "explanation": [
        "필터는 포함할 행을 제한하며 집계 함수나 그룹 기준 변경과 다릅니다.",
        "A filter restricts included rows rather than changing the aggregate function or grouping."
      ],
      "concept": "bi-dimension-product",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "지역=East, 상품=A를 함께 필터하면 매출은?",
        "Filter the example to region=East and product=A. What is sales?"
      ],
      "choices": [
        [
          "10",
          "10"
        ],
        [
          "15",
          "15"
        ],
        [
          "30",
          "30"
        ],
        [
          "35",
          "35"
        ]
      ],
      "explanation": [
        "두 조건을 모두 만족하는 한 행만 남습니다.",
        "Only the row satisfying both conditions remains."
      ],
      "concept": "bi-dimension-intersection",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
      "includeExample": true
    },
    {
      "prompt": [
        "국가→도시 계층에서 국가 합계 100을 도시별로 펼쳤다. 도시가 40,60이면 합은?",
        "A country total of 100 expands into cities of 40 and 60. What is their sum?"
      ],
      "choices": [
        [
          "100",
          "100"
        ],
        [
          "50",
          "50"
        ],
        [
          "160",
          "160"
        ],
        [
          "200",
          "200"
        ]
      ],
      "explanation": [
        "같은 범위의 완전한 분해라면 합계가 보존됩니다.",
        "A complete partition of the same scope preserves the total."
      ],
      "concept": "bi-dimension-hierarchy",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "날짜별 고유 고객은 월요일 2명, 화요일 2명이고 한 명이 겹친다. 주간 고유 고객 수는?",
        "Monday and Tuesday each have two unique customers, sharing one. What is the combined unique count?"
      ],
      "choices": [
        [
          "3",
          "3"
        ],
        [
          "4",
          "4"
        ],
        [
          "2",
          "2"
        ],
        [
          "1",
          "1"
        ]
      ],
      "explanation": [
        "고유 수는 중복을 제거하므로 일별 합과 다릅니다.",
        "Distinct counts remove overlap rather than summing daily counts."
      ],
      "concept": "bi-dimension-nonadditive",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "분기 Q1을 월로 펼쳤다. 1월 10,2월 20,3월 30이다. 월평균 매출은?",
        "Q1 expands to January 10, February 20 and March 30. What is average monthly sales?"
      ],
      "choices": [
        [
          "20",
          "20"
        ],
        [
          "60",
          "60"
        ],
        [
          "30",
          "30"
        ],
        [
          "10",
          "10"
        ]
      ],
      "explanation": [
        "세 달 합계 60을 3으로 나눕니다.",
        "Divide the total of 60 by three months."
      ],
      "concept": "bi-dimension-month-average",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "채널별 전환은 웹 10/100, 앱 9/10이다. 전체 전환율은?",
        "Conversions are web 10/100 and app 9/10. What is the combined rate?"
      ],
      "choices": [
        [
          "19/110, 약 17.3%",
          "19/110, about 17.3%"
        ],
        [
          "50%",
          "50%"
        ],
        [
          "90%",
          "90%"
        ],
        [
          "10%",
          "10%"
        ]
      ],
      "explanation": [
        "비율을 단순 평균하지 말고 분자·분모를 각각 합합니다.",
        "Sum numerators and denominators rather than averaging rates."
      ],
      "concept": "bi-dimension-weighted-ratio",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "색상 차원에서 Red 5, Blue 7, 미상 3이다. 미상도 포함한 합계는?",
        "The color dimension has Red 5, Blue 7 and Unknown 3. What total includes Unknown?"
      ],
      "choices": [
        [
          "15",
          "15"
        ],
        [
          "12",
          "12"
        ],
        [
          "7",
          "7"
        ],
        [
          "3",
          "3"
        ]
      ],
      "explanation": [
        "미상도 범위에 포함된 범주입니다.",
        "Unknown is also a category within the stated scope."
      ],
      "concept": "bi-dimension-unknown",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "지역별 비중은 East 30, West 10이다. East의 전체 대비 비중은?",
        "Regional values are East 30 and West 10. What is East's share of the total?"
      ],
      "choices": [
        [
          "75%",
          "75%"
        ],
        [
          "30%",
          "30%"
        ],
        [
          "25%",
          "25%"
        ],
        [
          "300%",
          "300%"
        ]
      ],
      "explanation": [
        "East 30을 전체 40으로 나눕니다.",
        "Divide East's 30 by the total of 40."
      ],
      "concept": "bi-dimension-share",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "동일 제품이 여러 점포에서 팔린다. 지역과 제품으로 그룹하면 한 셀은?",
        "One product sells in multiple stores. What does a cell grouped by region and product represent?"
      ],
      "choices": [
        [
          "해당 지역·제품 조합의 집계",
          "The aggregate for that region/product combination"
        ],
        [
          "전체 지역의 모든 제품 합",
          "All products across all regions"
        ],
        [
          "항상 주문 한 건",
          "Always exactly one order"
        ],
        [
          "제품 이름 글자 수",
          "The product-name length"
        ]
      ],
      "explanation": [
        "두 차원의 교차 수준이 셀의 범위를 정합니다.",
        "The intersection of dimensions defines each cell's scope."
      ],
      "concept": "bi-dimension-cross-grain",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    }
  ]
} satisfies AuthoredLesson;
