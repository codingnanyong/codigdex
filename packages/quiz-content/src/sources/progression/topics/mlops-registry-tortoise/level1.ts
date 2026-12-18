import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "모델 레지스트리에서 버전·별칭·태그·서명·승격 관문이 각각 무슨 역할인지 구분한다.",
    "Distinguish what versions, aliases, tags, signatures and promotion gates each do in a model registry."
  ],
  "example": "registered model: fraud\nv1  run=a12  aliases: -\nv2  run=c34  aliases: champion\nv3  run=e56  aliases: challenger  tags: validation_status=pending",
  "questions": [
    {
      "prompt": [
        "예시 표에서 'fraud v2'는 무엇을 뜻하나요?",
        "In the example table, what does 'fraud v2' represent?"
      ],
      "choices": [
        [
          "이름 fraud 아래 특정 결과물 하나를 고정해 등록한 번호 붙은 버전",
          "A numbered version that pins one specific artifact under the name fraud"
        ],
        [
          "다른 버전으로 옮겨 지정할 수 있는 이름 붙은 참조",
          "A named reference that can be reassigned to another version"
        ],
        [
          "fraud를 학습한 실행의 지표 로그",
          "The metric log of the run that trained fraud"
        ],
        [
          "fraud 모델을 호출하는 서비스 엔드포인트",
          "The serving endpoint that calls the fraud model"
        ]
      ],
      "explanation": [
        "버전은 등록된 특정 결과물을 가리키는 번호입니다. 옮길 수 있는 참조는 champion 같은 별칭이고, 실행 로그와 엔드포인트는 레지스트리 버전이 아닙니다.",
        "A version is a number for one registered artifact. The movable reference is an alias such as champion. Run logs and endpoints are not registry versions."
      ],
      "concept": "registry-model-version",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/",
      "includeExample": true
    },
    {
      "prompt": [
        "표의 champion 별칭은 어떤 성질을 가지나요?",
        "What property does the champion alias in the table have?"
      ],
      "choices": [
        [
          "한 시점에 등록 모델의 버전 하나만 가리키며 다른 버전으로 다시 지정할 수 있다",
          "At any moment it points to exactly one version of the registered model and can be reassigned"
        ],
        [
          "별칭을 붙이면 결과물이 복사되어 새 버전이 생긴다",
          "Assigning it copies the artifact into a new version"
        ],
        [
          "같은 등록 모델의 여러 버전에 동시에 붙일 수 있다",
          "It can be attached to several versions of the same registered model at once"
        ],
        [
          "붙은 버전을 삭제하지 못하게 잠그는 권한이다",
          "It is a permission that locks the version against deletion"
        ]
      ],
      "explanation": [
        "별칭은 한 버전만 가리키는 이동 가능한 참조입니다. 여러 버전에 붙이는 분류 정보는 태그의 역할이고, 별칭은 결과물을 복사하지 않습니다.",
        "An alias is a movable reference to one version. Labels shared by many versions are tags, and assigning an alias copies no artifact."
      ],
      "concept": "registry-alias",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/",
      "includeExample": true
    },
    {
      "prompt": [
        "v2 결과물의 버그를 고친 새 파일이 생겼습니다. 레지스트리에서 올바른 처리는?",
        "A fixed artifact now corrects a bug found in v2. What is the correct registry handling?"
      ],
      "choices": [
        [
          "고친 파일을 새 버전(v4)으로 등록하고 v2는 기록으로 남긴다",
          "Register the fixed file as a new version (v4) and keep v2 as a record"
        ],
        [
          "v2의 결과물 파일을 그 자리에서 덮어쓴다",
          "Overwrite v2's artifact file in place"
        ],
        [
          "v2를 지운 뒤 번호 2를 다시 사용한다",
          "Delete v2 and reuse version number 2"
        ],
        [
          "등록 모델 이름을 fraud-fixed로 바꾼다",
          "Rename the registered model to fraud-fixed"
        ]
      ],
      "explanation": [
        "버전은 불변 기록이어야 과거 예측과 승인을 추적할 수 있습니다. 덮어쓰거나 번호를 재사용하면 같은 번호가 서로 다른 모델을 뜻하게 됩니다.",
        "Versions must stay immutable so past predictions and approvals remain traceable. Overwriting or reusing a number makes one number mean two different models."
      ],
      "concept": "registry-version-immutability",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "v3에 '검증 통과 여부'를 기록하려 합니다. 알맞은 수단은?",
        "You want to record on v3 whether validation passed. Which mechanism fits?"
      ],
      "choices": [
        [
          "v3에 버전 태그 validation_status=passed를 붙인다",
          "Set the version tag validation_status=passed on v3"
        ],
        [
          "passed라는 별칭을 새로 만들어 v3에 붙인다",
          "Create an alias named passed and attach it to v3"
        ],
        [
          "등록 모델 전체 설명란을 매번 덮어쓴다",
          "Overwrite the registered model's overall description each time"
        ],
        [
          "검증 결과만 담은 새 버전을 등록한다",
          "Register a new version that contains only the validation result"
        ]
      ],
      "explanation": [
        "태그는 버전별 키-값 메타데이터라 여러 버전에 각각 기록할 수 있습니다. 별칭은 한 버전만 가리키므로 상태 표시에 맞지 않고, 모델 설명은 버전별 기록이 아닙니다.",
        "A tag is per-version key-value metadata, so each version keeps its own status. An alias points to only one version, and the model description is not per version."
      ],
      "concept": "registry-version-tags",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "표에서 v2가 원천 실행 ID(run=c34)를 갖는 주된 이유는?",
        "Why does v2 in the table keep its source run ID (run=c34)?"
      ],
      "choices": [
        [
          "버전을 만든 매개변수·데이터·지표·결과물로 거슬러 올라가기 위해",
          "To trace back to the parameters, data, metrics and artifacts that produced it"
        ],
        [
          "서비스 트래픽 비율을 정하기 위해",
          "To set the serving traffic split"
        ],
        [
          "다음 재학습 일정을 정하기 위해",
          "To schedule the next retraining"
        ],
        [
          "결과물을 암호화하기 위해",
          "To encrypt the artifact"
        ]
      ],
      "explanation": [
        "실행 ID는 계보(lineage) 연결고리입니다. 트래픽 분배, 일정, 암호화는 다른 시스템의 역할이라 실행 ID가 결정하지 않습니다.",
        "The run ID is the lineage link. Traffic splits, schedules and encryption belong to other systems and are not set by the run ID."
      ],
      "concept": "registry-source-run-lineage",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/",
      "includeExample": true
    },
    {
      "prompt": [
        "승격 관문(promotion gate)이 하는 일은?",
        "What does a promotion gate do?"
      ],
      "choices": [
        [
          "별칭을 옮기기 전에 후보가 미리 합의한 검사를 통과했는지 판정한다",
          "It decides whether a candidate passed pre-agreed checks before the alias moves"
        ],
        [
          "학습이 끝나면 별칭을 최신 버전으로 자동으로 옮긴다",
          "It automatically moves the alias to the newest version when training ends"
        ],
        [
          "등록된 버전 중 가장 큰 모델을 고른다",
          "It picks the largest model among registered versions"
        ],
        [
          "실패한 버전을 즉시 삭제한다",
          "It deletes failed versions immediately"
        ]
      ],
      "explanation": [
        "관문은 승격 조건의 판정입니다. 학습 완료나 최신성만으로 옮기면 검증이 빠지고, 실패 버전 삭제는 관문의 목적이 아니며 증거까지 지울 수 있습니다.",
        "A gate judges promotion criteria. Promoting on completion or recency skips validation. Deleting failures is not the gate's job and can also destroy evidence."
      ],
      "concept": "promotion-gate",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
    },
    {
      "prompt": [
        "모델 서명(signature)이 담는 정보는?",
        "What information does a model signature hold?"
      ],
      "choices": [
        [
          "입력·출력의 열 이름과 자료형 같은 스키마",
          "The input and output schema, such as column names and types"
        ],
        [
          "승인자 이름과 승인 시각",
          "The approver's name and approval time"
        ],
        [
          "학습에 사용한 GPU 종류",
          "The GPU type used for training"
        ],
        [
          "학습률 같은 하이퍼파라미터",
          "Hyperparameters such as the learning rate"
        ]
      ],
      "explanation": [
        "서명은 모델이 받아들이고 내보내는 자료 형태의 계약입니다. 승인 정보는 기록·태그에, 하이퍼파라미터는 실행 기록에 들어갑니다.",
        "A signature is the contract for the data shape a model accepts and returns. Approval details live in records or tags, and hyperparameters live in run tracking."
      ],
      "concept": "model-signature",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "이 팀은 champion=운영, challenger=비교 후보로 씁니다. 표의 상태를 올바르게 해석한 것은?",
        "This team uses champion for production and challenger for the comparison candidate. Which reading of the table is correct?"
      ],
      "choices": [
        [
          "v3는 v2와 비교 평가될 후보이고, 운영 참조는 여전히 v2다",
          "v3 is a candidate to compare against v2, and production still references v2"
        ],
        [
          "v3가 운영 트래픽을 받고 v2는 대기 중이다",
          "v3 receives production traffic and v2 is on standby"
        ],
        [
          "v3는 이미 승인되어 다음 배포에 자동 반영된다",
          "v3 is already approved and ships automatically in the next deploy"
        ],
        [
          "v3는 champion의 백업이라 롤백 대상이다",
          "v3 is champion's backup and therefore the rollback target"
        ]
      ],
      "explanation": [
        "별칭의 의미는 팀 규칙에서 나옵니다. 이 규칙에서 challenger는 아직 운영도 승인도 아니고, validation_status=pending 태그도 미승인 상태를 보여 줍니다.",
        "Alias meaning comes from the team convention. Under it, challenger is neither serving nor approved, and the pending validation tag confirms it is unapproved."
      ],
      "concept": "champion-challenger-aliases",
      "includeExample": true,
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "실험 추적(tracking)과 모델 레지스트리의 역할 구분으로 맞는 것은?",
        "Which statement correctly separates experiment tracking from the model registry?"
      ],
      "choices": [
        [
          "추적은 실행별 매개변수·지표·결과물을 기록하고, 레지스트리는 배포할 모델의 이름·버전·별칭을 관리한다",
          "Tracking logs per-run parameters, metrics and artifacts; the registry manages deployable model names, versions and aliases"
        ],
        [
          "추적이 운영 버전을 정하고, 레지스트리는 지표를 기록한다",
          "Tracking chooses the production version and the registry logs metrics"
        ],
        [
          "둘은 같은 기능을 부르는 다른 이름이다",
          "They are two names for the same function"
        ],
        [
          "레지스트리는 학습 코드를 실행하는 스케줄러다",
          "The registry is a scheduler that runs training code"
        ]
      ],
      "explanation": [
        "추적은 실험의 기록이고, 레지스트리는 그중 배포 후보를 이름 붙여 버전과 수명 주기로 관리합니다. 레지스트리는 학습을 실행하지 않습니다.",
        "Tracking records experiments. The registry names deployable candidates and manages their versions and lifecycle. It does not run training."
      ],
      "concept": "tracking-vs-registry",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "감사에서 '누가, 언제, 무엇을 근거로, 어떤 버전을 승인했나'에 답하려면 기록해야 할 조합은?",
        "An audit asks who approved which version, when and on what evidence. Which set of records answers it?"
      ],
      "choices": [
        [
          "승인자, 승인 시각, 대상 버전, 평가 보고서 링크",
          "Approver, approval time, target version and a link to the evaluation report"
        ],
        [
          "최종 정확도 숫자 하나",
          "One final accuracy number"
        ],
        [
          "결과물 파일 이름",
          "The artifact file name"
        ],
        [
          "학습 서버 이름과 GPU 사용률",
          "The training server name and GPU utilization"
        ]
      ],
      "explanation": [
        "질문의 네 요소(누가·언제·무엇·근거)에 각각 대응하는 기록이 필요합니다. 점수 하나나 파일 이름으로는 승인 주체와 시점을 알 수 없습니다.",
        "Each of the four audit questions needs its own record. A score or a file name cannot show who approved or when."
      ],
      "concept": "approval-audit-record",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    }
  ]
} satisfies AuthoredLesson;
