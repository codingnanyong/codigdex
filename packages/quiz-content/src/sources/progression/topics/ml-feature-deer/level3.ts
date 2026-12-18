import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "학습·추론 특징 일치: 관측 증거로 가능한 원인을 좁힌다.",
    "Training and serving feature parity: Narrow explanations using observed evidence."
  ],
  "example": "split first → fit transform on train\nsave model + fitted transform + ordered schema\nserve with transform, never refit per request",
  "questions": [
    {
      "prompt": [
        "운영이 요청마다 평균을 다시 구하고 학습은 저장 평균을 쓴다. 무엇이 다르는가?",
        "Serving recomputes a mean per request while training uses a saved mean. What differs?"
      ],
      "choices": [
        [
          "추론의 변환 상태가 학습과 일치하지 않는다",
          "Serving transformation state does not match training"
        ],
        [
          "전처리 상태가 동일하다",
          "Preprocessing state is identical"
        ],
        [
          "요청별 재적합이 학습 상태를 보존한다",
          "Per-request refitting preserves training state"
        ],
        [
          "모델 파일만 다르다고 확정됐다",
          "Only the model file is proven different"
        ]
      ],
      "explanation": [
        "추론의 변환 상태가 학습과 일치하지 않는다. 추론에서 새로 적합하면 요청 집합에 따라 표현이 달라질 수 있다",
        "Serving transformation state does not match training. Refitting at inference can make representation depend on the request set"
      ],
      "concept": "ml-feature-deer/fit-and-transform",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "두 값은 모두 숫자라 검증을 통과했지만 열 순서가 반대다. 진단은?",
        "Both values pass numeric validation but column order is reversed. What is supported?"
      ],
      "choices": [
        [
          "자료형 검사만으로 의미 위치 오류를 잡지 못했다",
          "Type checks alone missed a semantic-position error"
        ],
        [
          "숫자 자료형이면 의미 위치도 같다",
          "Numeric types imply identical semantic positions"
        ],
        [
          "열 순서는 예측에 영향이 없다",
          "Column order cannot affect prediction"
        ],
        [
          "모델이 순서를 자동 복구했다",
          "The model automatically restored order"
        ]
      ],
      "explanation": [
        "자료형 검사만으로 의미 위치 오류를 잡지 못했다. 같은 자료형의 열 교환은 구조적으로 유효해도 의미를 바꾼다",
        "Type checks alone missed a semantic-position error. Swapping same-type columns can preserve structure while changing meaning"
      ],
      "concept": "ml-feature-deer/feature-ordering",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "운영 키 값이 학습보다 약 100배 크며 단위는 cm다. 가능한 원인은?",
        "Serving heights are about 100 times training heights and use cm. What is a possible cause?"
      ],
      "choices": [
        [
          "측정 단위 변환이 빠졌을 수 있다",
          "A unit conversion may be missing"
        ],
        [
          "운영 값이 반드시 이상 사례다",
          "Serving values must be true outliers"
        ],
        [
          "단위 차이는 범위에 영향이 없다",
          "Units cannot affect ranges"
        ],
        [
          "학습·추론 측정 의미가 일치한다",
          "Training and serving measurement semantics match"
        ]
      ],
      "explanation": [
        "측정 단위 변환이 빠졌을 수 있다. 범위 이상은 모델 변화보다 단위 오류에서 올 수도 있다",
        "A unit conversion may be missing. Out-of-range values may arise from unit errors rather than model change"
      ],
      "concept": "ml-feature-deer/feature-units",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "추론은 null을 0, 학습은 중앙값으로 바꾼다. 진단은?",
        "Serving replaces null with zero while training uses the median. What is supported?"
      ],
      "choices": [
        [
          "결측 처리 규칙이 학습과 추론에서 다르다",
          "Missing-value handling differs between training and serving"
        ],
        [
          "결측 표현은 학습과 추론에 같다",
          "Missingness handling matches"
        ],
        [
          "null과 0은 계약 없이도 같은 의미다",
          "Null and zero are equivalent without a contract"
        ],
        [
          "모델은 결측 처리와 무관하다",
          "The model is independent of imputation"
        ]
      ],
      "explanation": [
        "결측 처리 규칙이 학습과 추론에서 다르다. 서로 다른 누락 표현을 묵시적으로 같은 값으로 보면 계약 오류를 놓친다",
        "Missing-value handling differs between training and serving. Implicitly equating missingness representations can hide contract errors"
      ],
      "concept": "ml-feature-deer/fitted-imputation-state",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "서빙이 알파벳순으로 매핑을 재생성해 코드가 달라졌다. 진단은?",
        "Serving rebuilds its mapping alphabetically and codes differ. What is supported?"
      ],
      "choices": [
        [
          "범주 코드의 의미가 모델 학습과 달라졌다",
          "Category-code meanings changed from model training"
        ],
        [
          "범주 의미는 코드 변경에도 유지된다",
          "Category meanings remain despite changed codes"
        ],
        [
          "재생성한 인코더가 호환됨이 증명됐다",
          "The rebuilt encoder is proven compatible"
        ],
        [
          "코드 차이는 점수에 영향이 없다",
          "Code differences cannot affect scores"
        ]
      ],
      "explanation": [
        "범주 코드의 의미가 모델 학습과 달라졌다. 정수 코드는 범주 의미와 연결된 상태이므로 임의 재생성하면 안 된다",
        "Category-code meanings changed from model training. Integer codes are state tied to category meaning and must not be arbitrarily rebuilt"
      ],
      "concept": "ml-feature-deer/categorical-encoding",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "검증 행을 바꾸자 학습 변환 평균도 바뀐다. 무엇이 드러나는가?",
        "Changing validation rows also changes the training transform mean. What is evident?"
      ],
      "choices": [
        [
          "검증 정보가 적합 상태에 영향을 준다",
          "Validation information influences fitted state"
        ],
        [
          "학습 상태는 검증으로부터 독립이다",
          "Training state is independent of validation"
        ],
        [
          "검증 변화는 적합과 무관하다",
          "Validation changes cannot affect fitting"
        ],
        [
          "라벨 미사용이 모든 누수를 배제한다",
          "Not using labels rules out all leakage"
        ]
      ],
      "explanation": [
        "검증 정보가 적합 상태에 영향을 준다. 라벨을 쓰지 않는 적합도 평가 분포를 미리 보면 누수가 될 수 있다",
        "Validation information influences fitted state. Even fitting without labels can leak evaluation-distribution information"
      ],
      "concept": "ml-feature-deer/preprocessing-leakage-prevention",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "이벤트 시각은 9시지만 수집 시각은 12시다. 10시 예측에 사용 가능한가?",
        "An event occurred at 09:00 but arrived at 12:00. Was it available for a 10:00 prediction?"
      ],
      "choices": [
        [
          "수집 전이라 당시 사용 가능했다고 볼 수 없다",
          "It cannot be treated as available before its arrival"
        ],
        [
          "사건 시각만 과거면 사용 가능했다",
          "Past event time proves availability"
        ],
        [
          "수집 시각은 온라인 특징과 무관하다",
          "Arrival time is irrelevant to online features"
        ],
        [
          "12시 도착 값이 10시 입력과 같다",
          "The noon arrival equals the 10:00 input"
        ]
      ],
      "explanation": [
        "수집 전이라 당시 사용 가능했다고 볼 수 없다. 사건이 과거에 일어났다는 사실만으로 그때 정보가 사용 가능했던 것은 아니다",
        "It cannot be treated as available before its arrival. An event occurring in the past does not establish that its information was available then"
      ],
      "concept": "ml-feature-deer/point-in-time-correct-features",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "스키마는 같지만 온라인 특징이 어제 값이다. 무엇이 확인되는가?",
        "The schema matches but the online feature is from yesterday. What is established?"
      ],
      "choices": [
        [
          "구조 일치가 최신 값 제공을 보장하지 못한다",
          "Structural parity does not ensure fresh values"
        ],
        [
          "구조 일치가 최신성을 보장한다",
          "Structural parity guarantees freshness"
        ],
        [
          "어제 값은 캐시에 있으면 신선하다",
          "Yesterday's cached value is fresh"
        ],
        [
          "모델 버전 차이만 확정됐다",
          "Only a model-version difference is established"
        ]
      ],
      "explanation": [
        "구조 일치가 최신 값 제공을 보장하지 못한다. 캐시 적중은 신선도 충족과 같은 뜻이 아니다",
        "Structural parity does not ensure fresh values. A cache hit does not mean a freshness requirement is satisfied"
      ],
      "concept": "ml-feature-deer/feature-freshness",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "모델만 롤백 후 특징 차원이 다르다는 오류다. 가능한 진단은?",
        "After model-only rollback, an error reports mismatched feature dimensions. What is plausible?"
      ],
      "choices": [
        [
          "남은 전처리가 복구 모델과 호환되지 않을 수 있다",
          "The remaining preprocessing may be incompatible with the restored model"
        ],
        [
          "모델 파일 해시가 같으니 전체 호환이다",
          "A matching model hash proves complete compatibility"
        ],
        [
          "인코더 최신 버전이 항상 호환이다",
          "The latest encoder is always compatible"
        ],
        [
          "특징 차원은 전처리와 무관하다",
          "Feature dimensions are unrelated to preprocessing"
        ]
      ],
      "explanation": [
        "남은 전처리가 복구 모델과 호환되지 않을 수 있다. 파일별 최신 버전 조합이 검증된 조합이라는 보장은 없다",
        "The remaining preprocessing may be incompatible with the restored model. Combining each file's latest version does not guarantee a verified combination"
      ],
      "concept": "ml-feature-deer/binding-model-and-transform-versions",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "특징이 동일한데 모델 파일 해시가 다르다. 조사 우선순위는?",
        "Features match but model-file hashes differ. What should be investigated first?"
      ],
      "choices": [
        [
          "서빙 모델 결과물의 차이를 확인한다",
          "Investigate the differing served-model artifact"
        ],
        [
          "특징 차이만 계속 조사한다",
          "Continue investigating only feature differences"
        ],
        [
          "모델 결과물이 같다고 가정한다",
          "Assume model artifacts match"
        ],
        [
          "파일 이름만 같으면 차이를 무시한다",
          "Ignore differences when filenames match"
        ]
      ],
      "explanation": [
        "서빙 모델 결과물의 차이를 확인한다. 최종 점수만 비교하면 어느 단계에서 차이가 생겼는지 좁히기 어렵다",
        "Investigate the differing served-model artifact. Comparing only final scores makes divergence harder to locate"
      ],
      "concept": "ml-feature-deer/training-serving-parity-test",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
} satisfies AuthoredLesson;
