import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "안전한 재학습과 복구: 경계와 실패 조건을 검증한다.",
    "Safe retraining and recovery: Verify boundaries and failure conditions."
  ],
  "example": "investigate trigger → versioned candidate → independent gates\napproval → canary → mature outcomes → expand / rollback bundle",
  "questions": [
    {
      "prompt": [
        "정상 변화만 시험했다. 빠진 신호 경계 검증은?",
        "Only benign changes were tested. Which trigger-boundary verification is missing?"
      ],
      "choices": [
        [
          "수집 오류와 실제 품질 저하를 각각 주어 조사 분기를 확인한다",
          "Inject collection errors and actual quality loss separately and check investigation branches"
        ],
        [
          "별도 환경에서 고정 입력·의존성으로 실행하고 결과 허용 오차를 확인한다",
          "Rerun pinned inputs and dependencies in a separate environment and check result tolerances"
        ],
        [
          "승인 후 후보 변경이나 동시 승격에서 버전 일치를 확인한다",
          "Check version identity after candidate changes and during concurrent promotions"
        ],
        [
          "결과 저장 후 확인 응답 전 장애를 넣어 중복 등록·알림을 확인한다",
          "Fail after saving results but before acknowledgement and check duplicate registration and notifications"
        ]
      ],
      "explanation": [
        "수집 오류와 실제 품질 저하를 각각 주어 조사 분기를 확인한다. 변화 감지는 원인 진단이나 승격 승인과 다른 단계다",
        "Inject collection errors and actual quality loss separately and check investigation branches. Change detection differs from cause diagnosis or promotion approval"
      ],
      "concept": "mlops-cycle-phoenix/retraining-signal",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "한 컴퓨터에서만 재실행했다. 빠진 재현 검증은?",
        "The run was repeated only on one machine. Which reproducibility verification is missing?"
      ],
      "choices": [
        [
          "별도 환경에서 고정 입력·의존성으로 실행하고 결과 허용 오차를 확인한다",
          "Rerun pinned inputs and dependencies in a separate environment and check result tolerances"
        ],
        [
          "중요 집단·오류 비용·성숙 라벨과 독립성을 확인한다",
          "Check critical cohorts, error costs, mature labels and independence"
        ],
        [
          "지연·대체·중요 집단 저하에서 확대 차단과 복귀를 확인한다",
          "Check blocked expansion and recovery under latency, fallback and critical-cohort degradation"
        ],
        [
          "미도착·수정 라벨과 중복 결과를 넣어 결합·재계산을 확인한다",
          "Inject absent, revised and duplicate labels and check joins and recomputation"
        ]
      ],
      "explanation": [
        "별도 환경에서 고정 입력·의존성으로 실행하고 결과 허용 오차를 확인한다. 재현은 무조건 비트 동일이 아니라 명시한 조건과 허용 변동으로 판단할 수 있다",
        "Rerun pinned inputs and dependencies in a separate environment and check result tolerances. Reproduction can be judged by stated conditions and tolerated variation rather than unconditional bit identity"
      ],
      "concept": "mlops-cycle-phoenix/reproducible-candidate",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "전체 점수만 합격시켰다. 빠진 평가 경계는?",
        "Only the overall score passed. Which evaluation boundary is missing?"
      ],
      "choices": [
        [
          "중요 집단·오류 비용·성숙 라벨과 독립성을 확인한다",
          "Check critical cohorts, error costs, mature labels and independence"
        ],
        [
          "승인 후 후보 변경이나 동시 승격에서 버전 일치를 확인한다",
          "Check version identity after candidate changes and during concurrent promotions"
        ],
        [
          "이전 번들로 대표 입력의 특징·예측·서비스 지표를 대조한다",
          "Compare features, predictions and service metrics for representative inputs on the old bundle"
        ],
        [
          "누락 필드·금지 자료·중복 표본을 넣어 후속 학습 차단을 확인한다",
          "Inject missing fields, prohibited data and duplicates and verify downstream training is blocked"
        ]
      ],
      "explanation": [
        "중요 집단·오류 비용·성숙 라벨과 독립성을 확인한다. 전체 평균 개선은 모든 출시 조건의 충족을 의미하지 않는다",
        "Check critical cohorts, error costs, mature labels and independence. Aggregate improvement does not imply satisfaction of every launch condition"
      ],
      "concept": "mlops-cycle-phoenix/independent-candidate-evaluation",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "한 번의 승인만 시험했다. 빠진 승인 경계는?",
        "Only a single approval was tested. Which approval boundary is missing?"
      ],
      "choices": [
        [
          "승인 후 후보 변경이나 동시 승격에서 버전 일치를 확인한다",
          "Check version identity after candidate changes and during concurrent promotions"
        ],
        [
          "지연·대체·중요 집단 저하에서 확대 차단과 복귀를 확인한다",
          "Check blocked expansion and recovery under latency, fallback and critical-cohort degradation"
        ],
        [
          "결과 저장 후 확인 응답 전 장애를 넣어 중복 등록·알림을 확인한다",
          "Fail after saving results but before acknowledgement and check duplicate registration and notifications"
        ],
        [
          "실제 노출 버전·성숙 품질·복구 번들·담당자를 확인한다",
          "Check exposed version, mature quality, recovery bundle and ownership"
        ]
      ],
      "explanation": [
        "승인 후 후보 변경이나 동시 승격에서 버전 일치를 확인한다. 승인은 이름이 아니라 검증된 결과물에 결합돼야 한다",
        "Check version identity after candidate changes and during concurrent promotions. Approval must bind to a verified artifact rather than merely a name"
      ],
      "concept": "mlops-cycle-phoenix/promotion-approval",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "정상 카나리만 시험했다. 빠진 승격 경계는?",
        "Only a healthy canary was tested. Which promotion boundary is missing?"
      ],
      "choices": [
        [
          "지연·대체·중요 집단 저하에서 확대 차단과 복귀를 확인한다",
          "Check blocked expansion and recovery under latency, fallback and critical-cohort degradation"
        ],
        [
          "이전 번들로 대표 입력의 특징·예측·서비스 지표를 대조한다",
          "Compare features, predictions and service metrics for representative inputs on the old bundle"
        ],
        [
          "미도착·수정 라벨과 중복 결과를 넣어 결합·재계산을 확인한다",
          "Inject absent, revised and duplicate labels and check joins and recomputation"
        ],
        [
          "수집 오류와 실제 품질 저하를 각각 주어 조사 분기를 확인한다",
          "Inject collection errors and actual quality loss separately and check investigation branches"
        ]
      ],
      "explanation": [
        "지연·대체·중요 집단 저하에서 확대 차단과 복귀를 확인한다. 카나리의 성공 기준에는 모델 점수 외의 운영 제약도 포함된다",
        "Check blocked expansion and recovery under latency, fallback and critical-cohort degradation. Canary acceptance includes operational constraints beyond model scores"
      ],
      "concept": "mlops-cycle-phoenix/gradual-promotion",
      "reference": "https://sre.google/workbook/canarying-releases/"
    },
    {
      "prompt": [
        "이미지 시작만 확인했다. 빠진 복구 검증은?",
        "Only image startup was checked. Which recovery verification is missing?"
      ],
      "choices": [
        [
          "이전 번들로 대표 입력의 특징·예측·서비스 지표를 대조한다",
          "Compare features, predictions and service metrics for representative inputs on the old bundle"
        ],
        [
          "결과 저장 후 확인 응답 전 장애를 넣어 중복 등록·알림을 확인한다",
          "Fail after saving results but before acknowledgement and check duplicate registration and notifications"
        ],
        [
          "누락 필드·금지 자료·중복 표본을 넣어 후속 학습 차단을 확인한다",
          "Inject missing fields, prohibited data and duplicates and verify downstream training is blocked"
        ],
        [
          "별도 환경에서 고정 입력·의존성으로 실행하고 결과 허용 오차를 확인한다",
          "Rerun pinned inputs and dependencies in a separate environment and check result tolerances"
        ]
      ],
      "explanation": [
        "이전 번들로 대표 입력의 특징·예측·서비스 지표를 대조한다. 복구는 파일의 과거 버전보다 동작 가능한 전체 조합을 요구한다",
        "Compare features, predictions and service metrics for representative inputs on the old bundle. Recovery needs a working complete combination rather than only an older file"
      ],
      "concept": "mlops-cycle-phoenix/recovery-bundle",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "성공 경로만 시험했다. 빠진 재시도 경계는?",
        "Only the success path was tested. Which retry boundary is missing?"
      ],
      "choices": [
        [
          "결과 저장 후 확인 응답 전 장애를 넣어 중복 등록·알림을 확인한다",
          "Fail after saving results but before acknowledgement and check duplicate registration and notifications"
        ],
        [
          "미도착·수정 라벨과 중복 결과를 넣어 결합·재계산을 확인한다",
          "Inject absent, revised and duplicate labels and check joins and recomputation"
        ],
        [
          "실제 노출 버전·성숙 품질·복구 번들·담당자를 확인한다",
          "Check exposed version, mature quality, recovery bundle and ownership"
        ],
        [
          "중요 집단·오류 비용·성숙 라벨과 독립성을 확인한다",
          "Check critical cohorts, error costs, mature labels and independence"
        ]
      ],
      "explanation": [
        "결과 저장 후 확인 응답 전 장애를 넣어 중복 등록·알림을 확인한다. 단계 성공 로그만으로 외부 부작용의 중복 안전성이 증명되지 않는다",
        "Fail after saving results but before acknowledgement and check duplicate registration and notifications. A stage-success log does not demonstrate external side-effect deduplication"
      ],
      "concept": "mlops-cycle-phoenix/retry-safe-pipeline",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "성숙 자료만 시험했다. 빠진 감시 경계는?",
        "Only mature data were tested. Which monitoring boundary is missing?"
      ],
      "choices": [
        [
          "미도착·수정 라벨과 중복 결과를 넣어 결합·재계산을 확인한다",
          "Inject absent, revised and duplicate labels and check joins and recomputation"
        ],
        [
          "누락 필드·금지 자료·중복 표본을 넣어 후속 학습 차단을 확인한다",
          "Inject missing fields, prohibited data and duplicates and verify downstream training is blocked"
        ],
        [
          "수집 오류와 실제 품질 저하를 각각 주어 조사 분기를 확인한다",
          "Inject collection errors and actual quality loss separately and check investigation branches"
        ],
        [
          "승인 후 후보 변경이나 동시 승격에서 버전 일치를 확인한다",
          "Check version identity after candidate changes and during concurrent promotions"
        ]
      ],
      "explanation": [
        "미도착·수정 라벨과 중복 결과를 넣어 결합·재계산을 확인한다. 관측되지 않은 결과는 실제 음성과 다르다",
        "Inject absent, revised and duplicate labels and check joins and recomputation. An unobserved outcome differs from an actual negative"
      ],
      "concept": "mlops-cycle-phoenix/delayed-label-monitoring",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "정상 자료만 시험했다. 빠진 입력 관문 검증은?",
        "Only valid data were tested. Which data-gate verification is missing?"
      ],
      "choices": [
        [
          "누락 필드·금지 자료·중복 표본을 넣어 후속 학습 차단을 확인한다",
          "Inject missing fields, prohibited data and duplicates and verify downstream training is blocked"
        ],
        [
          "실제 노출 버전·성숙 품질·복구 번들·담당자를 확인한다",
          "Check exposed version, mature quality, recovery bundle and ownership"
        ],
        [
          "별도 환경에서 고정 입력·의존성으로 실행하고 결과 허용 오차를 확인한다",
          "Rerun pinned inputs and dependencies in a separate environment and check result tolerances"
        ],
        [
          "지연·대체·중요 집단 저하에서 확대 차단과 복귀를 확인한다",
          "Check blocked expansion and recovery under latency, fallback and critical-cohort degradation"
        ]
      ],
      "explanation": [
        "누락 필드·금지 자료·중복 표본을 넣어 후속 학습 차단을 확인한다. 학습 성공은 입력의 적법한 사용 범위나 품질을 보증하지 않는다",
        "Inject missing fields, prohibited data and duplicates and verify downstream training is blocked. Successful training does not establish input permission or quality"
      ],
      "concept": "mlops-cycle-phoenix/retraining-data-gate",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "배포 완료만 확인했다. 빠진 종료 검증은?",
        "Only deployment completion was checked. Which closure verification is missing?"
      ],
      "choices": [
        [
          "실제 노출 버전·성숙 품질·복구 번들·담당자를 확인한다",
          "Check exposed version, mature quality, recovery bundle and ownership"
        ],
        [
          "수집 오류와 실제 품질 저하를 각각 주어 조사 분기를 확인한다",
          "Inject collection errors and actual quality loss separately and check investigation branches"
        ],
        [
          "중요 집단·오류 비용·성숙 라벨과 독립성을 확인한다",
          "Check critical cohorts, error costs, mature labels and independence"
        ],
        [
          "이전 번들로 대표 입력의 특징·예측·서비스 지표를 대조한다",
          "Compare features, predictions and service metrics for representative inputs on the old bundle"
        ]
      ],
      "explanation": [
        "실제 노출 버전·성숙 품질·복구 번들·담당자를 확인한다. 완료 기준은 자동 작업의 끝보다 실제 검증 의무를 반영해야 한다",
        "Check exposed version, mature quality, recovery bundle and ownership. Closure criteria should reflect verification obligations rather than merely the end of automation"
      ],
      "concept": "mlops-cycle-phoenix/retraining-cycle-closure-criterion",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    }
  ]
} satisfies AuthoredLesson;
