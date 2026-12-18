import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "scikit-learn 코드와 설정의 결과를 예측한다.",
    "Predict scikit-learn code and configuration results."
  ],
  "example": "Pipeline([('scale', StandardScaler()), ('clf', SVC())])",
  "questions": [
    {
      "prompt": [
        "평균 2, 표준편차 2로 학습한 scaler가 6을 변환하면?",
        "A scaler learned mean 2 and standard deviation 2. Transform 6?"
      ],
      "choices": [
        [
          "2",
          "2"
        ],
        [
          "3",
          "3"
        ],
        [
          "4",
          "4"
        ],
        [
          "8",
          "8"
        ]
      ],
      "explanation": [
        "표준화는 (6-2)/2다.",
        "Standardization gives (6-2)/2."
      ],
      "concept": "scikit-learn-l2-q1",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "훈련에서 fit한 scaler를 test에 적용할 메서드는?",
        "Which method applies a training-fitted scaler to test data?"
      ],
      "choices": [
        [
          "transform",
          "transform"
        ],
        [
          "fit_transform",
          "fit_transform"
        ],
        [
          "fit",
          "fit"
        ],
        [
          "partial_fit",
          "partial_fit"
        ]
      ],
      "explanation": [
        "Test에서 통계를 다시 학습하지 않는다.",
        "Do not relearn statistics on test data."
      ],
      "concept": "scikit-learn-l2-q2",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "Pipeline 단계 이름이 clf다. C 설정 키는?",
        "A Pipeline step is named clf. Its C parameter key?"
      ],
      "choices": [
        [
          "clf__C",
          "clf__C"
        ],
        [
          "clf.C",
          "clf.C"
        ],
        [
          "C__clf",
          "C__clf"
        ],
        [
          "pipeline/C",
          "pipeline/C"
        ]
      ],
      "explanation": [
        "중첩 파라미터는 이중 밑줄을 쓴다.",
        "Nested parameters use double underscores."
      ],
      "concept": "scikit-learn-l2-q3",
      "reference": "https://scikit-learn.org/stable/modules/compose.html"
    },
    {
      "prompt": [
        "predict가 [1,0,1], y가 [1,1,1]이다. accuracy는?",
        "Predictions [1,0,1], truth [1,1,1]. Accuracy?"
      ],
      "choices": [
        [
          "2/3",
          "2/3"
        ],
        [
          "1/3",
          "1/3"
        ],
        [
          "1",
          "1"
        ],
        [
          "0",
          "0"
        ]
      ],
      "explanation": [
        "세 개 중 두 개가 맞다.",
        "Two of three predictions match."
      ],
      "concept": "scikit-learn-l2-q4",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "TP=6, FP=2다. precision은?",
        "TP=6, FP=2. Precision?"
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
          "3",
          "3"
        ],
        [
          "0.5",
          "0.5"
        ]
      ],
      "explanation": [
        "Precision은 TP/(TP+FP)다.",
        "Precision is TP/(TP+FP)."
      ],
      "concept": "scikit-learn-l2-q5",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "TP=6, FN=4다. recall은?",
        "TP=6, FN=4. Recall?"
      ],
      "choices": [
        [
          "0.6",
          "0.6"
        ],
        [
          "0.4",
          "0.4"
        ],
        [
          "1.5",
          "1.5"
        ],
        [
          "0.24",
          "0.24"
        ]
      ],
      "explanation": [
        "Recall은 TP/(TP+FN)다.",
        "Recall is TP/(TP+FN)."
      ],
      "concept": "scikit-learn-l2-q6",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "GridSearchCV 후보 C=[1,10], kernel=[\"linear\",\"rbf\"]다. 조합 수는?",
        "GridSearchCV has C=[1,10], kernel=[\"linear\",\"rbf\"]. Combinations?"
      ],
      "choices": [
        [
          "4",
          "4"
        ],
        [
          "2",
          "2"
        ],
        [
          "3",
          "3"
        ],
        [
          "8",
          "8"
        ]
      ],
      "explanation": [
        "두 후보씩의 곱은 4다.",
        "Two choices times two gives four."
      ],
      "concept": "scikit-learn-l2-q7",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "3-fold CV로 후보 네 개를 평가한다. refit 제외 fit 횟수는?",
        "Four candidates use three-fold CV. Fits excluding refit?"
      ],
      "choices": [
        [
          "12",
          "12"
        ],
        [
          "4",
          "4"
        ],
        [
          "3",
          "3"
        ],
        [
          "7",
          "7"
        ]
      ],
      "explanation": [
        "후보마다 세 번 학습한다.",
        "Each candidate is fitted three times."
      ],
      "concept": "scikit-learn-l2-q8",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "OneHotEncoder(handle_unknown=\"ignore\")가 새 범주를 만나면?",
        "OneHotEncoder(handle_unknown=\"ignore\") sees an unseen category. Result?"
      ],
      "choices": [
        [
          "그 특성의 인코딩이 모두 0",
          "All-zero encoding for that feature"
        ],
        [
          "항상 오류",
          "Always error"
        ],
        [
          "새 열 자동 추가",
          "Automatically add a column"
        ],
        [
          "최근 범주 복사",
          "Copy latest category"
        ]
      ],
      "explanation": [
        "기존 학습 범주 공간을 유지한다.",
        "It keeps the fitted category space."
      ],
      "concept": "scikit-learn-l2-q9",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "ColumnTransformer에서 지정한 수치·문자 변환은?",
        "ColumnTransformer assigns numeric and categorical transforms. Result?"
      ],
      "choices": [
        [
          "열 집합별 다른 변환",
          "Different transformations per column set"
        ],
        [
          "모든 열 같은 변환",
          "Same transform for all columns"
        ],
        [
          "라벨 자동 생성",
          "Automatic labels"
        ],
        [
          "입력 행 삭제 필수",
          "Must delete input rows"
        ]
      ],
      "explanation": [
        "지정 열에 각 변환을 적용한다.",
        "Each transformation applies to selected columns."
      ],
      "concept": "scikit-learn-l2-q10",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
} satisfies AuthoredLesson;
