import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "학습·추론 특징 일치: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Training and serving feature parity: Combine constraints into an action and verification plan."
  ],
  "example": "split first → fit transform on train\nsave model + fitted transform + ordered schema\nserve with transform, never refit per request",
  "questions": [
    {
      "prompt": [
        "온라인 배치 크기가 바뀌어도 결과가 같아야 한다. 계획은?",
        "Results must remain stable as online batch size changes. Which plan fits?"
      ],
      "choices": [
        [
          "학습 적합 상태를 저장·재사용하고 단독·혼합 배치의 동일 입력 결과를 대조한다",
          "Persist and reuse fitted state and compare identical inputs in single and mixed batches"
        ],
        [
          "이름·순서 스키마를 공유하고 언어별 골든 입력의 벡터·예측을 대조한다",
          "Share a named and ordered schema and compare vectors and predictions for golden inputs across languages"
        ],
        [
          "누락 표현의 의미를 명시하고 저장된 대체 규칙으로 각 입력 표현을 시험한다",
          "Specify missingness semantics and test each representation with the saved imputation rules"
        ],
        [
          "사건·가용 시각을 보존해 시점 조인하고 과거 온라인 특징과 재현 값을 대조한다",
          "Preserve event and availability times, use point-in-time joins and compare reconstructed values with past online features"
        ]
      ],
      "explanation": [
        "학습 적합 상태를 저장·재사용하고 단독·혼합 배치의 동일 입력 결과를 대조한다. 추론에서 새로 적합하면 요청 집합에 따라 표현이 달라질 수 있다",
        "Persist and reuse fitted state and compare identical inputs in single and mixed batches. Refitting at inference can make representation depend on the request set"
      ],
      "concept": "ml-feature-deer/fit-and-transform",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "여러 언어 클라이언트가 특징 배열을 만든다. 계획은?",
        "Clients in several languages construct feature arrays. Which plan fits?"
      ],
      "choices": [
        [
          "이름·순서 스키마를 공유하고 언어별 골든 입력의 벡터·예측을 대조한다",
          "Share a named and ordered schema and compare vectors and predictions for golden inputs across languages"
        ],
        [
          "입력 단위를 명시해 표준화하고 모델별 대표 센서 값으로 동등성을 검증한다",
          "Declare and standardize input units and verify equivalence with representative sensor values for each model"
        ],
        [
          "명시적 미지 범주 정책과 버전 인코더를 두고 신규 범주의 처리·품질을 검증한다",
          "Use an explicit unknown-category policy and versioned encoder and verify new-category handling and quality"
        ],
        [
          "특징 나이 한도와 안전한 대체를 정하고 지연·만료 시 응답과 품질을 검증한다",
          "Set feature-age limits and safe fallback and verify response behavior and quality under delay and expiry"
        ]
      ],
      "explanation": [
        "이름·순서 스키마를 공유하고 언어별 골든 입력의 벡터·예측을 대조한다. 같은 자료형의 열 교환은 구조적으로 유효해도 의미를 바꾼다",
        "Share a named and ordered schema and compare vectors and predictions for golden inputs across languages. Swapping same-type columns can preserve structure while changing meaning"
      ],
      "concept": "ml-feature-deer/feature-ordering",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "서로 다른 센서 단위와 오래된 모델이 공존한다. 계획은?",
        "Sensors use different units and an old model remains deployed. Which plan fits?"
      ],
      "choices": [
        [
          "입력 단위를 명시해 표준화하고 모델별 대표 센서 값으로 동등성을 검증한다",
          "Declare and standardize input units and verify equivalence with representative sensor values for each model"
        ],
        [
          "누락 표현의 의미를 명시하고 저장된 대체 규칙으로 각 입력 표현을 시험한다",
          "Specify missingness semantics and test each representation with the saved imputation rules"
        ],
        [
          "두 단계를 파이프라인 안에 넣고 폴드별 적합 범위와 독립 평가를 검증한다",
          "Place both stages inside the pipeline and verify fold-specific fitting and independent evaluation"
        ],
        [
          "호환 번들과 입력 어댑터를 보존하고 이전 조합으로 대표 입력을 재생해 검증한다",
          "Retain compatible bundles and input adapters and verify by replaying representative inputs on the old pair"
        ]
      ],
      "explanation": [
        "입력 단위를 명시해 표준화하고 모델별 대표 센서 값으로 동등성을 검증한다. 범위 이상은 모델 변화보다 단위 오류에서 올 수도 있다",
        "Declare and standardize input units and verify equivalence with representative sensor values for each model. Out-of-range values may arise from unit errors rather than model change"
      ],
      "concept": "ml-feature-deer/feature-units",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "새 원천은 필드 누락을 보내고 기존 원천은 null을 보낸다. 계획은?",
        "A new source omits fields while an old one sends null. Which plan fits?"
      ],
      "choices": [
        [
          "누락 표현의 의미를 명시하고 저장된 대체 규칙으로 각 입력 표현을 시험한다",
          "Specify missingness semantics and test each representation with the saved imputation rules"
        ],
        [
          "명시적 미지 범주 정책과 버전 인코더를 두고 신규 범주의 처리·품질을 검증한다",
          "Use an explicit unknown-category policy and versioned encoder and verify new-category handling and quality"
        ],
        [
          "사건·가용 시각을 보존해 시점 조인하고 과거 온라인 특징과 재현 값을 대조한다",
          "Preserve event and availability times, use point-in-time joins and compare reconstructed values with past online features"
        ],
        [
          "특징별 허용 오차를 정하고 경계 골든 사례의 벡터·최종 결정을 단계별 대조한다",
          "Set feature tolerances and compare boundary golden cases' vectors and final decisions stage by stage"
        ]
      ],
      "explanation": [
        "누락 표현의 의미를 명시하고 저장된 대체 규칙으로 각 입력 표현을 시험한다. 서로 다른 누락 표현을 묵시적으로 같은 값으로 보면 계약 오류를 놓친다",
        "Specify missingness semantics and test each representation with the saved imputation rules. Implicitly equating missingness representations can hide contract errors"
      ],
      "concept": "ml-feature-deer/fitted-imputation-state",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "범주가 자주 추가되고 재학습은 월 1회다. 계획은?",
        "Categories change often and retraining occurs monthly. Which plan fits?"
      ],
      "choices": [
        [
          "명시적 미지 범주 정책과 버전 인코더를 두고 신규 범주의 처리·품질을 검증한다",
          "Use an explicit unknown-category policy and versioned encoder and verify new-category handling and quality"
        ],
        [
          "두 단계를 파이프라인 안에 넣고 폴드별 적합 범위와 독립 평가를 검증한다",
          "Place both stages inside the pipeline and verify fold-specific fitting and independent evaluation"
        ],
        [
          "특징 나이 한도와 안전한 대체를 정하고 지연·만료 시 응답과 품질을 검증한다",
          "Set feature-age limits and safe fallback and verify response behavior and quality under delay and expiry"
        ],
        [
          "학습 적합 상태를 저장·재사용하고 단독·혼합 배치의 동일 입력 결과를 대조한다",
          "Persist and reuse fitted state and compare identical inputs in single and mixed batches"
        ]
      ],
      "explanation": [
        "명시적 미지 범주 정책과 버전 인코더를 두고 신규 범주의 처리·품질을 검증한다. 정수 코드는 범주 의미와 연결된 상태이므로 임의 재생성하면 안 된다",
        "Use an explicit unknown-category policy and versioned encoder and verify new-category handling and quality. Integer codes are state tied to category meaning and must not be arbitrarily rebuilt"
      ],
      "concept": "ml-feature-deer/categorical-encoding",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "결측 대체와 특징 선택을 모두 튜닝한다. 계획은?",
        "Imputation and feature selection are both tuned. Which plan fits?"
      ],
      "choices": [
        [
          "두 단계를 파이프라인 안에 넣고 폴드별 적합 범위와 독립 평가를 검증한다",
          "Place both stages inside the pipeline and verify fold-specific fitting and independent evaluation"
        ],
        [
          "사건·가용 시각을 보존해 시점 조인하고 과거 온라인 특징과 재현 값을 대조한다",
          "Preserve event and availability times, use point-in-time joins and compare reconstructed values with past online features"
        ],
        [
          "호환 번들과 입력 어댑터를 보존하고 이전 조합으로 대표 입력을 재생해 검증한다",
          "Retain compatible bundles and input adapters and verify by replaying representative inputs on the old pair"
        ],
        [
          "이름·순서 스키마를 공유하고 언어별 골든 입력의 벡터·예측을 대조한다",
          "Share a named and ordered schema and compare vectors and predictions for golden inputs across languages"
        ]
      ],
      "explanation": [
        "두 단계를 파이프라인 안에 넣고 폴드별 적합 범위와 독립 평가를 검증한다. 라벨을 쓰지 않는 적합도 평가 분포를 미리 보면 누수가 될 수 있다",
        "Place both stages inside the pipeline and verify fold-specific fitting and independent evaluation. Even fitting without labels can leak evaluation-distribution information"
      ],
      "concept": "ml-feature-deer/preprocessing-leakage-prevention",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "백필 데이터가 과거 이벤트를 수정한다. 재학습 계획은?",
        "Backfilled data revises past events. Which retraining plan fits?"
      ],
      "choices": [
        [
          "사건·가용 시각을 보존해 시점 조인하고 과거 온라인 특징과 재현 값을 대조한다",
          "Preserve event and availability times, use point-in-time joins and compare reconstructed values with past online features"
        ],
        [
          "특징 나이 한도와 안전한 대체를 정하고 지연·만료 시 응답과 품질을 검증한다",
          "Set feature-age limits and safe fallback and verify response behavior and quality under delay and expiry"
        ],
        [
          "특징별 허용 오차를 정하고 경계 골든 사례의 벡터·최종 결정을 단계별 대조한다",
          "Set feature tolerances and compare boundary golden cases' vectors and final decisions stage by stage"
        ],
        [
          "입력 단위를 명시해 표준화하고 모델별 대표 센서 값으로 동등성을 검증한다",
          "Declare and standardize input units and verify equivalence with representative sensor values for each model"
        ]
      ],
      "explanation": [
        "사건·가용 시각을 보존해 시점 조인하고 과거 온라인 특징과 재현 값을 대조한다. 사건이 과거에 일어났다는 사실만으로 그때 정보가 사용 가능했던 것은 아니다",
        "Preserve event and availability times, use point-in-time joins and compare reconstructed values with past online features. An event occurring in the past does not establish that its information was available then"
      ],
      "concept": "ml-feature-deer/point-in-time-correct-features",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "특징 저장소 지연과 엄격한 응답 시간이 있다. 계획은?",
        "The feature store is delayed and response time is strict. Which plan fits?"
      ],
      "choices": [
        [
          "특징 나이 한도와 안전한 대체를 정하고 지연·만료 시 응답과 품질을 검증한다",
          "Set feature-age limits and safe fallback and verify response behavior and quality under delay and expiry"
        ],
        [
          "호환 번들과 입력 어댑터를 보존하고 이전 조합으로 대표 입력을 재생해 검증한다",
          "Retain compatible bundles and input adapters and verify by replaying representative inputs on the old pair"
        ],
        [
          "학습 적합 상태를 저장·재사용하고 단독·혼합 배치의 동일 입력 결과를 대조한다",
          "Persist and reuse fitted state and compare identical inputs in single and mixed batches"
        ],
        [
          "누락 표현의 의미를 명시하고 저장된 대체 규칙으로 각 입력 표현을 시험한다",
          "Specify missingness semantics and test each representation with the saved imputation rules"
        ]
      ],
      "explanation": [
        "특징 나이 한도와 안전한 대체를 정하고 지연·만료 시 응답과 품질을 검증한다. 캐시 적중은 신선도 충족과 같은 뜻이 아니다",
        "Set feature-age limits and safe fallback and verify response behavior and quality under delay and expiry. A cache hit does not mean a freshness requirement is satisfied"
      ],
      "concept": "ml-feature-deer/feature-freshness",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "운영 롤백과 데이터 계약 변경이 함께 있다. 계획은?",
        "Production rollback coincides with a data-contract change. Which plan fits?"
      ],
      "choices": [
        [
          "호환 번들과 입력 어댑터를 보존하고 이전 조합으로 대표 입력을 재생해 검증한다",
          "Retain compatible bundles and input adapters and verify by replaying representative inputs on the old pair"
        ],
        [
          "특징별 허용 오차를 정하고 경계 골든 사례의 벡터·최종 결정을 단계별 대조한다",
          "Set feature tolerances and compare boundary golden cases' vectors and final decisions stage by stage"
        ],
        [
          "이름·순서 스키마를 공유하고 언어별 골든 입력의 벡터·예측을 대조한다",
          "Share a named and ordered schema and compare vectors and predictions for golden inputs across languages"
        ],
        [
          "명시적 미지 범주 정책과 버전 인코더를 두고 신규 범주의 처리·품질을 검증한다",
          "Use an explicit unknown-category policy and versioned encoder and verify new-category handling and quality"
        ]
      ],
      "explanation": [
        "호환 번들과 입력 어댑터를 보존하고 이전 조합으로 대표 입력을 재생해 검증한다. 파일별 최신 버전 조합이 검증된 조합이라는 보장은 없다",
        "Retain compatible bundles and input adapters and verify by replaying representative inputs on the old pair. Combining each file's latest version does not guarantee a verified combination"
      ],
      "concept": "ml-feature-deer/binding-model-and-transform-versions",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "언어별 부동소수점 차이가 있고 결과 재현이 필요하다. 계획은?",
        "Languages have floating-point differences and reproducible results are required. Which plan fits?"
      ],
      "choices": [
        [
          "특징별 허용 오차를 정하고 경계 골든 사례의 벡터·최종 결정을 단계별 대조한다",
          "Set feature tolerances and compare boundary golden cases' vectors and final decisions stage by stage"
        ],
        [
          "학습 적합 상태를 저장·재사용하고 단독·혼합 배치의 동일 입력 결과를 대조한다",
          "Persist and reuse fitted state and compare identical inputs in single and mixed batches"
        ],
        [
          "입력 단위를 명시해 표준화하고 모델별 대표 센서 값으로 동등성을 검증한다",
          "Declare and standardize input units and verify equivalence with representative sensor values for each model"
        ],
        [
          "두 단계를 파이프라인 안에 넣고 폴드별 적합 범위와 독립 평가를 검증한다",
          "Place both stages inside the pipeline and verify fold-specific fitting and independent evaluation"
        ]
      ],
      "explanation": [
        "특징별 허용 오차를 정하고 경계 골든 사례의 벡터·최종 결정을 단계별 대조한다. 최종 점수만 비교하면 어느 단계에서 차이가 생겼는지 좁히기 어렵다",
        "Set feature tolerances and compare boundary golden cases' vectors and final decisions stage by stage. Comparing only final scores makes divergence harder to locate"
      ],
      "concept": "ml-feature-deer/training-serving-parity-test",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
} satisfies AuthoredLesson;
