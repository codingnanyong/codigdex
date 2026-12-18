import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "기록 달팽이의 계보 기록에서 데이터·작업·모델의 역할과 변하는 참조/고정된 참조를 구분한다.",
    "Distinguish the roles of data, jobs and models in lineage records, and mutable vs immutable references."
  ],
  "example": "run_id=7f3a | data=sales@v9 (sha256:91c…) | code=git:abc123 | image=py@sha256:4e1… | params{lr=0.01} | metrics{val_auc=0.91} → models:/fraud/3 (@champion)",
  "questions": [
    {
      "prompt": [
        "W3C PROV로 계보를 표현한다. 데이터셋을 읽어 모델 파일을 만든 '학습 작업'은 어떤 유형인가?",
        "In W3C PROV, a training job reads a dataset and produces a model file. Which PROV type is the training job?"
      ],
      "choices": [
        [
          "Activity(활동)",
          "Activity"
        ],
        [
          "Entity(개체)",
          "Entity"
        ],
        [
          "Agent(행위자)",
          "Agent"
        ],
        [
          "Bundle(묶음)",
          "Bundle"
        ]
      ],
      "explanation": [
        "데이터셋과 모델은 생성·사용되는 Entity이고, 시간 속에서 그것들을 사용·생성하는 학습은 Activity다. Agent는 책임 주체(사람·조직·소프트웨어)이며, Bundle은 출처 기록 자체를 묶는 Entity다.",
        "Datasets and models are Entities that are used or generated. The training that uses and generates them over time is an Activity. An Agent is the responsible party, and a Bundle is an Entity that groups provenance records."
      ],
      "concept": "prov-activity-vs-entity",
      "reference": "https://www.w3.org/TR/prov-primer/"
    },
    {
      "prompt": [
        "MLflow 레지스트리의 fraud 모델을 참조한다. 시간이 지나도 항상 같은 모델 결과물을 가리키는 참조는?",
        "You reference the MLflow registered model 'fraud'. Which reference always resolves to the same model artifacts over time?"
      ],
      "choices": [
        [
          "models:/fraud/3 (버전 번호)",
          "models:/fraud/3 (version number)"
        ],
        [
          "models:/fraud@champion (별칭)",
          "models:/fraud@champion (alias)"
        ],
        [
          "실행 이름 'nightly-train'",
          "The run name 'nightly-train'"
        ],
        [
          "실험 이름 'fraud-exp'",
          "The experiment name 'fraud-exp'"
        ]
      ],
      "explanation": [
        "등록된 모델 버전은 고정된 결과물을 가리킨다. 별칭은 다른 버전으로 옮길 수 있는 포인터이고, 실행·실험 이름은 고유 식별자가 아니어서 여러 실행에 재사용될 수 있다.",
        "A registered model version points to fixed artifacts. An alias is a pointer that can be reassigned to another version. Run and experiment names are not unique identifiers and can be reused across runs."
      ],
      "concept": "registry-version-vs-alias",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "학습 환경 이미지를 계보에 남긴다. 나중에 정확히 같은 이미지를 받을 수 있는 기록은?",
        "You record the training container image in lineage. Which record lets you pull exactly the same image later?"
      ],
      "choices": [
        [
          "python@sha256:<digest> 형식의 다이제스트",
          "A digest reference like python@sha256:<digest>"
        ],
        [
          "python:3.11 같은 태그",
          "A tag like python:3.11"
        ],
        [
          "python:latest 태그",
          "The python:latest tag"
        ],
        [
          "이미지를 받은 날짜",
          "The date the image was pulled"
        ]
      ],
      "explanation": [
        "태그는 새 빌드로 다시 지정될 수 있지만 다이제스트는 내용으로 정해지는 고정 식별자다. 받은 날짜는 그날 태그가 무엇을 가리켰는지 알려주지 않는다.",
        "Tags can be moved to a new build, while a digest is a content-derived, immutable identifier. The pull date does not tell you what the tag pointed to on that day."
      ],
      "concept": "image-digest-pinning",
      "reference": "https://docs.docker.com/reference/cli/docker/image/pull/"
    },
    {
      "prompt": [
        "대용량 학습 파일을 DVC로 추적한다. Git 커밋에 실제로 들어가는 것은?",
        "A large training file is tracked with DVC. What actually goes into the Git commit?"
      ],
      "choices": [
        [
          "내용 해시와 경로를 담은 작은 .dvc 메타데이터 파일",
          "A small .dvc metadata file holding the content hash and path"
        ],
        [
          "대용량 데이터 파일 전체",
          "The full large data file"
        ],
        [
          "데이터의 첫 1,000행 샘플",
          "A sample of the first 1,000 rows"
        ],
        [
          "원격 저장소 비밀번호",
          "The remote storage credentials"
        ]
      ],
      "explanation": [
        "DVC는 데이터를 캐시와 원격 저장소에 두고, Git에는 해시를 담은 .dvc 파일만 기록한다. 그 해시가 커밋과 데이터 버전을 연결한다. 샘플은 정확한 데이터를 식별하지 못한다.",
        "DVC keeps data in its cache and remote storage and commits only a .dvc file with the hash. That hash ties a commit to a data version. A sample cannot identify the exact data."
      ],
      "concept": "dvc-metafile",
      "reference": "https://dvc.org/doc/user-guide/project-structure/dvc-files"
    },
    {
      "prompt": [
        "매일 밤 실행되는 train_fraud 작업이 있다. OpenLineage에서 '5월 2일 밤의 그 한 번의 실행'은 어떤 객체인가?",
        "The job train_fraud runs every night. In OpenLineage, which object represents the single execution on the night of May 2?"
      ],
      "choices": [
        [
          "runId를 가진 Run",
          "A Run with a runId"
        ],
        [
          "Job",
          "A Job"
        ],
        [
          "Dataset",
          "A Dataset"
        ],
        [
          "Facet",
          "A Facet"
        ]
      ],
      "explanation": [
        "Job은 반복되는 작업 정의이고, Run은 그 작업의 한 번의 실행이다. Dataset은 입력·출력 데이터이며, Facet은 이들에 붙는 추가 메타데이터다.",
        "A Job is the recurring definition, and a Run is one execution of it. Datasets are the inputs and outputs, and Facets are extra metadata attached to these objects."
      ],
      "concept": "openlineage-run-vs-job",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "실행 기록에 git 커밋 SHA abc123을 남겼다. 이 값이 확실히 식별하는 것은?",
        "A run logs git commit SHA abc123. What does this value reliably identify?"
      ],
      "choices": [
        [
          "커밋된 소스 트리의 정확한 상태",
          "The exact committed source tree"
        ],
        [
          "커밋하지 않은 로컬 수정까지 포함한 코드",
          "The code including uncommitted local edits"
        ],
        [
          "설치된 라이브러리 버전",
          "The installed library versions"
        ],
        [
          "학습 데이터 버전",
          "The training data version"
        ]
      ],
      "explanation": [
        "커밋 SHA는 커밋된 내용만 가리킨다. 작업 트리에 남은 수정이나 환경·데이터는 따로 기록해야 한다.",
        "A commit SHA covers only committed content. Working-tree edits, the environment and the data must be recorded separately."
      ],
      "concept": "commit-sha-scope",
      "reference": "https://git-scm.com/docs/git-rev-parse"
    },
    {
      "prompt": [
        "모델 v7의 '상류(upstream) 계보'를 조회했다. 이 조회가 답하는 질문은?",
        "You query the upstream lineage of model v7. Which question does this answer?"
      ],
      "choices": [
        [
          "어떤 데이터·코드·작업이 v7을 만들었는가",
          "Which data, code and jobs produced v7"
        ],
        [
          "어떤 서비스와 대시보드가 v7을 사용하는가",
          "Which services and dashboards consume v7"
        ],
        [
          "v7의 예측 지연 시간은 얼마인가",
          "What v7's prediction latency is"
        ],
        [
          "누가 v7에 접근할 권한이 있는가",
          "Who has permission to access v7"
        ]
      ],
      "explanation": [
        "상류는 입력 방향, 하류는 소비 방향이다. 지연 시간과 권한은 계보 그래프가 아니라 운영·접근 관리 정보다.",
        "Upstream follows inputs and downstream follows consumers. Latency and permissions are operational and access-control data, not lineage edges."
      ],
      "concept": "upstream-vs-downstream",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "한 실행에서 learning_rate=0.01과 val_auc=0.91을 MLflow에 남겼다. 올바른 분류는?",
        "One run logs learning_rate=0.01 and val_auc=0.91 to MLflow. Which classification is correct?"
      ],
      "choices": [
        [
          "learning_rate는 파라미터, val_auc는 지표",
          "learning_rate is a parameter; val_auc is a metric"
        ],
        [
          "learning_rate는 지표, val_auc는 파라미터",
          "learning_rate is a metric; val_auc is a parameter"
        ],
        [
          "둘 다 결과물 파일",
          "Both are artifacts"
        ],
        [
          "둘 다 데이터셋 입력",
          "Both are dataset inputs"
        ]
      ],
      "explanation": [
        "파라미터는 실행에 넣은 입력 설정이고, 지표는 실행이 측정한 결과다. 결과물은 모델 파일처럼 저장되는 파일이다.",
        "Parameters are input settings given to a run, and metrics are measured outcomes. Artifacts are stored files such as the model."
      ],
      "concept": "params-vs-metrics",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "내려받은 model.pkl의 SHA-256이 기록된 값과 일치한다. 이것으로 알 수 있는 것은?",
        "A downloaded model.pkl matches its recorded SHA-256. What does this establish?"
      ],
      "choices": [
        [
          "파일 바이트가 기록된 결과물과 같다",
          "The file bytes equal the recorded artifact"
        ],
        [
          "모델이 올바른 데이터로 학습됐다",
          "The model was trained on the right data"
        ],
        [
          "모델을 만든 사람이 신뢰할 만하다",
          "The model's creator is trustworthy"
        ],
        [
          "모델 성능이 승인 기준을 넘는다",
          "The model meets the approval threshold"
        ]
      ],
      "explanation": [
        "해시 일치는 내용이 같다는 것만 보여준다. 학습 데이터, 작성자 신뢰, 성능은 각각 계보 기록, 서명, 평가 기록으로 따로 확인해야 한다.",
        "A matching hash shows only identical content. Training data, author trust and quality need lineage records, signatures and evaluation records respectively."
      ],
      "concept": "checksum-scope",
      "reference": "https://www.gnu.org/software/coreutils/manual/html_node/sha2-utilities.html"
    },
    {
      "prompt": [
        "학습 기록에 'input=warehouse.sales'만 있고 다른 정보가 없다. 정확한 학습 행을 다시 찾으려면 무엇이 빠졌나?",
        "A training record says only 'input=warehouse.sales'. What is missing for retrieving the exact training rows?"
      ],
      "choices": [
        [
          "읽은 시점의 테이블 버전 또는 스냅샷 식별자",
          "The table version or snapshot identifier that was read"
        ],
        [
          "테이블의 열 이름 목록",
          "The table's column names"
        ],
        [
          "테이블 소유 팀 이름",
          "The name of the team that owns the table"
        ],
        [
          "테이블의 현재 행 수",
          "The table's current row count"
        ]
      ],
      "explanation": [
        "테이블 이름은 계속 바뀌는 대상을 가리킨다. 그때의 버전이나 스냅샷이 있어야 같은 행을 다시 읽을 수 있다. 현재 행 수나 스키마는 과거 내용을 고정하지 못한다.",
        "A table name points to something that keeps changing. A version or snapshot from that time is needed to reread the same rows. The current row count or schema cannot pin past content."
      ],
      "concept": "dataset-version-reference",
      "reference": "https://mlflow.org/docs/latest/ml/dataset/"
    }
  ]
} satisfies AuthoredLesson;
