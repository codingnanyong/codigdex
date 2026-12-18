import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "누수 없는 평가: 기본 역할을 구분한다.",
    "Leakage-free evaluation: Distinguish basic roles."
  ],
  "example": "train → tune on validation → freeze decision → final test\ncompare baseline + error costs + subgroup metrics",
  "questions": [
    {
      "prompt": [
        "검증 집합의 역할은?",
        "What is the role of a validation set?"
      ],
      "choices": [
        [
          "개발 중 모델과 설정을 선택하는 데 쓴다",
          "Support model and configuration selection during development"
        ],
        [
          "양성 예측 중 실제 양성의 비율이다",
          "The share of positive predictions that are actually positive"
        ],
        [
          "새 모델의 개선 여부를 비교할 출발점을 준다",
          "Provide a reference for judging improvement"
        ],
        [
          "미래 사용에 맞춰 이후 기간에서 검증한다",
          "Evaluate on later periods matching future use"
        ]
      ],
      "explanation": [
        "개발 중 모델과 설정을 선택하는 데 쓴다. 선택에 사용한 자료는 더 이상 손대지 않은 최종 시험이 아니다",
        "Support model and configuration selection during development. Data used for selection are no longer untouched final-test data"
      ],
      "concept": "ml-validation-lynx/validation-set",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "정밀도의 역할은?",
        "What is the role of precision?"
      ],
      "choices": [
        [
          "양성 예측 중 실제 양성의 비율이다",
          "The share of positive predictions that are actually positive"
        ],
        [
          "실제 양성 중 찾아낸 비율이다",
          "The share of actual positives successfully identified"
        ],
        [
          "전체 점수에 가려진 집단별 성능을 확인한다",
          "Inspect cohort performance hidden by aggregate scores"
        ],
        [
          "여러 학습·검증 분할로 성능 변동을 확인한다",
          "Assess performance variation across training-validation splits"
        ]
      ],
      "explanation": [
        "양성 예측 중 실제 양성의 비율이다. 정밀도 개선이 재현율 조건을 자동 충족시키지는 않는다",
        "The share of positive predictions that are actually positive. Improving precision does not automatically satisfy a recall requirement"
      ],
      "concept": "ml-validation-lynx/precision",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "재현율의 역할은?",
        "What is the role of recall?"
      ],
      "choices": [
        [
          "실제 양성 중 찾아낸 비율이다",
          "The share of actual positives successfully identified"
        ],
        [
          "새 모델의 개선 여부를 비교할 출발점을 준다",
          "Provide a reference for judging improvement"
        ],
        [
          "점수를 업무 결정으로 바꾸는 경계를 정한다",
          "Define the boundary converting scores into decisions"
        ],
        [
          "예측 확률과 관측 빈도의 일치를 본다",
          "Assess agreement between predicted probabilities and observed frequencies"
        ]
      ],
      "explanation": [
        "실제 양성 중 찾아낸 비율이다. 재현율은 알림의 정확성이나 실제 처리량과 다른 지표다",
        "The share of actual positives successfully identified. Recall differs from alert precision and operational workload"
      ],
      "concept": "ml-validation-lynx/recall",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "기준 모델의 역할은?",
        "What is the role of a baseline model?"
      ],
      "choices": [
        [
          "새 모델의 개선 여부를 비교할 출발점을 준다",
          "Provide a reference for judging improvement"
        ],
        [
          "전체 점수에 가려진 집단별 성능을 확인한다",
          "Inspect cohort performance hidden by aggregate scores"
        ],
        [
          "미래 사용에 맞춰 이후 기간에서 검증한다",
          "Evaluate on later periods matching future use"
        ],
        [
          "유한 표본의 점수 변동 가능성을 고려한다",
          "Account for score variability from finite samples"
        ]
      ],
      "explanation": [
        "새 모델의 개선 여부를 비교할 출발점을 준다. 기준 모델은 정확도 한 숫자만으로 새 모델을 평가하는 함정을 줄인다",
        "Provide a reference for judging improvement. A baseline reduces the risk of judging a new model by one accuracy number alone"
      ],
      "concept": "ml-validation-lynx/baseline-model",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "집단별 평가의 역할은?",
        "What is the role of subgroup evaluation?"
      ],
      "choices": [
        [
          "전체 점수에 가려진 집단별 성능을 확인한다",
          "Inspect cohort performance hidden by aggregate scores"
        ],
        [
          "점수를 업무 결정으로 바꾸는 경계를 정한다",
          "Define the boundary converting scores into decisions"
        ],
        [
          "여러 학습·검증 분할로 성능 변동을 확인한다",
          "Assess performance variation across training-validation splits"
        ],
        [
          "개발 중 모델과 설정을 선택하는 데 쓴다",
          "Support model and configuration selection during development"
        ]
      ],
      "explanation": [
        "전체 점수에 가려진 집단별 성능을 확인한다. 작은 집단의 점수는 전체 표본 수가 커도 불확실할 수 있다",
        "Inspect cohort performance hidden by aggregate scores. A small cohort's score may be uncertain despite a large total sample"
      ],
      "concept": "ml-validation-lynx/subgroup-evaluation",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "분류 임계값의 역할은?",
        "What is the role of a decision threshold?"
      ],
      "choices": [
        [
          "점수를 업무 결정으로 바꾸는 경계를 정한다",
          "Define the boundary converting scores into decisions"
        ],
        [
          "미래 사용에 맞춰 이후 기간에서 검증한다",
          "Evaluate on later periods matching future use"
        ],
        [
          "예측 확률과 관측 빈도의 일치를 본다",
          "Assess agreement between predicted probabilities and observed frequencies"
        ],
        [
          "양성 예측 중 실제 양성의 비율이다",
          "The share of positive predictions that are actually positive"
        ]
      ],
      "explanation": [
        "점수를 업무 결정으로 바꾸는 경계를 정한다. 임계값 선택도 모델 선택의 일부여서 평가 독립성이 필요하다",
        "Define the boundary converting scores into decisions. Threshold selection is part of model selection and requires evaluation independence"
      ],
      "concept": "ml-validation-lynx/decision-threshold",
      "reference": "https://scikit-learn.org/stable/modules/classification_threshold.html"
    },
    {
      "prompt": [
        "시간 기반 평가의 역할은?",
        "What is the role of time-based evaluation?"
      ],
      "choices": [
        [
          "미래 사용에 맞춰 이후 기간에서 검증한다",
          "Evaluate on later periods matching future use"
        ],
        [
          "여러 학습·검증 분할로 성능 변동을 확인한다",
          "Assess performance variation across training-validation splits"
        ],
        [
          "유한 표본의 점수 변동 가능성을 고려한다",
          "Account for score variability from finite samples"
        ],
        [
          "실제 양성 중 찾아낸 비율이다",
          "The share of actual positives successfully identified"
        ]
      ],
      "explanation": [
        "미래 사용에 맞춰 이후 기간에서 검증한다. 한 미래 구간도 모든 계절 조건을 대표하지는 않는다",
        "Evaluate on later periods matching future use. One future window does not represent every seasonal condition"
      ],
      "concept": "ml-validation-lynx/time-based-evaluation",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "교차 검증의 역할은?",
        "What is the role of cross-validation?"
      ],
      "choices": [
        [
          "여러 학습·검증 분할로 성능 변동을 확인한다",
          "Assess performance variation across training-validation splits"
        ],
        [
          "예측 확률과 관측 빈도의 일치를 본다",
          "Assess agreement between predicted probabilities and observed frequencies"
        ],
        [
          "개발 중 모델과 설정을 선택하는 데 쓴다",
          "Support model and configuration selection during development"
        ],
        [
          "새 모델의 개선 여부를 비교할 출발점을 준다",
          "Provide a reference for judging improvement"
        ]
      ],
      "explanation": [
        "여러 학습·검증 분할로 성능 변동을 확인한다. 폴드 수를 늘리는 것으로 잘못된 독립성 가정을 고칠 수 없다",
        "Assess performance variation across training-validation splits. More folds cannot repair an invalid independence assumption"
      ],
      "concept": "ml-validation-lynx/cross-validation",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "확률 보정의 역할은?",
        "What is the role of probability calibration?"
      ],
      "choices": [
        [
          "예측 확률과 관측 빈도의 일치를 본다",
          "Assess agreement between predicted probabilities and observed frequencies"
        ],
        [
          "유한 표본의 점수 변동 가능성을 고려한다",
          "Account for score variability from finite samples"
        ],
        [
          "양성 예측 중 실제 양성의 비율이다",
          "The share of positive predictions that are actually positive"
        ],
        [
          "전체 점수에 가려진 집단별 성능을 확인한다",
          "Inspect cohort performance hidden by aggregate scores"
        ]
      ],
      "explanation": [
        "예측 확률과 관측 빈도의 일치를 본다. 분류 정확도가 높아도 확률 자체가 정확하다는 뜻은 아니다",
        "Assess agreement between predicted probabilities and observed frequencies. High classification accuracy does not imply accurate probabilities"
      ],
      "concept": "ml-validation-lynx/probability-calibration",
      "reference": "https://scikit-learn.org/stable/modules/calibration.html"
    },
    {
      "prompt": [
        "평가 불확실성의 역할은?",
        "What is the role of evaluation uncertainty?"
      ],
      "choices": [
        [
          "유한 표본의 점수 변동 가능성을 고려한다",
          "Account for score variability from finite samples"
        ],
        [
          "개발 중 모델과 설정을 선택하는 데 쓴다",
          "Support model and configuration selection during development"
        ],
        [
          "실제 양성 중 찾아낸 비율이다",
          "The share of actual positives successfully identified"
        ],
        [
          "점수를 업무 결정으로 바꾸는 경계를 정한다",
          "Define the boundary converting scores into decisions"
        ]
      ],
      "explanation": [
        "유한 표본의 점수 변동 가능성을 고려한다. 통계적 변동과 업무상 의미 있는 개선을 함께 판단해야 한다",
        "Account for score variability from finite samples. Statistical variation and practically meaningful gains should both guide the decision"
      ],
      "concept": "ml-validation-lynx/evaluation-uncertainty",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    }
  ]
} satisfies AuthoredLesson;
