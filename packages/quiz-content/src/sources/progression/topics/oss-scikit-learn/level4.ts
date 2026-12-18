import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "scikit-learn 경계 조건과 실패 의미를 판단한다.",
    "Reason about scikit-learn limits and failure semantics."
  ],
  "example": "scaler.fit(X_train)\nscaler.transform(X_test)",
  "questions": [
    {
      "prompt": [
        "20개 설정 중 test 점수가 가장 높은 설정을 고른 뒤 그 test 점수를 최종 성능으로 보고했다. 빠진 경계는?\n\nThe test set influenced selection; no untouched evaluation data remains.",
        "The best of twenty settings is chosen using test scores, and that same test score is reported as final performance. What boundary is missing?\n\nThe test set influenced selection; no untouched evaluation data remains."
      ],
      "choices": [
        [
          "선택에 쓰지 않은 독립 평가",
          "Independent evaluation not used for selection"
        ],
        [
          "설정 이름 정렬",
          "Sorting setting names"
        ],
        [
          "같은 test를 더 많이 반복",
          "Repeating the same test more often"
        ],
        [
          "점수 반올림",
          "Rounding scores"
        ]
      ],
      "explanation": [
        "최종 평가 자료가 선택 과정에 들어갔으므로 선택 편향을 분리할 새 평가가 필요합니다.",
        "Evaluation data entered the selection process, so new independent evaluation is needed to separate selection bias."
      ],
      "concept": "scikit-learn-l4-q1",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "같은 random_state인데 라이브러리와 계산 backend가 다르다. 재현 차이를 조사할 기록은?\n\nThe input hash is unchanged; outputs differ slightly.",
        "random_state matches but library and compute backends differ. Which records help investigate reproducibility differences?\n\nThe input hash is unchanged; outputs differ slightly."
      ],
      "choices": [
        [
          "버전·환경·연산 경로·허용 오차와 단계별 출력",
          "Versions, environment, computation path, tolerances, and stepwise outputs"
        ],
        [
          "seed만 다시 기록",
          "Record only the seed again"
        ],
        [
          "결과 파일 이름만",
          "Only the output filename"
        ],
        [
          "최고 점수만",
          "Only the best score"
        ]
      ],
      "explanation": [
        "seed는 전체 환경을 고정하지 않습니다. 수치 경로와 버전을 함께 비교해야 합니다.",
        "A seed does not pin the whole environment. Compare versions and numerical computation paths too."
      ],
      "concept": "scikit-learn-l4-q2",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "handle_unknown='ignore'인 encoder가 새 범주를 0 벡터로 만들었다. 안전성을 판정하려면?\n\nThe category controls a high-risk decision; zero vectors also have an existing interpretation.",
        "An encoder with handle_unknown='ignore' maps a new category to an all-zero vector. What is needed to assess safety?\n\nThe category controls a high-risk decision; zero vectors also have an existing interpretation."
      ],
      "choices": [
        [
          "미지 범주 정책·모델 영향·관측 및 거부 경계를 별도 평가",
          "Evaluate unknown-category policy, model effects, monitoring, and rejection boundaries"
        ],
        [
          "변환 성공만으로 정확하다고 확정",
          "Declare correctness from successful transformation"
        ],
        [
          "열 개수만 비교",
          "Compare only column counts"
        ],
        [
          "모든 새 범주를 기존 사용자로 합침",
          "Merge every new category into existing users"
        ]
      ],
      "explanation": [
        "오류 없이 변환되는 것과 의미에 맞는 예측은 다릅니다.",
        "Error-free transformation does not establish semantically appropriate predictions."
      ],
      "concept": "scikit-learn-l4-q3",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "warm_start 같은 특별 동작 없이 같은 estimator에 다른 데이터로 fit을 다시 호출한다. 일반적인 해석은?\n\nFirst fit=data A; second fit=data B.",
        "Without special behavior such as warm_start, the same estimator is fit again on different data. What is the ordinary interpretation?\n\nFirst fit=data A; second fit=data B."
      ],
      "choices": [
        [
          "B에 맞게 학습 상태를 다시 적합",
          "Refit learned state on B"
        ],
        [
          "항상 A와 B를 자동 누적 학습",
          "Always train cumulatively on A+B"
        ],
        [
          "A 예측을 영구 고정",
          "Permanently freeze predictions from A"
        ],
        [
          "모든 estimator가 부분 학습",
          "Every estimator performs incremental learning"
        ]
      ],
      "explanation": [
        "두 번째 fit을 부분 학습으로 가정하면 안 됩니다. 해당 estimator의 계약을 확인해야 합니다.",
        "Do not assume a second fit is incremental training. Check the estimator's contract."
      ],
      "concept": "scikit-learn-l4-q4",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "메모리보다 큰 stream을 학습해야 하는데 estimator에 partial_fit이 없다. 무엇을 먼저 바꿔야 하는가?\n\nCalling fit on each chunk would discard the intended earlier fitted state.",
        "A stream exceeds memory, but the estimator has no partial_fit. What must change first?\n\nCalling fit on each chunk would discard the intended earlier fitted state."
      ],
      "choices": [
        [
          "지원되는 incremental estimator나 별도의 학습 설계 선택",
          "Choose a supported incremental estimator or a different training design"
        ],
        [
          "메서드 이름만 partial_fit으로 단언",
          "Assert that the method is called partial_fit"
        ],
        [
          "chunk마다 fit하면 언제나 누적이라고 가정",
          "Assume fit on each chunk is always cumulative"
        ],
        [
          "test 자료를 학습 캐시로 합침",
          "Merge test data into the training cache"
        ]
      ],
      "explanation": [
        "지원하지 않는 부분 학습 계약을 이름이나 반복 호출로 만들 수는 없습니다.",
        "Renaming or repeated calls cannot create unsupported incremental-learning semantics."
      ],
      "concept": "scikit-learn-l4-q5",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "외부에서 받은 pickle 모델을 검토 없이 서비스 계정으로 로드하려 한다. 우선 위험은?\n\nThe source is untrusted; the account can access production credentials.",
        "An external pickle model is to be loaded without review under a service account. What is the primary risk?\n\nThe source is untrusted; the account can access production credentials."
      ],
      "choices": [
        [
          "로드 과정의 임의 코드 실행",
          "Arbitrary code execution during loading"
        ],
        [
          "파일 크기가 항상 감소",
          "The file always shrinks"
        ],
        [
          "학습 데이터가 자동 공개",
          "Training data is automatically published"
        ],
        [
          "분류기가 항상 회귀기로 변경",
          "A classifier always becomes a regressor"
        ]
      ],
      "explanation": [
        "신뢰하지 않는 pickle을 운영 권한으로 여는 것은 단순한 데이터 읽기가 아닙니다.",
        "Opening an untrusted pickle with production privileges is not merely reading data."
      ],
      "concept": "scikit-learn-l4-q6",
      "reference": "https://scikit-learn.org/stable/model_persistence.html"
    },
    {
      "prompt": [
        "저장한 모델의 scikit-learn 버전과 배포 버전이 다르다. 검증 없이 호환을 가정할 수 없는 이유는?\n\nThe file was serialized with pickle-based tooling.",
        "Saved-model and deployment scikit-learn versions differ. Why is compatibility not safe to assume without verification?\n\nThe file was serialized with pickle-based tooling."
      ],
      "choices": [
        [
          "버전 간 내부 상태·동작 호환이 보장되지 않기 때문",
          "Cross-version internal-state and behavior compatibility is not guaranteed"
        ],
        [
          "확장자가 같으면 모든 버전 동일",
          "Equal extensions imply identical behavior across all versions"
        ],
        [
          "모델 이름이 버전을 고정하기 때문",
          "The model name pins the version"
        ],
        [
          "predict가 항상 재학습하기 때문",
          "predict always retrains"
        ]
      ],
      "explanation": [
        "환경을 보존하고 지원되는 이행 방식과 대표 예측을 확인해야 합니다.",
        "Preserve the environment and verify a supported migration path and representative predictions."
      ],
      "concept": "scikit-learn-l4-q7",
      "reference": "https://scikit-learn.org/stable/model_persistence.html"
    },
    {
      "prompt": [
        "시간순 행에 KFold(shuffle=False)를 사용했다. 첫 fold의 test보다 뒤의 행이 train에 포함된다. 미래 예측 평가로 적절한가?\n\nDeployment trains only on past data and predicts later observations.",
        "Chronological rows use KFold(shuffle=False); the first fold's training includes rows later than its test rows. Is this suitable for future prediction?\n\nDeployment trains only on past data and predicts later observations."
      ],
      "choices": [
        [
          "미래 행 학습이 들어가므로 시간 인과를 보장하지 않는다",
          "It includes future training rows and does not preserve temporal causality"
        ],
        [
          "shuffle=False이므로 항상 적절",
          "It is always suitable because shuffle is false"
        ],
        [
          "시간 정보가 있으면 자동 차단",
          "Time information automatically prevents leakage"
        ],
        [
          "fold 수만 늘리면 해결",
          "More folds alone fix it"
        ]
      ],
      "explanation": [
        "순서를 섞지 않는 것과 train이 항상 test보다 과거인 것은 다른 조건입니다.",
        "Not shuffling is different from ensuring training always precedes test in time."
      ],
      "concept": "scikit-learn-l4-q8",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "0.9 점수 구간 100건 중 실제 양성은 60건이다. 그 구간을 90% 확률로 비용 계산에 쓰기 전 필요한 것은?\n\nThe sample is held out; probability calibration affects a decision policy.",
        "Among one hundred predictions around 0.9, sixty are positive. What is needed before using those scores as 90% probabilities in cost calculations?\n\nThe sample is held out; probability calibration affects a decision policy."
      ],
      "choices": [
        [
          "보정·불확실성·분포 조건을 별도 평가",
          "Evaluate calibration, uncertainty, and distribution conditions"
        ],
        [
          "0.9라는 숫자만 신뢰",
          "Trust only the numeric score 0.9"
        ],
        [
          "정확도만 100배 곱함",
          "Only multiply accuracy by 100"
        ],
        [
          "표본을 학습에 합쳐 같은 점수 재보고",
          "Add the sample to training and report the same score"
        ]
      ],
      "explanation": [
        "모델 점수와 실제 빈도가 다를 수 있으므로 보정 평가가 필요합니다.",
        "Scores can differ from observed frequencies, requiring calibration evaluation."
      ],
      "concept": "scikit-learn-l4-q9",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "학습 자료로 fit한 scaler로 test를 transform만 했다. 누수와 정상 적용을 구분하는 기준은?\n\nThe scaler is not refit on test data; the model remains frozen.",
        "A scaler fit on training data only transforms test data. What distinguishes legitimate application from leakage?\n\nThe scaler is not refit on test data; the model remains frozen."
      ],
      "choices": [
        [
          "학습된 상태가 test를 보고 변경됐는지 확인",
          "Check whether learned state was changed using test data"
        ],
        [
          "test에 transform하면 언제나 누수",
          "Any test transformation is leakage"
        ],
        [
          "스케일된 값이 음수인지 확인",
          "Check only whether transformed values are negative"
        ],
        [
          "열 이름 길이만 확인",
          "Check only column-name length"
        ]
      ],
      "explanation": [
        "test에 학습 상태를 적용하는 것과 test에서 상태를 학습하는 것은 다릅니다.",
        "Applying trained state to test data differs from learning state from test data."
      ],
      "concept": "scikit-learn-l4-q10",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
} satisfies AuthoredLesson;
