import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "누수를 찾아내고 운영 조건을 반영한 평가로 모델 선택을 검증한다",
    "Detect leakage and validate model selection with evaluation that reflects production conditions"
  ],
  "example": "split     | random | time-forward\nAUC       | 0.92   | 0.78\nfeature resolution_code: filled at close\npredict at: ticket creation",
  "questions": [
    {
      "prompt": [
        "코드: scaler.fit(X_all) 후 train_test_split(X_all, y)를 했다. 평가 점수가 왜 낙관적일 수 있나?",
        "Code: scaler.fit(X_all), then train_test_split(X_all, y). Why can the evaluation score be optimistic?"
      ],
      "choices": [
        [
          "전처리가 시험 데이터 통계를 보고 학습했으므로 분할 후 학습 폴드에만 맞춰야 한다",
          "Preprocessing saw test statistics; fit it on training data only after splitting"
        ],
        [
          "스케일링은 점수에 아무 영향이 없다",
          "Scaling never affects scores"
        ],
        [
          "시험 데이터가 너무 작아서이다",
          "The test set is too small"
        ],
        [
          "스케일링을 아예 빼면 항상 해결된다",
          "Removing scaling always fixes it"
        ]
      ],
      "explanation": [
        "전처리도 학습의 일부입니다. Pipeline에 넣어 각 학습 폴드에서만 fit해야 정보가 새지 않습니다. 스케일링을 빼는 것은 원인을 고치지 않습니다.",
        "Preprocessing is part of training. Fit it inside a Pipeline on training folds only. Dropping scaling does not address the cause."
      ],
      "concept": "ai-product.preprocessing-leakage",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html#data-leakage"
    },
    {
      "prompt": [
        "예제에서 resolution_code는 티켓 종료 때 채워지는데 예측은 생성 시점에 한다. 이 특징을 어떻게 할까?",
        "In the example, resolution_code is filled at close but predictions happen at creation. What should be done with this feature?"
      ],
      "choices": [
        [
          "예측 시점에 존재하지 않으므로 학습과 평가에서 제거한다",
          "Remove it from training and evaluation because it does not exist at prediction time"
        ],
        [
          "중요도가 높으므로 유지한다",
          "Keep it because its importance is high"
        ],
        [
          "결측값을 0으로 채워 운영에서 쓴다",
          "Fill it with 0 in production and use it"
        ],
        [
          "평가에서만 빼고 학습에는 둔다",
          "Drop it only from evaluation, keep it for training"
        ]
      ],
      "explanation": [
        "예측 시점에 없는 정보는 운영에서 재현될 수 없는 누수입니다. 높은 중요도는 오히려 누수의 신호일 수 있습니다.",
        "Information unavailable at prediction time is leakage that cannot be reproduced in production. High importance can itself signal leakage."
      ],
      "concept": "ai-product.feature-availability",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html",
      "includeExample": true
    },
    {
      "prompt": [
        "예제 표에서 무작위 분할 AUC는 0.92, 시간 순 분할은 0.78이다. 모델이 미래 티켓을 예측한다면 출시 판단에 쓸 값은?",
        "In the example table, random-split AUC is 0.92 and time-forward is 0.78. If the model predicts future tickets, which value informs launch?"
      ],
      "choices": [
        [
          "0.78. 운영처럼 과거로 학습하고 미래를 평가했기 때문이다",
          "0.78, because it trains on the past and evaluates the future, like production"
        ],
        [
          "0.92. 더 많은 데이터 조합을 섞었기 때문이다",
          "0.92, because it mixes more data"
        ],
        [
          "두 값의 평균 0.85",
          "The average, 0.85"
        ],
        [
          "두 값 중 높은 값",
          "Whichever is higher"
        ]
      ],
      "explanation": [
        "무작위 분할은 미래 정보를 학습에 섞어 운영보다 쉬운 문제를 만듭니다. 평균은 근거 없는 수치입니다.",
        "A random split lets future information into training and makes the task easier than production. An average has no meaning."
      ],
      "concept": "ai-product.time-forward-split",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html#time-series-split",
      "includeExample": true
    },
    {
      "prompt": [
        "GridSearchCV의 best_score_를 '예상 운영 성능'으로 보고했다. 문제는?",
        "GridSearchCV's best_score_ was reported as expected production performance. What is the problem?"
      ],
      "choices": [
        [
          "선택에 쓴 점수라 낙관적이므로 중첩 교차검증이나 손대지 않은 시험 집합으로 추정한다",
          "It was used for selection and is optimistic; estimate with nested CV or an untouched test set"
        ],
        [
          "best_score_는 항상 비관적이다",
          "best_score_ is always pessimistic"
        ],
        [
          "폴드 수를 늘리면 편향이 사라진다",
          "More folds remove the bias"
        ],
        [
          "학습 점수를 대신 보고하면 된다",
          "Report the training score instead"
        ]
      ],
      "explanation": [
        "여러 후보 중 최고 점수를 고르면 선택 자체가 점수를 부풀립니다. 폴드를 늘려도 선택 편향은 남습니다.",
        "Choosing the best of many candidates inflates the chosen score. More folds do not remove selection bias."
      ],
      "concept": "ai-product.nested-cv",
      "reference": "https://scikit-learn.org/stable/auto_examples/model_selection/plot_nested_cross_validation_iris.html"
    },
    {
      "prompt": [
        "양성 클래스가 1%인 '긴급' 태그에서 ROC AUC는 0.95인데 실제 추천의 대부분이 오탐이다. 함께 봐야 할 것은?",
        "For an 'urgent' tag with 1% positives, ROC AUC is 0.95 yet most suggestions are false positives. What should also be inspected?"
      ],
      "choices": [
        [
          "정밀도-재현율 곡선과 평균 정밀도",
          "The precision-recall curve and average precision"
        ],
        [
          "ROC AUC만으로 충분하다",
          "ROC AUC alone is enough"
        ],
        [
          "전체 정확도",
          "Overall accuracy"
        ],
        [
          "학습 손실 곡선",
          "The training-loss curve"
        ]
      ],
      "explanation": [
        "희귀 양성에서는 많은 음성 덕분에 ROC가 좋아 보여도 정밀도는 낮을 수 있습니다. 정확도는 불균형에서 더 오도합니다.",
        "With rare positives, ROC can look good thanks to many negatives while precision stays low. Accuracy is even more misleading under imbalance."
      ],
      "concept": "ai-product.imbalanced-metrics",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html#precision-recall-and-f-measures"
    },
    {
      "prompt": [
        "모델 점수를 '신뢰도 90%'로 사용자에게 보여 주려 한다. 신뢰성 도표에서 0.9 점수의 실제 정답률은 70%다. 해야 할 일은?",
        "Scores will be shown as '90% confident'. The reliability diagram shows 0.9 scores are correct 70% of the time. What is needed?"
      ],
      "choices": [
        [
          "보류 데이터로 보정한 뒤에만 확률로 표시한다",
          "Calibrate on held-out data before presenting scores as probabilities"
        ],
        [
          "점수가 높으니 그대로 표시한다",
          "Show the score as-is because it is high"
        ],
        [
          "학습 데이터로 보정해 점수를 맞춘다",
          "Calibrate on training data to align scores"
        ],
        [
          "점수에 0.7을 곱해 표시한다",
          "Multiply scores by 0.7 and display"
        ]
      ],
      "explanation": [
        "점수가 확률처럼 보정되지 않았다면 사용자를 과신하게 만듭니다. 학습 데이터로 보정하면 다시 과적합되고, 상수 곱은 모든 구간에 맞지 않습니다.",
        "Uncalibrated scores cause overtrust. Calibrating on training data overfits, and a constant factor does not fit every score range."
      ],
      "concept": "ai-product.calibration",
      "reference": "https://scikit-learn.org/stable/modules/calibration.html"
    },
    {
      "prompt": [
        "태깅 도구가 저장할 때 문서 하단에 태그명을 자동 삽입해 왔다. 모델이 본문만 보고 99% 정확하다. 원인 추정은?",
        "The tagging tool appended the tag name to each document footer on save. The model is 99% accurate on body text. What is the likely cause?"
      ],
      "choices": [
        [
          "라벨링 과정이 입력에 정답을 남겼으므로 해당 흔적을 제거하고 재평가한다",
          "The labeling process leaked the answer into inputs; strip the artifact and re-evaluate"
        ],
        [
          "모델이 문서 의미를 완벽히 이해했다",
          "The model fully understands document meaning"
        ],
        [
          "평가 집합이 너무 쉬울 뿐 누수는 아니다",
          "The test set is merely easy, not leaky"
        ],
        [
          "정확도가 높으니 바로 출시한다",
          "Ship immediately because accuracy is high"
        ]
      ],
      "explanation": [
        "정답이 입력 텍스트에 그대로 있으면 모델은 그 흔적만 읽습니다. 운영의 새 문서에는 그 흔적이 없으므로 성능이 무너집니다.",
        "If the answer is in the input text, the model just reads it. New production documents lack that artifact, so performance collapses."
      ],
      "concept": "ai-product.label-artifact-leakage",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html#data-leakage"
    },
    {
      "prompt": [
        "누락 비용 5, 오탐 비용 1. 모델 A는 오탐 40·누락 10, 모델 B는 오탐 10·누락 30. 비용 기준으로 고를 모델은?",
        "Miss cost 5, false-positive cost 1. Model A: 40 FP, 10 misses. Model B: 10 FP, 30 misses. Which model wins on cost?"
      ],
      "choices": [
        [
          "A (총비용 90 대 160)",
          "A (total cost 90 vs 160)"
        ],
        [
          "B (오탐이 더 적다)",
          "B (fewer false positives)"
        ],
        [
          "B (총 오류 40 대 50)",
          "B (40 total errors vs 50)"
        ],
        [
          "비용이 같아 무엇이든 된다",
          "Either; the costs are equal"
        ]
      ],
      "explanation": [
        "A는 40×1+10×5=90, B는 10×1+30×5=160입니다. 오류 개수만 세면 비싼 누락을 과소평가합니다.",
        "A costs 40×1+10×5=90 and B costs 10×1+30×5=160. Counting errors alone underweights expensive misses."
      ],
      "concept": "ai-product.cost-weighted-confusion",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html#confusion-matrix"
    },
    {
      "prompt": [
        "시험 문서 300개에서 새 모델이 0.4%p 높다(약 1건 차이). 모델 교체 결정을 위해 필요한 것은?",
        "On 300 test documents the new model is 0.4 points higher (about one item). What is needed before deciding to switch?"
      ],
      "choices": [
        [
          "불확실성(신뢰구간 등)을 추정하고 필요하면 평가 표본을 늘린다",
          "Estimate uncertainty (e.g., confidence intervals) and enlarge the sample if needed"
        ],
        [
          "높으면 무조건 교체한다",
          "Always switch if higher"
        ],
        [
          "시험 집합을 반복 사용해 같은 결과가 나오는지 본다",
          "Rerun on the same test set to see if it repeats"
        ],
        [
          "0.4%p는 항상 의미 있다",
          "0.4 points is always meaningful"
        ]
      ],
      "explanation": [
        "한 건 차이는 표본 잡음 범위 안일 수 있습니다. 같은 시험 집합을 반복해도 새 정보는 생기지 않습니다.",
        "A one-item gap can be sampling noise. Re-running the same test set provides no new information."
      ],
      "concept": "ai-product.evaluation-uncertainty",
      "reference": "https://scikit-learn.org/stable/auto_examples/model_selection/plot_grid_search_stats.html"
    },
    {
      "prompt": [
        "희귀 태그가 40건뿐이라 KFold의 일부 폴드에 아예 등장하지 않는다. 폴드 점수가 크게 흔들린다. 바꿀 분할은?",
        "A rare tag has only 40 items, so some KFold folds contain none and fold scores swing widely. Which split should change?"
      ],
      "choices": [
        [
          "클래스 비율을 폴드마다 유지하는 층화 분할을 쓴다",
          "Use stratified splitting that keeps class ratios per fold"
        ],
        [
          "폴드 수를 늘린다",
          "Increase the number of folds"
        ],
        [
          "희귀 태그를 평가에서 제외한다",
          "Exclude the rare tag from evaluation"
        ],
        [
          "무작위 시드를 바꿔 좋은 결과를 고른다",
          "Change random seeds and pick the best result"
        ]
      ],
      "explanation": [
        "폴드를 늘리면 희귀 클래스가 더 흩어집니다. 시드 선택은 결과를 골라내는 것이고, 제외는 실패를 숨깁니다.",
        "More folds scatter the rare class further. Seed picking cherry-picks results, and exclusion hides failure."
      ],
      "concept": "ai-product.stratified-cv",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html#stratification"
    }
  ]
} satisfies AuthoredLesson;
