import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 설정·기록 예시에서 계보 도구가 실제로 어떻게 동작할지 예측하고 적용한다.",
    "Predict and apply how lineage tooling actually behaves, using small configs and records."
  ],
  "example": "10:00 set_alias(fraud, champion, 3)\n11:00 set_alias(fraud, champion, 5)\nservice: load('models:/fraud@champion') at 11:30",
  "questions": [
    {
      "prompt": [
        "champion 별칭이 v3을 가리키다가 v5로 옮겨졌다. 11:30에 models:/fraud@champion을 새로 불러오는 서비스는 무엇을 받나?",
        "Alias champion pointed to v3, then was moved to v5. A service newly loading models:/fraud@champion at 11:30 gets what?"
      ],
      "choices": [
        [
          "v5를 받고, v3은 레지스트리에 그대로 남는다",
          "It gets v5, and v3 remains in the registry"
        ],
        [
          "v3을 받는다. 별칭은 처음 버전에 고정된다",
          "It gets v3; aliases stay fixed to the first version"
        ],
        [
          "v3과 v5를 모두 받는다",
          "It gets both v3 and v5"
        ],
        [
          "v5를 받고, v3은 자동 삭제된다",
          "It gets v5, and v3 is deleted automatically"
        ]
      ],
      "explanation": [
        "별칭은 한 번에 한 버전만 가리키는 옮길 수 있는 포인터다. 별칭을 옮겨도 이전 버전은 삭제되지 않는다.",
        "An alias is a movable pointer to one version at a time. Moving it does not delete the previous version."
      ],
      "concept": "alias-reassignment",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "커밋 A의 data.csv.dvc 해시는 1a…, 커밋 B는 9f…다. 두 버전 모두 로컬 캐시에 있다. 'git checkout A' 후 'dvc checkout'을 실행하면?",
        "data.csv.dvc has hash 1a… in commit A and 9f… in commit B. Both versions are cached locally. After 'git checkout A' then 'dvc checkout', what happens?"
      ],
      "choices": [
        [
          "작업 공간의 data.csv가 해시 1a… 내용으로 바뀐다",
          "data.csv in the workspace becomes the 1a… content"
        ],
        [
          "data.csv는 9f… 내용 그대로 남는다",
          "data.csv keeps the 9f… content"
        ],
        [
          "두 버전이 하나의 파일로 합쳐진다",
          "The two versions are merged into one file"
        ],
        [
          "원격 저장소에서 9f…가 삭제된다",
          "9f… is deleted from the remote"
        ]
      ],
      "explanation": [
        "dvc checkout은 현재 .dvc 파일의 해시에 맞춰 캐시에서 데이터를 복원한다. git checkout만으로는 데이터가 바뀌지 않으며, 원격의 데이터를 지우지도 않는다.",
        "dvc checkout restores data from the cache to match the hash in the current .dvc file. git checkout alone does not change the data, and neither command deletes remote data."
      ],
      "concept": "dvc-checkout-restore",
      "reference": "https://dvc.org/doc/command-reference/checkout"
    },
    {
      "prompt": [
        "Dockerfile이 FROM python:3.11 을 쓴다. 그 사이 python:3.11 태그가 새로 빌드되었다. 한 주 간격의 두 빌드에서 예상할 수 있는 것은?",
        "A Dockerfile uses FROM python:3.11, and the tag was rebuilt in between. What can you expect from two builds a week apart?"
      ],
      "choices": [
        [
          "기반 이미지 다이제스트가 서로 다를 수 있다",
          "The base image digests may differ"
        ],
        [
          "태그가 같으니 다이제스트도 반드시 같다",
          "Same tag guarantees the same digest"
        ],
        [
          "두 번째 빌드는 항상 실패한다",
          "The second build always fails"
        ],
        [
          "이미지 태그가 3.12로 바뀐다",
          "The tag is renamed to 3.12"
        ]
      ],
      "explanation": [
        "태그는 갱신된 이미지를 가리키도록 옮겨질 수 있다. 그래서 같은 태그라도 다른 내용을 받을 수 있다. 재현하려면 다이제스트를 고정하고 기록해야 한다.",
        "A tag can be moved to an updated image, so the same tag may pull different content. For reproducibility, pin and record the digest."
      ],
      "concept": "mutable-tag-drift",
      "reference": "https://docs.docker.com/reference/cli/docker/image/pull/"
    },
    {
      "prompt": [
        "Delta 테이블 sales는 현재 버전 12다. 학습 기록에는 version=9가 있다. 파일은 아직 정리(VACUUM)되지 않았다. 'SELECT * FROM sales VERSION AS OF 9'의 결과는?",
        "Delta table sales is at version 12, and the training record says version=9. Files are not vacuumed. What does 'SELECT * FROM sales VERSION AS OF 9' return?"
      ],
      "choices": [
        [
          "버전 9 시점의 테이블 스냅샷",
          "The table snapshot as of version 9"
        ],
        [
          "현재 버전 12의 데이터",
          "The current version 12 data"
        ],
        [
          "버전 9에서 12 사이의 변경분만",
          "Only the changes between versions 9 and 12"
        ],
        [
          "오류: 과거 버전은 조회할 수 없다",
          "An error: past versions cannot be queried"
        ]
      ],
      "explanation": [
        "시간 여행 조회는 해당 버전의 스냅샷을 그대로 읽는다. 데이터 파일이 남아 있으면 과거 버전도 조회할 수 있다. 변경분만 읽는 것은 다른 기능이다.",
        "Time-travel reads the snapshot at that version, and works while its data files remain. Reading only changes is a different feature."
      ],
      "concept": "delta-time-travel",
      "reference": "https://docs.delta.io/latest/delta-batch.html"
    },
    {
      "prompt": [
        "train_fraud 작업이 START 이벤트는 runId=a1로, COMPLETE 이벤트는 runId=b2로 보냈다. 계보 백엔드는 이를 어떻게 보게 되나?",
        "train_fraud sent START with runId=a1 and COMPLETE with runId=b2. How will the lineage backend see this?"
      ],
      "choices": [
        [
          "서로 다른 두 실행. 어느 쪽도 시작과 완료를 모두 갖지 못한다",
          "Two separate runs, neither with both start and completion"
        ],
        [
          "완료된 하나의 실행",
          "One completed run"
        ],
        [
          "실패한 하나의 실행",
          "One failed run"
        ],
        [
          "같은 작업 이름이라 자동 병합된 실행",
          "One run auto-merged by job name"
        ]
      ],
      "explanation": [
        "OpenLineage는 같은 실행의 이벤트를 runId로 묶는다. 작업 이름은 여러 실행이 공유하므로 병합 기준이 되지 못한다. 실행 내내 같은 runId를 써야 한다.",
        "OpenLineage groups a run's events by runId. A job name is shared by many runs, so it cannot be the merge key. Use one runId for the whole run."
      ],
      "concept": "openlineage-runid-correlation",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "두 번 각각 rng = numpy.random.default_rng(7) 후 rng.permutation(5)를 실행했다(같은 NumPy). 결과는?",
        "Twice, you run rng = numpy.random.default_rng(7) then rng.permutation(5) with the same NumPy. What is the result?"
      ],
      "choices": [
        [
          "두 번 모두 같은 순열이 나온다",
          "Both runs give the same permutation"
        ],
        [
          "매번 다른 순열이 나온다",
          "Each run gives a different permutation"
        ],
        [
          "항상 [0,1,2,3,4]가 나온다",
          "Always [0,1,2,3,4]"
        ],
        [
          "시드 7은 무시되고 시간으로 초기화된다",
          "Seed 7 is ignored in favor of time"
        ]
      ],
      "explanation": [
        "같은 시드로 만든 생성기는 같은 버전에서 같은 순서의 난수를 낸다. 그래서 시드를 기록하면 섞인 순서를 재현할 수 있다. 시드를 주면 시간으로 초기화하지 않는다.",
        "A generator built from the same seed yields the same stream on the same version, so logging the seed reproduces the shuffle. Supplying a seed prevents time-based initialization."
      ],
      "concept": "seeded-rng-reproducibility",
      "reference": "https://numpy.org/doc/stable/reference/random/generator.html"
    },
    {
      "prompt": [
        "진행 중인 한 MLflow 실행에서 log_param('batch_size', 32) 후 log_param('batch_size', 64)를 호출하면?",
        "In one active MLflow run you call log_param('batch_size', 32), then log_param('batch_size', 64). What happens?"
      ],
      "choices": [
        [
          "두 번째 호출이 오류를 낸다. 파라미터 값은 바꿀 수 없다",
          "The second call raises an error; param values cannot change"
        ],
        [
          "값이 조용히 64로 덮어써진다",
          "The value is silently overwritten with 64"
        ],
        [
          "두 값이 지표처럼 단계별로 쌓인다",
          "Both values are stored as steps like a metric"
        ],
        [
          "batch_size가 태그로 바뀐다",
          "batch_size is converted into a tag"
        ]
      ],
      "explanation": [
        "MLflow에서 파라미터는 실행당 한 번 기록되며, 다른 값으로 다시 기록하면 오류가 난다. 단계별 기록은 지표의 특성이다. 다른 설정은 새 실행으로 남긴다.",
        "In MLflow, a param is logged once per run, and relogging a different value errors. Stepwise history belongs to metrics. Record different settings in a new run."
      ],
      "concept": "param-immutability",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "requirements.txt의 모든 줄에 --hash가 있다. pip install --require-hashes -r requirements.txt 중 한 패키지의 내려받은 해시가 다르면?",
        "Every line in requirements.txt has --hash. During pip install --require-hashes -r requirements.txt, one downloaded package's hash differs. What happens?"
      ],
      "choices": [
        [
          "설치가 해시 불일치 오류로 실패한다",
          "Installation fails with a hash mismatch error"
        ],
        [
          "경고만 내고 설치를 계속한다",
          "It warns and installs anyway"
        ],
        [
          "최신 버전으로 자동 교체한다",
          "It substitutes the newest version"
        ],
        [
          "그 패키지만 건너뛰고 나머지를 설치한다",
          "It skips that package and installs the rest"
        ]
      ],
      "explanation": [
        "해시 확인 모드에서는 기대한 해시와 맞지 않는 파일을 설치하지 않고 실패한다. 그래서 환경이 기록과 같은지 보장된다. 건너뛰면 환경이 불완전해진다.",
        "Hash-checking mode refuses files that do not match the expected hash and fails, so the environment matches the record. Skipping would leave it incomplete."
      ],
      "concept": "pip-hash-checking",
      "reference": "https://pip.pypa.io/en/stable/topics/secure-installs/"
    },
    {
      "prompt": [
        "계보: raw_events → features_v3 → model v7 → scoring_api, 그리고 raw_events → daily_report. raw_events에 오류가 있었다. 영향 범위는?",
        "Lineage: raw_events → features_v3 → model v7 → scoring_api, and raw_events → daily_report. raw_events had bad data. What is affected?"
      ],
      "choices": [
        [
          "features_v3, model v7, scoring_api, daily_report",
          "features_v3, model v7, scoring_api and daily_report"
        ],
        [
          "features_v3만",
          "Only features_v3"
        ],
        [
          "model v7과 scoring_api만",
          "Only model v7 and scoring_api"
        ],
        [
          "raw_events보다 상류 데이터만",
          "Only data upstream of raw_events"
        ]
      ],
      "explanation": [
        "영향 분석은 오류 지점에서 하류로 모든 경로를 따라간다. 바로 다음 단계만 보면 보고서와 서비스가 빠진다. 상류는 원인이 아니라 입력 쪽이다.",
        "Impact analysis follows every downstream path from the fault. Checking only the next hop misses the report and service. Upstream is the input side, not the impact."
      ],
      "concept": "downstream-impact-analysis",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "DVC로 추적하는 두 경로 a/img.png와 b/copy.png의 내용이 바이트까지 같다. 캐시에는 어떻게 저장되나?",
        "DVC tracks a/img.png and b/copy.png, which are byte-identical. How are they stored in the cache?"
      ],
      "choices": [
        [
          "같은 해시의 객체 하나로 저장된다",
          "As a single object under one hash"
        ],
        [
          "경로마다 별도 객체로 두 번 저장된다",
          "As two separate objects, one per path"
        ],
        [
          "더 늦게 추가된 파일만 저장된다",
          "Only the later-added file is stored"
        ],
        [
          "같은 내용은 추적이 거부된다",
          "Tracking identical content is rejected"
        ]
      ],
      "explanation": [
        "DVC 캐시는 내용 해시로 주소를 정하므로 같은 내용은 한 번만 저장된다. 두 경로 모두 그 객체를 가리킨다.",
        "The DVC cache is content-addressed, so identical content is stored once and both paths refer to that object."
      ],
      "concept": "content-addressed-dedup",
      "reference": "https://dvc.org/doc/user-guide/project-structure/internal-files"
    }
  ]
} satisfies AuthoredLesson;
