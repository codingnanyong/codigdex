import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "대표 표본과 데이터 품질: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Representative samples and data quality: Combine constraints into an action and verification plan."
  ],
  "example": "define target population → audit labels + coverage\ngroup/time split → reserve independent evaluation",
  "questions": [
    {
      "prompt": [
        "새 지역 출시와 적은 수집 예산이 있다. 계획은?",
        "A new-region launch has a small data-collection budget. Which plan fits?"
      ],
      "choices": [
        [
          "사용 조건별 공백을 우선 수집하고 해당 지역 독립 표본으로 평가한다",
          "Prioritize missing usage conditions and evaluate with independent samples from that region"
        ],
        [
          "선택 과정을 기록하고 누락 집단을 조사·보완한 뒤 범위를 명시해 평가한다",
          "Record selection, investigate and supplement omitted groups, and evaluate with stated scope"
        ],
        [
          "원본 계보로 그룹화해 분할하고 그룹 간 유사 중복을 감사한다",
          "Group by source lineage before splitting and audit near-duplicates across groups"
        ],
        [
          "수집 원인 개선과 명시적 처리 정책을 마련하고 해당 집단·전부 누락 사례를 평가한다",
          "Improve collection and define an explicit policy, then evaluate that cohort and all-missing cases"
        ]
      ],
      "explanation": [
        "사용 조건별 공백을 우선 수집하고 해당 지역 독립 표본으로 평가한다. 많은 행이 있어도 목표 조건이 빠지면 대표성이 보장되지 않는다",
        "Prioritize missing usage conditions and evaluate with independent samples from that region. Many rows do not guarantee representation of missing target conditions"
      ],
      "concept": "ml-sample-mouse/target-population",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "옵트인 표본으로 전체 사용자를 평가하려 한다. 계획은?",
        "An opt-in sample is proposed for evaluating all users. Which plan fits?"
      ],
      "choices": [
        [
          "선택 과정을 기록하고 누락 집단을 조사·보완한 뒤 범위를 명시해 평가한다",
          "Record selection, investigate and supplement omitted groups, and evaluate with stated scope"
        ],
        [
          "정책 버전과 기준 사례를 고정하고 이중 판정 표본의 일치도·오류를 확인한다",
          "Version the policy and reference cases and check agreement and errors on double-labeled samples"
        ],
        [
          "사용자 단위로 분할하고 개체 겹침과 신규 사용자 성능을 함께 검증한다",
          "Split by user and verify both entity separation and new-user performance"
        ],
        [
          "희귀 사례 수집을 우선 배정하고 독립 평가에서 집단별 재현율과 표본 수를 보고한다",
          "Prioritize rare-case collection and report cohort recall and sample counts on independent evaluation"
        ]
      ],
      "explanation": [
        "선택 과정을 기록하고 누락 집단을 조사·보완한 뒤 범위를 명시해 평가한다. 선택 편향은 단순히 표본 수를 늘린다고 사라지지 않는다",
        "Record selection, investigate and supplement omitted groups, and evaluate with stated scope. Selection bias does not disappear merely by increasing sample size"
      ],
      "concept": "ml-sample-mouse/sample-inclusion-criteria",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "라벨러가 늘고 기준 변경도 필요하다. 계획은?",
        "More annotators are joining and rules need changes. Which plan fits?"
      ],
      "choices": [
        [
          "정책 버전과 기준 사례를 고정하고 이중 판정 표본의 일치도·오류를 확인한다",
          "Version the policy and reference cases and check agreement and errors on double-labeled samples"
        ],
        [
          "원본 계보로 그룹화해 분할하고 그룹 간 유사 중복을 감사한다",
          "Group by source lineage before splitting and audit near-duplicates across groups"
        ],
        [
          "라벨 성숙 기간을 반영한 시간 분할을 두고 경계 누수와 미래 구간 성능을 확인한다",
          "Use time splits respecting label maturity and verify boundary leakage and future-window performance"
        ],
        [
          "사용 가능한 자료 범위를 재확인해 버전화하고 제외·대표성 변화를 검증한다",
          "Recheck permitted scope, version the dataset and verify exclusions and coverage changes"
        ]
      ],
      "explanation": [
        "정책 버전과 기준 사례를 고정하고 이중 판정 표본의 일치도·오류를 확인한다. 라벨 불일치는 모델 오류와 구분해 조사해야 한다",
        "Version the policy and reference cases and check agreement and errors on double-labeled samples. Label disagreement must be investigated separately from model error"
      ],
      "concept": "ml-sample-mouse/labeling-policy",
      "reference": "https://developers.google.com/machine-learning/data-prep/construct/labeling"
    },
    {
      "prompt": [
        "변형 이미지가 많고 독립 시험이 필요하다. 계획은?",
        "Many transformed images exist and independent testing is required. Which plan fits?"
      ],
      "choices": [
        [
          "원본 계보로 그룹화해 분할하고 그룹 간 유사 중복을 감사한다",
          "Group by source lineage before splitting and audit near-duplicates across groups"
        ],
        [
          "사용자 단위로 분할하고 개체 겹침과 신규 사용자 성능을 함께 검증한다",
          "Split by user and verify both entity separation and new-user performance"
        ],
        [
          "수집 원인 개선과 명시적 처리 정책을 마련하고 해당 집단·전부 누락 사례를 평가한다",
          "Improve collection and define an explicit policy, then evaluate that cohort and all-missing cases"
        ],
        [
          "기존 집합은 개발 자료로 구분하고 새 독립 표본을 확보해 고정 기준으로 평가한다",
          "Treat the old set as development data and evaluate a new independent sample under fixed criteria"
        ]
      ],
      "explanation": [
        "원본 계보로 그룹화해 분할하고 그룹 간 유사 중복을 감사한다. 바이트 해시만으로 변형된 같은 사례를 모두 찾을 수는 없다",
        "Group by source lineage before splitting and audit near-duplicates across groups. Byte hashes alone cannot identify every transformed copy of one example"
      ],
      "concept": "ml-sample-mouse/duplicate-samples",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "사용자별 여러 세션과 신규 사용자 예측 목표가 있다. 계획은?",
        "Users have multiple sessions and the goal is prediction for new users. Which plan fits?"
      ],
      "choices": [
        [
          "사용자 단위로 분할하고 개체 겹침과 신규 사용자 성능을 함께 검증한다",
          "Split by user and verify both entity separation and new-user performance"
        ],
        [
          "라벨 성숙 기간을 반영한 시간 분할을 두고 경계 누수와 미래 구간 성능을 확인한다",
          "Use time splits respecting label maturity and verify boundary leakage and future-window performance"
        ],
        [
          "희귀 사례 수집을 우선 배정하고 독립 평가에서 집단별 재현율과 표본 수를 보고한다",
          "Prioritize rare-case collection and report cohort recall and sample counts on independent evaluation"
        ],
        [
          "사용 조건별 공백을 우선 수집하고 해당 지역 독립 표본으로 평가한다",
          "Prioritize missing usage conditions and evaluate with independent samples from that region"
        ]
      ],
      "explanation": [
        "사용자 단위로 분할하고 개체 겹침과 신규 사용자 성능을 함께 검증한다. 행의 무작위성은 개체의 독립성을 보장하지 않는다",
        "Split by user and verify both entity separation and new-user performance. Random rows do not guarantee independent entities"
      ],
      "concept": "ml-sample-mouse/group-based-splitting",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "라벨이 30일 뒤 확정되고 매주 예측한다. 계획은?",
        "Labels mature after 30 days and predictions run weekly. Which plan fits?"
      ],
      "choices": [
        [
          "라벨 성숙 기간을 반영한 시간 분할을 두고 경계 누수와 미래 구간 성능을 확인한다",
          "Use time splits respecting label maturity and verify boundary leakage and future-window performance"
        ],
        [
          "수집 원인 개선과 명시적 처리 정책을 마련하고 해당 집단·전부 누락 사례를 평가한다",
          "Improve collection and define an explicit policy, then evaluate that cohort and all-missing cases"
        ],
        [
          "사용 가능한 자료 범위를 재확인해 버전화하고 제외·대표성 변화를 검증한다",
          "Recheck permitted scope, version the dataset and verify exclusions and coverage changes"
        ],
        [
          "선택 과정을 기록하고 누락 집단을 조사·보완한 뒤 범위를 명시해 평가한다",
          "Record selection, investigate and supplement omitted groups, and evaluate with stated scope"
        ]
      ],
      "explanation": [
        "라벨 성숙 기간을 반영한 시간 분할을 두고 경계 누수와 미래 구간 성능을 확인한다. 사건 시각과 데이터가 사용 가능해진 시각은 다를 수 있다",
        "Use time splits respecting label maturity and verify boundary leakage and future-window performance. Event time and data-availability time may differ"
      ],
      "concept": "ml-sample-mouse/time-ordered-splitting",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "핵심 집단에 결측이 집중되고 운영 중에도 생긴다. 계획은?",
        "Missingness clusters in a key cohort and also occurs in production. Which plan fits?"
      ],
      "choices": [
        [
          "수집 원인 개선과 명시적 처리 정책을 마련하고 해당 집단·전부 누락 사례를 평가한다",
          "Improve collection and define an explicit policy, then evaluate that cohort and all-missing cases"
        ],
        [
          "희귀 사례 수집을 우선 배정하고 독립 평가에서 집단별 재현율과 표본 수를 보고한다",
          "Prioritize rare-case collection and report cohort recall and sample counts on independent evaluation"
        ],
        [
          "기존 집합은 개발 자료로 구분하고 새 독립 표본을 확보해 고정 기준으로 평가한다",
          "Treat the old set as development data and evaluate a new independent sample under fixed criteria"
        ],
        [
          "정책 버전과 기준 사례를 고정하고 이중 판정 표본의 일치도·오류를 확인한다",
          "Version the policy and reference cases and check agreement and errors on double-labeled samples"
        ]
      ],
      "explanation": [
        "수집 원인 개선과 명시적 처리 정책을 마련하고 해당 집단·전부 누락 사례를 평가한다. 결측 값의 의미는 수집 과정과 집단에 따라 달라질 수 있다",
        "Improve collection and define an explicit policy, then evaluate that cohort and all-missing cases. The meaning of missingness can vary by collection process and cohort"
      ],
      "concept": "ml-sample-mouse/missingness-audit",
      "reference": "https://scikit-learn.org/stable/modules/impute.html"
    },
    {
      "prompt": [
        "중요 실패 비용이 크고 양성 수집은 비싸다. 계획은?",
        "Critical misses are costly and positive collection is expensive. Which plan fits?"
      ],
      "choices": [
        [
          "희귀 사례 수집을 우선 배정하고 독립 평가에서 집단별 재현율과 표본 수를 보고한다",
          "Prioritize rare-case collection and report cohort recall and sample counts on independent evaluation"
        ],
        [
          "사용 가능한 자료 범위를 재확인해 버전화하고 제외·대표성 변화를 검증한다",
          "Recheck permitted scope, version the dataset and verify exclusions and coverage changes"
        ],
        [
          "사용 조건별 공백을 우선 수집하고 해당 지역 독립 표본으로 평가한다",
          "Prioritize missing usage conditions and evaluate with independent samples from that region"
        ],
        [
          "원본 계보로 그룹화해 분할하고 그룹 간 유사 중복을 감사한다",
          "Group by source lineage before splitting and audit near-duplicates across groups"
        ]
      ],
      "explanation": [
        "희귀 사례 수집을 우선 배정하고 독립 평가에서 집단별 재현율과 표본 수를 보고한다. 전체 규모와 중요 집단의 근거량은 다르다",
        "Prioritize rare-case collection and report cohort recall and sample counts on independent evaluation. Overall size differs from the amount of evidence for a critical cohort"
      ],
      "concept": "ml-sample-mouse/rare-case-coverage",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "일부 수집 동의가 철회됐다. 재학습 계획은?",
        "Some collection permissions were withdrawn. Which retraining plan fits?"
      ],
      "choices": [
        [
          "사용 가능한 자료 범위를 재확인해 버전화하고 제외·대표성 변화를 검증한다",
          "Recheck permitted scope, version the dataset and verify exclusions and coverage changes"
        ],
        [
          "기존 집합은 개발 자료로 구분하고 새 독립 표본을 확보해 고정 기준으로 평가한다",
          "Treat the old set as development data and evaluate a new independent sample under fixed criteria"
        ],
        [
          "선택 과정을 기록하고 누락 집단을 조사·보완한 뒤 범위를 명시해 평가한다",
          "Record selection, investigate and supplement omitted groups, and evaluate with stated scope"
        ],
        [
          "사용자 단위로 분할하고 개체 겹침과 신규 사용자 성능을 함께 검증한다",
          "Split by user and verify both entity separation and new-user performance"
        ]
      ],
      "explanation": [
        "사용 가능한 자료 범위를 재확인해 버전화하고 제외·대표성 변화를 검증한다. 재현 가능성과 자료 사용 가능성은 함께 추적해야 한다",
        "Recheck permitted scope, version the dataset and verify exclusions and coverage changes. Reproducibility and permission to use data must both be tracked"
      ],
      "concept": "ml-sample-mouse/sample-provenance",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "시험 집합이 이미 튜닝에 쓰였고 출시 판단이 필요하다. 계획은?",
        "The test set was used for tuning and a launch decision is needed. Which plan fits?"
      ],
      "choices": [
        [
          "기존 집합은 개발 자료로 구분하고 새 독립 표본을 확보해 고정 기준으로 평가한다",
          "Treat the old set as development data and evaluate a new independent sample under fixed criteria"
        ],
        [
          "사용 조건별 공백을 우선 수집하고 해당 지역 독립 표본으로 평가한다",
          "Prioritize missing usage conditions and evaluate with independent samples from that region"
        ],
        [
          "정책 버전과 기준 사례를 고정하고 이중 판정 표본의 일치도·오류를 확인한다",
          "Version the policy and reference cases and check agreement and errors on double-labeled samples"
        ],
        [
          "라벨 성숙 기간을 반영한 시간 분할을 두고 경계 누수와 미래 구간 성능을 확인한다",
          "Use time splits respecting label maturity and verify boundary leakage and future-window performance"
        ]
      ],
      "explanation": [
        "기존 집합은 개발 자료로 구분하고 새 독립 표본을 확보해 고정 기준으로 평가한다. 평가 자료를 보고 내린 결정도 선택 과정의 일부다",
        "Treat the old set as development data and evaluate a new independent sample under fixed criteria. Decisions made after viewing evaluation data are part of selection"
      ],
      "concept": "ml-sample-mouse/evaluation-sample-independence",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
} satisfies AuthoredLesson;
