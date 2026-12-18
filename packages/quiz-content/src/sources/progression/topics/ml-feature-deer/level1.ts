import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "학습·추론 특징 일치: 기본 역할을 구분한다.",
    "Training and serving feature parity: Distinguish basic roles."
  ],
  "example": "split first → fit transform on train\nsave model + fitted transform + ordered schema\nserve with transform, never refit per request",
  "questions": [
    {
      "prompt": [
        "적합과 변환의 역할은?",
        "What is the role of fit and transform?"
      ],
      "choices": [
        [
          "학습한 변환 상태와 그 적용을 구분한다",
          "Distinguish learning transformation state from applying it"
        ],
        [
          "각 값이 학습 때와 같은 위치에 오게 한다",
          "Keep values in the same positions used during training"
        ],
        [
          "학습 자료에서 정한 대체 규칙을 적용한다",
          "Apply missing-value rules fitted on training data"
        ],
        [
          "예측 당시 이용 가능했던 정보만 사용한다",
          "Use only information available at prediction time"
        ]
      ],
      "explanation": [
        "학습한 변환 상태와 그 적용을 구분한다. 추론에서 새로 적합하면 요청 집합에 따라 표현이 달라질 수 있다",
        "Distinguish learning transformation state from applying it. Refitting at inference can make representation depend on the request set"
      ],
      "concept": "ml-feature-deer/fit-and-transform",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "특징 순서의 역할은?",
        "What is the role of feature ordering?"
      ],
      "choices": [
        [
          "각 값이 학습 때와 같은 위치에 오게 한다",
          "Keep values in the same positions used during training"
        ],
        [
          "측정값의 척도를 일치시킨다",
          "Keep measurement scales consistent"
        ],
        [
          "범주를 일관된 수치 표현으로 바꾼다",
          "Map categories to consistent numerical representations"
        ],
        [
          "예측에 쓰는 값의 나이를 제한한다",
          "Limit the age of values used for prediction"
        ]
      ],
      "explanation": [
        "각 값이 학습 때와 같은 위치에 오게 한다. 같은 자료형의 열 교환은 구조적으로 유효해도 의미를 바꾼다",
        "Keep values in the same positions used during training. Swapping same-type columns can preserve structure while changing meaning"
      ],
      "concept": "ml-feature-deer/feature-ordering",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "특징 단위의 역할은?",
        "What is the role of feature units?"
      ],
      "choices": [
        [
          "측정값의 척도를 일치시킨다",
          "Keep measurement scales consistent"
        ],
        [
          "학습 자료에서 정한 대체 규칙을 적용한다",
          "Apply missing-value rules fitted on training data"
        ],
        [
          "평가 자료를 변환 적합에 쓰지 않는다",
          "Keep evaluation data out of transformation fitting"
        ],
        [
          "모델에 맞는 변환 상태를 함께 배포한다",
          "Deploy the transformation state compatible with the model"
        ]
      ],
      "explanation": [
        "측정값의 척도를 일치시킨다. 범위 이상은 모델 변화보다 단위 오류에서 올 수도 있다",
        "Keep measurement scales consistent. Out-of-range values may arise from unit errors rather than model change"
      ],
      "concept": "ml-feature-deer/feature-units",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "결측 대체 상태의 역할은?",
        "What is the role of a fitted imputation state?"
      ],
      "choices": [
        [
          "학습 자료에서 정한 대체 규칙을 적용한다",
          "Apply missing-value rules fitted on training data"
        ],
        [
          "범주를 일관된 수치 표현으로 바꾼다",
          "Map categories to consistent numerical representations"
        ],
        [
          "예측 당시 이용 가능했던 정보만 사용한다",
          "Use only information available at prediction time"
        ],
        [
          "같은 원시 입력의 특징과 예측을 대조한다",
          "Compare features and predictions for identical raw inputs"
        ]
      ],
      "explanation": [
        "학습 자료에서 정한 대체 규칙을 적용한다. 서로 다른 누락 표현을 묵시적으로 같은 값으로 보면 계약 오류를 놓친다",
        "Apply missing-value rules fitted on training data. Implicitly equating missingness representations can hide contract errors"
      ],
      "concept": "ml-feature-deer/fitted-imputation-state",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "범주 인코딩의 역할은?",
        "What is the role of categorical encoding?"
      ],
      "choices": [
        [
          "범주를 일관된 수치 표현으로 바꾼다",
          "Map categories to consistent numerical representations"
        ],
        [
          "평가 자료를 변환 적합에 쓰지 않는다",
          "Keep evaluation data out of transformation fitting"
        ],
        [
          "예측에 쓰는 값의 나이를 제한한다",
          "Limit the age of values used for prediction"
        ],
        [
          "학습한 변환 상태와 그 적용을 구분한다",
          "Distinguish learning transformation state from applying it"
        ]
      ],
      "explanation": [
        "범주를 일관된 수치 표현으로 바꾼다. 정수 코드는 범주 의미와 연결된 상태이므로 임의 재생성하면 안 된다",
        "Map categories to consistent numerical representations. Integer codes are state tied to category meaning and must not be arbitrarily rebuilt"
      ],
      "concept": "ml-feature-deer/categorical-encoding",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "전처리 누수 방지의 역할은?",
        "What is the role of preprocessing leakage prevention?"
      ],
      "choices": [
        [
          "평가 자료를 변환 적합에 쓰지 않는다",
          "Keep evaluation data out of transformation fitting"
        ],
        [
          "예측 당시 이용 가능했던 정보만 사용한다",
          "Use only information available at prediction time"
        ],
        [
          "모델에 맞는 변환 상태를 함께 배포한다",
          "Deploy the transformation state compatible with the model"
        ],
        [
          "각 값이 학습 때와 같은 위치에 오게 한다",
          "Keep values in the same positions used during training"
        ]
      ],
      "explanation": [
        "평가 자료를 변환 적합에 쓰지 않는다. 라벨을 쓰지 않는 적합도 평가 분포를 미리 보면 누수가 될 수 있다",
        "Keep evaluation data out of transformation fitting. Even fitting without labels can leak evaluation-distribution information"
      ],
      "concept": "ml-feature-deer/preprocessing-leakage-prevention",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "시점 일치 특징의 역할은?",
        "What is the role of point-in-time-correct features?"
      ],
      "choices": [
        [
          "예측 당시 이용 가능했던 정보만 사용한다",
          "Use only information available at prediction time"
        ],
        [
          "예측에 쓰는 값의 나이를 제한한다",
          "Limit the age of values used for prediction"
        ],
        [
          "같은 원시 입력의 특징과 예측을 대조한다",
          "Compare features and predictions for identical raw inputs"
        ],
        [
          "측정값의 척도를 일치시킨다",
          "Keep measurement scales consistent"
        ]
      ],
      "explanation": [
        "예측 당시 이용 가능했던 정보만 사용한다. 사건이 과거에 일어났다는 사실만으로 그때 정보가 사용 가능했던 것은 아니다",
        "Use only information available at prediction time. An event occurring in the past does not establish that its information was available then"
      ],
      "concept": "ml-feature-deer/point-in-time-correct-features",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "특징 신선도의 역할은?",
        "What is the role of feature freshness?"
      ],
      "choices": [
        [
          "예측에 쓰는 값의 나이를 제한한다",
          "Limit the age of values used for prediction"
        ],
        [
          "모델에 맞는 변환 상태를 함께 배포한다",
          "Deploy the transformation state compatible with the model"
        ],
        [
          "학습한 변환 상태와 그 적용을 구분한다",
          "Distinguish learning transformation state from applying it"
        ],
        [
          "학습 자료에서 정한 대체 규칙을 적용한다",
          "Apply missing-value rules fitted on training data"
        ]
      ],
      "explanation": [
        "예측에 쓰는 값의 나이를 제한한다. 캐시 적중은 신선도 충족과 같은 뜻이 아니다",
        "Limit the age of values used for prediction. A cache hit does not mean a freshness requirement is satisfied"
      ],
      "concept": "ml-feature-deer/feature-freshness",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "전처리 버전 결합의 역할은?",
        "What is the role of binding model and transform versions?"
      ],
      "choices": [
        [
          "모델에 맞는 변환 상태를 함께 배포한다",
          "Deploy the transformation state compatible with the model"
        ],
        [
          "같은 원시 입력의 특징과 예측을 대조한다",
          "Compare features and predictions for identical raw inputs"
        ],
        [
          "각 값이 학습 때와 같은 위치에 오게 한다",
          "Keep values in the same positions used during training"
        ],
        [
          "범주를 일관된 수치 표현으로 바꾼다",
          "Map categories to consistent numerical representations"
        ]
      ],
      "explanation": [
        "모델에 맞는 변환 상태를 함께 배포한다. 파일별 최신 버전 조합이 검증된 조합이라는 보장은 없다",
        "Deploy the transformation state compatible with the model. Combining each file's latest version does not guarantee a verified combination"
      ],
      "concept": "ml-feature-deer/binding-model-and-transform-versions",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "학습·서빙 동등성 시험의 역할은?",
        "What is the role of a training-serving parity test?"
      ],
      "choices": [
        [
          "같은 원시 입력의 특징과 예측을 대조한다",
          "Compare features and predictions for identical raw inputs"
        ],
        [
          "학습한 변환 상태와 그 적용을 구분한다",
          "Distinguish learning transformation state from applying it"
        ],
        [
          "측정값의 척도를 일치시킨다",
          "Keep measurement scales consistent"
        ],
        [
          "평가 자료를 변환 적합에 쓰지 않는다",
          "Keep evaluation data out of transformation fitting"
        ]
      ],
      "explanation": [
        "같은 원시 입력의 특징과 예측을 대조한다. 최종 점수만 비교하면 어느 단계에서 차이가 생겼는지 좁히기 어렵다",
        "Compare features and predictions for identical raw inputs. Comparing only final scores makes divergence harder to locate"
      ],
      "concept": "ml-feature-deer/training-serving-parity-test",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
} satisfies AuthoredLesson;
