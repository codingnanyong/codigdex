import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "메시지·비교·한계·검증을 결합해 시각적 설명을 설계합니다.",
    "Integrate message, comparison, limitations and validation in a visual story."
  ],
  "example": "question -> evidence -> comparison -> uncertainty -> bounded conclusion",
  "questions": [
    {
      "prompt": [
        "전체 전환율은 올랐지만 모든 채널 내 전환율은 낮아졌다. 설명 설계는?",
        "Overall conversion rises while every channel's conversion falls. How should this be explained?"
      ],
      "choices": [
        [
          "채널 구성비와 채널별 비율을 함께 비교",
          "Compare channel mix and within-channel rates together"
        ],
        [
          "전체 상승만 성공으로 제시",
          "Present only the aggregate rise as success"
        ],
        [
          "채널별 결과를 삭제",
          "Delete channel-specific results"
        ],
        [
          "평균에 색만 추가",
          "Only add color to the average"
        ]
      ],
      "explanation": [
        "구성 변화가 전체 비율을 뒤집을 수 있어 분해가 필요합니다.",
        "Composition shifts can reverse aggregate rates, requiring decomposition."
      ],
      "concept": "story-composition",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "임원이 지점 지원 우선순위를 정해야 한다. 보고서 구성은?",
        "An executive must prioritize support across branches. Which report structure fits?"
      ],
      "choices": [
        [
          "목표 대비 격차·규모·불확실성·실행 가능한 비교",
          "Comparable gaps to target, scale, uncertainty and actionable context"
        ],
        [
          "전사 합계 하나만",
          "One company-wide total only"
        ],
        [
          "매출 순위만으로 원인 확정",
          "Infer causes solely from sales rank"
        ],
        [
          "가장 큰 숫자만 강조",
          "Highlight only the largest number"
        ]
      ],
      "explanation": [
        "의사 결정에는 비교 기준과 영향 규모가 함께 필요합니다.",
        "Decisions need a comparison baseline and impact magnitude."
      ],
      "concept": "story-decision",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "홍보 문구는 '매출 2배'지만 수량은 같고 가격만 올랐다. 설명 검증은?",
        "A headline says sales doubled, but volume is unchanged and only prices rose. What should be shown?"
      ],
      "choices": [
        [
          "금액·가격·수량 분해와 명확한 단위",
          "Separate revenue, price and volume with clear units"
        ],
        [
          "금액만으로 수요 2배 주장",
          "Claim demand doubled from revenue alone"
        ],
        [
          "가격 정보를 숨기기",
          "Hide price information"
        ],
        [
          "수량을 금액에 더하기",
          "Add volume to revenue"
        ]
      ],
      "explanation": [
        "성과의 원인을 구분하려면 서로 다른 지표를 분해해야 합니다.",
        "Different measures must be separated to explain the change."
      ],
      "concept": "story-price-volume",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "신제품 후 매출이 늘었지만 계절 효과도 크다. 주장 설계는?",
        "Sales rise after launch, but seasonality is strong too. How should the claim be framed?"
      ],
      "choices": [
        [
          "유사 기간·대조 비교와 인과 한계를 함께 제시",
          "Use comparable periods or controls and disclose causal limits"
        ],
        [
          "출시 직후라는 이유만으로 원인 확정",
          "Declare causation solely because it followed launch"
        ],
        [
          "전월 한 점만 비교",
          "Compare only one previous-month point"
        ],
        [
          "불리한 기간 삭제",
          "Delete unfavorable periods"
        ]
      ],
      "explanation": [
        "설명은 관측된 변화와 원인 근거의 수준을 맞춰야 합니다.",
        "Match the strength of the explanation to the causal evidence."
      ],
      "concept": "story-seasonality",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "지역 지도는 대도시 건수만 강조하지만 질문은 개인 위험이다. 재구성은?",
        "A map highlights big-city counts, but the question concerns individual risk. What should change?"
      ],
      "choices": [
        [
          "인구 대비 비율과 건수·불확실성을 함께 제시",
          "Present population-adjusted rates alongside counts and uncertainty"
        ],
        [
          "건수에 더 강한 색",
          "Use stronger colors for counts"
        ],
        [
          "면적이 큰 지역만 남기기",
          "Keep only large-area regions"
        ],
        [
          "인구 정보를 모두 제외",
          "Exclude all population information"
        ]
      ],
      "explanation": [
        "질문의 대상 위험과 측정 분모를 일치시켜야 합니다.",
        "Align the denominator with the risk being discussed."
      ],
      "concept": "story-risk-population",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "대시보드가 너무 복잡해 핵심 경보를 못 찾는다. 검증 가능한 재설계는?",
        "A complex dashboard hides the key alert. Which verifiable redesign fits?"
      ],
      "choices": [
        [
          "핵심 질문별 우선순위·상세 분리 후 사용자 과제 시험",
          "Prioritize by key question, separate detail and test user tasks"
        ],
        [
          "모든 차트를 같은 강조도로",
          "Give every chart equal emphasis"
        ],
        [
          "숫자 크기만 전부 증가",
          "Only enlarge every number"
        ],
        [
          "설명과 제목을 전부 제거",
          "Remove every explanation and title"
        ]
      ],
      "explanation": [
        "정보 위계의 효과는 실제 탐색·판단 과제로 확인합니다.",
        "Verify hierarchy through real finding and judgment tasks."
      ],
      "concept": "story-task-test",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "예측 선이 확정 실적처럼 제시된다. 신뢰 가능한 설명은?",
        "A forecast line looks like confirmed results. What is a trustworthy presentation?"
      ],
      "choices": [
        [
          "예측 구간·가정·범위와 실적 구분",
          "Distinguish forecasts from actuals and show assumptions and uncertainty"
        ],
        [
          "예측값만 실적으로 이름 변경",
          "Rename forecasts as actuals"
        ],
        [
          "불확실성 구간 삭제",
          "Delete uncertainty intervals"
        ],
        [
          "가장 낙관적 선만 표시",
          "Show only the most optimistic line"
        ]
      ],
      "explanation": [
        "미래 추정과 관측 결과는 다른 근거 수준을 가집니다.",
        "Forecasts and observations carry different evidence."
      ],
      "concept": "story-forecast",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "보고서를 PDF와 모바일로 공유한다. 핵심 의미 보존 검증은?",
        "A report will be shared as PDF and on mobile. What should verification cover?"
      ],
      "choices": [
        [
          "잘림·범례·주석·대체 텍스트와 동일 결론 전달",
          "Clipping, legends, notes, text alternatives and equivalent conclusions"
        ],
        [
          "원본 화면 한 장만",
          "Only one original-screen screenshot"
        ],
        [
          "파일 크기만",
          "Only file size"
        ],
        [
          "모바일에서 표를 무조건 삭제",
          "Always delete tables on mobile"
        ]
      ],
      "explanation": [
        "표시 매체가 바뀌어도 근거와 의미가 남아야 합니다.",
        "Evidence and meaning must survive changes of medium."
      ],
      "concept": "story-cross-format",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "최고 증가 지점만 뽑아 전사 개선이라 주장한다. 적절한 보완은?",
        "A report selects only the fastest-growing branch and claims company-wide improvement. What is needed?"
      ],
      "choices": [
        [
          "전체 범위·선정 기준·분포와 가중 합계",
          "Full scope, selection criteria, distribution and weighted totals"
        ],
        [
          "좋은 지점만 더 추가",
          "Add only more favorable branches"
        ],
        [
          "나쁜 지점을 0으로 대체",
          "Replace poor branches with zero"
        ],
        [
          "제목만 더 강하게",
          "Only strengthen the headline"
        ]
      ],
      "explanation": [
        "선택된 사례의 결과를 모집단 전체로 일반화하면 안 됩니다.",
        "Selected cases do not establish a population-wide result."
      ],
      "concept": "story-selection",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    },
    {
      "prompt": [
        "두 정책 대안의 추정 이득이 비슷하고 불확실성이 크다. 결론은?",
        "Two policy options have similar estimated benefits and substantial uncertainty. What conclusion fits?"
      ],
      "choices": [
        [
          "차이의 불확실성·비용·추가 검증 계획을 함께 제시",
          "Show uncertainty in the difference, costs and a plan for further validation"
        ],
        [
          "소수점 한 자리 차이로 확정 승자",
          "Declare a winner from one decimal-place difference"
        ],
        [
          "겹치는 구간을 숨기기",
          "Hide overlapping intervals"
        ],
        [
          "높은 막대만 남기기",
          "Keep only the taller bar"
        ]
      ],
      "explanation": [
        "의사 결정의 강도는 차이의 증거와 제약에 맞춰야 합니다.",
        "Decision confidence should match evidence about the difference and relevant constraints."
      ],
      "concept": "story-uncertain-choice",
      "reference": "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"
    }
  ]
} satisfies AuthoredLesson;
