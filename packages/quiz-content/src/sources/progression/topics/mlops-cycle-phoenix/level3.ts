import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "안전한 재학습과 복구: 관측 증거로 가능한 원인을 좁힌다.",
    "Safe retraining and recovery: Narrow explanations using observed evidence."
  ],
  "example": "investigate trigger → versioned candidate → independent gates\napproval → canary → mature outcomes → expand / rollback bundle",
  "questions": [
    {
      "prompt": [
        "경보 뒤 단위 변환 버그가 발견됐다. 무엇이 타당한가?",
        "A unit-conversion bug is found after the alert. What follows?"
      ],
      "choices": [
        [
          "분포 변화가 재학습 필요만을 뜻한 것은 아니다",
          "The distribution shift did not uniquely imply a need for retraining"
        ],
        [
          "분포 경보가 재학습 필요를 확정했다",
          "The alert proved retraining necessary"
        ],
        [
          "버그 수정 대신 모델만 바꿔야 한다",
          "Only the model should change instead of fixing the bug"
        ],
        [
          "품질 저하가 독립적으로 입증됐다",
          "Quality loss was independently established"
        ]
      ],
      "explanation": [
        "분포 변화가 재학습 필요만을 뜻한 것은 아니다. 변화 감지는 원인 진단이나 승격 승인과 다른 단계다",
        "The distribution shift did not uniquely imply a need for retraining. Change detection differs from cause diagnosis or promotion approval"
      ],
      "concept": "mlops-cycle-phoenix/retraining-signal",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "동일 이름 실행의 데이터 해시가 다르다. 확인된 사실은?",
        "Runs with the same name have different data hashes. What is established?"
      ],
      "choices": [
        [
          "같은 이름이 동일 입력을 보장하지 않는다",
          "The same name does not guarantee identical inputs"
        ],
        [
          "이름이 같아 입력도 같다",
          "Matching names imply identical inputs"
        ],
        [
          "자료 해시 차이는 재현과 무관하다",
          "Different data hashes are irrelevant to reproduction"
        ],
        [
          "환경만 같으면 동일 실행이다",
          "Matching environments establish identical runs"
        ]
      ],
      "explanation": [
        "같은 이름이 동일 입력을 보장하지 않는다. 재현은 무조건 비트 동일이 아니라 명시한 조건과 허용 변동으로 판단할 수 있다",
        "The same name does not guarantee identical inputs. Reproduction can be judged by stated conditions and tolerated variation rather than unconditional bit identity"
      ],
      "concept": "mlops-cycle-phoenix/reproducible-candidate",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "후보 100개를 최종 시험으로 비교했다. 무엇이 확인되는가?",
        "One hundred candidates were compared using the final test. What is established?"
      ],
      "choices": [
        [
          "최종 시험이 튜닝 자원이 됐다",
          "The final test became a tuning resource"
        ],
        [
          "최종 시험의 독립성이 유지됐다",
          "Final-test independence was preserved"
        ],
        [
          "후보 수는 선택 편향과 무관하다",
          "Candidate count is unrelated to selection bias"
        ],
        [
          "시험 이름이 독립성을 보장한다",
          "The test name guarantees independence"
        ]
      ],
      "explanation": [
        "최종 시험이 튜닝 자원이 됐다. 전체 평균 개선은 모든 출시 조건의 충족을 의미하지 않는다",
        "The final test became a tuning resource. Aggregate improvement does not imply satisfaction of every launch condition"
      ],
      "concept": "mlops-cycle-phoenix/independent-candidate-evaluation",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "등록 버전은 v9, 승인 기록은 v8이다. 무엇이 문제인가?",
        "The registered version is v9 but approval evidence refers to v8. What is wrong?"
      ],
      "choices": [
        [
          "승인 증거가 실제 후보에 연결되지 않았다",
          "Approval evidence does not identify the actual candidate"
        ],
        [
          "v8 승인은 v9도 자동 포함한다",
          "Approval of v8 automatically covers v9"
        ],
        [
          "등록만 있으면 승인 연결은 불필요하다",
          "Registration makes approval links unnecessary"
        ],
        [
          "운영 후보가 v8임이 증명됐다",
          "The production candidate is proven to be v8"
        ]
      ],
      "explanation": [
        "승인 증거가 실제 후보에 연결되지 않았다. 승인은 이름이 아니라 검증된 결과물에 결합돼야 한다",
        "Approval evidence does not identify the actual candidate. Approval must bind to a verified artifact rather than merely a name"
      ],
      "concept": "mlops-cycle-phoenix/promotion-approval",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "후보 오류는 정상이나 대체 동작 비율이 높다. 진단은?",
        "Candidate errors look normal but fallback frequency is high. What is supported?"
      ],
      "choices": [
        [
          "정상 오류율이 실제 모델 응답 감소를 가릴 수 있다",
          "A healthy error rate may hide reduced actual model serving"
        ],
        [
          "오류가 정상이라 실제 모델 응답도 정상이다",
          "Healthy errors imply healthy actual model responses"
        ],
        [
          "대체 동작은 사용자 결과와 무관하다",
          "Fallbacks are irrelevant to user outcomes"
        ],
        [
          "후보 품질은 확정됐다",
          "Candidate quality is established"
        ]
      ],
      "explanation": [
        "정상 오류율이 실제 모델 응답 감소를 가릴 수 있다. 카나리의 성공 기준에는 모델 점수 외의 운영 제약도 포함된다",
        "A healthy error rate may hide reduced actual model serving. Canary acceptance includes operational constraints beyond model scores"
      ],
      "concept": "mlops-cycle-phoenix/gradual-promotion",
      "reference": "https://sre.google/workbook/canarying-releases/"
    },
    {
      "prompt": [
        "구 모델 해시는 맞지만 인코더가 최신이다. 어떤 공백인가?",
        "The old model hash matches but the encoder is the latest. What gap exists?"
      ],
      "choices": [
        [
          "복구한 구성 전체의 호환성이 미확인이다",
          "Compatibility of the complete restored configuration is unverified"
        ],
        [
          "구 모델 해시만으로 복구가 완전하다",
          "The old hash establishes complete recovery"
        ],
        [
          "인코더 최신이므로 호환성이 증명됐다",
          "Latest encoder proves compatibility"
        ],
        [
          "전처리는 모델 복구와 무관하다",
          "Preprocessing is unrelated to model recovery"
        ]
      ],
      "explanation": [
        "복구한 구성 전체의 호환성이 미확인이다. 복구는 파일의 과거 버전보다 동작 가능한 전체 조합을 요구한다",
        "Compatibility of the complete restored configuration is unverified. Recovery needs a working complete combination rather than only an older file"
      ],
      "concept": "mlops-cycle-phoenix/recovery-bundle",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "한 실행이 재시도마다 운영 알림을 추가 발행한다. 무엇이 드러나는가?",
        "One run publishes another production notification on every retry. What is evident?"
      ],
      "choices": [
        [
          "단계 재실행이 부작용을 중복시킨다",
          "Stage reruns duplicate side effects"
        ],
        [
          "재실행이 부작용을 제거한다",
          "Rerunning removes side effects"
        ],
        [
          "알림 수가 많아도 멱등성은 확인됐다",
          "Idempotency is verified despite additional notifications"
        ],
        [
          "모델 학습 성공이 알림 중복을 배제한다",
          "Training success rules out duplicate notifications"
        ]
      ],
      "explanation": [
        "단계 재실행이 부작용을 중복시킨다. 단계 성공 로그만으로 외부 부작용의 중복 안전성이 증명되지 않는다",
        "Stage reruns duplicate side effects. A stage-success log does not demonstrate external side-effect deduplication"
      ],
      "concept": "mlops-cycle-phoenix/retry-safe-pipeline",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "최근 재현율만 급락했고 라벨 대부분이 미확정이다. 무엇을 조사할까?",
        "Recent recall falls sharply while most labels are unresolved. What needs checking?"
      ],
      "choices": [
        [
          "라벨 성숙 기준과 관측 누락을 확인한다",
          "Check label-maturity criteria and missing outcomes"
        ],
        [
          "재현율 하락이 실제 품질 저하를 확정한다",
          "Recall decline proves real quality loss"
        ],
        [
          "미확정 라벨은 실제 음성이다",
          "Unresolved labels are actual negatives"
        ],
        [
          "라벨 성숙은 최근 지표와 무관하다",
          "Maturity is irrelevant to recent metrics"
        ]
      ],
      "explanation": [
        "라벨 성숙 기준과 관측 누락을 확인한다. 관측되지 않은 결과는 실제 음성과 다르다",
        "Check label-maturity criteria and missing outcomes. An unobserved outcome differs from an actual negative"
      ],
      "concept": "mlops-cycle-phoenix/delayed-label-monitoring",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "품질 실패 뒤에도 후보가 등록됐다. 무엇이 확인되는가?",
        "A candidate registers after a quality-gate failure. What is established?"
      ],
      "choices": [
        [
          "필수 관문의 후속 단계 차단이 작동하지 않았다",
          "The required gate failed to block downstream stages"
        ],
        [
          "필수 관문이 정상 집행됐다",
          "The required gate was enforced"
        ],
        [
          "후보 등록은 입력 품질을 증명한다",
          "Registration proves data quality"
        ],
        [
          "검사 실패는 학습 뒤면 무관하다",
          "A check failure is irrelevant after training"
        ]
      ],
      "explanation": [
        "필수 관문의 후속 단계 차단이 작동하지 않았다. 학습 성공은 입력의 적법한 사용 범위나 품질을 보증하지 않는다",
        "The required gate failed to block downstream stages. Successful training does not establish input permission or quality"
      ],
      "concept": "mlops-cycle-phoenix/retraining-data-gate",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "등록 성공 뒤 품질 확인도 복구 기록도 없다. 확인된 한계는?",
        "Registration succeeded but quality checks and recovery records are absent. What is the limitation?"
      ],
      "choices": [
        [
          "결과물 생성 이후의 운영 안전이 입증되지 않았다",
          "Operational safety after artifact creation is unverified"
        ],
        [
          "등록 성공이 운영 안전을 보장한다",
          "Registration guarantees operational safety"
        ],
        [
          "파일 생성만으로 모든 검증이 완료됐다",
          "File creation completes all verification"
        ],
        [
          "복구 기록은 품질 확인을 대신한다",
          "Recovery records substitute for quality checks"
        ]
      ],
      "explanation": [
        "결과물 생성 이후의 운영 안전이 입증되지 않았다. 완료 기준은 자동 작업의 끝보다 실제 검증 의무를 반영해야 한다",
        "Operational safety after artifact creation is unverified. Closure criteria should reflect verification obligations rather than merely the end of automation"
      ],
      "concept": "mlops-cycle-phoenix/retraining-cycle-closure-criterion",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    }
  ]
} satisfies AuthoredLesson;
