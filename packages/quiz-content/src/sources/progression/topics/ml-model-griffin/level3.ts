import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·표·코드 근거로 문제를 진단하되, 근거가 뒷받침하는 결론까지만 내린다",
    "Diagnose problems from logs, tables and code, concluding only what the evidence supports"
  ],
  "example": "cv_accuracy=0.99  test_accuracy=0.71\nX_sel = SelectKBest(k=20).fit_transform(X_all, y_all)\nX_tr, X_te, y_tr, y_te = train_test_split(X_sel, y_all)",
  "questions": [
    {
      "prompt": [
        "코드가 `SelectKBest(k=20).fit_transform(X_all, y_all)` 실행 뒤에 학습/평가를 나눕니다. 교차 검증 0.99, 새 데이터 0.71입니다. 근거에 가장 맞는 진단은?",
        "Code runs `SelectKBest(k=20).fit_transform(X_all, y_all)` before splitting. CV accuracy is 0.99, fresh data 0.71. Which diagnosis best fits the evidence?"
      ],
      "choices": [
        [
          "분할 전에 모든 라벨로 특징을 골라 평가 정보가 누출됐다",
          "Features were selected using all labels before the split, leaking evaluation information"
        ],
        [
          "모델이 과소적합되어 더 많은 특징이 필요하다",
          "The model underfits and needs more features"
        ],
        [
          "평가 세트가 너무 커서 점수가 낮다",
          "The test set is too large, lowering the score"
        ],
        [
          "SelectKBest는 분류에 쓸 수 없다",
          "SelectKBest cannot be used for classification"
        ]
      ],
      "explanation": [
        "평가 폴드의 라벨이 특징 선택에 영향을 줬으므로 CV 점수가 부풀려집니다. 과소적합이라면 CV도 낮았을 것입니다. 선택 단계를 Pipeline 안에 넣어 폴드마다 적합해야 합니다.",
        "Labels from the evaluation folds influenced feature selection, inflating the CV score. Underfitting would lower CV as well. Put selection inside a Pipeline so it is fitted per fold."
      ],
      "concept": "selection-leakage",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "학습 열 순서는 [age, income]입니다. 서빙은 넘파이 배열 [income, age]를 보내고, 오류는 없지만 예측이 크게 바뀌었습니다. 가장 맞는 진단은?",
        "Training columns are [age, income]. Serving sends a NumPy array [income, age]; there is no error but predictions shift sharply. Which diagnosis fits?"
      ],
      "choices": [
        [
          "위치 기반 배열이라 열이 뒤바뀌었다. 특징 이름·순서 검증이 필요하다",
          "Columns are swapped in a positional array; feature name and order checks are needed"
        ],
        [
          "모델이 데이터 드리프트로 노후화됐다",
          "The model has aged because of data drift"
        ],
        [
          "분류 임계값이 너무 낮다",
          "The classification threshold is too low"
        ],
        [
          "라벨 도착이 지연됐다",
          "Label arrival is delayed"
        ]
      ],
      "explanation": [
        "넘파이 배열에는 이름이 없어서 열이 바뀌어도 오류 없이 잘못된 계수에 곱해집니다. 드리프트나 임계값은 이 순서 불일치를 설명하지 못합니다.",
        "A NumPy array has no names, so swapped columns are silently multiplied by the wrong coefficients. Drift or the threshold does not explain this order mismatch."
      ],
      "concept": "feature-order-contract",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml"
    },
    {
      "prompt": [
        "같은 모델: 무작위 20% 평가 AUC 0.93, 1–9월 학습·10–12월 평가 AUC 0.74. 모델은 미래 월을 예측합니다. 근거가 가장 잘 뒷받침하는 결론은?",
        "Same model: random 20% holdout AUC 0.93; train Jan–Sep, test Oct–Dec AUC 0.74. The model will forecast future months. What does the evidence best support?"
      ],
      "choices": [
        [
          "무작위 분할은 미래 성능을 과대평가했을 가능성이 크므로 출시 판단에는 시간 기반 추정을 쓴다",
          "The random split likely overestimates future performance; use the time-based estimate for release decisions"
        ],
        [
          "시간 분할이 잘못됐으므로 0.93을 믿는다",
          "The time split is wrong, so trust 0.93"
        ],
        [
          "모델이 과소적합이니 층을 늘려야 한다",
          "The model underfits and needs more layers"
        ],
        [
          "분할이 다르면 AUC를 비교할 수 없으니 둘 다 무시한다",
          "AUC cannot be compared across splits, so ignore both"
        ]
      ],
      "explanation": [
        "운영 조건과 같은 것은 시간 분할입니다. 무작위 분할은 같은 시기의 패턴을 학습·평가에 섞습니다. 이 근거만으로 특정 근본 원인을 단정할 수는 없지만, 출시 기준은 바꿔야 합니다.",
        "The time split matches production conditions; a random split mixes same-period patterns into training and evaluation. The evidence does not pin down a specific root cause, but it does change the release criterion."
      ],
      "concept": "temporal-holdout",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "모델 v3만 배포하고 변환 t2는 그대로 둔 직후 로그에 'X has 18 features, but the model expects 20'이 반복됩니다. 가장 맞는 진단은?",
        "Right after deploying model v3 while transform t2 stayed, logs repeat 'X has 18 features, but the model expects 20'. Which diagnosis fits?"
      ],
      "choices": [
        [
          "모델과 변환 버전이 맞지 않는다. 둘을 한 묶음으로 배포해야 한다",
          "Model and transform versions are mismatched; deploy them as one bundle"
        ],
        [
          "서버 메모리가 부족하다",
          "The server is out of memory"
        ],
        [
          "요청 시간 제한이 너무 짧다",
          "The request timeout is too short"
        ],
        [
          "학습 데이터의 범주 불균형이다",
          "Class imbalance in the training data"
        ]
      ],
      "explanation": [
        "특징 개수 불일치는 입력 형태의 계약 위반입니다. 메모리 부족이나 시간 초과는 다른 오류를 남기며, 불균형은 입력 폭을 바꾸지 않습니다.",
        "A feature-count mismatch breaks the input-shape contract. Memory exhaustion or timeouts leave different errors, and imbalance does not change input width."
      ],
      "concept": "bundle-version-mismatch",
      "reference": "https://scikit-learn.org/stable/model_persistence.html"
    },
    {
      "prompt": [
        "검증 표: 예측 확률 0.85–0.95 구간에 2,000건이 있고 실제 양성은 1,200건(60%)입니다. 근거에 맞는 진단은?",
        "Validation table: the 0.85–0.95 predicted-probability bucket holds 2,000 cases with 1,200 actual positives (60%). Which diagnosis fits?"
      ],
      "choices": [
        [
          "이 구간의 확률이 과신되어 있다. 확률로 쓰려면 별도 데이터로 보정해야 한다",
          "Probabilities are overconfident here; calibrate on held-out data before using them as probabilities"
        ],
        [
          "라벨이 뒤집혀 있다",
          "The labels are flipped"
        ],
        [
          "임계값을 0.9로 올리면 해결된다",
          "Raising the threshold to 0.9 fixes it"
        ],
        [
          "모델의 순위 성능은 반드시 쓸모없다",
          "The model's ranking must be useless"
        ]
      ],
      "explanation": [
        "라벨이 뒤집혔다면 양성률은 약 10%에 가까웠을 것입니다. 보정 오류는 순위 성능과 별개이고, 임계값을 바꿔도 확률값 자체는 보정되지 않습니다.",
        "Flipped labels would put the positive rate near 10%. Miscalibration is separate from ranking quality, and moving the threshold does not fix the probability values."
      ],
      "concept": "probability-calibration",
      "reference": "https://scikit-learn.org/stable/modules/calibration.html"
    },
    {
      "prompt": [
        "부하 시험: 배치 8에서 p50 40 ms·p99 150 ms, 배치 64에서 p50 42 ms·p99 900 ms. 다른 설정은 같습니다. 근거가 뒷받침하는 결론은?",
        "Load test: batch 8 gives p50 40 ms, p99 150 ms; batch 64 gives p50 42 ms, p99 900 ms; other settings are equal. What does the evidence support?"
      ],
      "choices": [
        [
          "꼬리 지연 증가가 배치 크기와 연결된다. 배치 크기는 p99 조정 수단이다",
          "Tail latency rises with batch size; batch size is a lever for p99"
        ],
        [
          "p99가 올랐으니 네트워크 장애이다",
          "p99 rose, so the network is down"
        ],
        [
          "모델 정확도가 떨어졌다",
          "Model accuracy dropped"
        ],
        [
          "p50이 같으므로 사용자 영향은 없다",
          "p50 is unchanged, so users are unaffected"
        ]
      ],
      "explanation": [
        "바꾼 변수는 배치 크기 하나이고 꼬리만 변했습니다. 네트워크 장애라면 p50도 함께 올랐을 가능성이 높습니다. 100건 중 1건이 900 ms를 겪으면 사용자 영향이 있습니다.",
        "The only change is batch size, and only the tail moved. A network outage would likely raise p50 too. When 1 in 100 requests waits 900 ms, users are affected."
      ],
      "concept": "batching-tail-latency",
      "reference": "https://sre.google/sre-book/monitoring-distributed-systems/"
    },
    {
      "prompt": [
        "전체 재현율은 0.90입니다. 지역별 표: North 0.93 (n=9,000), South 0.62 (n=400). 근거에 맞는 판단은?",
        "Overall recall is 0.90. By region: North 0.93 (n=9,000), South 0.62 (n=400). Which reading fits the evidence?"
      ],
      "choices": [
        [
          "전체 지표가 South의 실패를 가린다. South의 표본·라벨을 조사해야 한다",
          "The aggregate hides South's failure; investigate South's samples and labels"
        ],
        [
          "전체가 0.90이니 출시해도 된다",
          "Overall is 0.90, so it is fine to ship"
        ],
        [
          "South는 표본이 작아 의미가 없으니 무시한다",
          "South's sample is too small to mean anything, so ignore it"
        ],
        [
          "재현율은 하위 집단별로 계산할 수 없다",
          "Recall cannot be computed per subgroup"
        ]
      ],
      "explanation": [
        "400건은 31%p 격차를 우연으로 무시할 만큼 작지 않습니다. 전체 평균은 큰 집단에 지배되므로 중요한 하위 집단은 따로 봐야 합니다.",
        "400 cases is not too small to dismiss a 31-point gap as chance. The aggregate is dominated by the large group, so important subgroups need separate checks."
      ],
      "concept": "subgroup-evaluation",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "평가 행의 18%가 학습 행과 같은 해시를 가집니다. 전체 평가 점수는 0.88, 중복을 제외한 점수는 0.76입니다. 가장 맞는 결론은?",
        "18% of test rows share an exact hash with training rows. Full test score is 0.88; on the non-duplicate subset it is 0.76. Which conclusion fits?"
      ],
      "choices": [
        [
          "중복 누출이 점수를 부풀렸다. 중복 제거 또는 그룹 분할 점수를 보고한다",
          "Duplicate leakage inflated the score; report a deduplicated or group-split score"
        ],
        [
          "중복은 무해하니 0.88을 보고한다",
          "Duplicates are harmless, so report 0.88"
        ],
        [
          "모델이 과적합되지 않았다는 증거이다",
          "It proves the model is not overfitting"
        ],
        [
          "평가 세트에서 어려운 행을 더 빼야 한다",
          "Remove more hard rows from the test set"
        ]
      ],
      "explanation": [
        "모델이 학습 때 본 행을 평가에서 다시 맞힌 것은 일반화가 아닙니다. 어려운 행을 빼면 또 다른 편향이 생깁니다.",
        "Re-scoring rows the model saw in training is not generalization. Removing hard rows introduces another bias."
      ],
      "concept": "duplicate-leakage",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "카나리 오류율 0.6%, 기존 0.5%입니다. 그런데 라우팅 규칙 때문에 카나리는 모바일 요청만, 기존은 데스크톱 요청만 받았습니다. 타당한 결론은?",
        "Canary error rate is 0.6% vs control 0.5%, but a routing rule sent only mobile traffic to the canary and only desktop to control. Which conclusion is valid?"
      ],
      "choices": [
        [
          "집단이 달라 차이를 모델 탓으로 돌릴 수 없다. 같은 분포로 다시 나눠 비교한다",
          "Populations differ, so the gap cannot be attributed to the model; re-split traffic comparably"
        ],
        [
          "새 모델이 0.1%p 나쁘다",
          "The new model is 0.1 points worse"
        ],
        [
          "차이가 작으니 새 모델이 동등하다",
          "The gap is small, so the new model is equivalent"
        ],
        [
          "모바일 사용자는 항상 오류가 많다",
          "Mobile users always have more errors"
        ]
      ],
      "explanation": [
        "플랫폼과 모델이 함께 바뀌었으므로 어느 쪽 효과인지 구분할 수 없습니다. 동등하다는 결론도 같은 이유로 근거가 없습니다.",
        "Platform and model changed together, so their effects cannot be separated. Concluding equivalence is unsupported for the same reason."
      ],
      "concept": "canary-confounding",
      "reference": "https://sre.google/workbook/canarying-releases/"
    },
    {
      "prompt": [
        "월요일부터 특징 price의 중앙값이 20.00에서 2000.00이 되었고, 값마다 이전 비슷한 값의 정확히 100배입니다. 상류 팀이 월요일에 API를 바꿨습니다. 적절한 판단은?",
        "From Monday, feature price's median jumps from 20.00 to 2000.00, each value exactly 100× a comparable earlier value. Upstream changed an API on Monday. Which response fits?"
      ],
      "choices": [
        [
          "단위 변경 가능성이 높으니 출처에 확인하고 계약을 고친 뒤 재학습을 판단한다",
          "A unit change is likely; confirm with the source and fix the contract before deciding on retraining"
        ],
        [
          "새 값으로 즉시 재학습한다",
          "Retrain immediately on the new values"
        ],
        [
          "계절성 수요 증가이다",
          "It is seasonal demand growth"
        ],
        [
          "모델 가중치가 손상됐다",
          "The model weights are corrupted"
        ]
      ],
      "explanation": [
        "정확한 100배 비율과 상류 변경 시점이 단위 변경을 가리키지만, 확인 전까지는 가설입니다. 바뀐 것은 입력이지 가중치가 아니며, 잘못된 단위로 재학습하면 문제가 굳어집니다.",
        "An exact 100× ratio and the timing of the upstream change point to a unit change, but it remains a hypothesis until confirmed. The inputs changed, not the weights, and retraining on wrong units locks the error in."
      ],
      "concept": "input-drift-unit-change",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    }
  ]
} satisfies AuthoredLesson;
