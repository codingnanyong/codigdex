import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "누수 없는 평가: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Leakage-free evaluation: Combine constraints into an action and verification plan."
  ],
  "example": "train → tune on validation → freeze decision → final test\ncompare baseline + error costs + subgroup metrics",
  "questions": [
    {
      "prompt": [
        "많은 설정을 비교했고 독립 출시 평가도 필요하다. 계획은?",
        "Many settings were compared and independent launch evaluation is needed. Which plan fits?"
      ],
      "choices": [
        [
          "검증 자료로 선택을 끝내고 모델·기준을 고정한 뒤 독립 시험을 실행한다",
          "Finish selection on validation, freeze the model and criteria, then run an independent test"
        ],
        [
          "최소 재현율 조건 안에서 정밀도를 비교하고 독립 자료의 오류 수와 비용을 검증한다",
          "Compare precision subject to minimum recall and verify error counts and costs on independent data"
        ],
        [
          "동일 독립 자료에서 오류 비용·서비스 비용을 함께 비교하고 채택 조건을 검증한다",
          "Compare error and service costs on identical independent data and verify adoption criteria"
        ],
        [
          "성숙한 라벨의 여러 이후 구간을 평가하고 계절·집단별 결과를 대조한다",
          "Evaluate several later windows with mature labels and compare seasonal and cohort results"
        ]
      ],
      "explanation": [
        "검증 자료로 선택을 끝내고 모델·기준을 고정한 뒤 독립 시험을 실행한다. 선택에 사용한 자료는 더 이상 손대지 않은 최종 시험이 아니다",
        "Finish selection on validation, freeze the model and criteria, then run an independent test. Data used for selection are no longer untouched final-test data"
      ],
      "concept": "ml-validation-lynx/validation-set",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "오탐 조사 비용이 크지만 중요한 양성을 놓칠 수 없다. 계획은?",
        "False-alert review is costly but critical positives must not be missed. Which plan fits?"
      ],
      "choices": [
        [
          "최소 재현율 조건 안에서 정밀도를 비교하고 독립 자료의 오류 수와 비용을 검증한다",
          "Compare precision subject to minimum recall and verify error counts and costs on independent data"
        ],
        [
          "처리량 제약하 임계값별 재현율·알림 수를 비교하고 독립 구간에서 검증한다",
          "Compare recall and alert counts by threshold under capacity limits and verify on an independent window"
        ],
        [
          "그 집단의 충분한 평가 자료를 확보하고 고정 기준·표본 수·불확실성을 보고한다",
          "Obtain adequate cohort evaluation data and report fixed criteria, sample counts and uncertainty"
        ],
        [
          "그룹 보존 교차 검증과 폴드 내부 전처리를 사용하고 폴드별 변동을 보고한다",
          "Use group-preserving CV and fold-local preprocessing and report fold-level variation"
        ]
      ],
      "explanation": [
        "최소 재현율 조건 안에서 정밀도를 비교하고 독립 자료의 오류 수와 비용을 검증한다. 정밀도 개선이 재현율 조건을 자동 충족시키지는 않는다",
        "Compare precision subject to minimum recall and verify error counts and costs on independent data. Improving precision does not automatically satisfy a recall requirement"
      ],
      "concept": "ml-validation-lynx/precision",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "누락 비용이 높고 검토 처리량도 제한된다. 계획은?",
        "Misses are costly and review capacity is limited. Which plan fits?"
      ],
      "choices": [
        [
          "처리량 제약하 임계값별 재현율·알림 수를 비교하고 독립 구간에서 검증한다",
          "Compare recall and alert counts by threshold under capacity limits and verify on an independent window"
        ],
        [
          "동일 독립 자료에서 오류 비용·서비스 비용을 함께 비교하고 채택 조건을 검증한다",
          "Compare error and service costs on identical independent data and verify adoption criteria"
        ],
        [
          "개발 자료에서 비용·처리량 기준으로 선택하고 새 독립 자료로 변경을 검증한다",
          "Select using costs and capacity on development data and verify the change on new independent data"
        ],
        [
          "보정용 자료와 최종 평가를 분리하고 확률 오차·집단별 빈도 일치를 검증한다",
          "Separate calibration fitting from final evaluation and verify probability error and cohort-frequency agreement"
        ]
      ],
      "explanation": [
        "처리량 제약하 임계값별 재현율·알림 수를 비교하고 독립 구간에서 검증한다. 재현율은 알림의 정확성이나 실제 처리량과 다른 지표다",
        "Compare recall and alert counts by threshold under capacity limits and verify on an independent window. Recall differs from alert precision and operational workload"
      ],
      "concept": "ml-validation-lynx/recall",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "단순 규칙과 새 모델의 운용 비용이 다르다. 계획은?",
        "A simple rule and new model have different operating costs. Which plan fits?"
      ],
      "choices": [
        [
          "동일 독립 자료에서 오류 비용·서비스 비용을 함께 비교하고 채택 조건을 검증한다",
          "Compare error and service costs on identical independent data and verify adoption criteria"
        ],
        [
          "그 집단의 충분한 평가 자료를 확보하고 고정 기준·표본 수·불확실성을 보고한다",
          "Obtain adequate cohort evaluation data and report fixed criteria, sample counts and uncertainty"
        ],
        [
          "성숙한 라벨의 여러 이후 구간을 평가하고 계절·집단별 결과를 대조한다",
          "Evaluate several later windows with mature labels and compare seasonal and cohort results"
        ],
        [
          "실용적 개선 기준과 불확실성을 정하고 추가 독립 표본으로 이득·비용을 검증한다",
          "Define practical gain and uncertainty criteria and verify benefit and cost on additional independent samples"
        ]
      ],
      "explanation": [
        "동일 독립 자료에서 오류 비용·서비스 비용을 함께 비교하고 채택 조건을 검증한다. 기준 모델은 정확도 한 숫자만으로 새 모델을 평가하는 함정을 줄인다",
        "Compare error and service costs on identical independent data and verify adoption criteria. A baseline reduces the risk of judging a new model by one accuracy number alone"
      ],
      "concept": "ml-validation-lynx/baseline-model",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "작은 중요 집단이 출시 기준에 포함된다. 계획은?",
        "A small critical cohort is part of launch criteria. Which plan fits?"
      ],
      "choices": [
        [
          "그 집단의 충분한 평가 자료를 확보하고 고정 기준·표본 수·불확실성을 보고한다",
          "Obtain adequate cohort evaluation data and report fixed criteria, sample counts and uncertainty"
        ],
        [
          "개발 자료에서 비용·처리량 기준으로 선택하고 새 독립 자료로 변경을 검증한다",
          "Select using costs and capacity on development data and verify the change on new independent data"
        ],
        [
          "그룹 보존 교차 검증과 폴드 내부 전처리를 사용하고 폴드별 변동을 보고한다",
          "Use group-preserving CV and fold-local preprocessing and report fold-level variation"
        ],
        [
          "검증 자료로 선택을 끝내고 모델·기준을 고정한 뒤 독립 시험을 실행한다",
          "Finish selection on validation, freeze the model and criteria, then run an independent test"
        ]
      ],
      "explanation": [
        "그 집단의 충분한 평가 자료를 확보하고 고정 기준·표본 수·불확실성을 보고한다. 작은 집단의 점수는 전체 표본 수가 커도 불확실할 수 있다",
        "Obtain adequate cohort evaluation data and report fixed criteria, sample counts and uncertainty. A small cohort's score may be uncertain despite a large total sample"
      ],
      "concept": "ml-validation-lynx/subgroup-evaluation",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "배포 후 처리량이 부족하다고 시험 자료로 임계값을 바꾸려 한다. 계획은?",
        "Capacity is insufficient and a threshold change using final-test data is proposed. Which plan fits?"
      ],
      "choices": [
        [
          "개발 자료에서 비용·처리량 기준으로 선택하고 새 독립 자료로 변경을 검증한다",
          "Select using costs and capacity on development data and verify the change on new independent data"
        ],
        [
          "성숙한 라벨의 여러 이후 구간을 평가하고 계절·집단별 결과를 대조한다",
          "Evaluate several later windows with mature labels and compare seasonal and cohort results"
        ],
        [
          "보정용 자료와 최종 평가를 분리하고 확률 오차·집단별 빈도 일치를 검증한다",
          "Separate calibration fitting from final evaluation and verify probability error and cohort-frequency agreement"
        ],
        [
          "최소 재현율 조건 안에서 정밀도를 비교하고 독립 자료의 오류 수와 비용을 검증한다",
          "Compare precision subject to minimum recall and verify error counts and costs on independent data"
        ]
      ],
      "explanation": [
        "개발 자료에서 비용·처리량 기준으로 선택하고 새 독립 자료로 변경을 검증한다. 임계값 선택도 모델 선택의 일부여서 평가 독립성이 필요하다",
        "Select using costs and capacity on development data and verify the change on new independent data. Threshold selection is part of model selection and requires evaluation independence"
      ],
      "concept": "ml-validation-lynx/decision-threshold",
      "reference": "https://scikit-learn.org/stable/modules/classification_threshold.html"
    },
    {
      "prompt": [
        "라벨이 늦게 확정되고 계절성도 있다. 계획은?",
        "Labels mature late and seasonality exists. Which plan fits?"
      ],
      "choices": [
        [
          "성숙한 라벨의 여러 이후 구간을 평가하고 계절·집단별 결과를 대조한다",
          "Evaluate several later windows with mature labels and compare seasonal and cohort results"
        ],
        [
          "그룹 보존 교차 검증과 폴드 내부 전처리를 사용하고 폴드별 변동을 보고한다",
          "Use group-preserving CV and fold-local preprocessing and report fold-level variation"
        ],
        [
          "실용적 개선 기준과 불확실성을 정하고 추가 독립 표본으로 이득·비용을 검증한다",
          "Define practical gain and uncertainty criteria and verify benefit and cost on additional independent samples"
        ],
        [
          "처리량 제약하 임계값별 재현율·알림 수를 비교하고 독립 구간에서 검증한다",
          "Compare recall and alert counts by threshold under capacity limits and verify on an independent window"
        ]
      ],
      "explanation": [
        "성숙한 라벨의 여러 이후 구간을 평가하고 계절·집단별 결과를 대조한다. 한 미래 구간도 모든 계절 조건을 대표하지는 않는다",
        "Evaluate several later windows with mature labels and compare seasonal and cohort results. One future window does not represent every seasonal condition"
      ],
      "concept": "ml-validation-lynx/time-based-evaluation",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "환자별 반복 측정과 적은 자료가 있다. 계획은?",
        "There are repeated patient measurements and little data. Which plan fits?"
      ],
      "choices": [
        [
          "그룹 보존 교차 검증과 폴드 내부 전처리를 사용하고 폴드별 변동을 보고한다",
          "Use group-preserving CV and fold-local preprocessing and report fold-level variation"
        ],
        [
          "보정용 자료와 최종 평가를 분리하고 확률 오차·집단별 빈도 일치를 검증한다",
          "Separate calibration fitting from final evaluation and verify probability error and cohort-frequency agreement"
        ],
        [
          "검증 자료로 선택을 끝내고 모델·기준을 고정한 뒤 독립 시험을 실행한다",
          "Finish selection on validation, freeze the model and criteria, then run an independent test"
        ],
        [
          "동일 독립 자료에서 오류 비용·서비스 비용을 함께 비교하고 채택 조건을 검증한다",
          "Compare error and service costs on identical independent data and verify adoption criteria"
        ]
      ],
      "explanation": [
        "그룹 보존 교차 검증과 폴드 내부 전처리를 사용하고 폴드별 변동을 보고한다. 폴드 수를 늘리는 것으로 잘못된 독립성 가정을 고칠 수 없다",
        "Use group-preserving CV and fold-local preprocessing and report fold-level variation. More folds cannot repair an invalid independence assumption"
      ],
      "concept": "ml-validation-lynx/cross-validation",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "점수를 비용 계산에 쓰고 보정 학습도 필요하다. 계획은?",
        "Scores feed cost calculations and calibration fitting is needed. Which plan fits?"
      ],
      "choices": [
        [
          "보정용 자료와 최종 평가를 분리하고 확률 오차·집단별 빈도 일치를 검증한다",
          "Separate calibration fitting from final evaluation and verify probability error and cohort-frequency agreement"
        ],
        [
          "실용적 개선 기준과 불확실성을 정하고 추가 독립 표본으로 이득·비용을 검증한다",
          "Define practical gain and uncertainty criteria and verify benefit and cost on additional independent samples"
        ],
        [
          "최소 재현율 조건 안에서 정밀도를 비교하고 독립 자료의 오류 수와 비용을 검증한다",
          "Compare precision subject to minimum recall and verify error counts and costs on independent data"
        ],
        [
          "그 집단의 충분한 평가 자료를 확보하고 고정 기준·표본 수·불확실성을 보고한다",
          "Obtain adequate cohort evaluation data and report fixed criteria, sample counts and uncertainty"
        ]
      ],
      "explanation": [
        "보정용 자료와 최종 평가를 분리하고 확률 오차·집단별 빈도 일치를 검증한다. 분류 정확도가 높아도 확률 자체가 정확하다는 뜻은 아니다",
        "Separate calibration fitting from final evaluation and verify probability error and cohort-frequency agreement. High classification accuracy does not imply accurate probabilities"
      ],
      "concept": "ml-validation-lynx/probability-calibration",
      "reference": "https://scikit-learn.org/stable/modules/calibration.html"
    },
    {
      "prompt": [
        "점수 차이는 작고 새 모델 비용은 높다. 계획은?",
        "The score gain is small and the new model costs more. Which plan fits?"
      ],
      "choices": [
        [
          "실용적 개선 기준과 불확실성을 정하고 추가 독립 표본으로 이득·비용을 검증한다",
          "Define practical gain and uncertainty criteria and verify benefit and cost on additional independent samples"
        ],
        [
          "검증 자료로 선택을 끝내고 모델·기준을 고정한 뒤 독립 시험을 실행한다",
          "Finish selection on validation, freeze the model and criteria, then run an independent test"
        ],
        [
          "처리량 제약하 임계값별 재현율·알림 수를 비교하고 독립 구간에서 검증한다",
          "Compare recall and alert counts by threshold under capacity limits and verify on an independent window"
        ],
        [
          "개발 자료에서 비용·처리량 기준으로 선택하고 새 독립 자료로 변경을 검증한다",
          "Select using costs and capacity on development data and verify the change on new independent data"
        ]
      ],
      "explanation": [
        "실용적 개선 기준과 불확실성을 정하고 추가 독립 표본으로 이득·비용을 검증한다. 통계적 변동과 업무상 의미 있는 개선을 함께 판단해야 한다",
        "Define practical gain and uncertainty criteria and verify benefit and cost on additional independent samples. Statistical variation and practically meaningful gains should both guide the decision"
      ],
      "concept": "ml-validation-lynx/evaluation-uncertainty",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    }
  ]
} satisfies AuthoredLesson;
