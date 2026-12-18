import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "scikit-learn 관측 증거로 원인을 진단한다.",
    "Diagnose scikit-learn from observed evidence."
  ],
  "example": "cross_validate(pipe, X, y, cv=splitter)",
  "questions": [
    {
      "prompt": [
        "전체 데이터로 scaler fit 후 CV 점수가 높다. 진단은?",
        "Scaler fitted on all data before CV gives high scores. Diagnosis?"
      ],
      "choices": [
        [
          "전처리 누수",
          "Preprocessing leakage"
        ],
        [
          "모델 배포 오류",
          "Deployment error"
        ],
        [
          "타깃 타입 필수 오류",
          "Mandatory target-type error"
        ],
        [
          "특징 수 부족 확정",
          "Definitely too few features"
        ]
      ],
      "explanation": [
        "각 fold 훈련 부분에서 fit해야 한다.",
        "Fit preprocessing within each training fold."
      ],
      "concept": "scikit-learn-l3-q1",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "동일 환자가 train/test에 섞였다. 적합한 분리는?",
        "The same patient appears in train and test. Better split?"
      ],
      "choices": [
        [
          "환자 그룹 단위",
          "By patient group"
        ],
        [
          "행 무작위만",
          "Only random rows"
        ],
        [
          "라벨 크기순",
          "By label magnitude"
        ],
        [
          "전체 셔플만",
          "Only shuffle all"
        ]
      ],
      "explanation": [
        "관련 행의 그룹 누수를 막는다.",
        "Prevent leakage across related rows."
      ],
      "concept": "scikit-learn-l3-q2",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "미래 예측인데 무작위 CV가 과대평가된다. 수정은?",
        "Random CV overestimates future forecasting. Fix?"
      ],
      "choices": [
        [
          "시간 순서를 보존한 분할",
          "Use time-ordered splits"
        ],
        [
          "미래행을 train에 추가",
          "Add future rows to training"
        ],
        [
          "라벨 정렬",
          "Sort labels"
        ],
        [
          "전체 스케일러 fit",
          "Fit scaler on all data"
        ]
      ],
      "explanation": [
        "미래로부터의 정보 유입을 막는다.",
        "Prevent information flowing from the future."
      ],
      "concept": "scikit-learn-l3-q3",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "클래스 99%가 음성이다. 전부 음성 예측 accuracy 99%다. 판단은?",
        "99% are negative; always-negative accuracy is 99%. Assessment?"
      ],
      "choices": [
        [
          "양성 탐지 성능은 입증 안 됨",
          "Positive detection is not demonstrated"
        ],
        [
          "완벽한 탐지",
          "Perfect detection"
        ],
        [
          "Recall 99% 확정",
          "Recall is certainly 99%"
        ],
        [
          "Precision 100% 확정",
          "Precision certainly 100%"
        ]
      ],
      "explanation": [
        "불균형에서 accuracy만으로 부족하다.",
        "Accuracy alone is insufficient under imbalance."
      ],
      "concept": "scikit-learn-l3-q4",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "테스트 열 순서가 훈련과 다르다. 우선 조치는?",
        "Test columns differ in order from training. First action?"
      ],
      "choices": [
        [
          "입력 스키마·순서 맞춤",
          "Align schema and order"
        ],
        [
          "학습률만 변경",
          "Change learning rate only"
        ],
        [
          "CV fold 증가",
          "Increase CV folds"
        ],
        [
          "점수 반올림",
          "Round score"
        ]
      ],
      "explanation": [
        "일관된 입력 의미가 필요하다.",
        "Input meanings must remain consistent."
      ],
      "concept": "scikit-learn-l3-q5",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "훈련 점수 1.0, 검증 0.6이다. 가장 타당한 의심은?",
        "Training score 1.0, validation 0.6. Best-supported suspicion?"
      ],
      "choices": [
        [
          "과적합",
          "Overfitting"
        ],
        [
          "항상 데이터 손실",
          "Always data loss"
        ],
        [
          "완벽한 일반화",
          "Perfect generalization"
        ],
        [
          "테스트가 학습됨 확정",
          "Test was certainly fitted"
        ]
      ],
      "explanation": [
        "큰 격차는 과적합의 증거다.",
        "A large gap suggests overfitting."
      ],
      "concept": "scikit-learn-l3-q6",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "훈련·검증 점수가 둘 다 낮다. 우선 탐색은?",
        "Training and validation scores are both low. Investigate?"
      ],
      "choices": [
        [
          "표현·모델 용량·데이터 품질",
          "Representation, capacity and data quality"
        ],
        [
          "검증 정답을 훈련에 복사",
          "Copy validation answers to training"
        ],
        [
          "테스트 제거",
          "Remove test data"
        ],
        [
          "점수 표시만 변경",
          "Change score display only"
        ]
      ],
      "explanation": [
        "두 점수 저하는 과소적합 등을 의심한다.",
        "Low scores on both suggest underfitting or data issues."
      ],
      "concept": "scikit-learn-l3-q7",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "희귀 클래스가 어떤 fold에서 없다. 확인은?",
        "A rare class is absent in some folds. Check?"
      ],
      "choices": [
        [
          "분할 전략과 클래스 수",
          "Split strategy and class counts"
        ],
        [
          "모델 파일명",
          "Model filename"
        ],
        [
          "입력 압축",
          "Input compression"
        ],
        [
          "환경 경로만",
          "Only environment path"
        ]
      ],
      "explanation": [
        "분할 수와 희귀 표본 수가 중요하다.",
        "Fold count and rare-class size matter."
      ],
      "concept": "scikit-learn-l3-q8",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "추론에서 NaN 오류가 나고 학습에만 imputer를 썼다. 수정은?",
        "Inference rejects NaN; imputation existed only in training. Fix?"
      ],
      "choices": [
        [
          "학습된 전처리를 Pipeline에 포함",
          "Include fitted preprocessing in Pipeline"
        ],
        [
          "test에 별도 imputer fit",
          "Fit separate test imputer"
        ],
        [
          "정답 열 추가",
          "Add target column"
        ],
        [
          "NaN을 클래스명으로",
          "Make NaN a class name"
        ]
      ],
      "explanation": [
        "같은 전처리를 추론에도 적용한다.",
        "Apply the same preprocessing at inference."
      ],
      "concept": "scikit-learn-l3-q9",
      "reference": "https://scikit-learn.org/stable/modules/compose.html"
    },
    {
      "prompt": [
        "GridSearchCV 음수 MSE가 -2와 -5다. 선택은?",
        "GridSearchCV negative MSE scores are -2 and -5. Preferred?"
      ],
      "choices": [
        [
          "-2",
          "-2"
        ],
        [
          "-5",
          "-5"
        ],
        [
          "동률",
          "Tie"
        ],
        [
          "부호 제거 전 선택 불가",
          "Cannot choose before dropping sign"
        ]
      ],
      "explanation": [
        "Scorer는 클수록 좋게 정의된다.",
        "Scorers use higher-is-better convention."
      ],
      "concept": "scikit-learn-l3-q10",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    }
  ]
} satisfies AuthoredLesson;
