import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "안전한 재학습과 복구: 기본 역할을 구분한다.",
    "Safe retraining and recovery: Distinguish basic roles."
  ],
  "example": "investigate trigger → versioned candidate → independent gates\napproval → canary → mature outcomes → expand / rollback bundle",
  "questions": [
    {
      "prompt": [
        "재학습 신호의 역할은?",
        "What is the role of a retraining signal?"
      ],
      "choices": [
        [
          "조사나 후보 학습을 시작할 단서를 준다",
          "Provide evidence to investigate or start candidate training"
        ],
        [
          "자료·코드·환경·설정을 고정한 학습 결과다",
          "A training result tied to fixed data, code, environment and configuration"
        ],
        [
          "검증된 특정 버전의 운영 사용을 허용한다",
          "Authorize operational use of a specific verified version"
        ],
        [
          "다시 실행해도 중복 업무 효과를 막는다",
          "Prevent duplicate business effects on reruns"
        ]
      ],
      "explanation": [
        "조사나 후보 학습을 시작할 단서를 준다. 변화 감지는 원인 진단이나 승격 승인과 다른 단계다",
        "Provide evidence to investigate or start candidate training. Change detection differs from cause diagnosis or promotion approval"
      ],
      "concept": "mlops-cycle-phoenix/retraining-signal",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "재현 가능한 후보의 역할은?",
        "What is the role of a reproducible candidate?"
      ],
      "choices": [
        [
          "자료·코드·환경·설정을 고정한 학습 결과다",
          "A training result tied to fixed data, code, environment and configuration"
        ],
        [
          "선택에 쓰지 않은 자료로 후보를 검증한다",
          "Verify a candidate on data not used in its selection"
        ],
        [
          "제한된 노출부터 후보의 운영 성능을 확인한다",
          "Verify operational performance starting with limited exposure"
        ],
        [
          "결과가 성숙한 예측으로 품질을 확인한다",
          "Assess quality using predictions whose outcomes have matured"
        ]
      ],
      "explanation": [
        "자료·코드·환경·설정을 고정한 학습 결과다. 재현은 무조건 비트 동일이 아니라 명시한 조건과 허용 변동으로 판단할 수 있다",
        "A training result tied to fixed data, code, environment and configuration. Reproduction can be judged by stated conditions and tolerated variation rather than unconditional bit identity"
      ],
      "concept": "mlops-cycle-phoenix/reproducible-candidate",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "독립 후보 평가의 역할은?",
        "What is the role of independent candidate evaluation?"
      ],
      "choices": [
        [
          "선택에 쓰지 않은 자료로 후보를 검증한다",
          "Verify a candidate on data not used in its selection"
        ],
        [
          "검증된 특정 버전의 운영 사용을 허용한다",
          "Authorize operational use of a specific verified version"
        ],
        [
          "호환 모델·전처리·설정을 함께 보존한다",
          "Retain compatible model, preprocessing and configuration together"
        ],
        [
          "허용·품질 조건을 통과한 자료만 학습에 넣는다",
          "Admit only data meeting permission and quality conditions"
        ]
      ],
      "explanation": [
        "선택에 쓰지 않은 자료로 후보를 검증한다. 전체 평균 개선은 모든 출시 조건의 충족을 의미하지 않는다",
        "Verify a candidate on data not used in its selection. Aggregate improvement does not imply satisfaction of every launch condition"
      ],
      "concept": "mlops-cycle-phoenix/independent-candidate-evaluation",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "승격 승인의 역할은?",
        "What is the role of promotion approval?"
      ],
      "choices": [
        [
          "검증된 특정 버전의 운영 사용을 허용한다",
          "Authorize operational use of a specific verified version"
        ],
        [
          "제한된 노출부터 후보의 운영 성능을 확인한다",
          "Verify operational performance starting with limited exposure"
        ],
        [
          "다시 실행해도 중복 업무 효과를 막는다",
          "Prevent duplicate business effects on reruns"
        ],
        [
          "운영 확인과 후속 추적까지 완료를 판단한다",
          "Judge completion through operational verification and follow-up tracking"
        ]
      ],
      "explanation": [
        "검증된 특정 버전의 운영 사용을 허용한다. 승인은 이름이 아니라 검증된 결과물에 결합돼야 한다",
        "Authorize operational use of a specific verified version. Approval must bind to a verified artifact rather than merely a name"
      ],
      "concept": "mlops-cycle-phoenix/promotion-approval",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "점진 승격의 역할은?",
        "What is the role of gradual promotion?"
      ],
      "choices": [
        [
          "제한된 노출부터 후보의 운영 성능을 확인한다",
          "Verify operational performance starting with limited exposure"
        ],
        [
          "호환 모델·전처리·설정을 함께 보존한다",
          "Retain compatible model, preprocessing and configuration together"
        ],
        [
          "결과가 성숙한 예측으로 품질을 확인한다",
          "Assess quality using predictions whose outcomes have matured"
        ],
        [
          "조사나 후보 학습을 시작할 단서를 준다",
          "Provide evidence to investigate or start candidate training"
        ]
      ],
      "explanation": [
        "제한된 노출부터 후보의 운영 성능을 확인한다. 카나리의 성공 기준에는 모델 점수 외의 운영 제약도 포함된다",
        "Verify operational performance starting with limited exposure. Canary acceptance includes operational constraints beyond model scores"
      ],
      "concept": "mlops-cycle-phoenix/gradual-promotion",
      "reference": "https://sre.google/workbook/canarying-releases/"
    },
    {
      "prompt": [
        "복구 번들의 역할은?",
        "What is the role of a recovery bundle?"
      ],
      "choices": [
        [
          "호환 모델·전처리·설정을 함께 보존한다",
          "Retain compatible model, preprocessing and configuration together"
        ],
        [
          "다시 실행해도 중복 업무 효과를 막는다",
          "Prevent duplicate business effects on reruns"
        ],
        [
          "허용·품질 조건을 통과한 자료만 학습에 넣는다",
          "Admit only data meeting permission and quality conditions"
        ],
        [
          "자료·코드·환경·설정을 고정한 학습 결과다",
          "A training result tied to fixed data, code, environment and configuration"
        ]
      ],
      "explanation": [
        "호환 모델·전처리·설정을 함께 보존한다. 복구는 파일의 과거 버전보다 동작 가능한 전체 조합을 요구한다",
        "Retain compatible model, preprocessing and configuration together. Recovery needs a working complete combination rather than only an older file"
      ],
      "concept": "mlops-cycle-phoenix/recovery-bundle",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "재시도 안전 파이프라인의 역할은?",
        "What is the role of a retry-safe pipeline?"
      ],
      "choices": [
        [
          "다시 실행해도 중복 업무 효과를 막는다",
          "Prevent duplicate business effects on reruns"
        ],
        [
          "결과가 성숙한 예측으로 품질을 확인한다",
          "Assess quality using predictions whose outcomes have matured"
        ],
        [
          "운영 확인과 후속 추적까지 완료를 판단한다",
          "Judge completion through operational verification and follow-up tracking"
        ],
        [
          "선택에 쓰지 않은 자료로 후보를 검증한다",
          "Verify a candidate on data not used in its selection"
        ]
      ],
      "explanation": [
        "다시 실행해도 중복 업무 효과를 막는다. 단계 성공 로그만으로 외부 부작용의 중복 안전성이 증명되지 않는다",
        "Prevent duplicate business effects on reruns. A stage-success log does not demonstrate external side-effect deduplication"
      ],
      "concept": "mlops-cycle-phoenix/retry-safe-pipeline",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "지연 라벨 감시의 역할은?",
        "What is the role of delayed-label monitoring?"
      ],
      "choices": [
        [
          "결과가 성숙한 예측으로 품질을 확인한다",
          "Assess quality using predictions whose outcomes have matured"
        ],
        [
          "허용·품질 조건을 통과한 자료만 학습에 넣는다",
          "Admit only data meeting permission and quality conditions"
        ],
        [
          "조사나 후보 학습을 시작할 단서를 준다",
          "Provide evidence to investigate or start candidate training"
        ],
        [
          "검증된 특정 버전의 운영 사용을 허용한다",
          "Authorize operational use of a specific verified version"
        ]
      ],
      "explanation": [
        "결과가 성숙한 예측으로 품질을 확인한다. 관측되지 않은 결과는 실제 음성과 다르다",
        "Assess quality using predictions whose outcomes have matured. An unobserved outcome differs from an actual negative"
      ],
      "concept": "mlops-cycle-phoenix/delayed-label-monitoring",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "재학습 입력 검문의 역할은?",
        "What is the role of a retraining data gate?"
      ],
      "choices": [
        [
          "허용·품질 조건을 통과한 자료만 학습에 넣는다",
          "Admit only data meeting permission and quality conditions"
        ],
        [
          "운영 확인과 후속 추적까지 완료를 판단한다",
          "Judge completion through operational verification and follow-up tracking"
        ],
        [
          "자료·코드·환경·설정을 고정한 학습 결과다",
          "A training result tied to fixed data, code, environment and configuration"
        ],
        [
          "제한된 노출부터 후보의 운영 성능을 확인한다",
          "Verify operational performance starting with limited exposure"
        ]
      ],
      "explanation": [
        "허용·품질 조건을 통과한 자료만 학습에 넣는다. 학습 성공은 입력의 적법한 사용 범위나 품질을 보증하지 않는다",
        "Admit only data meeting permission and quality conditions. Successful training does not establish input permission or quality"
      ],
      "concept": "mlops-cycle-phoenix/retraining-data-gate",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "순환 종료 기준의 역할은?",
        "What is the role of a retraining-cycle closure criterion?"
      ],
      "choices": [
        [
          "운영 확인과 후속 추적까지 완료를 판단한다",
          "Judge completion through operational verification and follow-up tracking"
        ],
        [
          "조사나 후보 학습을 시작할 단서를 준다",
          "Provide evidence to investigate or start candidate training"
        ],
        [
          "선택에 쓰지 않은 자료로 후보를 검증한다",
          "Verify a candidate on data not used in its selection"
        ],
        [
          "호환 모델·전처리·설정을 함께 보존한다",
          "Retain compatible model, preprocessing and configuration together"
        ]
      ],
      "explanation": [
        "운영 확인과 후속 추적까지 완료를 판단한다. 완료 기준은 자동 작업의 끝보다 실제 검증 의무를 반영해야 한다",
        "Judge completion through operational verification and follow-up tracking. Closure criteria should reflect verification obligations rather than merely the end of automation"
      ],
      "concept": "mlops-cycle-phoenix/retraining-cycle-closure-criterion",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    }
  ]
} satisfies AuthoredLesson;
