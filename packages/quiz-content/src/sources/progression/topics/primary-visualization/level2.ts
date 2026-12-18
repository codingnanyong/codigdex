import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "축 범위·로그·면적의 수치 효과를 예측합니다.",
    "Predict numerical effects of axis ranges, logs and area encoding."
  ],
  "example": "bar baseline=0; log10 positions: 1 -> 0, 10 -> 1, 100 -> 2",
  "questions": [
    {
      "prompt": [
        "값 100과 110을 0부터 시작한 막대로 그렸다. 길이 비는?",
        "Bars show 100 and 110 from a zero baseline. What is their length ratio?"
      ],
      "choices": [
        [
          "1:1.1",
          "1:1.1"
        ],
        [
          "1:2",
          "1:2"
        ],
        [
          "1:10",
          "1:10"
        ],
        [
          "10:1",
          "10:1"
        ]
      ],
      "explanation": [
        "공통 0 기준에서는 값 비율이 길이 비율입니다.",
        "With a shared zero baseline, length ratios match value ratios."
      ],
      "concept": "scale-zero-ratio",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "같은 값 100과 110을 기준 90부터 길이로 나타내면 보이는 길이 비는?",
        "For values 100 and 110, visible bar lengths begin at 90. What ratio appears?"
      ],
      "choices": [
        [
          "1:2",
          "1:2"
        ],
        [
          "1:1.1",
          "1:1.1"
        ],
        [
          "1:10",
          "1:10"
        ],
        [
          "2:1",
          "2:1"
        ]
      ],
      "explanation": [
        "보이는 길이는 각각 10과 20이 됩니다.",
        "Visible lengths become 10 and 20."
      ],
      "concept": "scale-truncated-effect",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "log10 축에서 1→10과 10→100의 간격은?",
        "On a log10 axis, how do the intervals 1→10 and 10→100 compare?"
      ],
      "choices": [
        [
          "같다",
          "Equal"
        ],
        [
          "두 번째가 10배",
          "The second is ten times larger"
        ],
        [
          "첫 번째가 10배",
          "The first is ten times larger"
        ],
        [
          "항상 0",
          "Both are always zero"
        ]
      ],
      "explanation": [
        "로그 축은 같은 배수를 같은 거리로 나타냅니다.",
        "Log scales show equal ratios as equal distances."
      ],
      "concept": "scale-log-ratio",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "일반적인 실수 로그 축에 값 0을 넣으면?",
        "What happens when zero is put on an ordinary real logarithmic axis?"
      ],
      "choices": [
        [
          "그대로는 정의되지 않는다",
          "It is undefined on that scale"
        ],
        [
          "항상 축 중앙에 온다",
          "It always appears at the center"
        ],
        [
          "값 1과 같은 위치",
          "It shares the position of 1"
        ],
        [
          "자동으로 음수 1",
          "It automatically becomes minus one"
        ]
      ],
      "explanation": [
        "0의 실수 로그는 정의되지 않습니다.",
        "The real logarithm of zero is undefined."
      ],
      "concept": "scale-log-zero",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "버블 면적으로 값 4배를 표현한다. 반지름은 몇 배여야 하나?",
        "Bubble area encodes a value four times larger. How should radius change?"
      ],
      "choices": [
        [
          "2배",
          "Twice"
        ],
        [
          "4배",
          "Four times"
        ],
        [
          "8배",
          "Eight times"
        ],
        [
          "16배",
          "Sixteen times"
        ]
      ],
      "explanation": [
        "면적은 반지름의 제곱에 비례합니다.",
        "Area is proportional to radius squared."
      ],
      "concept": "scale-area-radius",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "패널 A의 최대 100, B의 최대 1000이며 각각 자동 축이다. 같은 높이 막대는?",
        "Panels A and B auto-scale to 100 and 1,000. What do equal-height bars imply?"
      ],
      "choices": [
        [
          "값이 같다고 할 수 없다",
          "They do not establish equal values"
        ],
        [
          "항상 같은 값",
          "Always equal values"
        ],
        [
          "A가 항상 10배",
          "A is always ten times larger"
        ],
        [
          "B가 항상 0",
          "B is always zero"
        ]
      ],
      "explanation": [
        "서로 다른 축 범위는 높이의 의미를 바꿉니다.",
        "Different axis ranges change the meaning of height."
      ],
      "concept": "scale-small-multiple",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "1일·2일·10일 관측을 실제 시간 축에 그린다. 점 사이 간격은?",
        "Observations occur on days 1, 2 and 10 on a true time axis. How are points spaced?"
      ],
      "choices": [
        [
          "1→2보다 2→10이 8배 넓다",
          "2→10 is eight times wider than 1→2"
        ],
        [
          "항상 같은 간격",
          "Always equally spaced"
        ],
        [
          "1→2가 8배 넓다",
          "1→2 is eight times wider"
        ],
        [
          "날짜 순서를 반대로",
          "Dates appear in reverse order"
        ]
      ],
      "explanation": [
        "실제 시간 차이를 위치 차이에 반영합니다.",
        "Position differences reflect actual elapsed time."
      ],
      "concept": "scale-time-spacing",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "0.25를 비율에서 퍼센트로 표시하면?",
        "What is 0.25 displayed as a percentage?"
      ],
      "choices": [
        [
          "25%",
          "25%"
        ],
        [
          "0.25%",
          "0.25%"
        ],
        [
          "2.5%",
          "2.5%"
        ],
        [
          "250%",
          "250%"
        ]
      ],
      "explanation": [
        "비율에 100을 곱해 퍼센트를 얻습니다.",
        "Multiply the fraction by 100 for percent."
      ],
      "concept": "scale-percent",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "수치 축이 0,10,20,30으로 균등 간격이다. 15의 위치는?",
        "A numeric axis evenly spaces 0, 10, 20 and 30. Where is 15?"
      ],
      "choices": [
        [
          "10과 20의 중간",
          "Halfway between 10 and 20"
        ],
        [
          "0과 10의 중간",
          "Halfway between 0 and 10"
        ],
        [
          "20과 30의 중간",
          "Halfway between 20 and 30"
        ],
        [
          "30의 두 배 위치",
          "Twice the position of 30"
        ]
      ],
      "explanation": [
        "선형 축은 같은 수치 차이를 같은 거리로 표현합니다.",
        "Linear scales encode equal differences as equal distances."
      ],
      "concept": "scale-linear-interpolate",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "지역별 인구가 다른데 환자 수로 색을 칠한다. 감염 위험 비교에 필요한 값은?",
        "Regions differ in population; colors show case counts. Which value is needed to compare infection risk?"
      ],
      "choices": [
        [
          "인구 대비 발생 비율",
          "Cases relative to population"
        ],
        [
          "지역 이름 길이",
          "Region-name length"
        ],
        [
          "면적에 환자 수 곱",
          "Cases multiplied by land area"
        ],
        [
          "색상 수만",
          "Only the number of colors"
        ]
      ],
      "explanation": [
        "분모가 달라지면 원시 건수는 위험 비교를 왜곡할 수 있습니다.",
        "Raw counts can mislead risk comparisons when population denominators differ."
      ],
      "concept": "scale-denominator",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    }
  ]
} satisfies AuthoredLesson;
