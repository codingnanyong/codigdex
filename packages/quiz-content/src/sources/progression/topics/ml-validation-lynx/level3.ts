import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "누수 없는 평가: 관측 증거로 가능한 원인을 좁힌다.",
    "Leakage-free evaluation: Narrow explanations using observed evidence."
  ],
  "example": "train → tune on validation → freeze decision → final test\ncompare baseline + error costs + subgroup metrics",
  "questions": [
    {
      "prompt": [
        "최종 시험 점수로 매번 학습률을 바꿨다. 무엇이 확인되는가?",
        "Each final-test score is used to change the learning rate. What is established?"
      ],
      "choices": [
        [
          "최종 시험이 모델 선택 과정에 사용됐다",
          "The final test entered model selection"
        ],
        [
          "최종 시험의 독립성이 유지됐다",
          "Final-test independence was preserved"
        ],
        [
          "점수 조회는 선택에 해당하지 않는다",
          "Viewing scores does not count toward selection"
        ],
        [
          "학습률 변경은 시험에 영향이 없다",
          "Changing learning rates cannot affect testing"
        ]
      ],
      "explanation": [
        "최종 시험이 모델 선택 과정에 사용됐다. 선택에 사용한 자료는 더 이상 손대지 않은 최종 시험이 아니다",
        "The final test entered model selection. Data used for selection are no longer untouched final-test data"
      ],
      "concept": "ml-validation-lynx/validation-set",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "양성 알림 100건 중 실제 양성은 20건이다. 무엇이 낮은가?",
        "Of 100 positive alerts, 20 are true positives. Which quantity is low?"
      ],
      "choices": [
        [
          "양성 예측의 정밀도다",
          "Precision among positive predictions"
        ],
        [
          "재현율이 20%로 확인됐다",
          "Recall is established at 20%"
        ],
        [
          "알림 중 오탐은 20건이다",
          "There are 20 false alerts"
        ],
        [
          "정밀도가 100%다",
          "Precision is 100%"
        ]
      ],
      "explanation": [
        "양성 예측의 정밀도다. 정밀도 개선이 재현율 조건을 자동 충족시키지는 않는다",
        "Precision among positive predictions. Improving precision does not automatically satisfy a recall requirement"
      ],
      "concept": "ml-validation-lynx/precision",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "전체 정확도 99%지만 양성 10건 중 1건만 찾았다. 무엇이 드러나는가?",
        "Accuracy is 99% but only one of ten positives is found. What is evident?"
      ],
      "choices": [
        [
          "중요 양성의 재현율은 10%다",
          "Recall for the positives is 10%"
        ],
        [
          "양성 재현율이 99%다",
          "Positive recall is 99%"
        ],
        [
          "10건 중 9건을 탐지했다",
          "Nine out of ten positives were detected"
        ],
        [
          "전체 정확도가 양성 누락을 배제한다",
          "Overall accuracy rules out missed positives"
        ]
      ],
      "explanation": [
        "중요 양성의 재현율은 10%다. 재현율은 알림의 정확성이나 실제 처리량과 다른 지표다",
        "Recall for the positives is 10%. Recall differs from alert precision and operational workload"
      ],
      "concept": "ml-validation-lynx/recall",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "복잡한 모델 정확도 97%이고 모두 음성 기준은 98%다. 무엇이 필요한가?",
        "A complex model has 97% accuracy versus 98% for always negative. What is needed?"
      ],
      "choices": [
        [
          "목표 비용·양성 탐지와 기준 모델을 함께 비교한다",
          "Compare target costs and positive detection against the baseline"
        ],
        [
          "단순 정확도 하나로 채택을 확정한다",
          "Decide adoption from accuracy alone"
        ],
        [
          "98% 기준이면 양성 탐지는 불필요하다",
          "A 98% baseline makes positive detection unnecessary"
        ],
        [
          "복잡한 모델은 기준 없이 우수하다",
          "Complexity establishes superiority without comparison"
        ]
      ],
      "explanation": [
        "목표 비용·양성 탐지와 기준 모델을 함께 비교한다. 기준 모델은 정확도 한 숫자만으로 새 모델을 평가하는 함정을 줄인다",
        "Compare target costs and positive detection against the baseline. A baseline reduces the risk of judging a new model by one accuracy number alone"
      ],
      "concept": "ml-validation-lynx/baseline-model",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "전체 점수는 일정하나 집단 비중이 바뀌었다. 무엇을 조사할까?",
        "The aggregate score is stable but cohort proportions changed. What should be investigated?"
      ],
      "choices": [
        [
          "집단 구성과 집단 내 성능을 나눠 비교한다",
          "Separate cohort composition from within-cohort performance"
        ],
        [
          "집단 구성 변화가 품질 변화를 배제한다",
          "Composition change rules out quality change"
        ],
        [
          "전체 점수가 같으니 각 집단도 같다",
          "Stable aggregate means stable cohorts"
        ],
        [
          "모든 집단 성능이 동일함이 확인됐다",
          "All cohorts are confirmed equal"
        ]
      ],
      "explanation": [
        "집단 구성과 집단 내 성능을 나눠 비교한다. 작은 집단의 점수는 전체 표본 수가 커도 불확실할 수 있다",
        "Separate cohort composition from within-cohort performance. A small cohort's score may be uncertain despite a large total sample"
      ],
      "concept": "ml-validation-lynx/subgroup-evaluation",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "임계값을 높이자 알림 수와 TP가 줄었다. 무엇이 확인되는가?",
        "Raising the threshold reduced alert count and TP. What is established?"
      ],
      "choices": [
        [
          "결정 규칙이 탐지와 처리량의 균형을 바꿨다",
          "The decision rule changed the detection-workload balance"
        ],
        [
          "재현율과 처리량이 모두 개선됐다",
          "Recall and workload both improved"
        ],
        [
          "임계값은 실제 결정에 영향이 없다",
          "The threshold has no effect on decisions"
        ],
        [
          "알림 감소가 양성 탐지 증가를 보장한다",
          "Fewer alerts guarantee more positives detected"
        ]
      ],
      "explanation": [
        "결정 규칙이 탐지와 처리량의 균형을 바꿨다. 임계값 선택도 모델 선택의 일부여서 평가 독립성이 필요하다",
        "The decision rule changed the detection-workload balance. Threshold selection is part of model selection and requires evaluation independence"
      ],
      "concept": "ml-validation-lynx/decision-threshold",
      "reference": "https://scikit-learn.org/stable/modules/classification_threshold.html"
    },
    {
      "prompt": [
        "무작위 분할은 높고 미래 기간은 낮으며 계절 구성이 다르다. 진단은?",
        "Random splits score high, a future window scores low and seasonal composition differs. What is supported?"
      ],
      "choices": [
        [
          "시간 분포 변화나 분할 차이를 조사해야 한다",
          "Temporal distribution changes or split differences need investigation"
        ],
        [
          "미래 점수 하락이 결함 하나를 확정한다",
          "The future-score drop proves one specific defect"
        ],
        [
          "무작위 점수가 미래 성능을 보장한다",
          "Random-split scores guarantee future performance"
        ],
        [
          "계절 차이는 비교에 영향이 없다",
          "Season differences cannot affect comparisons"
        ]
      ],
      "explanation": [
        "시간 분포 변화나 분할 차이를 조사해야 한다. 한 미래 구간도 모든 계절 조건을 대표하지는 않는다",
        "Temporal distribution changes or split differences need investigation. One future window does not represent every seasonal condition"
      ],
      "concept": "ml-validation-lynx/time-based-evaluation",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "같은 환자가 폴드 사이에 겹친다. 무엇이 한계인가?",
        "The same patient appears across folds. What is the limitation?"
      ],
      "choices": [
        [
          "일반 행 분할이 개체 독립성을 지키지 못한다",
          "Ordinary row splitting fails to preserve entity independence"
        ],
        [
          "환자별 독립성이 충족됐다",
          "Patient independence is satisfied"
        ],
        [
          "폴드 수만 늘리면 겹침이 사라진다",
          "More folds remove overlap"
        ],
        [
          "행이 다르면 동일 환자는 무관하다",
          "Different rows make patient identity irrelevant"
        ]
      ],
      "explanation": [
        "일반 행 분할이 개체 독립성을 지키지 못한다. 폴드 수를 늘리는 것으로 잘못된 독립성 가정을 고칠 수 없다",
        "Ordinary row splitting fails to preserve entity independence. More folds cannot repair an invalid independence assumption"
      ],
      "concept": "ml-validation-lynx/cross-validation",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "순위 지표는 같지만 확률 오차가 커졌다. 무엇이 가능한가?",
        "Ranking metrics stay stable while probability error grows. What is possible?"
      ],
      "choices": [
        [
          "순위 유지와 보정 악화가 함께 일어날 수 있다",
          "Ranking can remain stable while calibration worsens"
        ],
        [
          "보정도 반드시 유지됐다",
          "Calibration necessarily remained stable"
        ],
        [
          "순위 지표가 보정 오차를 완전히 설명한다",
          "Ranking metrics fully explain calibration error"
        ],
        [
          "확률 오차 증가는 불가능하다",
          "Probability error cannot increase"
        ]
      ],
      "explanation": [
        "순위 유지와 보정 악화가 함께 일어날 수 있다. 분류 정확도가 높아도 확률 자체가 정확하다는 뜻은 아니다",
        "Ranking can remain stable while calibration worsens. High classification accuracy does not imply accurate probabilities"
      ],
      "concept": "ml-validation-lynx/probability-calibration",
      "reference": "https://scikit-learn.org/stable/modules/calibration.html"
    },
    {
      "prompt": [
        "평가 재표본화마다 순위가 바뀐다. 무엇이 드러나는가?",
        "The ranking changes across evaluation resamples. What is evident?"
      ],
      "choices": [
        [
          "모델 우열 판단이 표본에 민감하다",
          "The model comparison is sensitive to sampling"
        ],
        [
          "모델 우열이 표본과 무관하다",
          "Model ranking is independent of samples"
        ],
        [
          "재표본화 차이는 모두 프로그램 오류다",
          "Every resampling difference is a program error"
        ],
        [
          "한 점수만으로 확실한 우승이 증명됐다",
          "One score proves a certain winner"
        ]
      ],
      "explanation": [
        "모델 우열 판단이 표본에 민감하다. 통계적 변동과 업무상 의미 있는 개선을 함께 판단해야 한다",
        "The model comparison is sensitive to sampling. Statistical variation and practically meaningful gains should both guide the decision"
      ],
      "concept": "ml-validation-lynx/evaluation-uncertainty",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    }
  ]
} satisfies AuthoredLesson;
