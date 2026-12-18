import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "대표 표본과 데이터 품질: 경계와 실패 조건을 검증한다.",
    "Representative samples and data quality: Verify boundaries and failure conditions."
  ],
  "example": "define target population → audit labels + coverage\ngroup/time split → reserve independent evaluation",
  "questions": [
    {
      "prompt": [
        "전체 행 수만 충분했다. 시간·지역·기기 대표성의 빠진 검증은?",
        "Only total row count was sufficient. What verification is missing for time, region and device coverage?"
      ],
      "choices": [
        [
          "지역·시간·기기별 표본 구성과 실제 사용 범위를 대조한다",
          "Compare sample composition by region, time and device with actual usage scope"
        ],
        [
          "성공·실패·중도 이탈 합성 사례가 수집되는지 확인한다",
          "Check collection of synthetic success, failure and abandonment cases"
        ],
        [
          "원본·크롭·압축 사본을 넣어 같은 그룹으로 묶이는지 확인한다",
          "Check whether originals, crops and compressed copies enter the same group"
        ],
        [
          "전부 누락·부분 누락·정상 입력과 집단별 처리 결과를 확인한다",
          "Check fully missing, partly missing and valid inputs and outcomes by cohort"
        ]
      ],
      "explanation": [
        "지역·시간·기기별 표본 구성과 실제 사용 범위를 대조한다. 많은 행이 있어도 목표 조건이 빠지면 대표성이 보장되지 않는다",
        "Compare sample composition by region, time and device with actual usage scope. Many rows do not guarantee representation of missing target conditions"
      ],
      "concept": "ml-sample-mouse/target-population",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "성공 사용자만 수집 시험을 통과했다. 실패·이탈 포함의 빠진 검증은?",
        "Only successful-user collection passed. What verification is missing for failures and abandonment?"
      ],
      "choices": [
        [
          "성공·실패·중도 이탈 합성 사례가 수집되는지 확인한다",
          "Check collection of synthetic success, failure and abandonment cases"
        ],
        [
          "애매한 사례를 독립 이중 판정하고 불일치를 검토한다",
          "Independently double-label ambiguous cases and review disagreements"
        ],
        [
          "학습·검증·시험의 개체 ID 교집합이 비어 있는지 확인한다",
          "Check that entity-ID intersections across train, validation and test are empty"
        ],
        [
          "각 중요 집단의 라벨 수와 오류 수를 별도로 확인한다",
          "Check labeled counts and error counts separately for each critical group"
        ]
      ],
      "explanation": [
        "성공·실패·중도 이탈 합성 사례가 수집되는지 확인한다. 선택 편향은 단순히 표본 수를 늘린다고 사라지지 않는다",
        "Check collection of synthetic success, failure and abandonment cases. Selection bias does not disappear merely by increasing sample size"
      ],
      "concept": "ml-sample-mouse/sample-inclusion-criteria",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "명확한 사례만 라벨이 일치했다. 애매한 사례의 빠진 검증은?",
        "Labels agreed only on clear cases. What verification is missing for ambiguous cases?"
      ],
      "choices": [
        [
          "애매한 사례를 독립 이중 판정하고 불일치를 검토한다",
          "Independently double-label ambiguous cases and review disagreements"
        ],
        [
          "원본·크롭·압축 사본을 넣어 같은 그룹으로 묶이는지 확인한다",
          "Check whether originals, crops and compressed copies enter the same group"
        ],
        [
          "특징 사용 가능 시각과 라벨 기간이 평가 경계를 넘는지 검사한다",
          "Check feature-availability times and label periods against the evaluation boundary"
        ],
        [
          "평가 실행에서 정확한 자료 버전과 수집 규칙으로 거슬러 간다",
          "Trace an evaluation run back to its exact data version and collection rules"
        ]
      ],
      "explanation": [
        "애매한 사례를 독립 이중 판정하고 불일치를 검토한다. 라벨 불일치는 모델 오류와 구분해 조사해야 한다",
        "Independently double-label ambiguous cases and review disagreements. Label disagreement must be investigated separately from model error"
      ],
      "concept": "ml-sample-mouse/labeling-policy",
      "reference": "https://developers.google.com/machine-learning/data-prep/construct/labeling"
    },
    {
      "prompt": [
        "동일 바이트 중복만 제거했다. 크롭·압축 사본의 빠진 검증은?",
        "Only byte-identical duplicates were removed. What verification is missing for crops and compressed copies?"
      ],
      "choices": [
        [
          "원본·크롭·압축 사본을 넣어 같은 그룹으로 묶이는지 확인한다",
          "Check whether originals, crops and compressed copies enter the same group"
        ],
        [
          "학습·검증·시험의 개체 ID 교집합이 비어 있는지 확인한다",
          "Check that entity-ID intersections across train, validation and test are empty"
        ],
        [
          "전부 누락·부분 누락·정상 입력과 집단별 처리 결과를 확인한다",
          "Check fully missing, partly missing and valid inputs and outcomes by cohort"
        ],
        [
          "시험 접근 이력과 데이터 변경 이력을 모델 선택 기록에 대조한다",
          "Compare test-access and data-change history with model-selection records"
        ]
      ],
      "explanation": [
        "원본·크롭·압축 사본을 넣어 같은 그룹으로 묶이는지 확인한다. 바이트 해시만으로 변형된 같은 사례를 모두 찾을 수는 없다",
        "Check whether originals, crops and compressed copies enter the same group. Byte hashes alone cannot identify every transformed copy of one example"
      ],
      "concept": "ml-sample-mouse/duplicate-samples",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "행 ID 겹침만 확인했다. 환자별 분할 독립성의 빠진 검증은?",
        "Only row-ID overlap was checked. What verification is missing for patient-split independence?"
      ],
      "choices": [
        [
          "학습·검증·시험의 개체 ID 교집합이 비어 있는지 확인한다",
          "Check that entity-ID intersections across train, validation and test are empty"
        ],
        [
          "특징 사용 가능 시각과 라벨 기간이 평가 경계를 넘는지 검사한다",
          "Check feature-availability times and label periods against the evaluation boundary"
        ],
        [
          "각 중요 집단의 라벨 수와 오류 수를 별도로 확인한다",
          "Check labeled counts and error counts separately for each critical group"
        ],
        [
          "지역·시간·기기별 표본 구성과 실제 사용 범위를 대조한다",
          "Compare sample composition by region, time and device with actual usage scope"
        ]
      ],
      "explanation": [
        "학습·검증·시험의 개체 ID 교집합이 비어 있는지 확인한다. 행의 무작위성은 개체의 독립성을 보장하지 않는다",
        "Check that entity-ID intersections across train, validation and test are empty. Random rows do not guarantee independent entities"
      ],
      "concept": "ml-sample-mouse/group-based-splitting",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "사건 시각만 검사했다. 늦게 확정된 특징·라벨의 빠진 경계는?",
        "Only event times were checked. Which boundaries are missing for late-available features and labels?"
      ],
      "choices": [
        [
          "특징 사용 가능 시각과 라벨 기간이 평가 경계를 넘는지 검사한다",
          "Check feature-availability times and label periods against the evaluation boundary"
        ],
        [
          "전부 누락·부분 누락·정상 입력과 집단별 처리 결과를 확인한다",
          "Check fully missing, partly missing and valid inputs and outcomes by cohort"
        ],
        [
          "평가 실행에서 정확한 자료 버전과 수집 규칙으로 거슬러 간다",
          "Trace an evaluation run back to its exact data version and collection rules"
        ],
        [
          "성공·실패·중도 이탈 합성 사례가 수집되는지 확인한다",
          "Check collection of synthetic success, failure and abandonment cases"
        ]
      ],
      "explanation": [
        "특징 사용 가능 시각과 라벨 기간이 평가 경계를 넘는지 검사한다. 사건 시각과 데이터가 사용 가능해진 시각은 다를 수 있다",
        "Check feature-availability times and label periods against the evaluation boundary. Event time and data-availability time may differ"
      ],
      "concept": "ml-sample-mouse/time-ordered-splitting",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "평균 결측률만 확인했다. 전부 누락 입력과 집단별 처리의 빠진 검증은?",
        "Only average missingness was checked. What verification is missing for all-missing inputs and cohort handling?"
      ],
      "choices": [
        [
          "전부 누락·부분 누락·정상 입력과 집단별 처리 결과를 확인한다",
          "Check fully missing, partly missing and valid inputs and outcomes by cohort"
        ],
        [
          "각 중요 집단의 라벨 수와 오류 수를 별도로 확인한다",
          "Check labeled counts and error counts separately for each critical group"
        ],
        [
          "시험 접근 이력과 데이터 변경 이력을 모델 선택 기록에 대조한다",
          "Compare test-access and data-change history with model-selection records"
        ],
        [
          "애매한 사례를 독립 이중 판정하고 불일치를 검토한다",
          "Independently double-label ambiguous cases and review disagreements"
        ]
      ],
      "explanation": [
        "전부 누락·부분 누락·정상 입력과 집단별 처리 결과를 확인한다. 결측 값의 의미는 수집 과정과 집단에 따라 달라질 수 있다",
        "Check fully missing, partly missing and valid inputs and outcomes by cohort. The meaning of missingness can vary by collection process and cohort"
      ],
      "concept": "ml-sample-mouse/missingness-audit",
      "reference": "https://scikit-learn.org/stable/modules/impute.html"
    },
    {
      "prompt": [
        "전체 평가 1만 건만 보고했다. 중요 희귀 집단의 빠진 근거 검증은?",
        "Only 10,000 total evaluation cases were reported. What evidence check is missing for rare critical cohorts?"
      ],
      "choices": [
        [
          "각 중요 집단의 라벨 수와 오류 수를 별도로 확인한다",
          "Check labeled counts and error counts separately for each critical group"
        ],
        [
          "평가 실행에서 정확한 자료 버전과 수집 규칙으로 거슬러 간다",
          "Trace an evaluation run back to its exact data version and collection rules"
        ],
        [
          "지역·시간·기기별 표본 구성과 실제 사용 범위를 대조한다",
          "Compare sample composition by region, time and device with actual usage scope"
        ],
        [
          "원본·크롭·압축 사본을 넣어 같은 그룹으로 묶이는지 확인한다",
          "Check whether originals, crops and compressed copies enter the same group"
        ]
      ],
      "explanation": [
        "각 중요 집단의 라벨 수와 오류 수를 별도로 확인한다. 전체 규모와 중요 집단의 근거량은 다르다",
        "Check labeled counts and error counts separately for each critical group. Overall size differs from the amount of evidence for a critical cohort"
      ],
      "concept": "ml-sample-mouse/rare-case-coverage",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "데이터 파일 이름만 기록했다. 평가 실행의 정확한 자료 출처를 검증하려면?",
        "Only a data filename was recorded. What verifies the exact provenance of an evaluation run?"
      ],
      "choices": [
        [
          "평가 실행에서 정확한 자료 버전과 수집 규칙으로 거슬러 간다",
          "Trace an evaluation run back to its exact data version and collection rules"
        ],
        [
          "시험 접근 이력과 데이터 변경 이력을 모델 선택 기록에 대조한다",
          "Compare test-access and data-change history with model-selection records"
        ],
        [
          "성공·실패·중도 이탈 합성 사례가 수집되는지 확인한다",
          "Check collection of synthetic success, failure and abandonment cases"
        ],
        [
          "학습·검증·시험의 개체 ID 교집합이 비어 있는지 확인한다",
          "Check that entity-ID intersections across train, validation and test are empty"
        ]
      ],
      "explanation": [
        "평가 실행에서 정확한 자료 버전과 수집 규칙으로 거슬러 간다. 재현 가능성과 자료 사용 가능성은 함께 추적해야 한다",
        "Trace an evaluation run back to its exact data version and collection rules. Reproducibility and permission to use data must both be tracked"
      ],
      "concept": "ml-sample-mouse/sample-provenance",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "시험 파일 변경 여부만 확인했다. 결과를 보고 모델을 고른 이력의 빠진 검증은?",
        "Only test-file changes were checked. What verification is missing for model selection after viewing scores?"
      ],
      "choices": [
        [
          "시험 접근 이력과 데이터 변경 이력을 모델 선택 기록에 대조한다",
          "Compare test-access and data-change history with model-selection records"
        ],
        [
          "지역·시간·기기별 표본 구성과 실제 사용 범위를 대조한다",
          "Compare sample composition by region, time and device with actual usage scope"
        ],
        [
          "애매한 사례를 독립 이중 판정하고 불일치를 검토한다",
          "Independently double-label ambiguous cases and review disagreements"
        ],
        [
          "특징 사용 가능 시각과 라벨 기간이 평가 경계를 넘는지 검사한다",
          "Check feature-availability times and label periods against the evaluation boundary"
        ]
      ],
      "explanation": [
        "시험 접근 이력과 데이터 변경 이력을 모델 선택 기록에 대조한다. 평가 자료를 보고 내린 결정도 선택 과정의 일부다",
        "Compare test-access and data-change history with model-selection records. Decisions made after viewing evaluation data are part of selection"
      ],
      "concept": "ml-sample-mouse/evaluation-sample-independence",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
} satisfies AuthoredLesson;
