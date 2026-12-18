import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "누수 없는 평가: 구체적인 입력으로 결과를 예측한다.",
    "Leakage-free evaluation: Predict results from concrete inputs."
  ],
  "example": "train → tune on validation → freeze decision → final test\ncompare baseline + error costs + subgroup metrics",
  "questions": [
    {
      "prompt": [
        "학습률 세 개를 비교할 자료는?",
        "Which data should compare three learning rates?"
      ],
      "choices": [
        [
          "학습과 분리한 검증 자료다",
          "Validation data separated from training"
        ],
        [
          "최종 시험으로 매번 고른다",
          "Choose using the final test every time"
        ],
        [
          "학습 자료 점수로만 고른다",
          "Choose only by training score"
        ],
        [
          "운영 라벨 없이 최고 복잡도를 고른다",
          "Choose maximum complexity without outcome evidence"
        ]
      ],
      "explanation": [
        "학습과 분리한 검증 자료다. 선택에 사용한 자료는 더 이상 손대지 않은 최종 시험이 아니다",
        "Validation data separated from training. Data used for selection are no longer untouched final-test data"
      ],
      "concept": "ml-validation-lynx/validation-set",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "TP=30, FP=10이다. 정밀도는?",
        "TP=30 and FP=10. What is precision?"
      ],
      "choices": [
        [
          "75%",
          "75%"
        ],
        [
          "25%",
          "25%"
        ],
        [
          "30%",
          "30%"
        ],
        [
          "300%",
          "300%"
        ]
      ],
      "explanation": [
        "정밀도 = TP/(TP+FP) = 30/40 = 75%다. 실제 양성 전체를 분모로 쓰는 재현율과 다르다.",
        "Precision = TP/(TP+FP) = 30/40 = 75%. Recall instead uses all actual positives as its denominator."
      ],
      "concept": "ml-validation-lynx/precision",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "TP=18, FN=6이다. 재현율은?",
        "TP=18 and FN=6. What is recall?"
      ],
      "choices": [
        [
          "0.75",
          "0.75"
        ],
        [
          "0.25",
          "0.25"
        ],
        [
          "0.60",
          "0.60"
        ],
        [
          "1.33",
          "1.33"
        ]
      ],
      "explanation": [
        "재현율 = TP/(TP+FN) = 18/24 = 0.75다. 놓친 양성도 분모에 포함한다.",
        "Recall = TP/(TP+FN) = 18/24 = 0.75. Missed positives belong in the denominator."
      ],
      "concept": "ml-validation-lynx/recall",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "양성 비율 2%다. 모두 음성 예측의 정확도는?",
        "The positive rate is 2%. What is the accuracy of always predicting negative?"
      ],
      "choices": [
        [
          "98%",
          "98%"
        ],
        [
          "2%",
          "2%"
        ],
        [
          "50%",
          "50%"
        ],
        [
          "100%",
          "100%"
        ]
      ],
      "explanation": [
        "양성이 2%면 음성은 98%다. 모두 음성으로 예측하면 정확도는 98%지만 양성 재현율은 0이다.",
        "With 2% positives, negatives are 98%. Always predicting negative yields 98% accuracy but zero positive recall."
      ],
      "concept": "ml-validation-lynx/baseline-model",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "A집단 정확도 99%, B집단 60%다. 전체 점수만 보고할 때 문제는?",
        "Cohort A accuracy is 99% and B is 60%. What is wrong with reporting only the aggregate?"
      ],
      "choices": [
        [
          "B집단의 낮은 성능을 숨길 수 있다",
          "It can hide low performance in cohort B"
        ],
        [
          "전체 점수만 그대로 보고한다",
          "Report only the aggregate unchanged"
        ],
        [
          "작은 B집단은 정의 없이 제외한다",
          "Exclude small cohort B without a scope definition"
        ],
        [
          "전체가 높으면 B도 높다고 본다",
          "Infer B is good when the aggregate is good"
        ]
      ],
      "explanation": [
        "B집단의 낮은 성능을 숨길 수 있다. 작은 집단의 점수는 전체 표본 수가 커도 불확실할 수 있다",
        "It can hide low performance in cohort B. A small cohort's score may be uncertain despite a large total sample"
      ],
      "concept": "ml-validation-lynx/subgroup-evaluation",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "양성 규칙이 score>=0.7이다. 0.69의 결과는?",
        "Positive means score>=0.7. What is the result for 0.69?"
      ],
      "choices": [
        [
          "음성으로 분류한다",
          "Classify as negative"
        ],
        [
          "양성으로 분류한다",
          "Classify as positive"
        ],
        [
          "점수가 0.7로 자동 반올림된다고 가정한다",
          "Assume the score is automatically rounded to 0.7"
        ],
        [
          "규칙과 무관하게 판단을 뒤집는다",
          "Reverse the decision regardless of the rule"
        ]
      ],
      "explanation": [
        "음성으로 분류한다. 임계값 선택도 모델 선택의 일부여서 평가 독립성이 필요하다",
        "Classify as negative. Threshold selection is part of model selection and requires evaluation independence"
      ],
      "concept": "ml-validation-lynx/decision-threshold",
      "reference": "https://scikit-learn.org/stable/modules/classification_threshold.html"
    },
    {
      "prompt": [
        "1–3월로 학습해 4월을 예측한다. 적절한 평가 구간은?",
        "Training uses January through March to predict April. Which evaluation window fits?"
      ],
      "choices": [
        [
          "그 이후에 관측된 독립 기간이다",
          "An independently observed subsequent period"
        ],
        [
          "학습한 1–3월 자료만 다시 쓴다",
          "Reuse only the January-March training data"
        ],
        [
          "미래와 과거를 행별로 무작위 섞는다",
          "Randomly mix future and past rows"
        ],
        [
          "4월 결과를 특징에 넣어 평가한다",
          "Evaluate with April outcomes included as features"
        ]
      ],
      "explanation": [
        "그 이후에 관측된 독립 기간이다. 한 미래 구간도 모든 계절 조건을 대표하지는 않는다",
        "An independently observed subsequent period. One future window does not represent every seasonal condition"
      ],
      "concept": "ml-validation-lynx/time-based-evaluation",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "5폴드에서 각 폴드가 한번씩 검증된다. 한 표본의 검증 횟수는?",
        "In five-fold CV each fold is validation once. How often is one sample validated?"
      ],
      "choices": [
        [
          "한 번이다",
          "Once"
        ],
        [
          "0번이다",
          "Zero times"
        ],
        [
          "4번이다",
          "Four times"
        ],
        [
          "5번이다",
          "Five times"
        ]
      ],
      "explanation": [
        "한 번이다. 폴드 수를 늘리는 것으로 잘못된 독립성 가정을 고칠 수 없다",
        "Once. More folds cannot repair an invalid independence assumption"
      ],
      "concept": "ml-validation-lynx/cross-validation",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "0.8 점수 집단의 실제 양성 비율이 0.5다. 무엇을 의심할까?",
        "A score-0.8 group's observed positive rate is 0.5. What should be questioned?"
      ],
      "choices": [
        [
          "점수가 실제 확률과 잘 맞는지 의심한다",
          "Question whether scores align with actual probabilities"
        ],
        [
          "점수가 확률과 잘 맞음이 증명됐다",
          "The score is proven well calibrated"
        ],
        [
          "순위가 좋으면 확률도 정확하다",
          "Good ranking guarantees accurate probability"
        ],
        [
          "0.8 점수 집단은 반드시 80% 양성이다",
          "A score-0.8 group must be 80% positive"
        ]
      ],
      "explanation": [
        "점수가 실제 확률과 잘 맞는지 의심한다. 분류 정확도가 높아도 확률 자체가 정확하다는 뜻은 아니다",
        "Question whether scores align with actual probabilities. High classification accuracy does not imply accurate probabilities"
      ],
      "concept": "ml-validation-lynx/probability-calibration",
      "reference": "https://scikit-learn.org/stable/modules/calibration.html"
    },
    {
      "prompt": [
        "모델 A는 10건 중 9건, B는 10건 중 8건 성공했다. 즉시 확실한 우승인가?",
        "A succeeds on 9 of 10 cases and B on 8 of 10. Is there immediately a certain winner?"
      ],
      "choices": [
        [
          "작은 차이와 표본 수만으로 확실한 우승은 단정하기 어렵다",
          "The small difference and sample do not establish a certain winner"
        ],
        [
          "A가 확실히 우수하다",
          "A is certainly superior"
        ],
        [
          "B가 확실히 우수하다",
          "B is certainly superior"
        ],
        [
          "10건이면 표본 변동은 없다",
          "Ten cases eliminate sampling variation"
        ]
      ],
      "explanation": [
        "작은 차이와 표본 수만으로 확실한 우승은 단정하기 어렵다. 통계적 변동과 업무상 의미 있는 개선을 함께 판단해야 한다",
        "The small difference and sample do not establish a certain winner. Statistical variation and practically meaningful gains should both guide the decision"
      ],
      "concept": "ml-validation-lynx/evaluation-uncertainty",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    }
  ]
} satisfies AuthoredLesson;
