import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 숫자·설정·일정으로 지표, 분할, 변환, 배포 결과를 직접 계산하고 예측한다",
    "Compute and predict metric, split, transform and rollout outcomes from small numbers, configs and schedules"
  ],
  "example": "            pred=1   pred=0\nactual=1      40       20\nactual=0      10      930",
  "questions": [
    {
      "prompt": [
        "사기 모델의 결과가 1,000건 중 TP=40, FN=20, FP=10, TN=930입니다. 재현율은 얼마인가요?",
        "A fraud model on 1,000 cases: TP=40, FN=20, FP=10, TN=930. What is the recall?"
      ],
      "choices": [
        [
          "0.67 (40/60)",
          "0.67 (40/60)"
        ],
        [
          "0.80 (40/50)",
          "0.80 (40/50)"
        ],
        [
          "0.97 ((40+930)/1000)",
          "0.97 ((40+930)/1000)"
        ],
        [
          "0.99 (930/940)",
          "0.99 (930/940)"
        ]
      ],
      "explanation": [
        "재현율 = TP/(TP+FN)입니다. 0.80은 정밀도, 0.97은 다수의 음성이 끌어올린 정확도, 0.99는 특이도입니다.",
        "Recall = TP/(TP+FN). 0.80 is precision, 0.97 is accuracy inflated by the many negatives, and 0.99 is specificity."
      ],
      "concept": "recall-computation",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "월 순서로 정렬된 12개 행에 `TimeSeriesSplit(n_splits=3)`를 씁니다(기본 설정). 첫 번째 분할은 어떻게 되나요?",
        "`TimeSeriesSplit(n_splits=3)` with default settings runs on 12 rows sorted by month. What does the first split use?"
      ],
      "choices": [
        [
          "학습 0–2행, 평가 3–5행",
          "Train rows 0–2, test rows 3–5"
        ],
        [
          "학습 0–8행, 평가 9–11행",
          "Train rows 0–8, test rows 9–11"
        ],
        [
          "학습 3–11행, 평가 0–2행",
          "Train rows 3–11, test rows 0–2"
        ],
        [
          "무작위 9행 학습, 나머지 3행 평가",
          "A random 9 rows to train, the other 3 to test"
        ]
      ],
      "explanation": [
        "평가 크기는 12 // (3+1) = 3이고, 학습 구간은 앞에서부터 늘어납니다(0–2, 0–5, 0–8). 0–8/9–11은 마지막 분할이며, 미래로 과거를 학습하거나 섞는 일은 없습니다.",
        "Test size is 12 // (3+1) = 3 and the training window grows from the start (0–2, 0–5, 0–8). Train 0–8 / test 9–11 is the last split, and the splitter never trains on the future or shuffles."
      ],
      "concept": "timeseries-split-windows",
      "reference": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html"
    },
    {
      "prompt": [
        "학습 때 적합한 StandardScaler가 mean=50, std=10을 저장했습니다. 서빙은 저장된 스케일러로 입력 70을 변환합니다. 모델에 들어가는 값은?",
        "A StandardScaler fitted in training stored mean=50, std=10. Serving applies the saved scaler to input 70. What value reaches the model?"
      ],
      "choices": [
        [
          "2.0",
          "2.0"
        ],
        [
          "0.0",
          "0.0"
        ],
        [
          "7.0",
          "7.0"
        ],
        [
          "20.0",
          "20.0"
        ]
      ],
      "explanation": [
        "(70−50)/10 = 2.0입니다. 0.0은 서빙이 자기 배치로 평균을 다시 적합할 때 나오는 값이며, 바로 그것이 학습-서빙 불일치입니다. 20은 나누기를 빠뜨린 값입니다.",
        "(70−50)/10 = 2.0. 0.0 is what you get if serving refits the mean on its own batch, which is exactly training-serving skew. 20 omits the division."
      ],
      "concept": "saved-scaler-transform",
      "reference": "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html"
    },
    {
      "prompt": [
        "카나리가 일일 요청 1,000,000건의 2%를 받습니다. 카나리 오류율은 1.5%, 기존 버전은 0.5%입니다. 그날 카나리 때문에 추가로 실패한 요청은 약 몇 건인가요?",
        "A canary takes 2% of 1,000,000 daily requests. Its error rate is 1.5%; control is 0.5%. About how many extra failures did the canary cause that day?"
      ],
      "choices": [
        [
          "200건",
          "200"
        ],
        [
          "300건",
          "300"
        ],
        [
          "10,000건",
          "10,000"
        ],
        [
          "20건",
          "20"
        ]
      ],
      "explanation": [
        "카나리 요청은 20,000건이고, 초과분은 20,000 × (1.5% − 0.5%) = 200건입니다. 300은 카나리의 전체 오류 수이고, 10,000은 전체 트래픽에 1%를 곱한 값입니다. 작은 노출이 피해 범위를 제한합니다.",
        "The canary handled 20,000 requests, so the excess is 20,000 × (1.5% − 0.5%) = 200. 300 is the canary's total errors, and 10,000 applies 1% to all traffic. Small exposure limits the blast radius."
      ],
      "concept": "canary-blast-radius",
      "reference": "https://sre.google/workbook/canarying-releases/"
    },
    {
      "prompt": [
        "점수 [0.2, 0.4, 0.6, 0.8]의 라벨이 [0, 1, 0, 1]이고, 점수 ≥ 임계값이면 양성으로 예측합니다. 임계값 0.3에서 재현율과 정밀도는?",
        "Scores [0.2, 0.4, 0.6, 0.8] have labels [0, 1, 0, 1]; predict positive when score ≥ threshold. At threshold 0.3, what are recall and precision?"
      ],
      "choices": [
        [
          "재현율 1.0, 정밀도 0.67",
          "Recall 1.0, precision 0.67"
        ],
        [
          "재현율 0.5, 정밀도 0.5",
          "Recall 0.5, precision 0.5"
        ],
        [
          "재현율 1.0, 정밀도 1.0",
          "Recall 1.0, precision 1.0"
        ],
        [
          "재현율 0.67, 정밀도 1.0",
          "Recall 0.67, precision 1.0"
        ]
      ],
      "explanation": [
        "0.4·0.6·0.8이 양성으로 예측됩니다. 실제 양성 2건을 모두 잡고(재현율 1.0) 0.6 하나가 거짓 양성입니다(2/3). 0.5/0.5는 임계값 0.5일 때의 결과입니다.",
        "0.4, 0.6 and 0.8 are predicted positive. Both actual positives are caught (recall 1.0) and 0.6 is a false positive (2/3). 0.5/0.5 is the result at threshold 0.5."
      ],
      "concept": "threshold-effect",
      "reference": "https://scikit-learn.org/stable/modules/classification_threshold.html"
    },
    {
      "prompt": [
        "지연 시간(ms) 10건: 40, 42, 45, 47, 50, 52, 55, 60, 65, 900. 평균은 135.6 ms입니다. 요청별 목표가 100 ms일 때 몇 건이 목표를 넘나요?",
        "Ten latencies (ms): 40, 42, 45, 47, 50, 52, 55, 60, 65, 900. The mean is 135.6 ms. With a 100 ms per-request target, how many requests miss it?"
      ],
      "choices": [
        [
          "1건(10%) — 평균은 하나의 이상값에 끌려 올라갔다",
          "1 of 10 (10%); one outlier inflates the mean"
        ],
        [
          "10건 모두 — 평균이 100 ms를 넘으므로",
          "All 10, because the mean exceeds 100 ms"
        ],
        [
          "0건 — 중앙값이 51 ms이므로",
          "None, because the median is 51 ms"
        ],
        [
          "5건 — 절반은 평균보다 위이므로",
          "5, since half sit above the mean"
        ]
      ],
      "explanation": [
        "100 ms를 넘는 값은 900 하나뿐입니다. 평균이나 중앙값만 보면 개별 요청이 얼마나 목표를 어기는지 알 수 없으므로 분포를 봐야 합니다.",
        "Only the 900 ms value exceeds 100 ms. Neither the mean nor the median tells you how many individual requests miss the target, so inspect the distribution."
      ],
      "concept": "mean-vs-distribution",
      "reference": "https://sre.google/sre-book/monitoring-distributed-systems/"
    },
    {
      "prompt": [
        "행 구성: 환자 A 4행, B 3행, C 3행. 환자를 그룹으로 `GroupKFold(n_splits=3)`를 씁니다. 같은 환자가 학습과 평가 양쪽에 나오는 폴드는 몇 개인가요?",
        "Rows: patient A×4, B×3, C×3. `GroupKFold(n_splits=3)` uses patient as the group. In how many folds does a patient appear in both train and test?"
      ],
      "choices": [
        [
          "0개",
          "0"
        ],
        [
          "1개",
          "1"
        ],
        [
          "3개",
          "3"
        ],
        [
          "난수 시드에 따라 다르다",
          "It varies with the random seed"
        ]
      ],
      "explanation": [
        "GroupKFold는 그룹을 쪼개지 않으므로 각 평가 폴드는 환자 한 명의 행 전체입니다. 그룹 비분할은 시드와 무관하게 보장됩니다.",
        "GroupKFold never splits a group, so each test fold is one patient's rows in full. That guarantee does not depend on any seed."
      ],
      "concept": "groupkfold-outcome",
      "reference": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html"
    },
    {
      "prompt": [
        "`SimpleImputer(strategy='median')`를 학습 소득 [20, 30, 40, 1000]에 적합했습니다. 서빙 요청의 소득이 비어 있으면 어떤 값으로 채워지나요?",
        "`SimpleImputer(strategy='median')` was fitted on training incomes [20, 30, 40, 1000]. A serving request has income missing. What value fills it?"
      ],
      "choices": [
        [
          "35",
          "35"
        ],
        [
          "272.5",
          "272.5"
        ],
        [
          "0",
          "0"
        ],
        [
          "그 서빙 배치의 중앙값",
          "The median of that serving batch"
        ]
      ],
      "explanation": [
        "적합 때 학습 중앙값 (30+40)/2 = 35가 저장되어 그대로 쓰입니다. 272.5는 이상값 1000에 끌린 평균이고, 서빙 배치로 다시 계산하는 것은 불일치를 만듭니다.",
        "Fitting stores the training median (30+40)/2 = 35, which is reused. 272.5 is the mean pulled up by the 1000 outlier, and recomputing on the serving batch creates skew."
      ],
      "concept": "imputer-fitted-statistic",
      "reference": "https://scikit-learn.org/stable/modules/generated/sklearn.impute.SimpleImputer.html"
    },
    {
      "prompt": [
        "`OneHotEncoder(handle_unknown='ignore')`가 city ∈ {Seoul, Busan}을 학습했습니다. 서빙에 city='Jeju'가 오면 city 열은 어떻게 출력되나요?",
        "`OneHotEncoder(handle_unknown='ignore')` learned city ∈ {Seoul, Busan}. Serving sends city='Jeju'. What does the encoder output for the city columns?"
      ],
      "choices": [
        [
          "모두 0 [0, 0]",
          "All zeros [0, 0]"
        ],
        [
          "ValueError를 일으킨다",
          "It raises ValueError"
        ],
        [
          "Jeju 열을 새로 추가한다",
          "It adds a new Jeju column"
        ],
        [
          "가장 흔한 도시로 매핑한다 [1, 0]",
          "It maps to the most frequent city [1, 0]"
        ]
      ],
      "explanation": [
        "'ignore'는 미지의 범주를 0벡터로 둡니다. 오류는 handle_unknown='error'의 동작이고, 적합 후 열 너비는 고정이라 새 열이 생기지 않습니다.",
        "'ignore' encodes an unknown category as zeros. Raising an error is the handle_unknown='error' behavior, and the column width is fixed after fit, so no new column appears."
      ],
      "concept": "onehot-unknown-ignore",
      "reference": "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OneHotEncoder.html"
    },
    {
      "prompt": [
        "12월 1–7일에 예측했고, 실제 결과는 각 예측 30일 뒤에 도착합니다. 그 주 전체의 라벨 기반 정확도를 계산할 수 있는 가장 이른 날은?",
        "Predictions were made Dec 1–7; the true outcome arrives 30 days after each prediction. What is the earliest date the whole week's labeled accuracy can be computed?"
      ],
      "choices": [
        [
          "1월 6일",
          "Jan 6"
        ],
        [
          "12월 31일",
          "Dec 31"
        ],
        [
          "12월 8일",
          "Dec 8"
        ],
        [
          "2월 6일",
          "Feb 6"
        ]
      ],
      "explanation": [
        "마지막 예측인 12월 7일에 30일을 더하면 1월 6일입니다. 12월 31일에는 12월 1일분 라벨만 있고, 12월 8일에는 라벨이 아직 하나도 없습니다.",
        "The last prediction, Dec 7, plus 30 days is Jan 6. On Dec 31 only the Dec 1 labels exist, and on Dec 8 none have arrived."
      ],
      "concept": "delayed-label-schedule",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml"
    }
  ]
} satisfies AuthoredLesson;
