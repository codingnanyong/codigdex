import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "누수 없는 평가: 경계와 실패 조건을 검증한다.",
    "Leakage-free evaluation: Verify boundaries and failure conditions."
  ],
  "example": "train → tune on validation → freeze decision → final test\ncompare baseline + error costs + subgroup metrics",
  "questions": [
    {
      "prompt": [
        "최종 시험 파일은 고정했지만 접근 이력은 안 봤다. 모델 선택 누수의 빠진 검증은?",
        "The final-test file was fixed, but access history was not checked. What verification is missing for model-selection leakage?"
      ],
      "choices": [
        [
          "실험 접근 이력에서 최종 시험이 동결 후에만 열렸는지 확인한다",
          "Check experiment-access history to verify the final test was opened only after freezing"
        ],
        [
          "양성 예측 0건의 정의와 TP·FP가 알려진 혼동 행렬을 확인한다",
          "Check the defined zero-positive-prediction behavior and known TP-FP confusion matrices"
        ],
        [
          "같은 분할·대상·지표·처리 조건에서 두 모델을 평가한다",
          "Evaluate both models on the same split, population, metrics and processing conditions"
        ],
        [
          "학습 종료·특징 가용·라벨 확정 시각을 정렬해 누수를 검사한다",
          "Align training end, feature availability and label maturity to check leakage"
        ]
      ],
      "explanation": [
        "실험 접근 이력에서 최종 시험이 동결 후에만 열렸는지 확인한다. 선택에 사용한 자료는 더 이상 손대지 않은 최종 시험이 아니다",
        "Check experiment-access history to verify the final test was opened only after freezing. Data used for selection are no longer untouched final-test data"
      ],
      "concept": "ml-validation-lynx/validation-set",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "양성 예측이 있는 경우만 계산했다. 정밀도의 빠진 경계 검증은?",
        "Precision was computed only when positive predictions existed. What boundary verification is missing?"
      ],
      "choices": [
        [
          "양성 예측 0건의 정의와 TP·FP가 알려진 혼동 행렬을 확인한다",
          "Check the defined zero-positive-prediction behavior and known TP-FP confusion matrices"
        ],
        [
          "양성 0건 집단의 정의와 양성 누락 수를 따로 확인한다",
          "Check defined behavior for cohorts with no positives and inspect missed-positive counts"
        ],
        [
          "집단별 표본·양성·오류 수와 불확실성을 함께 확인한다",
          "Inspect sample, positive and error counts and uncertainty per cohort"
        ],
        [
          "폴드별 그룹 교집합과 전처리 적합 행 범위를 검사한다",
          "Inspect group intersections and preprocessing-fit rows per fold"
        ]
      ],
      "explanation": [
        "양성 예측 0건의 정의와 TP·FP가 알려진 혼동 행렬을 확인한다. 정밀도 개선이 재현율 조건을 자동 충족시키지는 않는다",
        "Check the defined zero-positive-prediction behavior and known TP-FP confusion matrices. Improving precision does not automatically satisfy a recall requirement"
      ],
      "concept": "ml-validation-lynx/precision",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "양성 표본이 있는 집단만 평가했다. 재현율의 빠진 경계 검증은?",
        "Recall was evaluated only in cohorts containing positives. What boundary verification is missing?"
      ],
      "choices": [
        [
          "양성 0건 집단의 정의와 양성 누락 수를 따로 확인한다",
          "Check defined behavior for cohorts with no positives and inspect missed-positive counts"
        ],
        [
          "같은 분할·대상·지표·처리 조건에서 두 모델을 평가한다",
          "Evaluate both models on the same split, population, metrics and processing conditions"
        ],
        [
          "임계값 직전·동일·직후 점수와 >= 규칙을 확인한다",
          "Check scores below, equal to and above the threshold with the >= rule"
        ],
        [
          "확률 구간별 예측·실제 비율과 표본 수를 확인한다",
          "Inspect predicted and observed rates and counts by probability bin"
        ]
      ],
      "explanation": [
        "양성 0건 집단의 정의와 양성 누락 수를 따로 확인한다. 재현율은 알림의 정확성이나 실제 처리량과 다른 지표다",
        "Check defined behavior for cohorts with no positives and inspect missed-positive counts. Recall differs from alert precision and operational workload"
      ],
      "concept": "ml-validation-lynx/recall",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "기준 모델은 지난달, 후보는 이번 달 자료다. 공정 비교의 빠진 검증은?",
        "The baseline uses last month's data and the candidate this month's. What verification is missing for fair comparison?"
      ],
      "choices": [
        [
          "같은 분할·대상·지표·처리 조건에서 두 모델을 평가한다",
          "Evaluate both models on the same split, population, metrics and processing conditions"
        ],
        [
          "집단별 표본·양성·오류 수와 불확실성을 함께 확인한다",
          "Inspect sample, positive and error counts and uncertainty per cohort"
        ],
        [
          "학습 종료·특징 가용·라벨 확정 시각을 정렬해 누수를 검사한다",
          "Align training end, feature availability and label maturity to check leakage"
        ],
        [
          "관련 개체를 묶은 재표본화로 점수 차이의 변동을 확인한다",
          "Resample related entities together and inspect variability in score differences"
        ]
      ],
      "explanation": [
        "같은 분할·대상·지표·처리 조건에서 두 모델을 평가한다. 기준 모델은 정확도 한 숫자만으로 새 모델을 평가하는 함정을 줄인다",
        "Evaluate both models on the same split, population, metrics and processing conditions. A baseline reduces the risk of judging a new model by one accuracy number alone"
      ],
      "concept": "ml-validation-lynx/baseline-model",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "집단별 점수만 있고 표본·오류 수는 없다. 불확실성의 빠진 검증은?",
        "Cohort scores exist without sample or error counts. What verification is missing for uncertainty?"
      ],
      "choices": [
        [
          "집단별 표본·양성·오류 수와 불확실성을 함께 확인한다",
          "Inspect sample, positive and error counts and uncertainty per cohort"
        ],
        [
          "임계값 직전·동일·직후 점수와 >= 규칙을 확인한다",
          "Check scores below, equal to and above the threshold with the >= rule"
        ],
        [
          "폴드별 그룹 교집합과 전처리 적합 행 범위를 검사한다",
          "Inspect group intersections and preprocessing-fit rows per fold"
        ],
        [
          "실험 접근 이력에서 최종 시험이 동결 후에만 열렸는지 확인한다",
          "Check experiment-access history to verify the final test was opened only after freezing"
        ]
      ],
      "explanation": [
        "집단별 표본·양성·오류 수와 불확실성을 함께 확인한다. 작은 집단의 점수는 전체 표본 수가 커도 불확실할 수 있다",
        "Inspect sample, positive and error counts and uncertainty per cohort. A small cohort's score may be uncertain despite a large total sample"
      ],
      "concept": "ml-validation-lynx/subgroup-evaluation",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "0.5보다 훨씬 높은·낮은 점수만 시험했다. >=0.5 결정의 빠진 경계는?",
        "Only scores far above or below 0.5 were tested. Which boundary is missing for a >=0.5 decision?"
      ],
      "choices": [
        [
          "임계값 직전·동일·직후 점수와 >= 규칙을 확인한다",
          "Check scores below, equal to and above the threshold with the >= rule"
        ],
        [
          "학습 종료·특징 가용·라벨 확정 시각을 정렬해 누수를 검사한다",
          "Align training end, feature availability and label maturity to check leakage"
        ],
        [
          "확률 구간별 예측·실제 비율과 표본 수를 확인한다",
          "Inspect predicted and observed rates and counts by probability bin"
        ],
        [
          "양성 예측 0건의 정의와 TP·FP가 알려진 혼동 행렬을 확인한다",
          "Check the defined zero-positive-prediction behavior and known TP-FP confusion matrices"
        ]
      ],
      "explanation": [
        "임계값 직전·동일·직후 점수와 >= 규칙을 확인한다. 임계값 선택도 모델 선택의 일부여서 평가 독립성이 필요하다",
        "Check scores below, equal to and above the threshold with the >= rule. Threshold selection is part of model selection and requires evaluation independence"
      ],
      "concept": "ml-validation-lynx/decision-threshold",
      "reference": "https://scikit-learn.org/stable/modules/classification_threshold.html"
    },
    {
      "prompt": [
        "날짜 순서만 맞췄고 라벨 확정 시각은 안 봤다. 시간 평가의 빠진 검증은?",
        "Dates were ordered, but label-maturity times were not checked. What verification is missing for temporal evaluation?"
      ],
      "choices": [
        [
          "학습 종료·특징 가용·라벨 확정 시각을 정렬해 누수를 검사한다",
          "Align training end, feature availability and label maturity to check leakage"
        ],
        [
          "폴드별 그룹 교집합과 전처리 적합 행 범위를 검사한다",
          "Inspect group intersections and preprocessing-fit rows per fold"
        ],
        [
          "관련 개체를 묶은 재표본화로 점수 차이의 변동을 확인한다",
          "Resample related entities together and inspect variability in score differences"
        ],
        [
          "양성 0건 집단의 정의와 양성 누락 수를 따로 확인한다",
          "Check defined behavior for cohorts with no positives and inspect missed-positive counts"
        ]
      ],
      "explanation": [
        "학습 종료·특징 가용·라벨 확정 시각을 정렬해 누수를 검사한다. 한 미래 구간도 모든 계절 조건을 대표하지는 않는다",
        "Align training end, feature availability and label maturity to check leakage. One future window does not represent every seasonal condition"
      ],
      "concept": "ml-validation-lynx/time-based-evaluation",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "폴드별 점수만 확인했다. 그룹 겹침·전처리 누수의 빠진 검증은?",
        "Only fold scores were checked. What verification is missing for group overlap and preprocessing leakage?"
      ],
      "choices": [
        [
          "폴드별 그룹 교집합과 전처리 적합 행 범위를 검사한다",
          "Inspect group intersections and preprocessing-fit rows per fold"
        ],
        [
          "확률 구간별 예측·실제 비율과 표본 수를 확인한다",
          "Inspect predicted and observed rates and counts by probability bin"
        ],
        [
          "실험 접근 이력에서 최종 시험이 동결 후에만 열렸는지 확인한다",
          "Check experiment-access history to verify the final test was opened only after freezing"
        ],
        [
          "같은 분할·대상·지표·처리 조건에서 두 모델을 평가한다",
          "Evaluate both models on the same split, population, metrics and processing conditions"
        ]
      ],
      "explanation": [
        "폴드별 그룹 교집합과 전처리 적합 행 범위를 검사한다. 폴드 수를 늘리는 것으로 잘못된 독립성 가정을 고칠 수 없다",
        "Inspect group intersections and preprocessing-fit rows per fold. More folds cannot repair an invalid independence assumption"
      ],
      "concept": "ml-validation-lynx/cross-validation",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "보정 곡선만 그리고 구간별 건수는 생략했다. 빠진 근거 검증은?",
        "A calibration curve was plotted without bin counts. What evidence verification is missing?"
      ],
      "choices": [
        [
          "확률 구간별 예측·실제 비율과 표본 수를 확인한다",
          "Inspect predicted and observed rates and counts by probability bin"
        ],
        [
          "관련 개체를 묶은 재표본화로 점수 차이의 변동을 확인한다",
          "Resample related entities together and inspect variability in score differences"
        ],
        [
          "양성 예측 0건의 정의와 TP·FP가 알려진 혼동 행렬을 확인한다",
          "Check the defined zero-positive-prediction behavior and known TP-FP confusion matrices"
        ],
        [
          "집단별 표본·양성·오류 수와 불확실성을 함께 확인한다",
          "Inspect sample, positive and error counts and uncertainty per cohort"
        ]
      ],
      "explanation": [
        "확률 구간별 예측·실제 비율과 표본 수를 확인한다. 분류 정확도가 높아도 확률 자체가 정확하다는 뜻은 아니다",
        "Inspect predicted and observed rates and counts by probability bin. High classification accuracy does not imply accurate probabilities"
      ],
      "concept": "ml-validation-lynx/probability-calibration",
      "reference": "https://scikit-learn.org/stable/modules/calibration.html"
    },
    {
      "prompt": [
        "행을 독립 재표본화했지만 환자별 반복 측정이다. 불확실성의 빠진 검증은?",
        "Rows were resampled independently despite repeated patient measurements. What uncertainty verification is missing?"
      ],
      "choices": [
        [
          "관련 개체를 묶은 재표본화로 점수 차이의 변동을 확인한다",
          "Resample related entities together and inspect variability in score differences"
        ],
        [
          "실험 접근 이력에서 최종 시험이 동결 후에만 열렸는지 확인한다",
          "Check experiment-access history to verify the final test was opened only after freezing"
        ],
        [
          "양성 0건 집단의 정의와 양성 누락 수를 따로 확인한다",
          "Check defined behavior for cohorts with no positives and inspect missed-positive counts"
        ],
        [
          "임계값 직전·동일·직후 점수와 >= 규칙을 확인한다",
          "Check scores below, equal to and above the threshold with the >= rule"
        ]
      ],
      "explanation": [
        "관련 개체를 묶은 재표본화로 점수 차이의 변동을 확인한다. 통계적 변동과 업무상 의미 있는 개선을 함께 판단해야 한다",
        "Resample related entities together and inspect variability in score differences. Statistical variation and practically meaningful gains should both guide the decision"
      ],
      "concept": "ml-validation-lynx/evaluation-uncertainty",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    }
  ]
} satisfies AuthoredLesson;
