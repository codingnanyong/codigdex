import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "안전한 재학습과 복구: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Safe retraining and recovery: Combine constraints into an action and verification plan."
  ],
  "example": "investigate trigger → versioned candidate → independent gates\napproval → canary → mature outcomes → expand / rollback bundle",
  "questions": [
    {
      "prompt": [
        "라벨은 늦고 스키마 오류도 가능하다. 계획은?",
        "Labels are delayed and schema errors are possible. Which plan fits?"
      ],
      "choices": [
        [
          "데이터 계약부터 점검하고 라벨 성숙 평가와 후보 학습을 분리해 검증한다",
          "Check data contracts first and validate mature-label evaluation separately from candidate training"
        ],
        [
          "버전·시드·허용 변동을 기록하고 독립 환경 재실행의 결과·계보를 대조한다",
          "Record versions, seeds and allowed variability and reconcile outputs and lineage from an independent rerun"
        ],
        [
          "승격 결정을 직렬화하거나 버전 조건으로 갱신하고 최종 별칭·감사 기록을 대조한다",
          "Serialize promotion or use version-conditional updates and reconcile the final alias and audit record"
        ],
        [
          "지속 실행 ID와 멱등 부작용을 사용하고 각 확인 경계의 재실행을 검증한다",
          "Use durable run IDs and idempotent effects and verify reruns at each acknowledgement boundary"
        ]
      ],
      "explanation": [
        "데이터 계약부터 점검하고 라벨 성숙 평가와 후보 학습을 분리해 검증한다. 변화 감지는 원인 진단이나 승격 승인과 다른 단계다",
        "Check data contracts first and validate mature-label evaluation separately from candidate training. Change detection differs from cause diagnosis or promotion approval"
      ],
      "concept": "mlops-cycle-phoenix/retraining-signal",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "GPU 비결정성이 있고 감사 재현도 필요하다. 계획은?",
        "GPU nondeterminism exists and audit reproduction is needed. Which plan fits?"
      ],
      "choices": [
        [
          "버전·시드·허용 변동을 기록하고 독립 환경 재실행의 결과·계보를 대조한다",
          "Record versions, seeds and allowed variability and reconcile outputs and lineage from an independent rerun"
        ],
        [
          "사전 집단 기준으로 승격을 보류하고 원인 수정 후 새 독립 평가로 재검증한다",
          "Hold promotion under predefined cohort criteria, fix the cause and reverify independently"
        ],
        [
          "서비스·자원 관문으로 제한 노출을 유지하고 성숙 품질까지 확인 후 확대한다",
          "Keep exposure limited using service and resource gates and expand after mature quality evidence"
        ],
        [
          "서비스 신호와 성숙 라벨 품질을 분리 감시하고 지연·수정 결과의 재계산을 검증한다",
          "Monitor service signals separately from mature-label quality and verify recomputation for delayed and revised outcomes"
        ]
      ],
      "explanation": [
        "버전·시드·허용 변동을 기록하고 독립 환경 재실행의 결과·계보를 대조한다. 재현은 무조건 비트 동일이 아니라 명시한 조건과 허용 변동으로 판단할 수 있다",
        "Record versions, seeds and allowed variability and reconcile outputs and lineage from an independent rerun. Reproduction can be judged by stated conditions and tolerated variation rather than unconditional bit identity"
      ],
      "concept": "mlops-cycle-phoenix/reproducible-candidate",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "새 후보는 전체 개선이나 중요 집단은 악화됐다. 계획은?",
        "The candidate improves overall but worsens in a critical cohort. Which plan fits?"
      ],
      "choices": [
        [
          "사전 집단 기준으로 승격을 보류하고 원인 수정 후 새 독립 평가로 재검증한다",
          "Hold promotion under predefined cohort criteria, fix the cause and reverify independently"
        ],
        [
          "승격 결정을 직렬화하거나 버전 조건으로 갱신하고 최종 별칭·감사 기록을 대조한다",
          "Serialize promotion or use version-conditional updates and reconcile the final alias and audit record"
        ],
        [
          "호환 어댑터와 이전 번들을 보존하고 실제 새 입력 재생으로 복구를 시험한다",
          "Retain a compatible adapter and old bundle and test recovery by replaying real new-format inputs"
        ],
        [
          "허용 범위로 입력을 고정하고 권한·품질 실패가 등록까지 막는지 검증한다",
          "Pin permitted inputs and verify permission and quality failures block registration as well"
        ]
      ],
      "explanation": [
        "사전 집단 기준으로 승격을 보류하고 원인 수정 후 새 독립 평가로 재검증한다. 전체 평균 개선은 모든 출시 조건의 충족을 의미하지 않는다",
        "Hold promotion under predefined cohort criteria, fix the cause and reverify independently. Aggregate improvement does not imply satisfaction of every launch condition"
      ],
      "concept": "mlops-cycle-phoenix/independent-candidate-evaluation",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "두 후보가 동시에 승인되고 한 운영 별칭을 쓴다. 계획은?",
        "Two candidates are approved concurrently for one production alias. Which plan fits?"
      ],
      "choices": [
        [
          "승격 결정을 직렬화하거나 버전 조건으로 갱신하고 최종 별칭·감사 기록을 대조한다",
          "Serialize promotion or use version-conditional updates and reconcile the final alias and audit record"
        ],
        [
          "서비스·자원 관문으로 제한 노출을 유지하고 성숙 품질까지 확인 후 확대한다",
          "Keep exposure limited using service and resource gates and expand after mature quality evidence"
        ],
        [
          "지속 실행 ID와 멱등 부작용을 사용하고 각 확인 경계의 재실행을 검증한다",
          "Use durable run IDs and idempotent effects and verify reruns at each acknowledgement boundary"
        ],
        [
          "잠정 운영 상태와 평가 담당·시각을 명시하고 성숙 품질 확인 후 순환을 종료한다",
          "Declare provisional operation with evaluation owner and time and close the cycle after mature-quality verification"
        ]
      ],
      "explanation": [
        "승격 결정을 직렬화하거나 버전 조건으로 갱신하고 최종 별칭·감사 기록을 대조한다. 승인은 이름이 아니라 검증된 결과물에 결합돼야 한다",
        "Serialize promotion or use version-conditional updates and reconcile the final alias and audit record. Approval must bind to a verified artifact rather than merely a name"
      ],
      "concept": "mlops-cycle-phoenix/promotion-approval",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "라벨이 늦고 새 모델 자원 사용이 높다. 계획은?",
        "Labels are delayed and the new model uses more resources. Which plan fits?"
      ],
      "choices": [
        [
          "서비스·자원 관문으로 제한 노출을 유지하고 성숙 품질까지 확인 후 확대한다",
          "Keep exposure limited using service and resource gates and expand after mature quality evidence"
        ],
        [
          "호환 어댑터와 이전 번들을 보존하고 실제 새 입력 재생으로 복구를 시험한다",
          "Retain a compatible adapter and old bundle and test recovery by replaying real new-format inputs"
        ],
        [
          "서비스 신호와 성숙 라벨 품질을 분리 감시하고 지연·수정 결과의 재계산을 검증한다",
          "Monitor service signals separately from mature-label quality and verify recomputation for delayed and revised outcomes"
        ],
        [
          "데이터 계약부터 점검하고 라벨 성숙 평가와 후보 학습을 분리해 검증한다",
          "Check data contracts first and validate mature-label evaluation separately from candidate training"
        ]
      ],
      "explanation": [
        "서비스·자원 관문으로 제한 노출을 유지하고 성숙 품질까지 확인 후 확대한다. 카나리의 성공 기준에는 모델 점수 외의 운영 제약도 포함된다",
        "Keep exposure limited using service and resource gates and expand after mature quality evidence. Canary acceptance includes operational constraints beyond model scores"
      ],
      "concept": "mlops-cycle-phoenix/gradual-promotion",
      "reference": "https://sre.google/workbook/canarying-releases/"
    },
    {
      "prompt": [
        "새 입력 계약과 이전 모델 복귀가 모두 필요하다. 계획은?",
        "A new input contract must coexist with old-model recovery. Which plan fits?"
      ],
      "choices": [
        [
          "호환 어댑터와 이전 번들을 보존하고 실제 새 입력 재생으로 복구를 시험한다",
          "Retain a compatible adapter and old bundle and test recovery by replaying real new-format inputs"
        ],
        [
          "지속 실행 ID와 멱등 부작용을 사용하고 각 확인 경계의 재실행을 검증한다",
          "Use durable run IDs and idempotent effects and verify reruns at each acknowledgement boundary"
        ],
        [
          "허용 범위로 입력을 고정하고 권한·품질 실패가 등록까지 막는지 검증한다",
          "Pin permitted inputs and verify permission and quality failures block registration as well"
        ],
        [
          "버전·시드·허용 변동을 기록하고 독립 환경 재실행의 결과·계보를 대조한다",
          "Record versions, seeds and allowed variability and reconcile outputs and lineage from an independent rerun"
        ]
      ],
      "explanation": [
        "호환 어댑터와 이전 번들을 보존하고 실제 새 입력 재생으로 복구를 시험한다. 복구는 파일의 과거 버전보다 동작 가능한 전체 조합을 요구한다",
        "Retain a compatible adapter and old bundle and test recovery by replaying real new-format inputs. Recovery needs a working complete combination rather than only an older file"
      ],
      "concept": "mlops-cycle-phoenix/recovery-bundle",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "작업 재시작과 등록·알림 중복 방지가 필요하다. 계획은?",
        "Jobs must resume while preventing duplicate registration and notifications. Which plan fits?"
      ],
      "choices": [
        [
          "지속 실행 ID와 멱등 부작용을 사용하고 각 확인 경계의 재실행을 검증한다",
          "Use durable run IDs and idempotent effects and verify reruns at each acknowledgement boundary"
        ],
        [
          "서비스 신호와 성숙 라벨 품질을 분리 감시하고 지연·수정 결과의 재계산을 검증한다",
          "Monitor service signals separately from mature-label quality and verify recomputation for delayed and revised outcomes"
        ],
        [
          "잠정 운영 상태와 평가 담당·시각을 명시하고 성숙 품질 확인 후 순환을 종료한다",
          "Declare provisional operation with evaluation owner and time and close the cycle after mature-quality verification"
        ],
        [
          "사전 집단 기준으로 승격을 보류하고 원인 수정 후 새 독립 평가로 재검증한다",
          "Hold promotion under predefined cohort criteria, fix the cause and reverify independently"
        ]
      ],
      "explanation": [
        "지속 실행 ID와 멱등 부작용을 사용하고 각 확인 경계의 재실행을 검증한다. 단계 성공 로그만으로 외부 부작용의 중복 안전성이 증명되지 않는다",
        "Use durable run IDs and idempotent effects and verify reruns at each acknowledgement boundary. A stage-success log does not demonstrate external side-effect deduplication"
      ],
      "concept": "mlops-cycle-phoenix/retry-safe-pipeline",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "빠른 운영 판단과 느린 정답이 공존한다. 계획은?",
        "Fast operational decisions coexist with slow ground truth. Which plan fits?"
      ],
      "choices": [
        [
          "서비스 신호와 성숙 라벨 품질을 분리 감시하고 지연·수정 결과의 재계산을 검증한다",
          "Monitor service signals separately from mature-label quality and verify recomputation for delayed and revised outcomes"
        ],
        [
          "허용 범위로 입력을 고정하고 권한·품질 실패가 등록까지 막는지 검증한다",
          "Pin permitted inputs and verify permission and quality failures block registration as well"
        ],
        [
          "데이터 계약부터 점검하고 라벨 성숙 평가와 후보 학습을 분리해 검증한다",
          "Check data contracts first and validate mature-label evaluation separately from candidate training"
        ],
        [
          "승격 결정을 직렬화하거나 버전 조건으로 갱신하고 최종 별칭·감사 기록을 대조한다",
          "Serialize promotion or use version-conditional updates and reconcile the final alias and audit record"
        ]
      ],
      "explanation": [
        "서비스 신호와 성숙 라벨 품질을 분리 감시하고 지연·수정 결과의 재계산을 검증한다. 관측되지 않은 결과는 실제 음성과 다르다",
        "Monitor service signals separately from mature-label quality and verify recomputation for delayed and revised outcomes. An unobserved outcome differs from an actual negative"
      ],
      "concept": "mlops-cycle-phoenix/delayed-label-monitoring",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "일부 자료의 사용 권한이 만료됐고 자동 재학습이 예정돼 있다. 계획은?",
        "Some data permissions expired and automated retraining is scheduled. Which plan fits?"
      ],
      "choices": [
        [
          "허용 범위로 입력을 고정하고 권한·품질 실패가 등록까지 막는지 검증한다",
          "Pin permitted inputs and verify permission and quality failures block registration as well"
        ],
        [
          "잠정 운영 상태와 평가 담당·시각을 명시하고 성숙 품질 확인 후 순환을 종료한다",
          "Declare provisional operation with evaluation owner and time and close the cycle after mature-quality verification"
        ],
        [
          "버전·시드·허용 변동을 기록하고 독립 환경 재실행의 결과·계보를 대조한다",
          "Record versions, seeds and allowed variability and reconcile outputs and lineage from an independent rerun"
        ],
        [
          "서비스·자원 관문으로 제한 노출을 유지하고 성숙 품질까지 확인 후 확대한다",
          "Keep exposure limited using service and resource gates and expand after mature quality evidence"
        ]
      ],
      "explanation": [
        "허용 범위로 입력을 고정하고 권한·품질 실패가 등록까지 막는지 검증한다. 학습 성공은 입력의 적법한 사용 범위나 품질을 보증하지 않는다",
        "Pin permitted inputs and verify permission and quality failures block registration as well. Successful training does not establish input permission or quality"
      ],
      "concept": "mlops-cycle-phoenix/retraining-data-gate",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "서비스는 정상이고 라벨 평가는 다음 주에 가능하다. 계획은?",
        "Service is healthy but label evaluation is possible next week. Which plan fits?"
      ],
      "choices": [
        [
          "잠정 운영 상태와 평가 담당·시각을 명시하고 성숙 품질 확인 후 순환을 종료한다",
          "Declare provisional operation with evaluation owner and time and close the cycle after mature-quality verification"
        ],
        [
          "데이터 계약부터 점검하고 라벨 성숙 평가와 후보 학습을 분리해 검증한다",
          "Check data contracts first and validate mature-label evaluation separately from candidate training"
        ],
        [
          "사전 집단 기준으로 승격을 보류하고 원인 수정 후 새 독립 평가로 재검증한다",
          "Hold promotion under predefined cohort criteria, fix the cause and reverify independently"
        ],
        [
          "호환 어댑터와 이전 번들을 보존하고 실제 새 입력 재생으로 복구를 시험한다",
          "Retain a compatible adapter and old bundle and test recovery by replaying real new-format inputs"
        ]
      ],
      "explanation": [
        "잠정 운영 상태와 평가 담당·시각을 명시하고 성숙 품질 확인 후 순환을 종료한다. 완료 기준은 자동 작업의 끝보다 실제 검증 의무를 반영해야 한다",
        "Declare provisional operation with evaluation owner and time and close the cycle after mature-quality verification. Closure criteria should reflect verification obligations rather than merely the end of automation"
      ],
      "concept": "mlops-cycle-phoenix/retraining-cycle-closure-criterion",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    }
  ]
} satisfies AuthoredLesson;
