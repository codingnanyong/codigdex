import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "대표 표본과 데이터 품질: 기본 역할을 구분한다.",
    "Representative samples and data quality: Distinguish basic roles."
  ],
  "example": "define target population → audit labels + coverage\ngroup/time split → reserve independent evaluation",
  "questions": [
    {
      "prompt": [
        "목표 모집단의 역할은?",
        "What is the role of a target population?"
      ],
      "choices": [
        [
          "모델을 사용할 대상과 조건을 정의한다",
          "Define the subjects and conditions where the model will be used"
        ],
        [
          "어떤 사례를 수집에 넣는지 정한다",
          "Define which cases enter collection"
        ],
        [
          "같거나 실질적으로 같은 사례를 식별한다",
          "Identify identical or effectively identical examples"
        ],
        [
          "누락 값의 비율과 조건을 조사한다",
          "Investigate missing-value rates and conditions"
        ]
      ],
      "explanation": [
        "모델을 사용할 대상과 조건을 정의한다. 많은 행이 있어도 목표 조건이 빠지면 대표성이 보장되지 않는다",
        "Define the subjects and conditions where the model will be used. Many rows do not guarantee representation of missing target conditions"
      ],
      "concept": "ml-sample-mouse/target-population",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "표본 포함 기준의 역할은?",
        "What is the role of sample inclusion criteria?"
      ],
      "choices": [
        [
          "어떤 사례를 수집에 넣는지 정한다",
          "Define which cases enter collection"
        ],
        [
          "정답 판정 규칙을 일관되게 정한다",
          "Define consistent rules for assigning target labels"
        ],
        [
          "관련된 개체가 평가 경계를 넘지 않게 한다",
          "Keep related entities from crossing evaluation boundaries"
        ],
        [
          "빈도가 낮아도 중요한 사례를 포함한다",
          "Include important cases even when they are infrequent"
        ]
      ],
      "explanation": [
        "어떤 사례를 수집에 넣는지 정한다. 선택 편향은 단순히 표본 수를 늘린다고 사라지지 않는다",
        "Define which cases enter collection. Selection bias does not disappear merely by increasing sample size"
      ],
      "concept": "ml-sample-mouse/sample-inclusion-criteria",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "라벨 기준의 역할은?",
        "What is the role of a labeling policy?"
      ],
      "choices": [
        [
          "정답 판정 규칙을 일관되게 정한다",
          "Define consistent rules for assigning target labels"
        ],
        [
          "같거나 실질적으로 같은 사례를 식별한다",
          "Identify identical or effectively identical examples"
        ],
        [
          "미래 예측을 과거 학습과 이후 평가로 검증한다",
          "Validate future prediction using past training and later evaluation"
        ],
        [
          "수집 방법·기간·동의 등 출처를 남긴다",
          "Record collection method, period and permissions"
        ]
      ],
      "explanation": [
        "정답 판정 규칙을 일관되게 정한다. 라벨 불일치는 모델 오류와 구분해 조사해야 한다",
        "Define consistent rules for assigning target labels. Label disagreement must be investigated separately from model error"
      ],
      "concept": "ml-sample-mouse/labeling-policy",
      "reference": "https://developers.google.com/machine-learning/data-prep/construct/labeling"
    },
    {
      "prompt": [
        "중복 표본의 역할은?",
        "What is the role of duplicate samples?"
      ],
      "choices": [
        [
          "같거나 실질적으로 같은 사례를 식별한다",
          "Identify identical or effectively identical examples"
        ],
        [
          "관련된 개체가 평가 경계를 넘지 않게 한다",
          "Keep related entities from crossing evaluation boundaries"
        ],
        [
          "누락 값의 비율과 조건을 조사한다",
          "Investigate missing-value rates and conditions"
        ],
        [
          "모델 선택에 쓰지 않은 자료로 최종 평가한다",
          "Use data untouched by model selection for final evaluation"
        ]
      ],
      "explanation": [
        "같거나 실질적으로 같은 사례를 식별한다. 바이트 해시만으로 변형된 같은 사례를 모두 찾을 수는 없다",
        "Identify identical or effectively identical examples. Byte hashes alone cannot identify every transformed copy of one example"
      ],
      "concept": "ml-sample-mouse/duplicate-samples",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "개체별 분할의 역할은?",
        "What is the role of group-based splitting?"
      ],
      "choices": [
        [
          "관련된 개체가 평가 경계를 넘지 않게 한다",
          "Keep related entities from crossing evaluation boundaries"
        ],
        [
          "미래 예측을 과거 학습과 이후 평가로 검증한다",
          "Validate future prediction using past training and later evaluation"
        ],
        [
          "빈도가 낮아도 중요한 사례를 포함한다",
          "Include important cases even when they are infrequent"
        ],
        [
          "모델을 사용할 대상과 조건을 정의한다",
          "Define the subjects and conditions where the model will be used"
        ]
      ],
      "explanation": [
        "관련된 개체가 평가 경계를 넘지 않게 한다. 행의 무작위성은 개체의 독립성을 보장하지 않는다",
        "Keep related entities from crossing evaluation boundaries. Random rows do not guarantee independent entities"
      ],
      "concept": "ml-sample-mouse/group-based-splitting",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "시간 순서 분할의 역할은?",
        "What is the role of time-ordered splitting?"
      ],
      "choices": [
        [
          "미래 예측을 과거 학습과 이후 평가로 검증한다",
          "Validate future prediction using past training and later evaluation"
        ],
        [
          "누락 값의 비율과 조건을 조사한다",
          "Investigate missing-value rates and conditions"
        ],
        [
          "수집 방법·기간·동의 등 출처를 남긴다",
          "Record collection method, period and permissions"
        ],
        [
          "어떤 사례를 수집에 넣는지 정한다",
          "Define which cases enter collection"
        ]
      ],
      "explanation": [
        "미래 예측을 과거 학습과 이후 평가로 검증한다. 사건 시각과 데이터가 사용 가능해진 시각은 다를 수 있다",
        "Validate future prediction using past training and later evaluation. Event time and data-availability time may differ"
      ],
      "concept": "ml-sample-mouse/time-ordered-splitting",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "결측 감사의 역할은?",
        "What is the role of a missingness audit?"
      ],
      "choices": [
        [
          "누락 값의 비율과 조건을 조사한다",
          "Investigate missing-value rates and conditions"
        ],
        [
          "빈도가 낮아도 중요한 사례를 포함한다",
          "Include important cases even when they are infrequent"
        ],
        [
          "모델 선택에 쓰지 않은 자료로 최종 평가한다",
          "Use data untouched by model selection for final evaluation"
        ],
        [
          "정답 판정 규칙을 일관되게 정한다",
          "Define consistent rules for assigning target labels"
        ]
      ],
      "explanation": [
        "누락 값의 비율과 조건을 조사한다. 결측 값의 의미는 수집 과정과 집단에 따라 달라질 수 있다",
        "Investigate missing-value rates and conditions. The meaning of missingness can vary by collection process and cohort"
      ],
      "concept": "ml-sample-mouse/missingness-audit",
      "reference": "https://scikit-learn.org/stable/modules/impute.html"
    },
    {
      "prompt": [
        "희귀 사례 범위의 역할은?",
        "What is the role of rare-case coverage?"
      ],
      "choices": [
        [
          "빈도가 낮아도 중요한 사례를 포함한다",
          "Include important cases even when they are infrequent"
        ],
        [
          "수집 방법·기간·동의 등 출처를 남긴다",
          "Record collection method, period and permissions"
        ],
        [
          "모델을 사용할 대상과 조건을 정의한다",
          "Define the subjects and conditions where the model will be used"
        ],
        [
          "같거나 실질적으로 같은 사례를 식별한다",
          "Identify identical or effectively identical examples"
        ]
      ],
      "explanation": [
        "빈도가 낮아도 중요한 사례를 포함한다. 전체 규모와 중요 집단의 근거량은 다르다",
        "Include important cases even when they are infrequent. Overall size differs from the amount of evidence for a critical cohort"
      ],
      "concept": "ml-sample-mouse/rare-case-coverage",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "표본 출처 기록의 역할은?",
        "What is the role of sample provenance?"
      ],
      "choices": [
        [
          "수집 방법·기간·동의 등 출처를 남긴다",
          "Record collection method, period and permissions"
        ],
        [
          "모델 선택에 쓰지 않은 자료로 최종 평가한다",
          "Use data untouched by model selection for final evaluation"
        ],
        [
          "어떤 사례를 수집에 넣는지 정한다",
          "Define which cases enter collection"
        ],
        [
          "관련된 개체가 평가 경계를 넘지 않게 한다",
          "Keep related entities from crossing evaluation boundaries"
        ]
      ],
      "explanation": [
        "수집 방법·기간·동의 등 출처를 남긴다. 재현 가능성과 자료 사용 가능성은 함께 추적해야 한다",
        "Record collection method, period and permissions. Reproducibility and permission to use data must both be tracked"
      ],
      "concept": "ml-sample-mouse/sample-provenance",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "평가 표본 독립성의 역할은?",
        "What is the role of evaluation-sample independence?"
      ],
      "choices": [
        [
          "모델 선택에 쓰지 않은 자료로 최종 평가한다",
          "Use data untouched by model selection for final evaluation"
        ],
        [
          "모델을 사용할 대상과 조건을 정의한다",
          "Define the subjects and conditions where the model will be used"
        ],
        [
          "정답 판정 규칙을 일관되게 정한다",
          "Define consistent rules for assigning target labels"
        ],
        [
          "미래 예측을 과거 학습과 이후 평가로 검증한다",
          "Validate future prediction using past training and later evaluation"
        ]
      ],
      "explanation": [
        "모델 선택에 쓰지 않은 자료로 최종 평가한다. 평가 자료를 보고 내린 결정도 선택 과정의 일부다",
        "Use data untouched by model selection for final evaluation. Decisions made after viewing evaluation data are part of selection"
      ],
      "concept": "ml-sample-mouse/evaluation-sample-independence",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
} satisfies AuthoredLesson;
