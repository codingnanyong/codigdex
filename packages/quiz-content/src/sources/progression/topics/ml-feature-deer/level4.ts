import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "학습·추론 특징 일치: 경계와 실패 조건을 검증한다.",
    "Training and serving feature parity: Verify boundaries and failure conditions."
  ],
  "example": "split first → fit transform on train\nsave model + fitted transform + ordered schema\nserve with transform, never refit per request",
  "questions": [
    {
      "prompt": [
        "한 입력 배치만 시험했다. 같은 입력의 배치 독립성을 검증하려면?",
        "Only one input batch was tested. What verifies batch independence for the same input?"
      ],
      "choices": [
        [
          "동일 입력을 단독·배치로 변환해 저장 상태 기준 결과가 같은지 본다",
          "Transform the same input alone and in batches and check equality under saved state"
        ],
        [
          "서로 다른 구분 값을 넣어 열 교환을 탐지하는 골든 벡터를 확인한다",
          "Use distinct sentinel values in a golden vector to detect swapped columns"
        ],
        [
          "null·NaN·필드 누락을 계약에 따라 처리하고 최종 특징을 대조한다",
          "Handle null, NaN and absent fields under the contract and compare final features"
        ],
        [
          "늦은 도착과 경계 시각 데이터를 넣어 당시 사용 가능한 값만 조인되는지 본다",
          "Insert late arrivals and boundary timestamps and check only then-available values are joined"
        ]
      ],
      "explanation": [
        "동일 입력을 단독·배치로 변환해 저장 상태 기준 결과가 같은지 본다. 추론에서 새로 적합하면 요청 집합에 따라 표현이 달라질 수 있다",
        "Transform the same input alone and in batches and check equality under saved state. Refitting at inference can make representation depend on the request set"
      ],
      "concept": "ml-feature-deer/fit-and-transform",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "동일 숫자로 채운 벡터만 시험했다. age·income 교환의 빠진 검증은?",
        "Only vectors filled with identical numbers were tested. What verification is missing for swapped age and income?"
      ],
      "choices": [
        [
          "서로 다른 구분 값을 넣어 열 교환을 탐지하는 골든 벡터를 확인한다",
          "Use distinct sentinel values in a golden vector to detect swapped columns"
        ],
        [
          "같은 길이를 m·cm로 표현해 정규화된 특징이 같은지 확인한다",
          "Express one length in meters and centimeters and verify equal normalized features"
        ],
        [
          "알려진 값·새 범주·누락 범주를 저장 인코더 정책으로 시험한다",
          "Test known, new and missing categories using the saved encoder policy"
        ],
        [
          "만료 직전·직후 값과 갱신 중단에서 거부·대체 정책을 확인한다",
          "Test values just before and after expiry and during refresh outages for rejection or fallback"
        ]
      ],
      "explanation": [
        "서로 다른 구분 값을 넣어 열 교환을 탐지하는 골든 벡터를 확인한다. 같은 자료형의 열 교환은 구조적으로 유효해도 의미를 바꾼다",
        "Use distinct sentinel values in a golden vector to detect swapped columns. Swapping same-type columns can preserve structure while changing meaning"
      ],
      "concept": "ml-feature-deer/feature-ordering",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "0m=0cm만 확인했다. 0이 아닌 단위 동등성의 빠진 검증은?",
        "Only 0 m=0 cm was checked. What verification is missing for nonzero unit equivalence?"
      ],
      "choices": [
        [
          "같은 길이를 m·cm로 표현해 정규화된 특징이 같은지 확인한다",
          "Express one length in meters and centimeters and verify equal normalized features"
        ],
        [
          "null·NaN·필드 누락을 계약에 따라 처리하고 최종 특징을 대조한다",
          "Handle null, NaN and absent fields under the contract and compare final features"
        ],
        [
          "각 폴드의 적합 행이 해당 학습 부분에만 속하는지 확인한다",
          "Check that fit rows in each fold belong only to that fold's training portion"
        ],
        [
          "모델·변환 번들별 골든 벡터와 예측을 확인하고 잘못된 조합을 거부한다",
          "Check golden vectors and predictions per bundle and reject invalid pairings"
        ]
      ],
      "explanation": [
        "같은 길이를 m·cm로 표현해 정규화된 특징이 같은지 확인한다. 범위 이상은 모델 변화보다 단위 오류에서 올 수도 있다",
        "Express one length in meters and centimeters and verify equal normalized features. Out-of-range values may arise from unit errors rather than model change"
      ],
      "concept": "ml-feature-deer/feature-units",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "null 하나만 시험했다. NaN·필드 누락의 빠진 계약 검증은?",
        "Only null was tested. What contract verification is missing for NaN and an absent field?"
      ],
      "choices": [
        [
          "null·NaN·필드 누락을 계약에 따라 처리하고 최종 특징을 대조한다",
          "Handle null, NaN and absent fields under the contract and compare final features"
        ],
        [
          "알려진 값·새 범주·누락 범주를 저장 인코더 정책으로 시험한다",
          "Test known, new and missing categories using the saved encoder policy"
        ],
        [
          "늦은 도착과 경계 시각 데이터를 넣어 당시 사용 가능한 값만 조인되는지 본다",
          "Insert late arrivals and boundary timestamps and check only then-available values are joined"
        ],
        [
          "정상·누락·미지 범주·극단값의 특징과 예측을 허용 오차로 대조한다",
          "Compare features and predictions for valid, missing, unknown-category and extreme inputs with tolerances"
        ]
      ],
      "explanation": [
        "null·NaN·필드 누락을 계약에 따라 처리하고 최종 특징을 대조한다. 서로 다른 누락 표현을 묵시적으로 같은 값으로 보면 계약 오류를 놓친다",
        "Handle null, NaN and absent fields under the contract and compare final features. Implicitly equating missingness representations can hide contract errors"
      ],
      "concept": "ml-feature-deer/fitted-imputation-state",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "알려진 범주만 통과했다. 새 범주·누락 범주의 빠진 검증은?",
        "Only known categories passed. What verification is missing for new and missing categories?"
      ],
      "choices": [
        [
          "알려진 값·새 범주·누락 범주를 저장 인코더 정책으로 시험한다",
          "Test known, new and missing categories using the saved encoder policy"
        ],
        [
          "각 폴드의 적합 행이 해당 학습 부분에만 속하는지 확인한다",
          "Check that fit rows in each fold belong only to that fold's training portion"
        ],
        [
          "만료 직전·직후 값과 갱신 중단에서 거부·대체 정책을 확인한다",
          "Test values just before and after expiry and during refresh outages for rejection or fallback"
        ],
        [
          "동일 입력을 단독·배치로 변환해 저장 상태 기준 결과가 같은지 본다",
          "Transform the same input alone and in batches and check equality under saved state"
        ]
      ],
      "explanation": [
        "알려진 값·새 범주·누락 범주를 저장 인코더 정책으로 시험한다. 정수 코드는 범주 의미와 연결된 상태이므로 임의 재생성하면 안 된다",
        "Test known, new and missing categories using the saved encoder policy. Integer codes are state tied to category meaning and must not be arbitrarily rebuilt"
      ],
      "concept": "ml-feature-deer/categorical-encoding",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "한 번 학습에서만 전처리 범위를 봤다. 교차 검증의 빠진 적합 검증은?",
        "Preprocessing scope was inspected only in one training run. What fit-scope verification is missing in cross-validation?"
      ],
      "choices": [
        [
          "각 폴드의 적합 행이 해당 학습 부분에만 속하는지 확인한다",
          "Check that fit rows in each fold belong only to that fold's training portion"
        ],
        [
          "늦은 도착과 경계 시각 데이터를 넣어 당시 사용 가능한 값만 조인되는지 본다",
          "Insert late arrivals and boundary timestamps and check only then-available values are joined"
        ],
        [
          "모델·변환 번들별 골든 벡터와 예측을 확인하고 잘못된 조합을 거부한다",
          "Check golden vectors and predictions per bundle and reject invalid pairings"
        ],
        [
          "서로 다른 구분 값을 넣어 열 교환을 탐지하는 골든 벡터를 확인한다",
          "Use distinct sentinel values in a golden vector to detect swapped columns"
        ]
      ],
      "explanation": [
        "각 폴드의 적합 행이 해당 학습 부분에만 속하는지 확인한다. 라벨을 쓰지 않는 적합도 평가 분포를 미리 보면 누수가 될 수 있다",
        "Check that fit rows in each fold belong only to that fold's training portion. Even fitting without labels can leak evaluation-distribution information"
      ],
      "concept": "ml-feature-deer/preprocessing-leakage-prevention",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "정시 도착 이벤트만 조인했다. 늦은 도착과 가용 시각 경계의 빠진 검증은?",
        "Only on-time events were joined. What verification is missing for late arrivals and availability-time boundaries?"
      ],
      "choices": [
        [
          "늦은 도착과 경계 시각 데이터를 넣어 당시 사용 가능한 값만 조인되는지 본다",
          "Insert late arrivals and boundary timestamps and check only then-available values are joined"
        ],
        [
          "만료 직전·직후 값과 갱신 중단에서 거부·대체 정책을 확인한다",
          "Test values just before and after expiry and during refresh outages for rejection or fallback"
        ],
        [
          "정상·누락·미지 범주·극단값의 특징과 예측을 허용 오차로 대조한다",
          "Compare features and predictions for valid, missing, unknown-category and extreme inputs with tolerances"
        ],
        [
          "같은 길이를 m·cm로 표현해 정규화된 특징이 같은지 확인한다",
          "Express one length in meters and centimeters and verify equal normalized features"
        ]
      ],
      "explanation": [
        "늦은 도착과 경계 시각 데이터를 넣어 당시 사용 가능한 값만 조인되는지 본다. 사건이 과거에 일어났다는 사실만으로 그때 정보가 사용 가능했던 것은 아니다",
        "Insert late arrivals and boundary timestamps and check only then-available values are joined. An event occurring in the past does not establish that its information was available then"
      ],
      "concept": "ml-feature-deer/point-in-time-correct-features",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "최신 캐시 값만 시험했다. 만료 직전·직후의 빠진 검증은?",
        "Only fresh cached values were tested. What verification is missing just before and after expiry?"
      ],
      "choices": [
        [
          "만료 직전·직후 값과 갱신 중단에서 거부·대체 정책을 확인한다",
          "Test values just before and after expiry and during refresh outages for rejection or fallback"
        ],
        [
          "모델·변환 번들별 골든 벡터와 예측을 확인하고 잘못된 조합을 거부한다",
          "Check golden vectors and predictions per bundle and reject invalid pairings"
        ],
        [
          "동일 입력을 단독·배치로 변환해 저장 상태 기준 결과가 같은지 본다",
          "Transform the same input alone and in batches and check equality under saved state"
        ],
        [
          "null·NaN·필드 누락을 계약에 따라 처리하고 최종 특징을 대조한다",
          "Handle null, NaN and absent fields under the contract and compare final features"
        ]
      ],
      "explanation": [
        "만료 직전·직후 값과 갱신 중단에서 거부·대체 정책을 확인한다. 캐시 적중은 신선도 충족과 같은 뜻이 아니다",
        "Test values just before and after expiry and during refresh outages for rejection or fallback. A cache hit does not mean a freshness requirement is satisfied"
      ],
      "concept": "ml-feature-deer/feature-freshness",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "최신 모델·변환만 통과했다. 잘못된 조합과 복구 번들의 빠진 검증은?",
        "Only the latest model-transform pair passed. What verification is missing for invalid pairings and recovery bundles?"
      ],
      "choices": [
        [
          "모델·변환 번들별 골든 벡터와 예측을 확인하고 잘못된 조합을 거부한다",
          "Check golden vectors and predictions per bundle and reject invalid pairings"
        ],
        [
          "정상·누락·미지 범주·극단값의 특징과 예측을 허용 오차로 대조한다",
          "Compare features and predictions for valid, missing, unknown-category and extreme inputs with tolerances"
        ],
        [
          "서로 다른 구분 값을 넣어 열 교환을 탐지하는 골든 벡터를 확인한다",
          "Use distinct sentinel values in a golden vector to detect swapped columns"
        ],
        [
          "알려진 값·새 범주·누락 범주를 저장 인코더 정책으로 시험한다",
          "Test known, new and missing categories using the saved encoder policy"
        ]
      ],
      "explanation": [
        "모델·변환 번들별 골든 벡터와 예측을 확인하고 잘못된 조합을 거부한다. 파일별 최신 버전 조합이 검증된 조합이라는 보장은 없다",
        "Check golden vectors and predictions per bundle and reject invalid pairings. Combining each file's latest version does not guarantee a verified combination"
      ],
      "concept": "ml-feature-deer/binding-model-and-transform-versions",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "평범한 입력의 점수만 맞았다. 경계 특징 동등성의 빠진 검증은?",
        "Only scores for ordinary inputs matched. What verification is missing for boundary-feature parity?"
      ],
      "choices": [
        [
          "정상·누락·미지 범주·극단값의 특징과 예측을 허용 오차로 대조한다",
          "Compare features and predictions for valid, missing, unknown-category and extreme inputs with tolerances"
        ],
        [
          "동일 입력을 단독·배치로 변환해 저장 상태 기준 결과가 같은지 본다",
          "Transform the same input alone and in batches and check equality under saved state"
        ],
        [
          "같은 길이를 m·cm로 표현해 정규화된 특징이 같은지 확인한다",
          "Express one length in meters and centimeters and verify equal normalized features"
        ],
        [
          "각 폴드의 적합 행이 해당 학습 부분에만 속하는지 확인한다",
          "Check that fit rows in each fold belong only to that fold's training portion"
        ]
      ],
      "explanation": [
        "정상·누락·미지 범주·극단값의 특징과 예측을 허용 오차로 대조한다. 최종 점수만 비교하면 어느 단계에서 차이가 생겼는지 좁히기 어렵다",
        "Compare features and predictions for valid, missing, unknown-category and extreme inputs with tolerances. Comparing only final scores makes divergence harder to locate"
      ],
      "concept": "ml-feature-deer/training-serving-parity-test",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
} satisfies AuthoredLesson;
