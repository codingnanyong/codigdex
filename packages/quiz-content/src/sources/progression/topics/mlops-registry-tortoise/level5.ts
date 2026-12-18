import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "여러 제약을 함께 고려해 실행 가능한 등록·승격 계획과 검증 방법을 고른다.",
    "Combine several constraints to choose an actionable registration and promotion plan, and how to verify it."
  ],
  "example": "release: fraud-2026-12-18\nmodel: models:/fraud/14  (sha256 a1f…)\npreprocess: features@v3\ngates: auc>0.90, subgroup_recall>=0.80, p95<=100ms\napprover: risk-lead (≠ trainer)\nrollback: models:/fraud/12 + features@v3",
  "questions": [
    {
      "prompt": [
        "대출 심사 모델에는 독립 승인, 하위집단 재현율 관문, 5분 내 롤백, 감사 추적이 모두 필요합니다. 가장 알맞은 계획은?",
        "A lending model needs independent approval, a subgroup recall gate, rollback within 5 minutes and an audit trail. Which plan fits best?"
      ],
      "choices": [
        [
          "새 버전 등록 → 고정 holdout에서 관문 실행 → 학습자가 아닌 승인자 기록 → champion 이동, 직전 champion을 롤백 대상으로 표시; 서비스 로그의 해석된 버전 번호로 확인",
          "Register a new version, run gates on a fixed holdout, record a non-trainer approver, move champion and mark the previous champion as rollback target; confirm via resolved version numbers in serving logs"
        ],
        [
          "학습이 끝나면 바로 champion을 옮기고, 문제가 생기면 재학습한다",
          "Move champion as soon as training ends and retrain if problems appear"
        ],
        [
          "관문 통과 후 이전 버전을 정리해 저장 비용을 줄인다",
          "After the gates pass, clean up old versions to save storage"
        ],
        [
          "속도를 위해 학습자가 직접 승인하고 이메일로 기록한다",
          "Let the trainer self-approve for speed and record it by email"
        ]
      ],
      "explanation": [
        "첫 계획만 네 제약을 모두 만족합니다. 재학습은 5분 내 롤백이 아니고, 이전 버전 정리는 롤백 대상을 없애며, 자기 승인은 독립성을 어깁니다.",
        "Only the first plan meets all four constraints. Retraining is not a 5-minute rollback, cleanup removes the rollback target and self-approval breaks independence."
      ],
      "concept": "regulated-promotion-plan",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "라벨은 30일 뒤에 도착하고, p95 지연 SLA가 엄격하며, 팀은 매주 개선을 출시해야 합니다. 승격 기준 설계로 알맞은 것은?",
        "Labels arrive after 30 days, the p95 latency SLA is strict and the team must ship weekly. Which promotion-criteria design fits?"
      ],
      "choices": [
        [
          "오프라인 holdout 관문과 섀도 트래픽의 지연·오류 검사로 승격하고, 30일 뒤 라벨로 확인 평가를 예약하며 직전 버전을 롤백 대상으로 유지한다",
          "Promote on an offline holdout gate plus shadow-traffic latency and error checks, schedule a label-based confirmation at 30 days and keep the previous version as rollback target"
        ],
        [
          "라벨이 올 때까지 30일 동안 모든 승격을 멈춘다",
          "Freeze all promotions for 30 days until labels arrive"
        ],
        [
          "라벨이 없으니 지연만 보고 승격한다",
          "Promote on latency alone because labels are missing"
        ],
        [
          "예측 분포가 비슷하면 정확도도 같다고 보고 승격한다",
          "Assume equal accuracy when prediction distributions look similar, and promote"
        ]
      ],
      "explanation": [
        "30일 동결은 주간 출시 제약을 어기고, 지연만 보면 품질 검증이 빠집니다. 분포가 비슷하다고 정확도가 같다는 보장도 없습니다. 첫 안은 지금 확인할 수 있는 것을 확인하고, 나머지는 나중에 확인하도록 예약합니다.",
        "A 30-day freeze breaks weekly shipping, latency alone skips quality and similar distributions don't prove equal accuracy. The first plan checks what can be checked now and schedules the rest."
      ],
      "concept": "delayed-label-promotion",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
    },
    {
      "prompt": [
        "분류 모델 A v4는 인코더 E v3를 요구하고, 운영은 A v3+E v2입니다. 출시와 롤백 계획으로 알맞은 것은?",
        "Classifier A v4 requires encoder E v3; production runs A v3 + E v2. Which release and rollback plan fits?"
      ],
      "choices": [
        [
          "A v4+E v3를 호환 쌍으로 하나의 릴리스 기록에 묶어 계약 테스트 후 함께 승격하고, 롤백도 A v3+E v2 쌍으로 정의한다",
          "Bundle A v4 + E v3 as one release record, contract-test and promote them together, and define rollback as the A v3 + E v2 pair"
        ],
        [
          "A만 먼저 올리고 오류가 나면 E를 올린다",
          "Promote A first and upgrade E if errors appear"
        ],
        [
          "E v3를 먼저 운영에 올려 A v3가 적응하게 한다",
          "Ship E v3 first and let A v3 adapt"
        ],
        [
          "둘을 하나의 파일로 합쳐 기존 버전을 덮어쓴다",
          "Merge both into one file and overwrite the existing version"
        ]
      ],
      "explanation": [
        "둘 중 하나만 먼저 바꾸면 그사이에 반드시 호환되지 않는 조합이 생깁니다. 덮어쓰기는 불변 기록을 깨뜨립니다. 함께 승격하고 함께 되돌리면 호환되지 않는 순간이 생기지 않습니다.",
        "Changing either one first always creates an incompatible pairing in between, and overwriting breaks immutable records. Promoting and rolling back together avoids any incompatible moment."
      ],
      "concept": "compatible-bundle-release",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "놓친 사기(FN)의 비용이 오탐(FP)의 10배입니다. 평가 결과를 보기 전에 승격 기준을 정하려 합니다. 가장 알맞은 것은?",
        "A missed fraud (FN) costs 10x a false alarm (FP). You must set promotion criteria before seeing results. Which is best?"
      ],
      "choices": [
        [
          "운영 임계값에서의 재현율 하한과, 같은 holdout에서 champion 대비 비용가중 손실이 나빠지지 않을 것을 미리 문서화하고, 기준 문서 버전을 승인 기록에 남긴다",
          "Pre-document a recall floor at the operating threshold and no regression in cost-weighted loss vs champion on the same holdout, and record the criteria version with the approval"
        ],
        [
          "결과를 본 뒤 가장 좋아 보이는 지표를 고른다",
          "Pick whichever metric looks best after seeing results"
        ],
        [
          "정확도(accuracy)만을 기준으로 한다",
          "Use accuracy as the only criterion"
        ],
        [
          "오탐을 줄이는 정밀도만 최대화한다",
          "Maximize precision alone to cut false alarms"
        ]
      ],
      "explanation": [
        "비용이 비대칭이면 정확도나 정밀도만으로는 비싼 FN을 놓칩니다. 결과를 보고 지표를 고르면 기준이 결과에 맞춰 바뀝니다. 첫 안은 비용 구조를 반영하고, 기준을 미리 고정합니다.",
        "With asymmetric costs, accuracy or precision alone misses expensive FNs, and choosing after the fact bends criteria to results. The first option encodes the cost structure and fixes it in advance."
      ],
      "concept": "cost-aware-criteria",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
    },
    {
      "prompt": [
        "매일 밤 재학습하지만 밤에는 사람이 없고, 정책상 운영 승격에는 사람의 승인이 필요합니다. 알맞은 자동화는?",
        "Retraining runs nightly, nobody is available at night and policy requires human approval for production. Which automation fits?"
      ],
      "choices": [
        [
          "관문을 통과한 후보를 등록하고 challenger 별칭만 자동 지정하며 결과를 태그로 남긴다; 아침에 사람이 근거를 검토해 champion을 옮긴다",
          "Register gate-passing candidates, auto-assign only challenger and tag gate results; a person reviews the evidence and moves champion in the morning"
        ],
        [
          "관문을 통과하면 밤에 champion까지 자동으로 옮긴다",
          "Auto-move champion at night once gates pass"
        ],
        [
          "사람이 없으니 관문을 생략하고 등록만 한다",
          "Skip gates and only register, since nobody is around"
        ],
        [
          "매일 새 등록 모델 이름을 만들고 서비스 설정을 고친다",
          "Create a new registered model name daily and edit the serving config"
        ]
      ],
      "explanation": [
        "자동 champion 이동은 사람의 승인 정책을 어깁니다. 관문을 생략하면 아침에 검토할 근거가 없고, 매일 이름을 바꾸면 버전 이력이 끊깁니다.",
        "Auto-moving champion violates the human-approval policy, skipping gates leaves nothing to review and daily new names break version history."
      ],
      "concept": "automated-candidate-human-promotion",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "두 지역이 각자 @champion을 해석합니다. 별칭이 바뀌는 사이에 한 지역만 재시작해 서로 다른 버전을 썼습니다. 지역 간 일관성이 최우선입니다. 계획은?",
        "Two regions each resolve @champion. One restarted mid-change and served a different version. Cross-region consistency is top priority. Plan?"
      ],
      "choices": [
        [
          "릴리스마다 버전 번호와 해시를 고정한 매니페스트를 두 지역에 배포하고, 각 지역이 보고하는 로드 버전이 같은지 확인한다",
          "Deploy a release manifest pinning version number and hash to both regions, and verify both report the same loaded version"
        ],
        [
          "재시작할 때마다 각 지역이 @champion을 다시 해석하게 둔다",
          "Keep letting each region re-resolve @champion on every restart"
        ],
        [
          "지역마다 별칭을 따로 만들어 각자 옮긴다",
          "Create a separate alias per region and move them independently"
        ],
        [
          "가장 높은 번호의 버전을 쓰게 한다",
          "Make both use the highest-numbered version"
        ]
      ],
      "explanation": [
        "해석 시점이 다르면 같은 별칭도 다른 버전이 됩니다. 지역별 별칭은 어긋날 지점을 늘리고, 최고 번호는 미승인 버전일 수 있습니다. 고정 매니페스트와 보고 버전 대조가 일관성을 보장합니다.",
        "Resolving at different times gives different versions. Per-region aliases add drift points, and the highest number may be unapproved. A pinned manifest plus reported-version checks guarantees consistency."
      ],
      "concept": "multi-region-release-manifest",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "버전이 400개라 저장 비용이 큽니다. 감사상 승인 버전의 결과물과 평가 근거는 2년간 보존해야 하고, 롤백 대상도 남아 있어야 합니다. 정리 계획은?",
        "400 versions drive storage cost. Audit requires approved versions' artifacts and evidence for 2 years, and rollback targets must remain. Cleanup plan?"
      ],
      "choices": [
        [
          "별칭·롤백 대상이 아닌 반려/미승인 버전 중 보존 기한이 지난 결과물만 정리하고, 실행 전에 참조 목록과 대조해 확인한다",
          "Remove only expired artifacts of rejected or unapproved versions that are neither aliased nor rollback targets, after checking against the reference list"
        ],
        [
          "가장 오래된 버전 200개를 일괄 삭제한다",
          "Bulk-delete the 200 oldest versions"
        ],
        [
          "승인 버전도 지표만 남기고 결과물은 지운다",
          "Keep only metrics for approved versions and delete their artifacts"
        ],
        [
          "champion만 남기고 나머지를 모두 지운다",
          "Keep only champion and delete everything else"
        ]
      ],
      "explanation": [
        "나이만 기준으로 지우면 오래된 승인 버전과 롤백 대상이 사라집니다. 승인 결과물 삭제는 감사 요건을 어기고, champion만 남기면 롤백할 곳이 없습니다.",
        "Age-based deletion can remove old approved versions and rollback targets. Deleting approved artifacts breaks the audit rule, and keeping only champion leaves nothing to roll back to."
      ],
      "concept": "registry-retention-plan",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "후보는 전체 AUC가 0.02 올랐지만, 필수 기준인 하위집단 재현율(≥0.80)이 0.74입니다. 사업부는 이번 주 출시를 원합니다. 알맞은 결정은?",
        "The candidate gains +0.02 overall AUC, but a mandatory subgroup recall floor (>=0.80) comes in at 0.74. The business wants a launch this week. Right decision?"
      ],
      "choices": [
        [
          "champion을 유지하고 반려 사유와 근거를 기록한 뒤, 하위집단을 개선한 후보를 같은 관문으로 다시 평가한다",
          "Keep champion, record the rejection reason and evidence, and re-evaluate an improved candidate through the same gates"
        ],
        [
          "전체 AUC가 올랐으니 승격하고 하위집단은 다음 분기에 다룬다",
          "Promote on the AUC gain and handle the subgroup next quarter"
        ],
        [
          "이번만 하위집단 기준을 0.70으로 낮춘다",
          "Lower the subgroup floor to 0.70 just this once"
        ],
        [
          "해당 하위집단 요청을 서비스에서 제외하고 승격한다",
          "Exclude that subgroup's requests from service and promote"
        ]
      ],
      "explanation": [
        "필수 기준은 일정 압박을 이유로 건너뛰거나 낮출 수 없습니다. 하위집단을 서비스에서 빼면 그 사용자에게 피해를 넘길 뿐입니다. 반려를 기록하면 다음 시도의 출발점이 생깁니다.",
        "A mandatory floor cannot be skipped or lowered for schedule pressure, and excluding the subgroup just shifts harm onto those users. Recording the rejection gives the next attempt a starting point."
      ],
      "concept": "mandatory-gate-under-pressure",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
    },
    {
      "prompt": [
        "폴더에 fraud_final_v2_really.pkl 같은 파일 30개가 있고, 이전하는 동안 서비스는 바뀌지 않아야 합니다. 레지스트리 이전 계획은?",
        "A folder holds 30 files like fraud_final_v2_really.pkl, and serving must stay unchanged during migration. Registry migration plan?"
      ],
      "choices": [
        [
          "운영 파일과 해시가 같은 것을 등록해 champion으로 지정하고, 출처 불명 파일은 unverified 태그로 등록해 재평가 전 승격을 금지한다; 별칭으로 로드한 해시가 운영 파일과 같은지 확인한다",
          "Register the file whose hash matches production as champion, register unknown-provenance files tagged unverified and ineligible until re-evaluated; confirm the alias-loaded hash matches production"
        ],
        [
          "파일 이름의 final·v2를 근거로 가장 최신으로 보이는 것을 champion으로 지정한다",
          "Make the file that looks newest by its final/v2 naming the champion"
        ],
        [
          "모든 파일을 버리고 다시 학습한 모델만 등록한다",
          "Discard all files and register only freshly retrained models"
        ],
        [
          "30개 파일을 하나의 버전으로 묶어 등록한다",
          "Register all 30 files as one version"
        ]
      ],
      "explanation": [
        "파일 이름은 실제 운영본을 증명하지 못합니다. 재학습은 '서비스 불변' 조건을 깨고, 하나로 묶으면 버전 구분이 사라집니다. 해시가 운영 파일과 같은지 확인해야 서비스가 실제로 바뀌지 않았다고 보장할 수 있습니다.",
        "Names prove nothing about what is in production. Retraining breaks the no-change constraint, and bundling erases version boundaries. A hash match guarantees serving truly stays the same."
      ],
      "concept": "registry-migration-plan",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "팀 A의 실험 버전과 팀 B의 운영 버전이 같은 등록 모델 이름 아래 섞여 있고, 누구나 champion을 옮길 수 있습니다. 개선 계획은?",
        "Team A's experiments and Team B's production versions share one registered model name, and anyone can move champion. Improvement plan?"
      ],
      "choices": [
        [
          "용도별로 등록 모델을 분리하고, champion 변경 권한을 운영 담당으로 제한한 뒤 감사 로그로 별칭을 바꾼 주체를 확인한다",
          "Split registered models by purpose, restrict champion changes to production owners and confirm alias-change actors in the audit log"
        ],
        [
          "버전 설명에 팀 이름을 적어 구분한다",
          "Write the team name in each version's description"
        ],
        [
          "champion 대신 가장 최신 버전을 쓴다",
          "Use the newest version instead of champion"
        ],
        [
          "팀 A의 실험 버전을 모두 삭제한다",
          "Delete all of Team A's experimental versions"
        ]
      ],
      "explanation": [
        "설명란의 메모는 잘못된 별칭 변경을 막지 못하고, 최신 버전을 쓰면 실험 버전이 운영에 들어갈 수 있습니다. 실험 기록을 지우는 것도 해결책이 아닙니다. 이름을 분리하고 권한을 제한하며 감사 로그로 확인하는 조합이 문제의 원인을 직접 다룹니다.",
        "Description notes don't prevent a wrong alias move, newest-version serving can ship experiments and deleting experiment history is not a fix. Separating names, limiting permissions and checking the audit log address the root cause."
      ],
      "concept": "registry-ownership-boundaries",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    }
  ]
} satisfies AuthoredLesson;
