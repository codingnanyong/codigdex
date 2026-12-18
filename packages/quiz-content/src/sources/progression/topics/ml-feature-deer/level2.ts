import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "학습·추론 특징 일치: 구체적인 입력으로 결과를 예측한다.",
    "Training and serving feature parity: Predict results from concrete inputs."
  ],
  "example": "split first → fit transform on train\nsave model + fitted transform + ordered schema\nserve with transform, never refit per request",
  "questions": [
    {
      "prompt": [
        "학습 평균 10인 중심화를 추론 값 13에 적용하면?",
        "Training fitted a mean of 10 for centering. What is the transformed inference value 13?"
      ],
      "choices": [
        [
          "3",
          "3"
        ],
        [
          "23",
          "23"
        ],
        [
          "13",
          "13"
        ],
        [
          "10",
          "10"
        ]
      ],
      "explanation": [
        "중심화는 입력에서 저장된 학습 평균을 빼므로 13 - 10 = 3이다. 요청마다 다시 적합하지 않는다.",
        "Centering subtracts the saved training mean: 13 - 10 = 3. Do not refit on each request."
      ],
      "concept": "ml-feature-deer/fit-and-transform",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "학습 순서는 [age,income]인데 추론은 [income,age]다. 조치는?",
        "Training uses [age,income] but serving uses [income,age]. What should happen?"
      ],
      "choices": [
        [
          "학습 스키마에 따라 이름을 매핑하고 순서를 맞춘다",
          "Map by feature name and restore the training order"
        ],
        [
          "자료형이 같으니 그대로 보낸다",
          "Send unchanged because types match"
        ],
        [
          "모델 가중치 순서만 추측해 바꾼다",
          "Guess and change only weight order"
        ],
        [
          "입력 두 값을 합쳐 한 특징으로 만든다",
          "Sum both values into one feature"
        ]
      ],
      "explanation": [
        "학습 스키마에 따라 이름을 매핑하고 순서를 맞춘다. 같은 자료형의 열 교환은 구조적으로 유효해도 의미를 바꾼다",
        "Map by feature name and restore the training order. Swapping same-type columns can preserve structure while changing meaning"
      ],
      "concept": "ml-feature-deer/feature-ordering",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "학습은 미터, 입력은 250cm다. 같은 척도 값은?",
        "Training uses meters and the input is 250 cm. What is the aligned value?"
      ],
      "choices": [
        [
          "2.5m",
          "2.5 m"
        ],
        [
          "250m",
          "250 m"
        ],
        [
          "25m",
          "25 m"
        ],
        [
          "0.25m",
          "0.25 m"
        ]
      ],
      "explanation": [
        "1m=100cm이므로 250cm ÷ 100 = 2.5m다. 모델이 학습한 단위로 맞춰야 한다.",
        "Since 1 m = 100 cm, 250 cm / 100 = 2.5 m. Align units with those used in training."
      ],
      "concept": "ml-feature-deer/feature-units",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "학습 중앙값 8을 대체값으로 저장했다. 추론 null의 처리 값은?",
        "The training median 8 was saved for imputation. What replaces inference null?"
      ],
      "choices": [
        [
          "저장된 대체값 8이다",
          "The saved replacement value 8"
        ],
        [
          "요청마다 새로운 평균으로 대체한다",
          "Impute with a new per-request mean"
        ],
        [
          "저장 상태와 무관하게 0을 쓴다",
          "Use zero regardless of saved state"
        ],
        [
          "해당 열을 삭제해 차원을 바꾼다",
          "Drop the column and change dimensions"
        ]
      ],
      "explanation": [
        "저장된 대체값 8이다. 서로 다른 누락 표현을 묵시적으로 같은 값으로 보면 계약 오류를 놓친다",
        "The saved replacement value 8. Implicitly equating missingness representations can hide contract errors"
      ],
      "concept": "ml-feature-deer/fitted-imputation-state",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "학습 매핑은 red→0, blue→1이다. blue 추론 인코딩은?",
        "Training maps red to 0 and blue to 1. What should encode blue at inference?"
      ],
      "choices": [
        [
          "저장 매핑의 1이다",
          "The saved mapping's value 1"
        ],
        [
          "새 알파벳 정렬의 코드를 쓴다",
          "Use a newly alphabetized code"
        ],
        [
          "blue를 0으로 임의 지정한다",
          "Arbitrarily map blue to zero"
        ],
        [
          "요청마다 범주 순서로 코드를 만든다",
          "Create codes from each request's category order"
        ]
      ],
      "explanation": [
        "저장 매핑의 1이다. 정수 코드는 범주 의미와 연결된 상태이므로 임의 재생성하면 안 된다",
        "The saved mapping's value 1. Integer codes are state tied to category meaning and must not be arbitrarily rebuilt"
      ],
      "concept": "ml-feature-deer/categorical-encoding",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "분할 전 전체 평균으로 스케일러를 적합했다. 올바른 순서는?",
        "A scaler was fitted on the full dataset before splitting. What is the correct order?"
      ],
      "choices": [
        [
          "먼저 분할하고 학습 부분에만 적합한다",
          "Split first and fit on training data only"
        ],
        [
          "전체 자료에 적합한 뒤 분할한다",
          "Fit on all data, then split"
        ],
        [
          "검증 자료에도 별도 적합한다",
          "Fit separately on validation data"
        ],
        [
          "평가 자료에서 평균을 구해 학습에 쓴다",
          "Use evaluation means for training"
        ]
      ],
      "explanation": [
        "먼저 분할하고 학습 부분에만 적합한다. 라벨을 쓰지 않는 적합도 평가 분포를 미리 보면 누수가 될 수 있다",
        "Split first and fit on training data only. Even fitting without labels can leak evaluation-distribution information"
      ],
      "concept": "ml-feature-deer/preprocessing-leakage-prevention",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "10시 예측에 11시 확정 잔액을 넣었다. 판단은?",
        "A 10:00 prediction uses a balance finalized at 11:00. What follows?"
      ],
      "choices": [
        [
          "예측 시점에 없던 미래 정보가 들어갔다",
          "Future information unavailable at prediction time was included"
        ],
        [
          "과거 잔액 대신 최신 확정 잔액을 쓴다",
          "Use the latest finalized balance instead of the historical one"
        ],
        [
          "예측 시각보다 늦어도 같은 날이면 허용한다",
          "Permit later information if on the same day"
        ],
        [
          "라벨과 관련 있으면 미래 값도 허용한다",
          "Permit future values when related to the label"
        ]
      ],
      "explanation": [
        "예측 시점에 없던 미래 정보가 들어갔다. 사건이 과거에 일어났다는 사실만으로 그때 정보가 사용 가능했던 것은 아니다",
        "Future information unavailable at prediction time was included. An event occurring in the past does not establish that its information was available then"
      ],
      "concept": "ml-feature-deer/point-in-time-correct-features",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "특징 허용 나이 5분, 마지막 갱신 10분 전이다. 결과는?",
        "A feature may be at most five minutes old; its last update was ten minutes ago. What follows?"
      ],
      "choices": [
        [
          "정한 신선도 조건을 벗어난다",
          "It violates the defined freshness requirement"
        ],
        [
          "최신 파일 이름이면 신선하다",
          "A latest filename establishes freshness"
        ],
        [
          "스키마가 같으면 허용된다",
          "Matching schema makes it acceptable"
        ],
        [
          "캐시 적중이므로 나이는 무시한다",
          "Ignore age because the cache hit"
        ]
      ],
      "explanation": [
        "정한 신선도 조건을 벗어난다. 캐시 적중은 신선도 충족과 같은 뜻이 아니다",
        "It violates the defined freshness requirement. A cache hit does not mean a freshness requirement is satisfied"
      ],
      "concept": "ml-feature-deer/feature-freshness",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "모델 v4는 인코더 v2로 학습됐다. 배포할 조합은?",
        "Model v4 was trained with encoder v2. Which pair should deploy?"
      ],
      "choices": [
        [
          "검증된 모델 v4와 인코더 v2의 조합이다",
          "The verified pair of model v4 and encoder v2"
        ],
        [
          "각 파일의 최신 버전을 조합한다",
          "Combine the latest version of each file"
        ],
        [
          "모델 v4와 임의 인코더를 쓴다",
          "Use model v4 with any encoder"
        ],
        [
          "인코더를 요청별로 재적합한다",
          "Refit the encoder per request"
        ]
      ],
      "explanation": [
        "검증된 모델 v4와 인코더 v2의 조합이다. 파일별 최신 버전 조합이 검증된 조합이라는 보장은 없다",
        "The verified pair of model v4 and encoder v2. Combining each file's latest version does not guarantee a verified combination"
      ],
      "concept": "ml-feature-deer/binding-model-and-transform-versions",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "오프라인과 온라인 예측이 다르다. 모델 전에 비교할 것은?",
        "Offline and online predictions differ. What should be compared before the model?"
      ],
      "choices": [
        [
          "동일 원시 입력의 최종 특징 벡터를 비교한다",
          "Compare final feature vectors from identical raw input"
        ],
        [
          "서로 다른 원시 입력의 점수만 비교한다",
          "Compare only scores from different raw inputs"
        ],
        [
          "화면 응답 시간만 비교한다",
          "Compare only UI response time"
        ],
        [
          "두 모델의 이름만 비교한다",
          "Compare only model names"
        ]
      ],
      "explanation": [
        "동일 원시 입력의 최종 특징 벡터를 비교한다. 최종 점수만 비교하면 어느 단계에서 차이가 생겼는지 좁히기 어렵다",
        "Compare final feature vectors from identical raw input. Comparing only final scores makes divergence harder to locate"
      ],
      "concept": "ml-feature-deer/training-serving-parity-test",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
} satisfies AuthoredLesson;
