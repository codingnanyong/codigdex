import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "재현성, 비용, 보안, 운영 제약을 함께 따져 실행 가능한 계보 계획과 검증 방법을 고른다.",
    "Weigh reproducibility, cost, security and operations together to choose an actionable lineage plan and its verification."
  ],
  "example": "| need          | constraint            |\n| audit 30 days | storage budget fixed  |\n| prod rollback | < 5 min               |\n| prod model    | fraud/7 @champion     |",
  "questions": [
    {
      "prompt": [
        "감사 기관은 운영 모델의 학습 데이터를 30일 안에 재현해 달라고 요구한다. 저장 예산은 고정이고, 데이터는 시간 여행 테이블에 있다. 가장 알맞은 계획은?",
        "Auditors require reproducing a production model's training data within 30 days. Storage budget is fixed, and data lives in a time-travel table. Best plan?"
      ],
      "choices": [
        [
          "실행마다 테이블 버전을 기록하고, 보존 기간을 감사 기간 이상으로 두며, 정기 복원 시험을 한다",
          "Record the table version per run, keep retention ≥ the audit window, and run periodic restore tests"
        ],
        [
          "모든 실행마다 전체 데이터를 복사해 둔다",
          "Copy the full dataset for every run"
        ],
        [
          "테이블 이름만 기록하고 필요할 때 다시 추출한다",
          "Record only table names and re-extract when needed"
        ],
        [
          "보존 기간을 0으로 줄여 저장 비용을 없앤다",
          "Set retention to zero to eliminate storage cost"
        ]
      ],
      "explanation": [
        "버전 기록과 충분한 보존이 예산 안에서 재현성을 준다. 전체 복사는 예산을 넘고, 이름만 남기면 재현할 수 없다. 복원 시험이 실제로 되살릴 수 있는지 검증한다.",
        "Version records plus sufficient retention give reproducibility within budget. Full copies break the budget, and names alone cannot reproduce. Restore tests verify it works."
      ],
      "concept": "retention-vs-audit-plan",
      "reference": "https://docs.delta.io/latest/delta-utility.html"
    },
    {
      "prompt": [
        "운영은 @champion 별칭으로 모델을 불러온다. 5분 안에 롤백해야 하고 누가 왜 바꿨는지 남아야 한다. 가장 알맞은 절차는?",
        "Production loads via @champion. Rollback must take under 5 minutes, and who/why must be retained. Best procedure?"
      ],
      "choices": [
        [
          "별칭을 이전 버전으로 옮기고, 변경 사유를 기록하며, 서빙 중인 버전 번호를 확인한다",
          "Move the alias to the prior version, log the reason, and confirm the served version number"
        ],
        [
          "새 버전을 지우고 이전 모델을 재학습한다",
          "Delete the new version and retrain the old model"
        ],
        [
          "서비스 코드에 버전 번호를 하드코딩해 재배포한다",
          "Hardcode a version number in service code and redeploy"
        ],
        [
          "별칭 없이 latest를 쓰도록 바꾼다",
          "Switch to 'latest' instead of an alias"
        ]
      ],
      "explanation": [
        "별칭 이동은 빠르고 되돌릴 수 있으며 버전 이력을 보존한다. 재학습과 재배포는 시간 제약을 넘기 쉽고, latest는 다시 새 버전을 고르게 된다. 서빙 버전 확인이 검증이다.",
        "Moving the alias is fast, reversible and keeps history. Retraining or redeploying risks the time limit, and 'latest' reselects the new version. Checking the served version verifies it."
      ],
      "concept": "alias-rollback-plan",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "스케줄러와 Spark 작업이 각자 다른 형식으로 계보를 남겨 팀 간 그래프가 끊긴다. 도구를 바꾸지 않고 연결하려면?",
        "An orchestrator and Spark jobs emit lineage in different formats, breaking the cross-team graph. How do you connect them without replacing tools?"
      ],
      "choices": [
        [
          "둘 다 OpenLineage 이벤트를 보내고 데이터셋 이름 규칙을 통일한 뒤, 종단 간 그래프 시험을 둔다",
          "Emit OpenLineage from both, align dataset naming, and add an end-to-end graph test"
        ],
        [
          "팀마다 별도 그래프를 유지한다",
          "Keep separate graphs per team"
        ],
        [
          "계보 대신 위키에 수동으로 기록한다",
          "Document lineage manually in a wiki instead"
        ],
        [
          "runId를 작업 이름으로 바꿔 맞춘다",
          "Replace runIds with job names to align them"
        ]
      ],
      "explanation": [
        "공통 표준과 같은 데이터셋 이름이 있어야 노드가 이어진다. 수동 기록은 쉽게 낡는다. runId를 작업 이름으로 바꾸면 실행들이 섞인다. 종단 간 시험이 연결을 검증한다.",
        "A shared standard and identical dataset names join the nodes. Manual docs go stale, and job names as runIds merge distinct runs. An end-to-end test verifies the links."
      ],
      "concept": "cross-tool-lineage-standard",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "결정적 GPU 모드는 학습을 약 20% 느리게 한다. 탐색 실험은 많고, 출시 후보는 감사 재현이 필요하다. 가장 알맞은 정책은?",
        "Deterministic GPU mode slows training by about 20%. Exploration runs are many, and release candidates need audit reproducibility. Best policy?"
      ],
      "choices": [
        [
          "출시 후보 학습에만 결정적 모드를 쓰고, 탐색은 허용 오차 비교로 관리한다",
          "Use deterministic mode only for release candidates; manage exploration with tolerance checks"
        ],
        [
          "모든 실행에 결정적 모드를 강제한다",
          "Force deterministic mode on every run"
        ],
        [
          "어디에도 쓰지 않고 시드만 기록한다",
          "Use it nowhere and only log seeds"
        ],
        [
          "출시 후보도 탐색 결과를 그대로 승인한다",
          "Approve release candidates from exploration runs as is"
        ]
      ],
      "explanation": [
        "재현 요구가 큰 곳에만 비용을 쓰는 것이 두 제약을 모두 만족한다. 모두 강제하면 비용이 크고, 시드만으로는 GPU 결과가 같다고 보장되지 않는다.",
        "Spending the cost only where reproducibility is required satisfies both constraints. Forcing it everywhere is costly, and seeds alone do not guarantee identical GPU results."
      ],
      "concept": "determinism-cost-tradeoff",
      "reference": "https://pytorch.org/docs/stable/notes/randomness.html"
    },
    {
      "prompt": [
        "상류 테이블에 5월 3~5일 잘못된 데이터가 들어왔다. 그 사이 여러 모델이 학습·등록됐다. 무엇을 어떻게 재학습할지 결정하는 계획은?",
        "Bad upstream data landed May 3–5, and several models were trained and registered meanwhile. Which plan decides what to retrain?"
      ],
      "choices": [
        [
          "해당 기간 버전을 읽은 실행을 하류로 추적해 모델 버전을 뽑고, 그 모델만 재학습·재평가한다",
          "Trace runs that read those versions downstream, list model versions, and retrain/re-evaluate only those"
        ],
        [
          "모든 모델을 즉시 재학습한다",
          "Retrain every model immediately"
        ],
        [
          "5월 3~5일에 등록된 모델만 재학습한다",
          "Retrain only models registered May 3–5"
        ],
        [
          "오류 데이터만 고치고 모델은 둔다",
          "Fix the data and leave the models"
        ]
      ],
      "explanation": [
        "등록 날짜는 어떤 데이터 버전을 읽었는지 알려주지 않는다. 계보로 실제로 그 버전을 읽은 실행을 찾아야 범위가 정확해진다. 재평가로 수정 효과를 검증한다.",
        "Registration dates do not show which data versions were read. Lineage finds the runs that actually read them, giving an exact scope. Re-evaluation verifies the fix."
      ],
      "concept": "lineage-driven-retraining",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "보안팀은 학습 환경의 공급망을 고정하길 원하지만, 보안 패치는 빠르게 반영해야 한다. 가장 알맞은 계획은?",
        "Security wants a pinned training supply chain, yet patches must land quickly. Best plan?"
      ],
      "choices": [
        [
          "이미지 다이제스트와 해시 고정 의존성을 기록하고, 정기적인 갱신 PR로 의도적으로 올린다",
          "Pin image digests and hashed dependencies, then bump them deliberately via scheduled update PRs"
        ],
        [
          "항상 latest 태그와 버전 범위로 자동 최신화한다",
          "Always auto-update with latest tags and version ranges"
        ],
        [
          "한 번 고정하면 절대 갱신하지 않는다",
          "Pin once and never update"
        ],
        [
          "패치가 나올 때 운영 서버에서 직접 설치한다",
          "Install patches directly on production servers"
        ]
      ],
      "explanation": [
        "고정과 의도적 갱신을 함께 써야 재현성과 패치 속도를 모두 지킨다. 자동 최신화는 기록과 실제가 어긋나고, 영구 고정은 패치를 막으며, 직접 설치는 기록을 남기지 않는다.",
        "Pinning plus deliberate bumps keeps both reproducibility and patch speed. Auto-updating drifts from records, never updating blocks patches, and manual installs leave no record."
      ],
      "concept": "pin-and-bump-supply-chain",
      "reference": "https://pip.pypa.io/en/stable/topics/secure-installs/"
    },
    {
      "prompt": [
        "출시 규칙: 모델은 평가 근거가 정확한 버전과 데이터에 연결될 때만 champion이 될 수 있다. 사람이 빠뜨리지 않게 하려면?",
        "Release rule: a model may become champion only if evaluation evidence links to its exact version and data. How do you prevent humans from skipping it?"
      ],
      "choices": [
        [
          "평가 실행·데이터 다이제스트를 버전에 연결하고, 별칭 변경 전에 이를 검사하는 자동 게이트를 둔다",
          "Link eval run and data digest to the version, and add an automated gate that checks before alias changes"
        ],
        [
          "승인 회의록을 공유 폴더에 올린다",
          "Upload approval minutes to a shared folder"
        ],
        [
          "모델 이름에 평가 점수를 넣는다",
          "Embed the evaluation score in the model name"
        ],
        [
          "가장 높은 지표의 버전을 자동으로 champion으로 만든다",
          "Auto-promote the highest-metric version to champion"
        ]
      ],
      "explanation": [
        "근거를 버전에 묶고 자동 게이트로 검사해야 누락이 실패로 드러난다. 회의록과 이름은 정확한 버전과 연결되지 않으며, 지표만으로 승격하면 근거 확인을 건너뛴다.",
        "Binding evidence to the version and gating on it turns omissions into failures. Minutes and names are not tied to the exact version, and metric-only promotion skips the evidence check."
      ],
      "concept": "release-evidence-gate",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "저장소를 S3에서 다른 객체 저장소로 옮기면 물리 경로가 바뀐다. 계보 그래프가 이전 기록과 이어져야 한다. 가장 알맞은 계획은?",
        "Moving storage from S3 to another object store changes physical paths. The lineage graph must stay connected to past records. Best plan?"
      ],
      "choices": [
        [
          "이전·새 경로의 대응표를 계보에 남기고, 이전 후 대표 모델의 상류 그래프가 이어지는지 시험한다",
          "Record an old↔new path mapping in lineage, then test that a key model's upstream graph stays connected"
        ],
        [
          "새 경로로만 기록하고 과거 기록은 지운다",
          "Record only new paths and delete history"
        ],
        [
          "경로를 기록하지 않아 문제를 피한다",
          "Stop recording paths to avoid the issue"
        ],
        [
          "모든 과거 모델을 새 경로로 재학습한다",
          "Retrain all past models on the new paths"
        ]
      ],
      "explanation": [
        "데이터셋 식별자가 바뀌면 노드가 끊어지므로, 대응 관계를 남겨야 같은 데이터임을 이을 수 있다. 기록 삭제나 경로 미기록은 계보를 잃고, 전체 재학습은 비용이 과하다.",
        "Changing identifiers splits nodes, so a recorded mapping keeps them linked. Deleting history or dropping paths loses lineage, and retraining everything is excessive."
      ],
      "concept": "storage-migration-identity",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "저장 비용 때문에 VACUUM 보존 기간을 줄여야 한다. 그러나 운영 중인 등록 모델의 학습 버전은 재현 가능해야 한다. 가장 알맞은 계획은?",
        "Storage cost forces shorter VACUUM retention, yet training versions of registered production models must stay reproducible. Best plan?"
      ],
      "choices": [
        [
          "운영 모델이 참조하는 버전을 별도 복제본으로 보존한 뒤 보존 기간을 줄이고, 각 버전 복원을 시험한다",
          "Preserve versions referenced by production models as separate copies, then shorten retention and test each restore"
        ],
        [
          "보존 기간을 줄이고 문제가 생기면 대처한다",
          "Shorten retention and deal with failures later"
        ],
        [
          "VACUUM을 영구 중단한다",
          "Stop running VACUUM forever"
        ],
        [
          "모델 이름만 남기고 데이터 기록은 지운다",
          "Keep model names and delete data records"
        ]
      ],
      "explanation": [
        "필요한 버전만 따로 보존하면 비용과 재현성을 함께 맞출 수 있다. 사후 대처는 이미 지워진 파일을 되살리지 못하고, VACUUM 중단은 비용 제약을 어긴다.",
        "Preserving only the needed versions balances cost and reproducibility. After-the-fact fixes cannot recover deleted files, and never vacuuming violates the cost constraint."
      ],
      "concept": "selective-retention",
      "reference": "https://docs.delta.io/latest/delta-utility.html"
    },
    {
      "prompt": [
        "데이터 과학자가 커밋하지 않은 노트북으로 만든 모델의 성능이 좋아 바로 출시하자고 한다. 계보 기준을 지키는 계획은?",
        "A data scientist built a strong model in an uncommitted notebook and wants to ship it now. Which plan keeps lineage standards?"
      ],
      "choices": [
        [
          "코드를 커밋해 파이프라인에서 기록된 입력으로 재학습하고, 노트북 결과와 허용 오차 안인지 비교한 뒤 등록한다",
          "Commit the code, retrain via the pipeline with recorded inputs, compare to the notebook within tolerance, then register"
        ],
        [
          "노트북 파일을 결과물로 첨부해 그대로 출시한다",
          "Attach the notebook as an artifact and ship as is"
        ],
        [
          "성능이 좋으니 계보 기준을 예외로 한다",
          "Waive lineage rules because the score is good"
        ],
        [
          "노트북 화면 캡처를 승인 근거로 남긴다",
          "Store notebook screenshots as approval evidence"
        ]
      ],
      "explanation": [
        "커밋된 코드와 기록된 입력으로 다시 만들어야 출처가 성립한다. 허용 오차 비교로 같은 모델 품질인지 검증한다. 노트북 첨부나 캡처는 실행 상태와 데이터 버전을 고정하지 못한다.",
        "Rebuilding from committed code and recorded inputs establishes provenance, and a tolerance comparison verifies equal quality. Notebooks or screenshots do not pin execution state or data versions."
      ],
      "concept": "notebook-to-pipeline-provenance",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    }
  ]
} satisfies AuthoredLesson;
