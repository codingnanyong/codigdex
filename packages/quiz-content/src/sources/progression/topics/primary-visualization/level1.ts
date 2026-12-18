import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "분석 질문과 데이터 형태에 맞는 차트를 고릅니다.",
    "Choose charts that match the question and data structure."
  ],
  "example": "categorical comparison -> bar; time trend -> line; numeric relationship -> scatter",
  "questions": [
    {
      "prompt": [
        "매장 6곳의 매출 순위를 비교할 차트는?",
        "Which chart compares sales ranks across six stores?"
      ],
      "choices": [
        [
          "정렬 막대 차트",
          "Sorted bar chart"
        ],
        [
          "누적 영역 차트",
          "Stacked area chart"
        ],
        [
          "원형 차트",
          "Pie chart"
        ],
        [
          "산점도",
          "Scatterplot"
        ]
      ],
      "explanation": [
        "범주별 값을 공통 축의 길이로 비교합니다.",
        "Compare category values using lengths on a shared scale."
      ],
      "concept": "chart-rank",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "12개월 기온의 시간 흐름을 보려면?",
        "Which chart shows temperature over twelve months?"
      ],
      "choices": [
        [
          "선 차트",
          "Line chart"
        ],
        [
          "원형 차트",
          "Pie chart"
        ],
        [
          "트리맵",
          "Treemap"
        ],
        [
          "범주별 단일 막대",
          "One categorical bar"
        ]
      ],
      "explanation": [
        "시간 순서와 변화 형태를 이어서 보여줍니다.",
        "It shows temporal order and the shape of change."
      ],
      "concept": "chart-time",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "키와 몸무게의 관계를 관측별로 보려면?",
        "Which chart shows height versus weight for each observation?"
      ],
      "choices": [
        [
          "산점도",
          "Scatterplot"
        ],
        [
          "원형 차트",
          "Pie chart"
        ],
        [
          "100% 누적 막대",
          "100% stacked bar chart"
        ],
        [
          "단일 KPI 카드",
          "Single KPI card"
        ]
      ],
      "explanation": [
        "두 수치 변수의 쌍을 위치로 표현합니다.",
        "Position encodes pairs of numeric variables."
      ],
      "concept": "chart-relationship",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "1000명 대기 시간의 분포를 보려면?",
        "Which chart shows the distribution of 1,000 waiting times?"
      ],
      "choices": [
        [
          "히스토그램",
          "Histogram"
        ],
        [
          "월별 선 차트",
          "Monthly line chart"
        ],
        [
          "원형 차트",
          "Pie chart"
        ],
        [
          "조직도",
          "Organization chart"
        ]
      ],
      "explanation": [
        "연속 값을 구간별 빈도로 요약합니다.",
        "It summarizes continuous values as interval frequencies."
      ],
      "concept": "chart-distribution",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "지역별 긴 이름과 판매액을 나란히 비교하려면?",
        "Which chart handles long region names while comparing sales?"
      ],
      "choices": [
        [
          "가로 막대 차트",
          "Horizontal bar chart"
        ],
        [
          "3D 원형 차트",
          "3D pie chart"
        ],
        [
          "방사형 차트",
          "Radar chart"
        ],
        [
          "누적 영역 차트",
          "Stacked area chart"
        ]
      ],
      "explanation": [
        "가로 배치는 긴 범주 레이블을 읽기 쉽게 합니다.",
        "Horizontal layout accommodates long category labels."
      ],
      "concept": "chart-long-label",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "정확한 15개 지점의 수치를 읽는 것이 목적이다. 적합한 표현은?",
        "Readers need exact values for fifteen branches. Which presentation fits?"
      ],
      "choices": [
        [
          "정렬된 데이터 표",
          "A sorted data table"
        ],
        [
          "레이블 없는 원형 차트",
          "An unlabeled pie chart"
        ],
        [
          "장식용 영역 차트",
          "A decorative area chart"
        ],
        [
          "단일 전체 합계 카드",
          "One overall-total card"
        ]
      ],
      "explanation": [
        "정확한 값 조회에는 표가 직접적입니다.",
        "A table directly supports exact-value lookup."
      ],
      "concept": "chart-exact-values",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "같은 월의 실제값과 목표값을 범주별로 비교하려면?",
        "Which chart compares actual versus target values within categories for one month?"
      ],
      "choices": [
        [
          "그룹 막대 차트",
          "Grouped bar chart"
        ],
        [
          "단일 원형 차트",
          "One pie chart"
        ],
        [
          "시간 히스토그램",
          "A time histogram"
        ],
        [
          "누적 요청 수 선만",
          "Only a cumulative-request line"
        ]
      ],
      "explanation": [
        "인접 막대는 같은 범주의 두 값을 공통 기준에서 비교합니다.",
        "Adjacent bars compare two values within a category on a common basis."
      ],
      "concept": "chart-actual-target",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "3개 제품의 전체 구성비가 합계 100%다. 간단한 구성 표현은?",
        "Three products form 100% of a total. Which simple display shows composition?"
      ],
      "choices": [
        [
          "100% 누적 막대",
          "100% stacked bar"
        ],
        [
          "산점도",
          "Scatterplot"
        ],
        [
          "빈도 히스토그램",
          "Frequency histogram"
        ],
        [
          "상자 그림",
          "Box plot"
        ]
      ],
      "explanation": [
        "전체를 구성하는 비율을 하나의 길이로 나눕니다.",
        "It divides a single length into shares of the whole."
      ],
      "concept": "chart-composition",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "두 집단의 중앙값과 사분위 범위를 비교하려면?",
        "Which chart compares medians and interquartile ranges of two groups?"
      ],
      "choices": [
        [
          "상자 그림",
          "Box plot"
        ],
        [
          "파이 차트",
          "Pie chart"
        ],
        [
          "단일 합계 카드",
          "A single total card"
        ],
        [
          "누적 면적만",
          "Only cumulative area"
        ]
      ],
      "explanation": [
        "상자 그림은 분포 요약을 집단별로 보여줍니다.",
        "Box plots show distribution summaries by group."
      ],
      "concept": "chart-box-summary",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "시·군의 지리적 분포를 알아야 한다. 어떤 위치 표현이 적합한가?",
        "Readers need the geographic distribution of municipalities. Which location display fits?"
      ],
      "choices": [
        [
          "지역 경계 지도",
          "A regional boundary map"
        ],
        [
          "알파벳순 표만",
          "Only an alphabetical table"
        ],
        [
          "시간 선 차트",
          "A time-series line chart"
        ],
        [
          "원형 차트",
          "Pie chart"
        ]
      ],
      "explanation": [
        "공간 관계가 질문의 핵심이므로 지리 위치를 사용합니다.",
        "Use geographic positions because spatial relationships are central."
      ],
      "concept": "chart-geography",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    }
  ]
} satisfies AuthoredLesson;
