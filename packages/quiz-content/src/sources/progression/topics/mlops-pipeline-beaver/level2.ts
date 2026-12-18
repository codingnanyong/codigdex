import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 설정·일정·숫자로 실제 실행 결과를 예측하고 적용한다",
    "Apply and predict actual outcomes from small configs, schedules and numbers"
  ],
  "example": "prepare (5m) ─┬─ featA (10m) ─┐\n              └─ featB (20m) ─┴─ train (5m)\ntask: retries=1  execution_timeout=10m  retry_delay=5m",
  "questions": [
    {
      "prompt": [
        "prepare → train → evaluate 파이프라인에서 train만 쓰는 params.yaml의 `train.lr`만 0.01→0.02로 바뀌었다. `dvc repro`가 다른 모델을 만든다. 다시 실행되는 단계는?",
        "Pipeline prepare → train → evaluate. Only `train.lr` (used by train alone) changes from 0.01 to 0.02. `dvc repro` produces a different model. Which stages rerun?"
      ],
      "choices": [
        [
          "train과 evaluate. prepare는 건너뛴다",
          "train and evaluate; prepare is skipped"
        ],
        [
          "train만",
          "Only train"
        ],
        [
          "세 단계 모두",
          "All three stages"
        ],
        [
          "dvc.lock을 지우기 전까지는 없다",
          "None until dvc.lock is deleted"
        ]
      ],
      "explanation": [
        "train의 매개변수가 바뀌었고 새 model.pkl은 evaluate의 의존성이라 evaluate도 오래된 상태가 된다. prepare의 의존성은 그대로다.",
        "train's param changed, and its new model.pkl is evaluate's dependency, so evaluate is outdated too. prepare's deps are unchanged."
      ],
      "concept": "incremental-repro",
      "reference": "https://dvc.org/doc/command-reference/repro"
    },
    {
      "prompt": [
        "Airflow 작업이 retries=2이고 매번 실패한다. failed로 끝나기 전까지 몇 번 실행되는가?",
        "An Airflow task has retries=2 and fails on every attempt. How many times does it execute before ending as failed?"
      ],
      "choices": [
        [
          "3번",
          "3 times"
        ],
        [
          "2번",
          "2 times"
        ],
        [
          "1번",
          "1 time"
        ],
        [
          "사람이 멈출 때까지 계속 재시도한다",
          "It keeps retrying until stopped by hand"
        ]
      ],
      "explanation": [
        "retries는 첫 시도 뒤의 추가 시도 수라서 1 + 2 = 3이다. retries를 총 횟수로 읽으면 2가 된다.",
        "retries counts extra attempts after the first, so 1 + 2 = 3. Reading retries as the total gives 2."
      ],
      "concept": "retry-count",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "스크립트 A와 B 모두 `rng = np.random.default_rng(7)`로 시작해 나중에 같은 인덱스 배열을 rng로 섞는다. B는 먼저 초기화용 `rng.random()`을 한 번 뽑는다. B의 섞기 결과는?",
        "Scripts A and B both start with `rng = np.random.default_rng(7)` and later shuffle the same index array with rng. B first draws one `rng.random()` for initialization. What happens to B's shuffle?"
      ],
      "choices": [
        [
          "스트림이 앞으로 진행했으므로 A와 다를 수 있다",
          "It can differ from A's, since B's stream has advanced"
        ],
        [
          "시드가 같으므로 A와 같다",
          "It matches A's, because the seed is identical"
        ],
        [
          "시드를 준 생성기를 재사용해 오류가 난다",
          "It raises an error for reusing a seeded generator"
        ],
        [
          "그날 첫 실행에서만 A와 같다",
          "It matches A's only on the first run of the day"
        ]
      ],
      "explanation": [
        "시드는 시작 상태를 정할 뿐 각 소비자의 결과를 정하지 않는다. 뽑을 때마다 스트림이 진행하므로 뽑기를 추가하거나 순서를 바꾸면 뒤의 값이 바뀐다.",
        "A seed fixes the starting state, not each consumer's result. Every draw advances the stream, so adding or reordering draws changes later values."
      ],
      "concept": "rng-stream-position",
      "reference": "https://numpy.org/doc/stable/reference/random/generator.html"
    },
    {
      "prompt": [
        "캐시 키가 hash(코드 커밋, 데이터 해시, 매개변수)이다. 코드·데이터·매개변수는 그대로 두고 실행 환경의 numpy만 업그레이드한 뒤 다시 실행한다. 결과는?",
        "A cache key is hash(code commit, data hash, params). Only numpy in the runtime environment is upgraded; code, data and params are unchanged. On rerun, what happens?"
      ],
      "choices": [
        [
          "캐시 적중: 옛 numpy로 만든 이전 출력을 재사용한다",
          "Cache hit: the old output built with old numpy is reused"
        ],
        [
          "캐시 미스: 새 numpy로 다시 실행한다",
          "Cache miss: the step reruns with new numpy"
        ],
        [
          "키가 불완전해 실행이 실패한다",
          "The run fails because the key is incomplete"
        ],
        [
          "numpy를 불러오는 단계만 다시 실행한다",
          "Only steps that import numpy rerun"
        ]
      ],
      "explanation": [
        "키가 환경을 포함하지 않으므로 키 안의 무엇도 바뀌지 않았다. 이런 조용한 적중 때문에 키에 잠금 파일이나 이미지 다이제스트를 넣어야 한다.",
        "The key ignores the environment, so nothing in it changed. This silent hit is why the key should include a lock file or image digest."
      ],
      "concept": "cache-key-environment",
      "reference": "https://www.kubeflow.org/docs/components/pipelines/user-guides/core-functions/caching/"
    },
    {
      "prompt": [
        "일일 Airflow 작업이 `dt={{ ds }}`를 읽는다. 2026-12-20에 논리 날짜가 2026-12-17인 실행을 지우고 다시 실행한다. 어느 파티션을 읽는가?",
        "A daily Airflow task reads `dt={{ ds }}`. On 2026-12-20 you clear and rerun the run whose logical date is 2026-12-17. Which partition does it read?"
      ],
      "choices": [
        [
          "dt=2026-12-17",
          "dt=2026-12-17"
        ],
        [
          "dt=2026-12-20",
          "dt=2026-12-20"
        ],
        [
          "dt=2026-12-19",
          "dt=2026-12-19"
        ],
        [
          "가장 최근 파티션",
          "Whichever partition is newest"
        ]
      ],
      "explanation": [
        "{{ ds }}는 실제 시각이 아니라 실행의 논리 날짜로 채워진다. 그래서 재실행이 원래 실행과 같은 입력을 읽는다.",
        "{{ ds }} renders the run's logical date, not the wall-clock date. That makes a rerun read the same input as the original."
      ],
      "concept": "logical-date-templating",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/templates-ref.html"
    },
    {
      "prompt": [
        "단계가 dt=2026-12-17 파티션을 자기 출력 1,000행으로 교체한다. 성공한 뒤 재시도되어 같은 1,000행을 다시 쓴다. 파티션의 행 수는?",
        "A step replaces partition dt=2026-12-17 with its 1,000-row output. After succeeding, it is retried and writes the same 1,000 rows. How many rows does the partition hold?"
      ],
      "choices": [
        [
          "1,000",
          "1,000"
        ],
        [
          "2,000",
          "2,000"
        ],
        [
          "0",
          "0"
        ],
        [
          "재시도마다 1,000행씩 늘어난다",
          "It grows by 1,000 on every retry"
        ]
      ],
      "explanation": [
        "파티션 교체 쓰기는 멱등하다. 추가 쓰기라면 두 배가 되겠지만, 교체가 끝난 뒤 파티션이 비어 있지는 않다.",
        "Replace-partition writes are idempotent; an append would double. A finished replace does not leave the partition empty."
      ],
      "concept": "partition-overwrite",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "같은 행을 담은 두 복사본에 `df.sample(frac=0.8, random_state=1)`을 실행한다. 복사본 B는 다른 행 순서로 읽혔다. 두 결과가 같은 레코드를 고르는가?",
        "`df.sample(frac=0.8, random_state=1)` runs on two copies of the same rows; copy B was loaded in a different row order. Will both select the same records?"
      ],
      "choices": [
        [
          "반드시 그렇지는 않다. 표본 추출 전 안정된 키로 정렬한다",
          "Not necessarily; sort by a stable key before sampling"
        ],
        [
          "그렇다. 행과 시드가 같기 때문이다",
          "Yes, because the rows and seed are identical"
        ],
        [
          "frac만 같으면 그렇다",
          "Yes, as long as frac is the same"
        ],
        [
          "아니다. 시드를 줘도 매번 무작위 행을 고른다",
          "No, a seeded sample still picks random rows every time"
        ]
      ],
      "explanation": [
        "시드는 위치를 고르므로 순서가 바뀌면 같은 위치가 다른 레코드를 가리킨다. 각 복사본 안에서는 여전히 반복 가능하다.",
        "The seed picks positions, so the same positions map to different records when order changes. Each copy is still repeatable on its own."
      ],
      "concept": "row-order-sampling",
      "reference": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.sample.html"
    },
    {
      "prompt": [
        "pip가 `--require-hashes`로 설치한다. 모든 줄에 ==와 해시가 있지만 간접 의존성 하나만 해시가 없다. 결과는?",
        "pip installs with `--require-hashes`. Every line has == and a hash, except one transitive dependency with no hash. What happens?"
      ],
      "choices": [
        [
          "설치가 오류로 중단된다",
          "The install stops with an error"
        ],
        [
          "그 패키지만 검사를 건너뛰고 설치한다",
          "It installs, skipping the check for that package"
        ],
        [
          "패키지를 받아 해시를 자동으로 추가한다",
          "It downloads the package and adds its hash"
        ],
        [
          "해시가 있는 패키지만 설치한다",
          "It installs only the packages that have hashes"
        ]
      ],
      "explanation": [
        "해시 검사 모드는 전부 아니면 전무다. 의존성을 포함한 모든 요구 사항이 고정되고 해시를 가져야 하며, pip가 해시를 채워 주지 않는다.",
        "Hash-checking mode is all-or-nothing: every requirement, including dependencies, must be pinned and hashed. pip never fills hashes in for you."
      ],
      "concept": "hash-checking-mode",
      "reference": "https://pip.pypa.io/en/stable/topics/secure-installs/"
    },
    {
      "prompt": [
        "prepare(5분)가 병렬로 도는 featA(10분)와 featB(20분)에 입력을 주고, train(5분)은 둘 다 필요하다. 작업자가 충분하면 한 실행에 걸리는 시간은?",
        "prepare (5 min) feeds featA (10 min) and featB (20 min), which run in parallel; train (5 min) needs both. With enough workers, how long does a run take?"
      ],
      "choices": [
        [
          "30분",
          "30 min"
        ],
        [
          "40분",
          "40 min"
        ],
        [
          "25분",
          "25 min"
        ],
        [
          "20분",
          "20 min"
        ]
      ],
      "explanation": [
        "경과 시간은 가장 긴 경로를 따른다: 5 + 20 + 5. 모든 단계를 더한 40분은 병렬성을 무시한 값이다.",
        "Wall time follows the longest path: 5 + 20 + 5. Summing every stage gives 40, which ignores parallelism."
      ],
      "concept": "critical-path",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "작업이 execution_timeout=10분, retries=1, retry_delay=5분이고 매 시도가 멈춘 채 응답이 없다. failed로 끝나기까지 대략 얼마나 걸리는가?",
        "A task has execution_timeout=10 min, retries=1, retry_delay=5 min, and every attempt hangs. About how long until it ends as failed?"
      ],
      "choices": [
        [
          "약 25분",
          "About 25 minutes"
        ],
        [
          "약 10분",
          "About 10 minutes"
        ],
        [
          "약 15분",
          "About 15 minutes"
        ],
        [
          "무한히 멈춰 있다",
          "It hangs indefinitely"
        ]
      ],
      "explanation": [
        "각 멈춤은 10분에서 끊긴다: 10 + 대기 5 + 10. 시간 제한이 없으면 멈춘 시도가 재시도에 이르지 못한다.",
        "Each hang is cut off at 10 min: 10 + 5 wait + 10. Without a timeout, a hanging attempt would never reach the retry."
      ],
      "concept": "timeout-retry-budget",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    }
  ]
} satisfies AuthoredLesson;
