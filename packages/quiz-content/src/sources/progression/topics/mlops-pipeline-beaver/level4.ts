import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "경계 조건·호환성·동시성에서 보장이 실제로 성립하는지 검증한다",
    "Verify whether guarantees hold at boundaries, across platforms and under concurrency"
  ],
  "example": "run 41 ─ write models/latest.pkl ─┐\nrun 42 ─ write models/latest.pkl ─┴─ register(latest.pkl, own metrics)\nmax_active_runs=2",
  "questions": [
    {
      "prompt": [
        "실행 41과 42가 겹쳐 둘 다 models/latest.pkl에 쓰고, 그 경로를 각자의 지표와 함께 등록한다. 등록된 모델과 지표를 항상 일치시키는 설계는?",
        "Runs 41 and 42 overlap; both write models/latest.pkl and register that path with their own metrics. Which design keeps each registered model matched to its metrics?"
      ],
      "choices": [
        [
          "실행 ID 경로에 쓰고 그 정확한 경로를 등록한다",
          "Write to a run-ID path and register that exact path"
        ],
        [
          "등록 전에 30초 기다린다",
          "Sleep 30 seconds before registering"
        ],
        [
          "나중 실행이 덮어쓰게 하고 마지막 지표를 남긴다",
          "Let the later run overwrite and keep the last metrics"
        ],
        [
          "안전하게 latest.pkl을 두 번 등록한다",
          "Register latest.pkl twice to be safe"
        ]
      ],
      "explanation": [
        "공유되는 가변 경로에서는 한 실행이 다른 실행의 파일을 등록할 수 있다. 대기는 경합을 드물게 할 뿐이고, 실행별 경로가 경합을 없앤다.",
        "A shared mutable path lets one run register the other's file. Delays only make the race rarer; run-scoped paths remove it."
      ],
      "concept": "run-scoped-artifacts",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "팀이 시드를 고정하고 결정적 알고리즘을 켜서 한 장비에서는 재실행이 정확히 일치한다. 같은 코드로 다른 GPU 모델로 옮긴다. 믿을 수 있는 것은?",
        "A team pins seeds and enables deterministic algorithms; reruns on one machine match exactly. They move to a different GPU model with the same code. What can they rely on?"
      ],
      "choices": [
        [
          "정확한 일치는 보장되지 않는다. 허용 오차 안에서 비교한다",
          "Exact equality is not guaranteed; compare within a tolerance"
        ],
        [
          "시드를 고정했으므로 비트 단위로 같은 결과",
          "Bit-identical results, because the seeds are fixed"
        ],
        [
          "배치 크기를 두 배로 해야만 같은 결과",
          "Identical results only if the batch size doubles"
        ],
        [
          "의미 있는 비교가 전혀 불가능하다",
          "No meaningful comparison is possible"
        ]
      ],
      "explanation": [
        "PyTorch는 플랫폼·장치·릴리스가 다르면 같은 결과를 약속하지 않는다. 그래도 통계적으로는 비교할 수 있으므로 '비교 불가'는 지나치다.",
        "PyTorch does not promise identical results across platforms, devices or releases. Results remain statistically comparable, so 'no comparison' goes too far."
      ],
      "concept": "cross-platform-reproducibility",
      "reference": "https://pytorch.org/docs/stable/notes/randomness.html"
    },
    {
      "prompt": [
        "단계가 모델을 등록한 뒤 성공을 기록하기 전에 죽어서 재시도된다. 등록할 때마다 새 버전이 생긴다. 재시도를 안전하게 만드는 확인은?",
        "A step registers a model, then crashes before recording success, and is retried. Every registration creates a new version. Which check makes the retry safe?"
      ],
      "choices": [
        [
          "이 실행 ID로 만든 버전을 찾아 있으면 재사용한다",
          "Look up a version created from this run ID and reuse it if present"
        ],
        [
          "재시도 횟수가 0일 때만 등록한다",
          "Register only when the retry count is zero"
        ],
        [
          "다시 등록하기 전에 최신 버전을 삭제한다",
          "Delete the newest version before registering again"
        ],
        [
          "새로운 무작위 모델 이름으로 등록한다",
          "Register under a new random model name"
        ]
      ],
      "explanation": [
        "실행 ID를 키로 삼으면 이전 성공을 알아챈다. 재시도 때 건너뛰면 첫 시도가 등록 전에 죽은 경우 모델을 잃고, '최신' 삭제는 다른 실행의 버전을 지울 수 있다.",
        "Keying on run ID detects the earlier success. Skipping on retry loses the model when the first attempt died before registering, and deleting 'newest' may remove another run's version."
      ],
      "concept": "idempotent-registration",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "네 단계 모두 코드와 매개변수가 바뀌지 않았다. 단계 캐시에서 결과를 가져오면 안 되는 것은?",
        "All four steps have unchanged code and parameters. Which one should not be served from a step cache?"
      ],
      "choices": [
        [
          "실시간 원천 API에서 최신 행을 가져오기",
          "Fetch the latest rows from a live source API"
        ],
        [
          "해시로 식별된 고정 파일을 토큰화하기",
          "Tokenize a pinned, hash-identified file"
        ],
        [
          "고정된 결과물의 체크섬 계산하기",
          "Compute a checksum of a fixed artifact"
        ],
        [
          "고정된 CSV 스냅샷을 Parquet로 바꾸기",
          "Convert a pinned CSV snapshot to Parquet"
        ]
      ],
      "explanation": [
        "실시간 조회는 입력에 없는 외부 상태에 의존하므로 적중하면 오래된 자료를 준다. 나머지는 고정된 입력의 함수다.",
        "The live fetch depends on external state absent from its inputs, so a hit returns stale data. The others are functions of pinned inputs."
      ],
      "concept": "uncacheable-external-state",
      "reference": "https://www.kubeflow.org/docs/components/pipelines/user-guides/core-functions/caching/"
    },
    {
      "prompt": [
        "일일 실행마다 전날 모델을 미세 조정한다. max_active_runs=5로 5일 재처리를 시작한다. 각 날짜가 아직 안 만들어진 모델을 읽지 않게 하는 설정은?",
        "Each daily run fine-tunes the previous day's model. A 5-day backfill starts with max_active_runs=5. Which setting stops a day from reading a model not yet built?"
      ],
      "choices": [
        [
          "depends_on_past=True(또는 max_active_runs=1)로 날짜 순서대로 실행한다",
          "depends_on_past=True (or max_active_runs=1) so days run in order"
        ],
        [
          "미세 조정 작업의 재시도를 늘린다",
          "Add more retries to the fine-tuning task"
        ],
        [
          "작업자 풀을 늘린다",
          "Enlarge the worker pool"
        ],
        [
          "DAG에 catchup=False를 준다",
          "Set catchup=False on the DAG"
        ]
      ],
      "explanation": [
        "이 연쇄에는 순서가 필요하며 재시도나 작업자 수는 순서를 만들지 않는다. catchup=False는 놓친 구간의 자동 예약을 막을 뿐 재처리 순서를 정하지 않는다.",
        "The chain needs ordering; retries and workers do not create it. catchup=False only stops automatic scheduling of missed intervals and does not order a backfill."
      ],
      "concept": "sequential-backfill",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html#depends-on-past"
    },
    {
      "prompt": [
        "macOS arm64에서 패키지당 해시 하나로 해시 잠금 파일을 만들었다. Linux x86_64에서 --require-hashes로 설치하니 컴파일된 휠이 있는 패키지에서 실패한다. 이유는?",
        "A hashed lock file was generated on macOS arm64 with one hash per package. Installing it on Linux x86_64 with --require-hashes fails for packages with compiled wheels. Why?"
      ],
      "choices": [
        [
          "Linux가 목록에 해시가 없는 다른 휠 파일을 고른다",
          "Linux selects different wheel files whose hashes are not listed"
        ],
        [
          "해시 검사는 macOS에서만 지원된다",
          "Hash checking is supported only on macOS"
        ],
        [
          "Linux용 패키지는 휠로 배포되지 않는다",
          "Packages are never published as wheels for Linux"
        ],
        [
          "Linux에서는 == 고정이 무시된다",
          "The == pins are ignored on Linux"
        ]
      ],
      "explanation": [
        "해시는 배포 파일 하나를 식별한다. 여러 플랫폼용 잠금에는 각 플랫폼 파일의 해시가 모두 있어야 한다.",
        "A hash identifies one distribution file. A lock meant for several platforms must list hashes for each platform's files."
      ],
      "concept": "platform-specific-hashes",
      "reference": "https://pip.pypa.io/en/stable/topics/secure-installs/"
    },
    {
      "prompt": [
        "단계가 model.pkl을 최종 경로에 바로 쓰다가 절반쯤에서 죽었다. 다음 실행은 파일이 있으니 단계를 건너뛴다. 이를 막는 쓰기 방식은?",
        "A step writes model.pkl directly to its final path and crashes halfway. The next run skips the step because the file exists. Which write pattern prevents this?"
      ],
      "choices": [
        [
          "같은 파일 시스템의 임시 파일에 쓰고 os.replace로 옮긴다",
          "Write a temp file on the same filesystem, then os.replace it into place"
        ],
        [
          "바로 쓰되 더 자주 flush한다",
          "Write directly but flush more often"
        ],
        [
          "파일이 비어 있지 않은지만 확인한다",
          "Only check that the file is non-empty"
        ],
        [
          "두 번 써서 더 큰 파일을 남긴다",
          "Write twice and keep the larger file"
        ]
      ],
      "explanation": [
        "성공한 os.replace는 POSIX에서 원자적이라 최종 경로에는 옛 파일이나 완전한 새 파일만 있다. flush해도 죽으면 일부만 쓴 파일이 남는다.",
        "A successful os.replace is atomic on POSIX, so the final path holds either the old file or the complete new one. Flushing still leaves a partial file after a crash."
      ],
      "concept": "atomic-publish",
      "reference": "https://docs.python.org/3/library/os.html#os.replace"
    },
    {
      "prompt": [
        "검증 자료가 데이터 버전 간 비교 가능해야 한다. v2는 새 행을 1% 더한다. 고정 시드의 무작위 분할을 v2에 다시 돌리면 생기는 위험과 이를 피하는 분할은?",
        "Validation data must stay comparable across dataset versions. v2 adds 1% new rows, and a fixed-seed random split is rerun on v2. What risk appears, and which split avoids it?"
      ],
      "choices": [
        [
          "기존 행이 분할을 옮길 수 있다. 안정된 레코드 ID 해시로 배정한다",
          "Old rows may switch splits; assign by hashing a stable record ID"
        ],
        [
          "시드가 같으므로 위험이 없다",
          "No risk, because the seed is unchanged"
        ],
        [
          "새 행만 자동으로 검증에 들어간다",
          "Only new rows go to validation automatically"
        ],
        [
          "행 수가 바뀌어 분할이 실패한다",
          "The split fails because the row count changed"
        ]
      ],
      "explanation": [
        "시드로 만든 순열은 입력 전체에 의존하므로 행을 더하면 배정이 다시 섞인다. 레코드별 해시는 기존 행을 제자리에 둔다.",
        "A seeded permutation depends on the whole input, so adding rows reshuffles assignments. A per-record hash keeps existing rows in place."
      ],
      "concept": "stable-hash-split",
      "reference": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html"
    },
    {
      "prompt": [
        "관문이 필수 열의 존재와 숫자형 여부만 검사한다. 들어오는 변경 중 관문은 통과하지만 학습을 바꾸는 것은?",
        "A gate checks only that required columns exist and are numeric. Which incoming change passes the gate yet alters training?"
      ],
      "choices": [
        [
          "age가 연 단위 대신 월 단위로 들어온다",
          "age is now reported in months instead of years"
        ],
        [
          "age 이름이 age_years로 바뀐다",
          "age is renamed to age_years"
        ],
        [
          "age가 문자열로 들어온다",
          "age arrives as text strings"
        ],
        [
          "age 열이 빠진다",
          "The age column is dropped"
        ]
      ],
      "explanation": [
        "이름 변경·형 변경·열 삭제는 모두 이 관문에서 걸린다. 단위 변경은 이름과 형을 유지하므로 범위나 분포 검사가 필요하다.",
        "Renaming, type changes and removal all fail this gate. A unit change keeps name and type, so it needs range or distribution checks."
      ],
      "concept": "schema-check-limits",
      "reference": "https://www.tensorflow.org/tfx/data_validation/get_started"
    },
    {
      "prompt": [
        "두 실행이 같은 캐시 키에서 동시에 미스가 나 둘 다 단계를 계산한다. 캐시는 내용 주소 방식이다. 작업 낭비 외에 무해하려면 어떤 조건이 필요한가?",
        "Two runs miss the same cache key at once and both compute the step. The cache is content-addressed. Under what condition is this harmless apart from wasted work?"
      ],
      "choices": [
        [
          "각 작성자가 원자적으로 게시하고 그 키에서 단계가 결정적이다",
          "Each writer publishes atomically and the step is deterministic for that key"
        ],
        [
          "두 실행이 1초 안에 시작한다",
          "The two runs start within one second of each other"
        ],
        [
          "나중 작성자가 먼저 이전 파일을 지운다",
          "The later writer deletes the earlier file first"
        ],
        [
          "두 실행의 작업자 수가 같다",
          "Both runs use the same number of workers"
        ]
      ],
      "explanation": [
        "원자적 쓰기는 찢어진 파일을 막고, 결정성은 어느 결과든 그 키에 유효하게 한다. 먼저 지우면 읽는 쪽이 아무것도 못 찾는 틈이 생긴다.",
        "Atomic writes prevent torn files, and determinism makes either result valid for the key. Deleting first opens a window where readers find nothing."
      ],
      "concept": "concurrent-cache-fill",
      "reference": "https://dvc.org/doc/user-guide/project-structure/internal-files"
    }
  ]
} satisfies AuthoredLesson;
