import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "구체적 증거로 실패 원인을 진단하고, 증거가 뒷받침하는 범위에서 확인 방법을 고른다",
    "Diagnose failures from concrete evidence and choose a confirmation the evidence supports"
  ],
  "example": "run A  commit=abc123 data=md5:7e1 seed=42  val_auc=0.8412\nrun B  commit=abc123 data=md5:7e1 seed=42  val_auc=0.8397\nconfig: device=cuda cudnn.benchmark=True",
  "questions": [
    {
      "prompt": [
        "두 GPU 실행의 커밋·데이터 해시·시드가 같은데 AUC가 0.8412와 0.8397이다. 설정에 cudnn.benchmark=True가 있다. 증거에 가장 맞는 진단은?",
        "Two GPU runs share commit, data hash and seed, yet AUC is 0.8412 vs 0.8397. The config shows cudnn.benchmark=True. Which diagnosis fits the evidence best?"
      ],
      "choices": [
        [
          "비결정적 GPU 알고리즘 선택. 결정적 설정으로 다시 실행해 확인한다",
          "Nondeterministic GPU algorithm choice; rerun with deterministic settings to confirm"
        ],
        [
          "두 실행 사이에 학습 데이터가 바뀌었다",
          "The training data changed between the runs"
        ],
        [
          "난수 시드가 전혀 적용되지 않았다",
          "The random seed was never applied"
        ],
        [
          "GPU가 고장 나서 교체해야 한다",
          "The GPU is defective and must be replaced"
        ]
      ],
      "explanation": [
        "같은 데이터 해시가 데이터 변경을 배제한다. benchmark 모드는 실행마다 다른 커널을 고를 수 있으며 PyTorch는 이를 끄고 결정적 알고리즘을 켜라고 안내한다. 하드웨어 고장은 이 증거로 뒷받침되지 않는다.",
        "Matching data hashes rule out a data change. Benchmark mode may pick different kernels per run; PyTorch documents disabling it and enabling deterministic algorithms. A hardware fault is not supported by this evidence."
      ],
      "concept": "gpu-nondeterminism",
      "reference": "https://pytorch.org/docs/stable/notes/randomness.html"
    },
    {
      "prompt": [
        "`dvc status`가 `prepare: changed deps: modified: data/raw.csv`를 출력한다. prepare.py는 아무도 수정하지 않았다. 이것이 보여 주는 것은?",
        "`dvc status` prints `prepare: changed deps: modified: data/raw.csv`. No one edited prepare.py. What does this show?"
      ],
      "choices": [
        [
          "raw.csv 내용이 dvc.lock에 기록된 해시와 다르다",
          "raw.csv's content differs from the hash recorded in dvc.lock"
        ],
        [
          "prepare.py가 커밋 없이 수정되었다",
          "prepare.py was modified without being committed"
        ],
        [
          "dvc.lock이 손상되어 삭제해야 한다",
          "dvc.lock is corrupted and must be deleted"
        ],
        [
          "원격 저장소에 raw.csv가 없다",
          "The remote storage is missing raw.csv"
        ]
      ],
      "explanation": [
        "메시지는 기록된 해시와 비교해 raw.csv를 바뀐 의존성으로 지목한다. 원격 보유 여부는 별도 검사(dvc status -c)다.",
        "The message names raw.csv as a modified dependency compared with the recorded hash. Remote availability is a different check (dvc status -c)."
      ],
      "concept": "dependency-drift-status",
      "reference": "https://dvc.org/doc/command-reference/status"
    },
    {
      "prompt": [
        "두 linux/amd64 호스트의 실행이 모두 `trainer:1.4` 이미지를 썼다. 로그에는 numpy 1.26.4와 2.0.1이 찍혔고 받은 다이제스트가 서로 다르다. 가장 뒷받침되는 설명은?",
        "Runs on two linux/amd64 hosts both used `trainer:1.4`. Their logs show numpy 1.26.4 and 2.0.1, and the pulled digests differ. What is the best-supported explanation?"
      ],
      "choices": [
        [
          "1.4 태그가 다른 내용으로 다시 올라갔다. 다이제스트로 고정한다",
          "The 1.4 tag was re-pushed with different content; pin the digest"
        ],
        [
          "실행 중인 컨테이너 안에서 numpy가 스스로 업그레이드됐다",
          "numpy upgraded itself inside the running container"
        ],
        [
          "한 호스트에서 numpy 휠이 내려받는 중 손상됐다",
          "One host's numpy wheel was corrupted during download"
        ],
        [
          "두 실행이 다른 데이터를 써서 numpy 버전이 바뀌었다",
          "The runs used different data, which changed numpy's version"
        ]
      ],
      "explanation": [
        "같은 플랫폼에서 다이제스트가 다르면 같은 태그가 다른 이미지를 가리켰다는 뜻이다. 손상된 휠은 다른 버전 번호를 만들지 않고, 데이터가 설치 버전을 바꾸지 않는다.",
        "Different digests on the same platform mean one tag pointed at two images. A corrupted wheel would not report another version number, and data does not change installed versions."
      ],
      "concept": "mutable-tag-drift",
      "reference": "https://docs.docker.com/reference/cli/docker/image/pull/#pull-an-image-by-digest-immutable-identifier"
    },
    {
      "prompt": [
        "특징 목록을 `cols = list(set(raw_cols))`로 만든다. 데이터는 같은데 프로세스마다 모델 입력 열 순서가 바뀐다. 증거가 뒷받침하는 원인은?",
        "Features are built with `cols = list(set(raw_cols))`. With identical data, the model's input column order changes between processes. Which cause does the evidence support?"
      ],
      "choices": [
        [
          "문자열 해시 무작위화로 프로세스마다 집합 순서가 바뀐다. 열을 정렬한다",
          "String hash randomization changes set order per process; sort the columns"
        ],
        [
          "CSV 읽기가 불러올 때 열을 섞는다",
          "The CSV reader shuffles columns on load"
        ],
        [
          "set()이 매번 다른 중복 항목을 지운다",
          "set() removes a different duplicate each time"
        ],
        [
          "학습 시드가 열 순서를 정한다",
          "The training seed controls column order"
        ]
      ],
      "explanation": [
        "Python은 PYTHONHASHSEED를 정하지 않으면 프로세스마다 str 해시를 무작위화하므로 집합 순회 순서가 달라질 수 있다. 같은 문자열의 중복은 서로 바꿔도 같으므로 어느 것이 지워지는지는 상관없다.",
        "Python randomizes str hashes per process unless PYTHONHASHSEED is set, so set iteration order can vary. Duplicate equal strings are interchangeable, so which one is removed does not matter."
      ],
      "concept": "hash-randomization-order",
      "reference": "https://docs.python.org/3/using/cmdline.html#envvar-PYTHONHASHSEED"
    },
    {
      "prompt": [
        "로그: 1차 시도가 1,000행을 넣고 확인 응답을 기다리다 시간 초과, 2차 시도가 1,000행을 넣었다. 표에는 이제 2,000행이 있다. 증거가 뒷받침하는 것은?",
        "Log: attempt 1 inserted 1,000 rows, then timed out waiting for the acknowledgment; attempt 2 inserted 1,000 rows. The table now has 2,000. What does the evidence support?"
      ],
      "choices": [
        [
          "첫 쓰기가 이미 반영된 뒤 멱등하지 않은 추가 쓰기가 다시 실행되었다",
          "A non-idempotent append ran again after the first write had landed"
        ],
        [
          "데이터베이스가 복제 중 행을 중복시켰다",
          "The database duplicated rows during replication"
        ],
        [
          "그날 원천이 2,000행을 만들었다",
          "The source produced 2,000 rows that day"
        ],
        [
          "재시도를 0으로 하면 원인이 해결된다",
          "Setting retries to 0 removes the cause"
        ]
      ],
      "explanation": [
        "두 시도가 각각 1,000행 삽입을 기록해 합이 2,000이다. 재시도를 끄면 일시 장애를 숨길 뿐 쓰기를 반복해도 안전하게 만들지 않는다.",
        "Each attempt logs 1,000 inserts, totaling 2,000. Turning retries off would hide transient failures rather than make the write safe to repeat."
      ],
      "concept": "retry-duplicate-diagnosis",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "featurize 단계의 deps에는 featurize.py만 있다. featurize가 불러오는 utils/text.py를 고친 뒤, 로그에 캐시 결과를 재사용했다고 나온다. 이유는?",
        "The featurize stage declares deps on featurize.py only. After editing utils/text.py, which featurize imports, the log says the cached result was reused. What explains it?"
      ],
      "choices": [
        [
          "utils/text.py가 선언된 의존성이 아니라서 단계가 그대로로 보인다",
          "utils/text.py is not a declared dependency, so the stage looks unchanged"
        ],
        [
          "캐시는 모든 Python 파일을 무시한다",
          "The cache ignores all Python files"
        ],
        [
          "수정이 너무 작아 해시가 바뀌지 않았다",
          "The edit was too small to change the hash"
        ],
        [
          "캐시 결과는 항상 하루 동안 재사용된다",
          "Cached results are always reused for one day"
        ]
      ],
      "explanation": [
        "변경 감지는 선언된 deps만 보며 import를 따라가지 않는다. 한 바이트만 바뀌어도 파일 해시는 바뀌므로 크기는 무관하다. 보조 모듈을 deps에 추가한다.",
        "Change detection only sees declared deps and does not follow imports. Any byte change alters a file hash, so size is irrelevant. Add the helper to deps."
      ],
      "concept": "undeclared-dependency",
      "reference": "https://dvc.org/doc/user-guide/project-structure/dvcyaml-files"
    },
    {
      "prompt": [
        "Airflow UI: validate = failed, register = success. register의 trigger_rule은 all_done이다. register가 실행된 이유는?",
        "Airflow UI: validate = failed, register = success. register's trigger_rule is all_done. Why did register run?"
      ],
      "choices": [
        [
          "all_done는 상위 작업이 끝나면 결과와 관계없이 실행한다",
          "all_done runs once upstream tasks finish, whatever their outcome"
        ],
        [
          "validate 실패가 재시도되어 나중에 통과했다",
          "validate was retried and passed later"
        ],
        [
          "register는 상위 작업을 아예 무시한다",
          "register ignores its upstream tasks entirely"
        ],
        [
          "Airflow에서는 실패 작업도 성공으로 센다",
          "Airflow counts failed tasks as successful"
        ]
      ],
      "explanation": [
        "UI가 validate를 failed로 보여 주므로 나중에 통과하지 않았다. all_done는 상위 완료를 기다리되 결과를 무시하므로, 관문에는 all_success를 쓴다.",
        "The UI shows validate as failed, so it did not pass later. all_done still waits for upstream to finish but ignores the result; a gate needs all_success."
      ],
      "concept": "trigger-rule-misconfig",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html#trigger-rules"
    },
    {
      "prompt": [
        "num_workers=4에서 전역 `np.random`을 쓰는 증강이 작업자 간 같은 무작위 자르기를 반복한다. torch.manual_seed는 설정되어 있다. 맞는 진단은?",
        "With num_workers=4, augmentations using the global `np.random` repeat the same random crops across workers. torch.manual_seed is set. Which diagnosis fits?"
      ],
      "choices": [
        [
          "작업자들이 같은 NumPy 상태를 물려받을 수 있다. worker_init_fn에서 작업자별로 시드를 준다",
          "Workers can inherit the same NumPy state; seed it per worker in worker_init_fn"
        ],
        [
          "무작위성을 되찾으려면 torch.manual_seed를 지워야 한다",
          "torch.manual_seed must be removed to restore randomness"
        ],
        [
          "num_workers=4라서 데이터셋이 한 배치만 읽는다",
          "num_workers=4 makes the dataset load only one batch"
        ],
        [
          "자르기 크기가 너무 작아 달라질 수 없다",
          "The crop size is too small to vary"
        ]
      ],
      "explanation": [
        "PyTorch는 작업자마다 자기 생성기의 시드를 다르게 주지만 다른 라이브러리 상태는 복제될 수 있다. torch 시드를 지워도 NumPy는 고쳐지지 않고 재현성만 해친다.",
        "PyTorch seeds its own generator per worker, but other libraries' state may be duplicated. Removing the torch seed would not fix NumPy and would hurt reproducibility."
      ],
      "concept": "worker-seeding",
      "reference": "https://pytorch.org/docs/stable/data.html#randomness-in-multi-process-data-loading"
    },
    {
      "prompt": [
        "실행이 커밋 abc123을 기록했다. 같은 데이터 해시·매개변수로 abc123을 다시 실행하니 지표가 다르다. 셸 기록에는 실행 전 train.py를 고치고 커밋하지 않은 흔적이 있다. 가장 가능성 높은 것은?",
        "A run records commit abc123. Rerunning abc123 with the same data hash and params gives a different metric; shell history shows train.py was edited but not committed before the run. What is most likely?"
      ],
      "choices": [
        [
          "실행이 abc123에 없는 커밋되지 않은 코드를 썼다",
          "The run used uncommitted code that abc123 does not contain"
        ],
        [
          "Git이 abc123의 파일 내용을 바꿨다",
          "Git changed the file contents of abc123"
        ],
        [
          "데이터 스냅샷이 덮어써졌다",
          "The data snapshot was overwritten"
        ],
        [
          "지표는 무작위라 원인을 찾을 수 없다",
          "Metrics are random, so no cause can be found"
        ]
      ],
      "explanation": [
        "커밋 해시는 커밋된 내용만 식별하며 같은 해시의 내용은 바뀌지 않는다. 데이터 해시도 같다. 더러운 작업 트리에서의 실행을 막거나 변경분을 기록한다.",
        "A commit hash identifies committed content only, and that content cannot change under the same hash; the data hash also matches. Block runs from a dirty tree or record the diff."
      ],
      "concept": "dirty-working-tree",
      "reference": "https://git-scm.com/docs/git-status"
    },
    {
      "prompt": [
        "파이프라인이 전체 데이터에 StandardScaler를 맞춘 뒤 학습·평가로 나눈다. 평가 AUC는 0.97, 운영 AUC는 0.81이다. 파이프라인 자체가 드러내는 문제와 확인 방법은?",
        "A pipeline fits a StandardScaler on the full dataset, then splits train/test. Test AUC is 0.97 but production AUC is 0.81. Which issue does the pipeline itself reveal, and how is it checked?"
      ],
      "choices": [
        [
          "전처리가 평가 행을 봤다. 학습 행으로만 다시 맞춰 비교한다",
          "Preprocessing saw test rows; refit on train rows only and compare"
        ],
        [
          "StandardScaler는 AUC 모델에 맞지 않는다",
          "StandardScaler is unsuitable for models scored by AUC"
        ],
        [
          "운영 트래픽이 손상되었다",
          "Production traffic is corrupted"
        ],
        [
          "평가 분할이 너무 컸다",
          "The test split was too large"
        ]
      ],
      "explanation": [
        "전체 행에 맞추면 평가 통계가 학습으로 샌다. 이것이 차이 전부를 설명하지는 않을 수 있고 분포 변화도 기여할 수 있으니, 순서를 고친 뒤 다시 측정한다.",
        "Fitting on all rows leaks test statistics into training. It may not explain the whole gap, since drift can also contribute, so measure again after fixing the order."
      ],
      "concept": "preprocessing-leakage",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
} satisfies AuthoredLesson;
