import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "주석이 경계·불확실성·비교 기준을 정확히 전달하는지 검증합니다.",
    "Verify annotations for boundaries, uncertainty and comparison baselines."
  ],
  "example": "annotate definition changes, uncertainty, source, units and incomplete periods",
  "questions": [
    {
      "prompt": [
        "집계 기준이 7월에 바뀌었다. 전후 추세 차트 주석 검증은?",
        "Aggregation definitions change in July. What annotation is needed on a before/after trend?"
      ],
      "choices": [
        [
          "변경 시점·정의와 직접 비교 한계",
          "The change point, definitions and comparison limitation"
        ],
        [
          "7월 수치를 숨기기만",
          "Only hide July's value"
        ],
        [
          "원인을 무조건 정책 효과로 표시",
          "Label it a policy effect unconditionally"
        ],
        [
          "축 범위만 확대",
          "Only widen the axis"
        ]
      ],
      "explanation": [
        "측정 변경을 실제 현상 변화와 구별해야 합니다.",
        "Distinguish measurement changes from changes in the underlying phenomenon."
      ],
      "concept": "annotation-definition-break",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "신뢰구간을 추가했다. 주석에 검증할 정보는?",
        "Confidence intervals are added. What annotation details need verification?"
      ],
      "choices": [
        [
          "구간 종류·수준·대상 모수",
          "Interval type, level and target parameter"
        ],
        [
          "색 이름만",
          "Only color names"
        ],
        [
          "차트 제작 시간만",
          "Only chart creation time"
        ],
        [
          "표본의 최댓값만",
          "Only the sample maximum"
        ]
      ],
      "explanation": [
        "불확실성 표시가 무엇을 뜻하는지 명시해야 합니다.",
        "Specify what the uncertainty encoding represents."
      ],
      "concept": "annotation-interval",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "이번 달이 10일만 지났는데 전월 총액과 비교한다. 필요한 주석은?",
        "Only ten days of this month are complete, but its total is compared with last month's. What note is needed?"
      ],
      "choices": [
        [
          "부분 기간 표시와 비교 가능한 범위",
          "Mark the partial period and comparable scope"
        ],
        [
          "전체 월 감소로 확정",
          "Declare a full-month decline"
        ],
        [
          "주석 없이 월 이름만",
          "Only month names without a note"
        ],
        [
          "0값으로 남은 날 채움",
          "Fill remaining days with zero"
        ]
      ],
      "explanation": [
        "미완료 기간의 총계는 전체 기간과 직접 비교하기 어렵습니다.",
        "A partial-period total is not directly comparable with a complete period."
      ],
      "concept": "annotation-partial-period",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "정책 시행 선 뒤 수치가 올랐다. '정책이 원인' 주석을 검증하려면?",
        "Values rise after a policy marker. What is needed to justify a causal annotation?"
      ],
      "choices": [
        [
          "대조·교란 요인 등 인과 근거",
          "Causal evidence addressing controls and confounders"
        ],
        [
          "전후 두 점만",
          "Only two before/after points"
        ],
        [
          "수직선 색만",
          "Only the marker color"
        ],
        [
          "상승 방향 화살표만",
          "Only an upward arrow"
        ]
      ],
      "explanation": [
        "시간적 선후 관계만으로 원인은 확정되지 않습니다.",
        "Temporal sequence alone does not establish causation."
      ],
      "concept": "annotation-causal",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "추정값과 확정값이 섞인 선이다. 검증할 표현은?",
        "A line combines estimated and finalized values. What annotation should be verified?"
      ],
      "choices": [
        [
          "구간 구분·추정 의미·수정 가능성",
          "Distinguish intervals, estimate meaning and revision possibility"
        ],
        [
          "선 전체를 확정으로 표시",
          "Label the whole line final"
        ],
        [
          "모든 추정값 삭제",
          "Delete every estimate"
        ],
        [
          "파일명만 estimated로 변경",
          "Only rename the file estimated"
        ]
      ],
      "explanation": [
        "자료의 확정 수준을 독자가 구분할 수 있어야 합니다.",
        "Readers need to distinguish data finality."
      ],
      "concept": "annotation-estimate",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "주석 화살표가 모바일에서 다른 점을 가리킨다. 검증 방법은?",
        "An annotation arrow points to the wrong point on mobile. How should it be checked?"
      ],
      "choices": [
        [
          "표시 크기별 좌표 연결과 텍스트 읽기",
          "Check anchored coordinates and readable text at different sizes"
        ],
        [
          "데스크톱 스크린샷만",
          "Only a desktop screenshot"
        ],
        [
          "화살표 색만 교체",
          "Only change arrow color"
        ],
        [
          "모든 화면 폭을 같게 가정",
          "Assume equal screen widths"
        ]
      ],
      "explanation": [
        "반응형 배치에서도 대상과 설명의 연결이 유지돼야 합니다.",
        "The annotation-target link must survive responsive layout changes."
      ],
      "concept": "annotation-responsive",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "값 12의 단위가 천 명인지 명인지 불명확하다. 확인할 것은?",
        "Value 12 could mean people or thousands of people. What must be clarified?"
      ],
      "choices": [
        [
          "축·주석의 단위와 배율",
          "Units and scaling in axes and notes"
        ],
        [
          "차트 작성자 이름만",
          "Only the author's name"
        ],
        [
          "데이터 행 순서만",
          "Only data-row order"
        ],
        [
          "격자선 개수만",
          "Only gridline count"
        ]
      ],
      "explanation": [
        "수치 의미는 단위와 배율을 포함합니다.",
        "A number's meaning includes its unit and multiplier."
      ],
      "concept": "annotation-unit",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "두 자료의 출처 연도가 다르다. 비교 주석 검증은?",
        "Two sources refer to different years. What comparison note is needed?"
      ],
      "choices": [
        [
          "각 기준 기간과 비교 한계",
          "Each reference period and comparison limitations"
        ],
        [
          "둘 다 최신이라고 표시",
          "Label both latest"
        ],
        [
          "연도를 모두 생략",
          "Omit both years"
        ],
        [
          "차트 제목만 현재 연도",
          "Use the current year only in the title"
        ]
      ],
      "explanation": [
        "시점 차이를 숨기면 동시 비교로 오해할 수 있습니다.",
        "Hiding reference-time differences can imply a contemporaneous comparison."
      ],
      "concept": "annotation-reference-year",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "작은 표본 집단의 변화가 크게 보인다. 필요한 맥락은?",
        "A small subgroup appears to change sharply. What context should be provided?"
      ],
      "choices": [
        [
          "표본 수·불확실성과 필요한 해석 제한",
          "Sample size, uncertainty and interpretation limits"
        ],
        [
          "확정적 순위만",
          "Only a definitive rank"
        ],
        [
          "모든 소수점 삭제",
          "Remove all decimals"
        ],
        [
          "큰 화살표만 추가",
          "Only add a large arrow"
        ]
      ],
      "explanation": [
        "표본 크기와 변동성은 결론의 강도를 제한합니다.",
        "Sample size and variability limit the strength of conclusions."
      ],
      "concept": "annotation-sample",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "접근 가능한 표에는 주석에만 있던 정의 변경이 빠졌다. 검증 결론은?",
        "An accessible table omits a definition change noted only on the chart. What must improve?"
      ],
      "choices": [
        [
          "대체 표현에도 같은 핵심 맥락 제공",
          "Provide the same essential context in the alternative"
        ],
        [
          "표는 숫자만 있으면 충분",
          "Numbers alone always suffice in a table"
        ],
        [
          "차트 주석을 삭제",
          "Delete the chart annotation"
        ],
        [
          "표의 행을 줄이기만",
          "Only reduce table rows"
        ]
      ],
      "explanation": [
        "대체 표현도 동등한 의미를 전달해야 합니다.",
        "An alternative representation must convey equivalent meaning."
      ],
      "concept": "annotation-equivalent-context",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    }
  ]
} satisfies AuthoredLesson;
