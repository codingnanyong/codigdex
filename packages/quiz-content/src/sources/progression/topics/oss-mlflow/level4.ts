import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "MLflow 경계 조건과 실패 의미를 판단한다.",
    "Reason about MLflow limits and failure semantics."
  ],
  "example": "model_uri = 'models:/fraud/7'",
  "questions": [
    {
      "prompt": [
        "run 상태는 RUNNING인데 worker heartbeat가 한 시간째 없고 프로세스도 없다. RUNNING의 해석은?\n\nStatus cleanup did not run after a host crash.",
        "A run is marked RUNNING, but its worker has no heartbeat for an hour and no process exists. What does RUNNING establish?\n\nStatus cleanup did not run after a host crash."
      ],
      "choices": [
        [
          "기록된 run 상태이며 프로세스 생존은 별도 확인",
          "A recorded run state; process liveness needs separate evidence"
        ],
        [
          "모델 학습이 실제로 진행 중",
          "Training is actually progressing"
        ],
        [
          "GPU가 반드시 정상",
          "The GPU must be healthy"
        ],
        [
          "학습 데이터가 자동 복원",
          "Training data automatically restores"
        ]
      ],
      "explanation": [
        "기록 상태와 실행 주체의 생존을 구분해야 합니다.",
        "Distinguish recorded state from the liveness of its executor."
      ],
      "concept": "mlflow-l4-q1",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "champion이 오전에는 v12, 오후에는 v13이었다. 오전 배치의 정확한 모델을 감사하려면 무엇을 기록해야 하는가?\n\nThe batch must be reproducible even after alias changes.",
        "champion points to v12 in the morning and v13 later. What record supports auditing the exact morning batch model?\n\nThe batch must be reproducible even after alias changes."
      ],
      "choices": [
        [
          "해석된 숫자 버전과 실제 아티팩트·환경 식별자",
          "Resolved numeric version plus actual artifact/environment identities"
        ],
        [
          "champion이라는 이름만",
          "Only the alias name champion"
        ],
        [
          "현재 최신 버전만",
          "Only the current latest version"
        ],
        [
          "등록 시각을 임의로 추정",
          "An estimated registration time"
        ]
      ],
      "explanation": [
        "가변 별칭만으로 과거에 사용한 모델을 고정할 수 없습니다.",
        "A mutable alias alone does not pin the model used historically."
      ],
      "concept": "mlflow-l4-q2",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/workflow/"
    },
    {
      "prompt": [
        "API 키를 parameter로 기록했고 이후 UI에서 숨겼다. 어떤 노출 경계를 점검해야 하는가?\n\nTracking API readers and backups may contain the original parameter.",
        "An API key was logged as a parameter and later hidden in the UI. Which exposure boundary still needs checking?\n\nTracking API readers and backups may contain the original parameter."
      ],
      "choices": [
        [
          "API·저장·백업 접근과 기존 키 폐기/교체",
          "API/storage/backup access and revocation/rotation of the exposed key"
        ],
        [
          "화면 숨김만으로 회수 완료",
          "UI hiding fully retracts the secret"
        ],
        [
          "run 이름 길이",
          "Run-name length"
        ],
        [
          "모델 정확도",
          "Model accuracy"
        ]
      ],
      "explanation": [
        "이미 기록한 비밀은 UI만 숨겨서 회수되지 않습니다.",
        "Hiding the UI cannot retract a recorded secret."
      ],
      "concept": "mlflow-l4-q3",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "등록 메타데이터는 남았지만 원격 모델 파일이 수동 삭제됐다. 별도 백업이 없다면?\n\nA clean machine attempts to load that exact version.",
        "Registry metadata remains but remote model files were manually deleted. No separate backup exists. What follows?\n\nA clean machine attempts to load that exact version."
      ],
      "choices": [
        [
          "메타데이터 존재만으로 아티팩트 복구를 보장할 수 없다",
          "Metadata presence does not guarantee artifact recovery"
        ],
        [
          "메타데이터만으로 가중치 자동 재생성",
          "Metadata automatically regenerates weights"
        ],
        [
          "모델 이름이 가중치를 내장",
          "The model name embeds weights"
        ],
        [
          "alias 변경이 파일 복원",
          "Changing an alias restores files"
        ]
      ],
      "explanation": [
        "등록 기록과 실제 실행 아티팩트의 보존은 별개입니다.",
        "Registry records and retention of executable artifacts are separate."
      ],
      "concept": "mlflow-l4-q4",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "같은 모델 이름에 서로 다른 두 등록이 성공했다. 두 결과가 같은 버전이라고 단정할 수 없는 이유는?\n\nNo external deduplication policy is configured.",
        "Two distinct registrations succeed under one model name. Why cannot they be assumed to be one version?\n\nNo external deduplication policy is configured."
      ],
      "choices": [
        [
          "모델 이름은 여러 버전을 포함할 수 있기 때문",
          "One model name can contain multiple versions"
        ],
        [
          "이름이 같으면 가중치도 동일이기 때문",
          "Equal names imply equal weights"
        ],
        [
          "모든 등록은 이전 버전을 삭제하기 때문",
          "Every registration deletes the prior version"
        ],
        [
          "등록은 실행 버전을 만들지 않기 때문",
          "Registration never creates a version"
        ]
      ],
      "explanation": [
        "논리 모델 이름과 개별 등록 버전의 식별자를 구분해야 합니다.",
        "Distinguish the logical model name from individual registered versions."
      ],
      "concept": "mlflow-l4-q5",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/workflow/"
    },
    {
      "prompt": [
        "signature 검사는 성공했지만 recall이 출시 기준보다 낮다. 승격 판정은?\n\nGate recall>=0.90; observed recall=0.75 on the required independent dataset.",
        "Signature validation succeeds but recall is below the release gate. What is the promotion decision?\n\nGate recall>=0.90; observed recall=0.75 on the required independent dataset."
      ],
      "choices": [
        [
          "품질 기준 위반으로 보류",
          "Hold for quality-gate failure"
        ],
        [
          "형식 통과이므로 승인",
          "Approve because the signature passes"
        ],
        [
          "signature가 recall을 자동 보정",
          "The signature automatically corrects recall"
        ],
        [
          "데이터셋 이름만 바꾸고 승인",
          "Rename the dataset and approve"
        ]
      ],
      "explanation": [
        "입출력 형태 검증과 모델 품질 검증은 서로 다른 기준입니다.",
        "Input/output shape validation and model-quality validation are separate gates."
      ],
      "concept": "mlflow-l4-q6",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "run에 dataset URI만 남겼는데 같은 경로의 내용이 덮였다. 원래 학습 입력 재현을 위한 누락 자료는?\n\nThe data source provides no historical lookup.",
        "A run stores only a dataset URI, and contents at that path were overwritten. What is missing for original-input reproduction?\n\nThe data source provides no historical lookup."
      ],
      "choices": [
        [
          "불변 데이터 버전·해시와 실제 보존 사본",
          "An immutable data version/hash and retained contents"
        ],
        [
          "URI의 긴 이름",
          "A longer URI name"
        ],
        [
          "현재 alias만",
          "Only the current alias"
        ],
        [
          "점수 소수점 자리",
          "Score decimal precision"
        ]
      ],
      "explanation": [
        "주소는 내용의 불변 버전을 의미하지 않습니다.",
        "A location is not an immutable content version."
      ],
      "concept": "mlflow-l4-q7",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "read-only로 명명한 역할이 모델 삭제 API에 성공했다. 최소 권한 검증 결론은?\n\nPolicy requires reading metadata/artifacts but forbids mutation and deletion.",
        "A role named read-only succeeds at a model-deletion API. What is the least-privilege conclusion?\n\nPolicy requires reading metadata/artifacts but forbids mutation and deletion."
      ],
      "choices": [
        [
          "실제 거부 경계가 실패했으므로 정책·자격 증명을 수정하고 재시험",
          "The actual denial boundary failed; correct policy/credentials and retest"
        ],
        [
          "역할 이름 때문에 통과",
          "Pass because of the role name"
        ],
        [
          "삭제 후 복원되면 read-only",
          "It is read-only if deletion is later restored"
        ],
        [
          "UI 버튼만 숨기면 완료",
          "Hiding the UI button completes the fix"
        ]
      ],
      "explanation": [
        "권한의 실제 효과로 판단해야 하며 역할 이름은 근거가 아닙니다.",
        "Judge actual authorization effects; a role name is not evidence."
      ],
      "concept": "mlflow-l4-q8",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "배포자 A와 B가 champion을 서로 다른 버전으로 바꾼다. 검토한 순서대로 승격되게 하려면?\n\nBoth assignments can succeed; there is no built-in business approval order in this scenario.",
        "Deployers A and B assign different versions to champion. How can promotion follow the reviewed order?\n\nBoth assignments can succeed; there is no built-in business approval order in this scenario."
      ],
      "choices": [
        [
          "승격 직렬화나 버전 조건과 최종 alias·감사 기록 대사",
          "Serialize promotion or use version conditions and reconcile final alias/audit records"
        ],
        [
          "별칭 이름만 같게 유지",
          "Only keep one alias name"
        ],
        [
          "두 작업을 더 자주 재시도",
          "Retry both more frequently"
        ],
        [
          "가장 큰 run ID를 자동 승인",
          "Automatically approve the largest run ID"
        ]
      ],
      "explanation": [
        "가변 포인터의 경쟁과 승인 순서를 별도 제어해야 합니다.",
        "Control races on mutable pointers separately from business approval order."
      ],
      "concept": "mlflow-l4-q9",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/workflow/"
    },
    {
      "prompt": [
        "사용 중 라이브러리는 autolog 지원 대상이 아니다. 감사에 필요한 파라미터·지표·모델을 얻는 방법은?\n\nA smoke run produced no expected records.",
        "The training library is unsupported by autologging. How can required parameters, metrics, and model artifacts be captured?\n\nA smoke run produced no expected records."
      ],
      "choices": [
        [
          "명시적 로깅을 추가하고 기록·로드 경로를 실제 run으로 확인",
          "Add explicit logging and verify records/loading with an actual run"
        ],
        [
          "autolog 호출 존재만으로 완료",
          "Finish because an autolog call exists"
        ],
        [
          "모든 빈 지표를 1로 채움",
          "Fill missing metrics with 1"
        ],
        [
          "라이브러리 이름만 변경",
          "Only rename the library"
        ]
      ],
      "explanation": [
        "자동 기능의 지원 범위 밖에서는 필요한 기록을 명시하고 검증해야 합니다.",
        "Outside autologging support, explicitly capture and verify required records."
      ],
      "concept": "mlflow-l4-q10",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    }
  ]
} satisfies AuthoredLesson;
