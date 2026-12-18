import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "안전한 재학습과 복구: 구체적인 입력으로 결과를 예측한다.",
    "Safe retraining and recovery: Predict results from concrete inputs."
  ],
  "example": "investigate trigger → versioned candidate → independent gates\napproval → canary → mature outcomes → expand / rollback bundle",
  "questions": [
    {
      "prompt": [
        "입력 분포 경보가 떴다. 즉시 전체 배포 대신 첫 행동은?",
        "An input-distribution alert fires. What comes before immediate full deployment?"
      ],
      "choices": [
        [
          "스키마·수집 오류·실제 품질 변화를 조사한다",
          "Investigate schema, collection errors and actual quality changes"
        ],
        [
          "경보만 보고 전면 재학습·배포한다",
          "Retrain and deploy globally based only on the alert"
        ],
        [
          "기존 모델을 검증 없이 삭제한다",
          "Delete the old model without verification"
        ],
        [
          "입력 변화는 무조건 성능 저하로 간주한다",
          "Treat any input shift as quality loss"
        ]
      ],
      "explanation": [
        "스키마·수집 오류·실제 품질 변화를 조사한다. 변화 감지는 원인 진단이나 승격 승인과 다른 단계다",
        "Investigate schema, collection errors and actual quality changes. Change detection differs from cause diagnosis or promotion approval"
      ],
      "concept": "mlops-cycle-phoenix/retraining-signal",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "같은 실행을 반복하려면 최신 데이터 경로만 있으면 되는가?",
        "Is a latest-data path enough to repeat the same training run?"
      ],
      "choices": [
        [
          "아니다. 정확한 자료·코드·환경·설정 버전이 필요하다",
          "No; exact data, code, environment and configuration versions are required"
        ],
        [
          "최신 경로만 고정한다",
          "Pin only the latest path"
        ],
        [
          "파일 이름만 보존한다",
          "Retain only filenames"
        ],
        [
          "학습 지표 하나만 저장한다",
          "Store only one training metric"
        ]
      ],
      "explanation": [
        "아니다. 정확한 자료·코드·환경·설정 버전이 필요하다. 재현은 무조건 비트 동일이 아니라 명시한 조건과 허용 변동으로 판단할 수 있다",
        "No; exact data, code, environment and configuration versions are required. Reproduction can be judged by stated conditions and tolerated variation rather than unconditional bit identity"
      ],
      "concept": "mlops-cycle-phoenix/reproducible-candidate",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "새 후보를 고를 때 쓴 시험 점수로 출시도 판단한다. 한계는?",
        "The score used to select a candidate is also used for launch. What is the limitation?"
      ],
      "choices": [
        [
          "평가 독립성이 훼손됐다",
          "Evaluation independence has been compromised"
        ],
        [
          "최종 시험 점수이니 독립성은 유지된다",
          "It remains independent because it is called a final test"
        ],
        [
          "선택에 쓴 자료가 더 공정하다",
          "Selection data provide fairer evidence"
        ],
        [
          "후보가 많아도 시험 재사용 영향은 없다",
          "Many candidates do not affect test reuse"
        ]
      ],
      "explanation": [
        "평가 독립성이 훼손됐다. 전체 평균 개선은 모든 출시 조건의 충족을 의미하지 않는다",
        "Evaluation independence has been compromised. Aggregate improvement does not imply satisfaction of every launch condition"
      ],
      "concept": "mlops-cycle-phoenix/independent-candidate-evaluation",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "모델 등록이 끝났다. 곧바로 운영 사용 승인인가?",
        "A model is registered. Does that immediately authorize production use?"
      ],
      "choices": [
        [
          "아니다. 평가·승인 정책을 별도로 통과해야 한다",
          "No; separate evaluation and approval policies must pass"
        ],
        [
          "등록이 곧 운영 승인이다",
          "Registration is production approval"
        ],
        [
          "파일 생성이 승인 근거다",
          "File creation supplies approval"
        ],
        [
          "최신 버전이면 승인 없이 승격한다",
          "Promote the latest version without approval"
        ]
      ],
      "explanation": [
        "아니다. 평가·승인 정책을 별도로 통과해야 한다. 승인은 이름이 아니라 검증된 결과물에 결합돼야 한다",
        "No; separate evaluation and approval policies must pass. Approval must bind to a verified artifact rather than merely a name"
      ],
      "concept": "mlops-cycle-phoenix/promotion-approval",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "후보를 10%에 배포했다. 확대 전 비교는?",
        "A candidate receives 10% exposure. What should precede expansion?"
      ],
      "choices": [
        [
          "같은 조건의 기존 버전과 서비스·업무 결과를 비교한다",
          "Compare service and business outcomes with the old version under comparable conditions"
        ],
        [
          "후보 지표만 다른 기간과 비교한다",
          "Compare candidate metrics only with another period"
        ],
        [
          "오프라인 점수만 다시 본다",
          "Inspect only offline scores again"
        ],
        [
          "별칭 갱신 성공만 확인한다",
          "Check only successful alias update"
        ]
      ],
      "explanation": [
        "같은 조건의 기존 버전과 서비스·업무 결과를 비교한다. 카나리의 성공 기준에는 모델 점수 외의 운영 제약도 포함된다",
        "Compare service and business outcomes with the old version under comparable conditions. Canary acceptance includes operational constraints beyond model scores"
      ],
      "concept": "mlops-cycle-phoenix/gradual-promotion",
      "reference": "https://sre.google/workbook/canarying-releases/"
    },
    {
      "prompt": [
        "모델만 되돌리면 특징 차원이 다르다. 무엇을 함께 복구할까?",
        "Model-only rollback produces a feature-dimension mismatch. What should restore together?"
      ],
      "choices": [
        [
          "학습 때 호환된 모델·변환·설정 조합이다",
          "The compatible model, transform and configuration combination"
        ],
        [
          "이전 모델 파일만 복구한다",
          "Restore only the old model file"
        ],
        [
          "최신 변환이 항상 호환된다고 본다",
          "Assume the latest transform is compatible"
        ],
        [
          "차원 오류를 숨겨 정상 응답한다",
          "Hide dimension errors and return success"
        ]
      ],
      "explanation": [
        "학습 때 호환된 모델·변환·설정 조합이다. 복구는 파일의 과거 버전보다 동작 가능한 전체 조합을 요구한다",
        "The compatible model, transform and configuration combination. Recovery needs a working complete combination rather than only an older file"
      ],
      "concept": "mlops-cycle-phoenix/recovery-bundle",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "학습 완료 뒤 등록 응답이 사라졌다. 재시도 전 확인은?",
        "The registration response is lost after training completes. What should be checked before retry?"
      ],
      "choices": [
        [
          "실행·결과물 식별자로 기존 등록 여부를 조회한다",
          "Query existing registration by run and artifact identity"
        ],
        [
          "중복 여부 없이 다시 등록한다",
          "Register again without checking duplicates"
        ],
        [
          "실행 이름을 바꿔 중복을 감춘다",
          "Rename the run to conceal duplication"
        ],
        [
          "응답 손실을 학습 실패로 확정한다",
          "Treat lost response as training failure"
        ]
      ],
      "explanation": [
        "실행·결과물 식별자로 기존 등록 여부를 조회한다. 단계 성공 로그만으로 외부 부작용의 중복 안전성이 증명되지 않는다",
        "Query existing registration by run and artifact identity. A stage-success log does not demonstrate external side-effect deduplication"
      ],
      "concept": "mlops-cycle-phoenix/retry-safe-pipeline",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "라벨 확정에 7일이 걸린다. 어제 예측을 모두 음성으로 평가해도 되는가?",
        "Labels need seven days to mature. May all of yesterday's predictions be evaluated as negative?"
      ],
      "choices": [
        [
          "아니다. 미성숙 결과를 음성으로 취급하면 안 된다",
          "No; immature outcomes must not be treated as negative"
        ],
        [
          "미확정 라벨은 모두 음성이다",
          "All unresolved labels are negative"
        ],
        [
          "어제 예측은 모두 제외 없이 평가한다",
          "Evaluate yesterday's predictions without maturity filtering"
        ],
        [
          "성숙 기간은 품질 지표와 무관하다",
          "Maturity is unrelated to quality metrics"
        ]
      ],
      "explanation": [
        "아니다. 미성숙 결과를 음성으로 취급하면 안 된다. 관측되지 않은 결과는 실제 음성과 다르다",
        "No; immature outcomes must not be treated as negative. An unobserved outcome differs from an actual negative"
      ],
      "concept": "mlops-cycle-phoenix/delayed-label-monitoring",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "원천 스키마가 달라졌지만 학습을 계속한다. 필요한 관문은?",
        "Source schema changed but training continues. Which gate is needed?"
      ],
      "choices": [
        [
          "필수 스키마·품질 검사 실패 시 학습을 차단한다",
          "Block training on required schema or quality failures"
        ],
        [
          "검사 경고만 남기고 계속 학습한다",
          "Log a warning and continue training"
        ],
        [
          "형상 오류를 학습 뒤에만 확인한다",
          "Check shape errors only after training"
        ],
        [
          "등록 후에 입력 허용 범위를 정한다",
          "Define permitted inputs after registration"
        ]
      ],
      "explanation": [
        "필수 스키마·품질 검사 실패 시 학습을 차단한다. 학습 성공은 입력의 적법한 사용 범위나 품질을 보증하지 않는다",
        "Block training on required schema or quality failures. Successful training does not establish input permission or quality"
      ],
      "concept": "mlops-cycle-phoenix/retraining-data-gate",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "후보 파일 생성이 끝났다. 안전한 순환도 완료됐는가?",
        "The candidate file was created. Is the safe retraining cycle complete?"
      ],
      "choices": [
        [
          "아니다. 승인·운영 확인·복구 준비가 남는다",
          "No; approval, operational verification and recovery readiness remain"
        ],
        [
          "파일 생성으로 전체 순환을 종료한다",
          "Close the cycle when the file exists"
        ],
        [
          "등록 성공이면 복구 준비는 불필요하다",
          "Registration success removes recovery needs"
        ],
        [
          "운영 지표는 다음 순환에서만 본다",
          "Inspect operational metrics only in the next cycle"
        ]
      ],
      "explanation": [
        "아니다. 승인·운영 확인·복구 준비가 남는다. 완료 기준은 자동 작업의 끝보다 실제 검증 의무를 반영해야 한다",
        "No; approval, operational verification and recovery readiness remain. Closure criteria should reflect verification obligations rather than merely the end of automation"
      ],
      "concept": "mlops-cycle-phoenix/retraining-cycle-closure-criterion",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    }
  ]
} satisfies AuthoredLesson;
