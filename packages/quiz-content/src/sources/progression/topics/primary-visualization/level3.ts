import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "색 의미·범례·접근성의 증거로 오독을 진단합니다.",
    "Diagnose misreading from color meaning, legends and accessibility."
  ],
  "example": "categories -> distinct hues; magnitude -> ordered lightness; signed deviation -> diverging scale",
  "questions": [
    {
      "prompt": [
        "오류와 성공을 빨강·초록만으로 표시해 구분 못하는 사용자가 있다. 원인은?",
        "Some users cannot distinguish error from success shown only in red and green. What is wrong?"
      ],
      "choices": [
        [
          "색만이 의미를 전달한다",
          "Meaning relies on color alone"
        ],
        [
          "텍스트 레이블이 너무 구체적이다",
          "Text labels are too specific"
        ],
        [
          "축 단위가 중복됐다",
          "Axis units are duplicated"
        ],
        [
          "시간 축이 선형이다",
          "The time axis is linear"
        ]
      ],
      "explanation": [
        "텍스트·모양 등 추가 단서를 제공해야 합니다.",
        "Provide an additional cue such as text or shape."
      ],
      "concept": "color-only",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"
    },
    {
      "prompt": [
        "낮음→높음 순서인데 무지개 색 때문에 중간값이 가장 강해 보인다. 원인은?",
        "A rainbow scale makes middle values appear strongest despite an ordered low-to-high measure. Why?"
      ],
      "choices": [
        [
          "색의 시각적 순서가 수치 순서를 따르지 않는다",
          "Visual color ordering does not follow numeric ordering"
        ],
        [
          "수치가 반드시 범주형이다",
          "The measure must be categorical"
        ],
        [
          "범례가 값을 계산한다",
          "The legend computes values"
        ],
        [
          "막대 기준선이 0이다",
          "Bars start at zero"
        ]
      ],
      "explanation": [
        "정량 순서는 지각 가능한 밝기 변화 등과 맞아야 합니다.",
        "Quantitative ordering should align with perceptible ordered changes such as lightness."
      ],
      "concept": "color-order",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"
    },
    {
      "prompt": [
        "손익 0 기준에서 모두 한 방향 명도만 써 부호 구분이 어렵다. 진단은?",
        "Profit/loss around zero uses one sequential shade, obscuring sign. What is the issue?"
      ],
      "choices": [
        [
          "의미 있는 중립 기준을 색 체계에 드러내지 않았다",
          "The color encoding fails to expose the meaningful neutral point"
        ],
        [
          "데이터가 전부 양수다",
          "All data must be positive"
        ],
        [
          "범례 단위는 항상 잘못됐다",
          "Legend units are always wrong"
        ],
        [
          "표본 크기가 반드시 작다",
          "Sample size must be small"
        ]
      ],
      "explanation": [
        "발산 척도는 중립점 양쪽 방향을 구분하는 데 적합합니다.",
        "A diverging scale can distinguish directions around a neutral point."
      ],
      "concept": "color-neutral",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"
    },
    {
      "prompt": [
        "같은 제품이 두 패널에서 다른 색이다. 독자가 선을 잘못 연결한다. 원인은?",
        "The same product has different colors across panels, causing false associations. Why?"
      ],
      "choices": [
        [
          "범주별 색 매핑이 일관되지 않다",
          "Category-to-color mappings are inconsistent"
        ],
        [
          "모든 패널 축이 같아서다",
          "All panels use the same axes"
        ],
        [
          "제품 값이 반드시 동일하다",
          "Product values must be identical"
        ],
        [
          "범례가 너무 가까워서다",
          "The legend is too close"
        ]
      ],
      "explanation": [
        "반복된 범주는 일관된 시각 식별자가 필요합니다.",
        "Repeated categories need consistent visual identifiers."
      ],
      "concept": "color-consistency",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"
    },
    {
      "prompt": [
        "흑백 인쇄 후 두 선이 같은 회색으로 보인다. 빠진 것은?",
        "Two lines become the same gray in monochrome print. What is missing?"
      ],
      "choices": [
        [
          "선 패턴·직접 레이블 같은 중복 단서",
          "Redundant cues such as line styles or direct labels"
        ],
        [
          "더 긴 시간 범위만",
          "Only a longer time range"
        ],
        [
          "더 작은 범례만",
          "Only a smaller legend"
        ],
        [
          "전체 합계만",
          "Only the overall total"
        ]
      ],
      "explanation": [
        "색 구분이 사라져도 의미가 남아야 합니다.",
        "Meaning should survive loss of hue distinctions."
      ],
      "concept": "color-monochrome",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"
    },
    {
      "prompt": [
        "결측값을 실제 0과 같은 색으로 칠해 혼동된다. 원인은?",
        "Missing values share the color of real zero and are confused. Why?"
      ],
      "choices": [
        [
          "결측과 수치 0을 같은 상태로 인코딩했다",
          "Missingness and numeric zero share one encoding"
        ],
        [
          "0은 측정 불가능한 값이다",
          "Zero cannot be measured"
        ],
        [
          "범례가 없어도 항상 분명하다",
          "Meaning is always clear without a legend"
        ],
        [
          "시간대가 반드시 잘못됐다",
          "The time zone must be wrong"
        ]
      ],
      "explanation": [
        "관측 없음과 관측된 0은 다른 의미입니다.",
        "No observation differs from an observed zero."
      ],
      "concept": "color-missing",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"
    },
    {
      "prompt": [
        "지도 범례는 0–100인데 두 패널이 각각 자체 최솟값·최댓값으로 색을 정한다. 문제는?",
        "A map legend says 0–100, but panels scale colors to separate minima and maxima. What is wrong?"
      ],
      "choices": [
        [
          "같은 색이 패널마다 다른 값을 뜻한다",
          "The same color means different values across panels"
        ],
        [
          "지도는 수치를 보여줄 수 없다",
          "Maps cannot show numbers"
        ],
        [
          "경계선이 반드시 틀렸다",
          "Boundaries must be wrong"
        ],
        [
          "모든 값이 동일하다",
          "Every value is identical"
        ]
      ],
      "explanation": [
        "비교 패널의 색 척도와 범례가 함께 일치해야 합니다.",
        "Color scales and legends must align across comparison panels."
      ],
      "concept": "color-domain",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"
    },
    {
      "prompt": [
        "중요 집단을 강조하려다 모든 범주에 강한 색을 줬다. 메시지가 흐려진 이유는?",
        "Every category uses a strong color although one group should stand out. Why is the message weak?"
      ],
      "choices": [
        [
          "강조 대비가 사라졌다",
          "Highlight contrast disappeared"
        ],
        [
          "자료의 합계가 바뀌었다",
          "The data total changed"
        ],
        [
          "축이 자동 로그다",
          "The axis automatically became logarithmic"
        ],
        [
          "오류 막대가 사라져서만",
          "Only because error bars disappeared"
        ]
      ],
      "explanation": [
        "강조는 비교 대상보다 눈에 띄는 차이가 있어야 합니다.",
        "Emphasis requires a perceptible difference from surrounding marks."
      ],
      "concept": "color-highlight",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"
    },
    {
      "prompt": [
        "파랑이 실제값인지 목표값인지 독자마다 다르게 해석한다. 빠진 것은?",
        "Readers disagree on whether blue means actual or target. What is missing?"
      ],
      "choices": [
        [
          "색과 의미를 연결하는 명확한 레이블",
          "Clear labels linking color to meaning"
        ],
        [
          "더 많은 포화 색",
          "More saturated colors"
        ],
        [
          "값 소수점 추가만",
          "Only more decimal places"
        ],
        [
          "막대 간격 축소만",
          "Only reduced bar spacing"
        ]
      ],
      "explanation": [
        "색 자체에 보편적으로 확정된 업무 의미는 없습니다.",
        "Color alone does not establish a universal business meaning."
      ],
      "concept": "color-legend",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"
    },
    {
      "prompt": [
        "아주 옅은 선이 흰 배경에서 사라진다. 진단할 것은?",
        "A very pale line disappears against a white background. What should be diagnosed?"
      ],
      "choices": [
        [
          "배경 대비와 표시 두께",
          "Contrast with the background and stroke thickness"
        ],
        [
          "범주 정렬 순서만",
          "Only category sort order"
        ],
        [
          "데이터베이스 키만",
          "Only database keys"
        ],
        [
          "집계 주기만",
          "Only aggregation interval"
        ]
      ],
      "explanation": [
        "정보를 담은 표시는 배경에서 식별 가능해야 합니다.",
        "Information-bearing marks must be distinguishable from their background."
      ],
      "concept": "color-contrast",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"
    }
  ]
} satisfies AuthoredLesson;
