import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "온실 출시 점검(분할·전처리·평가·응답·배포)이 각각 무엇을 책임지는지 구분한다",
    "Distinguish what each release check—split, preprocessing, evaluation, serving, rollout—is responsible for"
  ],
  "example": "pipe = Pipeline([('scale', StandardScaler()), ('clf', LogisticRegression())])\npipe.fit(X_train, y_train)   # test data never enters fit\njoblib.dump(pipe, 'griffin-v3.joblib')",
  "questions": [
    {
      "prompt": [
        "`Pipeline([('scale', StandardScaler()), ('clf', LogisticRegression())]).fit(X_train, y_train)`에서 스케일러는 평균과 표준편차를 어디서 학습하나요?",
        "In `Pipeline([('scale', StandardScaler()), ('clf', LogisticRegression())]).fit(X_train, y_train)`, where does the scaler learn its mean and standard deviation?"
      ],
      "choices": [
        [
          "X_train에서만 학습하고, 변환된 값으로 분류기를 학습한다",
          "From X_train only; the classifier then fits on the transformed values"
        ],
        [
          "X_train과 테스트 데이터를 합쳐서 학습한다",
          "From X_train combined with the test data"
        ],
        [
          "학습하지 않고 고정 기본값 0과 1을 쓴다",
          "It learns nothing and uses fixed defaults of 0 and 1"
        ],
        [
          "분류기의 예측값을 본 뒤 나중에 학습한다",
          "Afterwards, from the classifier's predictions"
        ]
      ],
      "explanation": [
        "Pipeline.fit은 전달된 학습 데이터로만 각 변환기를 적합하고 그 출력을 다음 단계에 넘깁니다. 테스트 데이터는 fit에 전달되지 않으므로 통계에 섞일 수 없습니다.",
        "Pipeline.fit fits each transformer only on the data passed to fit and feeds its output forward. Test data is never passed to fit, so it cannot enter the statistics."
      ],
      "concept": "pipeline-fit-scope",
      "reference": "https://scikit-learn.org/stable/modules/compose.html"
    },
    {
      "prompt": [
        "정규화 강도 C를 [0.1, 1, 10] 중에서 고르고, 최종 점수도 편향 없이 보고해야 합니다. C는 어떤 데이터로 골라야 하나요?",
        "You must choose regularization C from [0.1, 1, 10] and still report an unbiased final score. Which data should pick C?"
      ],
      "choices": [
        [
          "학습 데이터 안의 교차 검증 폴드",
          "Cross-validation folds within the training data"
        ],
        [
          "최종 테스트 세트",
          "The final test set"
        ],
        [
          "테스트 세트를 포함한 전체 데이터",
          "The whole dataset including the test set"
        ],
        [
          "출시 후 다음 주의 실시간 트래픽",
          "Next week's live traffic after release"
        ]
      ],
      "explanation": [
        "테스트 세트로 C를 고르면 그 점수는 선택에 사용된 셈이 되어 더 이상 편향 없는 추정이 아닙니다. 선택은 학습 데이터 안의 검증 폴드에서 하고, 테스트는 마지막에 한 번만 씁니다.",
        "Choosing C with the test set means that score helped select the model, so it is no longer unbiased. Select on validation folds inside the training data and use the test set once at the end."
      ],
      "concept": "validation-vs-test",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "평가 세트에서 `DummyClassifier(strategy='most_frequent')`의 정확도가 0.95입니다. 이 숫자는 무엇을 뜻하나요?",
        "`DummyClassifier(strategy='most_frequent')` scores 0.95 accuracy on the evaluation set. What does this number tell you?"
      ],
      "choices": [
        [
          "항상 다수 범주만 예측해도 나오는 하한선이며, 쓸모 있는 모델은 이를 넘어야 한다",
          "It is the floor from always predicting the majority class; a useful model must beat it"
        ],
        [
          "이 데이터에서 달성할 수 있는 최고 정확도이다",
          "It is the best accuracy achievable on this data"
        ],
        [
          "라벨이 특징으로 새어 들어갔다는 증거이다",
          "It proves labels leaked into the features"
        ],
        [
          "양성 범주의 보정된 확률이다",
          "It is the calibrated probability of the positive class"
        ]
      ],
      "explanation": [
        "Dummy 모델은 특징을 보지 않습니다. 0.95는 불균형한 범주 비율에서 공짜로 얻는 점수이므로 상한도 누출 증거도 아니며, 실제 모델과 비교할 기준선입니다.",
        "The dummy ignores features. 0.95 comes free from the class imbalance, so it is neither a ceiling nor evidence of leakage. It is a baseline for comparing real models."
      ],
      "concept": "dummy-baseline",
      "reference": "https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html"
    },
    {
      "prompt": [
        "같은 모델 파일인데 한 기록이 오프라인 노트북에서는 0.82, 온라인에서는 0.41점입니다. 온라인은 별도 서비스에서 특징을 다시 계산합니다. 이 위험을 무엇이라 하나요?",
        "One record scores 0.82 in the offline notebook but 0.41 online, using the same model file. Online code recomputes features in a separate service. Which term names this risk?"
      ],
      "choices": [
        [
          "학습-서빙 불일치(training-serving skew)",
          "Training-serving skew"
        ],
        [
          "학습 데이터 과적합",
          "Overfitting to the training data"
        ],
        [
          "범주 불균형",
          "Class imbalance"
        ],
        [
          "라벨 잡음",
          "Label noise"
        ]
      ],
      "explanation": [
        "모델과 기록이 같은데 출력이 다르면 원인은 입력 특징을 만드는 경로입니다. 과적합·불균형·라벨 잡음은 두 환경에 똑같이 작용하므로 같은 기록의 점수 차이를 설명하지 못합니다.",
        "With the same model and the same record, different outputs point to how the features are produced. Overfitting, imbalance and label noise affect both environments equally, so they cannot explain the gap on one record."
      ],
      "concept": "training-serving-skew",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml"
    },
    {
      "prompt": [
        "대시보드에 p50 = 40 ms, p99 = 800 ms가 표시됩니다. p99 = 800 ms는 무슨 뜻인가요?",
        "A dashboard shows p50 = 40 ms and p99 = 800 ms. What does p99 = 800 ms mean?"
      ],
      "choices": [
        [
          "요청의 약 99%가 800 ms 안에 끝났고, 가장 느린 1%는 더 걸렸다",
          "About 99% of requests finished within 800 ms; the slowest 1% took longer"
        ],
        [
          "평균 지연 시간이 800 ms이다",
          "The average latency is 800 ms"
        ],
        [
          "초당 99개의 요청을 처리했다",
          "99 requests per second were handled"
        ],
        [
          "지금까지 가장 느린 요청이 800 ms였다",
          "The slowest request ever took 800 ms"
        ]
      ],
      "explanation": [
        "백분위수는 분포의 한 지점입니다. p99는 평균도 최댓값도 아니며, 평균에 가려지는 꼬리 지연을 보여 줍니다.",
        "A percentile is a point in the distribution. p99 is neither the mean nor the maximum; it shows tail latency that an average hides."
      ],
      "concept": "latency-percentile",
      "reference": "https://sre.google/sre-book/monitoring-distributed-systems/"
    },
    {
      "prompt": [
        "새 모델이 실시간 요청의 복사본을 받아 출력을 기록하지만, 그 출력은 사용자에게 절대 반환되지 않습니다. 어떤 배포 방식인가요?",
        "A new model receives a copy of live requests; its outputs are logged but never returned to users. Which release pattern is this?"
      ],
      "choices": [
        [
          "섀도 배포",
          "Shadow deployment"
        ],
        [
          "카나리 배포",
          "Canary release"
        ],
        [
          "블루-그린 전환",
          "Blue-green switch"
        ],
        [
          "오프라인 교차 검증",
          "Offline cross-validation"
        ]
      ],
      "explanation": [
        "카나리는 일부 실제 사용자에게 새 모델의 응답을 돌려주고, 블루-그린은 전체 트래픽을 한 번에 전환합니다. 섀도는 사용자 영향 없이 실제 입력으로 새 모델을 관찰합니다.",
        "A canary returns the new model's responses to a subset of real users, and blue-green switches all traffic at once. Shadow observes the new model on real inputs without affecting users."
      ],
      "concept": "shadow-deployment",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html"
    },
    {
      "prompt": [
        "사기 탐지에서 '실제 사기 건 중 모델이 잡아낸 비율은?'을 알고 싶습니다. 어떤 지표인가요?",
        "In fraud detection the question is: of all real fraud cases, what share did the model flag? Which metric answers it?"
      ],
      "choices": [
        [
          "재현율(recall)",
          "Recall"
        ],
        [
          "정밀도(precision)",
          "Precision"
        ],
        [
          "정확도(accuracy)",
          "Accuracy"
        ],
        [
          "특이도(specificity)",
          "Specificity"
        ]
      ],
      "explanation": [
        "정밀도는 '잡은 것 중 진짜 사기의 비율'이라 분모가 다릅니다. 정확도는 대다수 정상 거래에 지배되고, 특이도는 정상 거래를 맞힌 비율입니다.",
        "Precision is the share of flagged cases that are fraud, which uses a different denominator. Accuracy is dominated by the many legitimate transactions, and specificity measures legitimate cases identified correctly."
      ],
      "concept": "recall-definition",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "환자마다 여러 번의 방문 기록이 있습니다. 한 환자의 방문을 모두 같은 폴드에 두는 분할기는 무엇인가요?",
        "Each patient has several visits. Which splitter keeps all of one patient's visits in the same fold?"
      ],
      "choices": [
        [
          "환자 ID를 groups로 준 GroupKFold",
          "GroupKFold with patient ID as groups"
        ],
        [
          "KFold(shuffle=True)",
          "KFold(shuffle=True)"
        ],
        [
          "진단 라벨로 층화한 StratifiedKFold",
          "StratifiedKFold on the diagnosis label"
        ],
        [
          "방문 날짜 순서의 TimeSeriesSplit",
          "TimeSeriesSplit ordered by visit date"
        ]
      ],
      "explanation": [
        "층화는 라벨 비율을, 시계열 분할은 시간 순서를 지킬 뿐입니다. 둘 다 같은 환자가 학습과 평가 양쪽에 들어가는 것을 막지 못합니다.",
        "Stratification preserves label ratios and time-series splitting preserves order. Neither stops the same patient from appearing in both training and evaluation."
      ],
      "concept": "group-split",
      "reference": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html"
    },
    {
      "prompt": [
        "서빙이 학습 때와 똑같은 변환을 적용하게 하려면 어떤 결과물을 저장해야 하나요?",
        "Which saved artifact lets serving apply exactly the training-time transforms?"
      ],
      "choices": [
        [
          "전처리와 모델을 함께 담은 학습 완료 Pipeline과 그 버전 ID",
          "The fitted Pipeline containing preprocessing and model, with a version ID"
        ],
        [
          "분류기 계수만",
          "Only the classifier coefficients"
        ],
        [
          "시작할 때 다시 적합할 원본 학습 CSV",
          "The raw training CSV to refit at startup"
        ],
        [
          "하이퍼파라미터 탐색 그리드",
          "The hyperparameter search grid"
        ]
      ],
      "explanation": [
        "계수만 있으면 스케일·인코딩 통계가 빠집니다. 시작 시 재적합은 데이터나 코드가 조금만 달라져도 다른 변환을 만듭니다.",
        "Coefficients alone lack the scaling and encoding statistics. Refitting at startup produces a different transform if the data or code changes even slightly."
      ],
      "concept": "persist-full-pipeline",
      "reference": "https://scikit-learn.org/stable/model_persistence.html"
    },
    {
      "prompt": [
        "요청이 {'age': -4, 'income': 'n/a'}로 들어왔습니다. 모델이 실행되기 전에 어떤 구성 요소가 이를 막아야 하나요?",
        "A request arrives as {'age': -4, 'income': 'n/a'}. Which component should stop it before the model runs?"
      ],
      "choices": [
        [
          "서빙 경계의 입력 스키마·범위 검증",
          "Input schema and range validation at the serving boundary"
        ],
        [
          "모델 재학습 작업",
          "The model retraining job"
        ],
        [
          "오프라인 지표 대시보드",
          "The offline metrics dashboard"
        ],
        [
          "카나리 롤백 스위치",
          "The canary rollback switch"
        ]
      ],
      "explanation": [
        "재학습·대시보드·롤백은 모두 잘못된 예측이 나온 뒤에 움직입니다. 자료형과 범위를 어긴 입력은 스키마 검증이 경계에서 거부해야 합니다.",
        "Retraining, dashboards and rollback all act after a bad prediction is made. Input that violates types and ranges should be rejected at the boundary by schema validation."
      ],
      "concept": "input-schema-validation",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    }
  ]
} satisfies AuthoredLesson;
