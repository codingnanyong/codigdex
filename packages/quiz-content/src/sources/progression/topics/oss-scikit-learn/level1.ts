import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "scikit-learn의 구성 역할을 구분한다.",
    "Distinguish scikit-learn component roles."
  ],
  "example": "model.fit(X_train, y_train)",
  "questions": [
    {
      "prompt": [
        "fit의 일반 역할은?",
        "What does fit generally do?"
      ],
      "choices": [
        [
          "데이터에서 상태 학습",
          "Learn state from data"
        ],
        [
          "항상 라벨 출력",
          "Always output labels"
        ],
        [
          "테스트셋 삭제",
          "Delete test set"
        ],
        [
          "환경 배포",
          "Deploy environment"
        ]
      ],
      "explanation": [
        "Fit은 추정기의 학습 단계다.",
        "Fit is the estimator learning step."
      ],
      "concept": "scikit-learn-l1-q1",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "predict의 역할은?",
        "What does predict do?"
      ],
      "choices": [
        [
          "학습 상태로 예측",
          "Predict using learned state"
        ],
        [
          "항상 재학습",
          "Always retrain"
        ],
        [
          "자동 교차검증",
          "Automatically cross-validate"
        ],
        [
          "입력 전체 정렬",
          "Sort all input"
        ]
      ],
      "explanation": [
        "예측은 학습과 구별된다.",
        "Prediction differs from fitting."
      ],
      "concept": "scikit-learn-l1-q2",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "transformer의 transform은?",
        "What does a transformer's transform do?"
      ],
      "choices": [
        [
          "학습된 변환 적용",
          "Apply a learned transformation"
        ],
        [
          "라벨 정확도 평가",
          "Evaluate label accuracy"
        ],
        [
          "모델 자동 배포",
          "Deploy automatically"
        ],
        [
          "항상 fold 분리",
          "Always split folds"
        ]
      ],
      "explanation": [
        "변환은 특성 표현을 바꾼다.",
        "Transformation changes feature representation."
      ],
      "concept": "scikit-learn-l1-q3",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "Pipeline의 목적은?",
        "What does a Pipeline compose?"
      ],
      "choices": [
        [
          "변환과 최종 추정 단계",
          "Transformations and a final estimator"
        ],
        [
          "독립 서버들",
          "Independent servers"
        ],
        [
          "라벨 목록만",
          "Only labels"
        ],
        [
          "평가 결과만",
          "Only evaluation results"
        ]
      ],
      "explanation": [
        "단계를 하나의 추정기로 묶는다.",
        "It composes steps into one estimator."
      ],
      "concept": "scikit-learn-l1-q4",
      "reference": "https://scikit-learn.org/stable/modules/compose.html"
    },
    {
      "prompt": [
        "train/test 분리 이유는?",
        "Why split train and test data?"
      ],
      "choices": [
        [
          "보지 않은 자료로 일반화 평가",
          "Evaluate generalization on unseen data"
        ],
        [
          "항상 점수 상승",
          "Always raise scores"
        ],
        [
          "열 개수 증가",
          "Increase columns"
        ],
        [
          "정답 제거",
          "Remove all labels"
        ]
      ],
      "explanation": [
        "평가 자료를 학습에서 분리한다.",
        "Separate evaluation data from fitting."
      ],
      "concept": "scikit-learn-l1-q5",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "StandardScaler가 학습하는 것은?",
        "What does StandardScaler learn?"
      ],
      "choices": [
        [
          "훈련 열의 평균·분산",
          "Training-column means and variances"
        ],
        [
          "라벨별 정확도",
          "Accuracy by label"
        ],
        [
          "최적 모델 종류",
          "Optimal model type"
        ],
        [
          "테스트 정답",
          "Test answers"
        ]
      ],
      "explanation": [
        "변환 통계는 훈련에서 구한다.",
        "Learn transformation statistics on training data."
      ],
      "concept": "scikit-learn-l1-q6",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "교차검증의 역할은?",
        "What does cross-validation estimate?"
      ],
      "choices": [
        [
          "여러 분할에서 성능",
          "Performance across splits"
        ],
        [
          "배포 가용성만",
          "Only deployment uptime"
        ],
        [
          "항상 최적 파라미터",
          "Guaranteed optimal parameters"
        ],
        [
          "데이터 무결성만",
          "Only data integrity"
        ]
      ],
      "explanation": [
        "분할별 학습·검증을 반복한다.",
        "It repeats fitting and validation across splits."
      ],
      "concept": "scikit-learn-l1-q7",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "분류의 y는 보통 무엇인가?",
        "What is y usually in classification?"
      ],
      "choices": [
        [
          "목표 클래스",
          "Target classes"
        ],
        [
          "학습률",
          "Learning rate"
        ],
        [
          "특징 이름",
          "Feature names"
        ],
        [
          "행 번호 필수",
          "Mandatory row numbers"
        ]
      ],
      "explanation": [
        "목표와 입력 특성을 구별한다.",
        "Distinguish targets from input features."
      ],
      "concept": "scikit-learn-l1-q8",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "회귀 문제의 목표는?",
        "What target fits regression?"
      ],
      "choices": [
        [
          "연속 수치",
          "Continuous quantity"
        ],
        [
          "고정 범주만",
          "Only fixed classes"
        ],
        [
          "문서 인덱스만",
          "Only document index"
        ],
        [
          "항상 이미지",
          "Always images"
        ]
      ],
      "explanation": [
        "연속값 예측은 회귀다.",
        "Regression predicts continuous values."
      ],
      "concept": "scikit-learn-l1-q9",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "GridSearchCV가 하는 일은?",
        "What does GridSearchCV do?"
      ],
      "choices": [
        [
          "후보 설정의 교차검증 비교",
          "Compare candidate settings with CV"
        ],
        [
          "모든 가능한 모델 보장",
          "Guarantee every possible model"
        ],
        [
          "테스트 점수로만 학습",
          "Fit only on test scores"
        ],
        [
          "원본 행 자동 생성",
          "Generate raw rows"
        ]
      ],
      "explanation": [
        "선언 후보를 평가하며 전역 최적 보장은 없다.",
        "It evaluates declared candidates, not all possibilities."
      ],
      "concept": "scikit-learn-l1-q10",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    }
  ]
} satisfies AuthoredLesson;
