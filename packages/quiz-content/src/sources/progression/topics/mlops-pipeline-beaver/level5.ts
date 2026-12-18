import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "여러 제약을 함께 따져 실행 가능한 계획과 그 검증 방법을 고른다",
    "Weigh several constraints to choose an actionable plan and how to verify it"
  ],
  "example": "constraint         | value\nnightly window     | 4 h\nfull run           | 3 h 10 m\nunchanged prep     | 40 m\naudit reproduction | any run\ndeterministic GPU  | +30% time",
  "questions": [
    {
      "prompt": [
        "학습이 계속 행이 추가되는 테이블을 읽고, 감사인은 어떤 실행이든 재현해야 한다. 실행마다 테이블을 복사하기엔 비용이 너무 크다. 맞는 계획과 검증은?",
        "Training reads a table that keeps receiving rows; auditors must reproduce any run. Copying the table per run is too costly. Which plan and verification fit?"
      ],
      "choices": [
        [
          "실행마다 스냅샷·버전 ID로 읽고 기록한다. 다시 읽어 행 수와 해시가 맞는지 검증한다",
          "Read via a snapshot/version ID recorded per run; verify by re-reading it and matching row count and hash"
        ],
        [
          "실시간 테이블을 조회하고 쿼리 문장만 기록한다",
          "Query the live table and record only the query text"
        ],
        [
          "매 실행 전체 테이블을 복사하고 파일 크기로 검증한다",
          "Copy the full table every run and verify by file size"
        ],
        [
          "학습 중 적재를 멈추고 시각으로 검증한다",
          "Pause ingestion during training and verify by timestamp"
        ]
      ],
      "explanation": [
        "쿼리 문장만으로는 나중에 다른 행이 나온다. 전체 복사는 비용 제약을 어기고, 적재 중단은 다른 사용자를 해치면서도 무엇을 읽었는지 증명하지 못한다.",
        "Query text alone returns different rows later. Full copies break the cost limit, and pausing ingestion harms other users without proving what was read."
      ],
      "concept": "snapshot-reads",
      "reference": "https://iceberg.apache.org/docs/latest/spark-queries/#time-travel"
    },
    {
      "prompt": [
        "예시 표 기준: 3시간 10분 야간 실행이 4시간 창 안에서 여유를 남겨야 하고 prep은 자주 그대로다. 오래된 prep 위험 없이 시간을 줄이는 계획은?",
        "Per the example table: the 3 h 10 m nightly run must leave margin in a 4 h window, and prep is often unchanged. Which plan cuts time without risking stale prep?"
      ],
      "choices": [
        [
          "데이터·코드·매개변수·환경으로 키를 만든 prep 캐시. 매주 캐시 없이 실행해 출력 해시를 비교한다",
          "Cache prep keyed on data, code, params and environment; run it uncached weekly and compare output hashes"
        ],
        [
          "어제 실행이 성공했으면 prep을 건너뛴다",
          "Skip prep whenever yesterday's run succeeded"
        ],
        [
          "코드 커밋만으로 키를 만든 prep 캐시",
          "Cache prep keyed on the code commit only"
        ],
        [
          "같은 밤 데이터로 prep과 학습을 병렬 실행한다",
          "Run prep and training in parallel on the same night's data"
        ]
      ],
      "explanation": [
        "완전한 키는 입력이 정말 같을 때만 40분을 아끼고, 캐시 없는 실행이 키를 점검한다. 성공 기반 건너뛰기와 커밋만의 키는 데이터·환경 변화를 놓치며, 학습은 자기 입력 단계와 겹칠 수 없다.",
        "A complete key saves the 40 min only when inputs truly match, and the uncached run audits the key. Success-based skips and commit-only keys miss data or environment changes; training cannot overlap its own input step."
      ],
      "concept": "verified-caching-plan",
      "reference": "https://dvc.org/doc/user-guide/pipelines/run-cache",
      "includeExample": true
    },
    {
      "prompt": [
        "결정적 GPU 모드는 학습 시간을 30% 늘린다. 엔지니어는 재현 가능한 디버깅이 필요하고 야간 창은 +30%를 감당할 수 없다. 둘을 균형 있게 맞추는 계획은?",
        "Deterministic GPU mode adds 30% to training time. Engineers need reproducible debugging, but the nightly window cannot absorb +30%. Which plan balances both?"
      ],
      "choices": [
        [
          "야간은 빠른 모드와 지표 허용 범위로 돌리고, 축소된 결정적 설정을 CI에서 실행해 회귀를 잡는다",
          "Run nightly in fast mode with metric tolerance bands; run a reduced deterministic config in CI to catch regressions"
        ],
        [
          "모든 곳에 결정적 모드를 쓰고 시간 창을 늘린다",
          "Use deterministic mode everywhere and extend the window"
        ],
        [
          "모든 곳에 빠른 모드를 쓰고 지표 변화를 모두 잡음으로 본다",
          "Use fast mode everywhere and treat every metric change as noise"
        ],
        [
          "변동을 일정하게 하려고 시드를 끈다",
          "Turn off seeds to make variation consistent"
        ]
      ],
      "explanation": [
        "시간 창은 고정 제약이라 전면 결정성은 맞지 않는다. 모든 변화를 무시하면 실제 회귀가 숨으며, 허용 범위는 반복 실행에서 정한다.",
        "The window is a hard constraint, so full determinism does not fit. Ignoring every change hides real regressions; tolerance bands come from repeated runs."
      ],
      "concept": "determinism-cost-tradeoff",
      "reference": "https://pytorch.org/docs/stable/notes/randomness.html"
    },
    {
      "prompt": [
        "fetch 단계가 API 오류로 야간의 약 5%에서 실패하고, 후속 단계는 논리 날짜별 웨어하우스 파티션을 쓴다. 맞는 계획과 시험은?",
        "A fetch step fails on about 5% of nights from API errors; downstream writes one warehouse partition per logical date. Which plan and test fit?"
      ],
      "choices": [
        [
          "fetch만 백오프로 재시도하고 가져온 자료를 불변 스냅샷으로 두며 날짜 파티션을 덮어쓴다. 실패를 주입해 행 수를 확인한다",
          "Retry only fetch with backoff, keep fetched data as an immutable snapshot, overwrite partitions by date; inject a failure and check row counts"
        ],
        [
          "전체 파이프라인을 세 번 재시도하고 결과를 덧붙인다",
          "Retry the whole pipeline three times and append the results"
        ],
        [
          "재시도를 끄고 실패마다 엔지니어를 호출한다",
          "Disable retries and page an engineer on every failure"
        ],
        [
          "호출을 줄이려고 API 응답을 영원히 캐시한다",
          "Cache the API response forever to avoid calls"
        ]
      ],
      "explanation": [
        "범위를 좁힌 재시도가 일시 오류를 처리하고, 스냅샷은 재실행이 같은 입력을 읽게 하며, 덮어쓰기는 재실행을 멱등하게 한다. 전체 재시도 후 덧붙이면 행이 중복되고 영구 캐시는 오래된 자료를 준다.",
        "Scoped retries absorb transient errors, snapshots make reruns read the same input, and overwrites keep reruns idempotent. Whole-pipeline appends duplicate rows; a permanent cache serves stale data."
      ],
      "concept": "transient-failure-plan",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "'AUC ≥ 0.85' 관문이 모델에 문제가 없는데도 5일 중 하루를 막고, 재실행 간 AUC는 ±0.01 흔들린다. 관리자는 관문을 끄자고 한다. 보호를 유지하는 계획은?",
        "A gate 'AUC ≥ 0.85' blocks 1 night in 5 although models are fine; AUC varies ±0.01 between reruns. Leadership proposes disabling it. Which plan keeps protection?"
      ],
      "choices": [
        [
          "같은 평가 세트에서 현재 모델과 비교하되 재실행 분산으로 여유를 정한다. 과거 판정을 다시 돌려 확인한다",
          "Compare to the current model on the same eval set with a margin set from rerun variance; replay past decisions to check"
        ],
        [
          "분산이 사라질 때까지 관문을 끈다",
          "Disable the gate until the variance disappears"
        ],
        [
          "임계값을 영구히 0.70으로 낮춘다",
          "Lower the threshold to 0.70 permanently"
        ],
        [
          "한 번 통과할 때까지 재실행한 뒤 승격한다",
          "Rerun until one run passes, then promote"
        ]
      ],
      "explanation": [
        "통과할 때까지 재실행하면 운 좋은 잡음을 고르게 된다. 분산 기반 여유를 둔 기준 비교는 실제 회귀를 계속 막고, 과거 판정 재생은 잘못된 차단 비율을 확인한다.",
        "Rerunning until a pass selects lucky noise. A baseline comparison with a variance-based margin still blocks real regressions, and replaying history checks the false-block rate."
      ],
      "concept": "noise-aware-gate",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "보안팀은 라이브러리를 제때 업데이트하라고 하고, 떠다니는 버전 때문에 학습이 두 번 깨졌다. 두 요구를 모두 맞추는 계획은?",
        "Security wants timely library updates, while floating versions have broken training twice. Which plan meets both needs?"
      ],
      "choices": [
        [
          "전체 잠금을 유지하고, 정기 작업이 PR로 갱신하며 재빌드·평가 회귀 검사를 통과해야 병합한다",
          "Keep a full lock; a scheduled job refreshes it in a PR that must pass rebuild and eval-regression checks before merge"
        ],
        [
          "자동으로 업데이트되도록 고정을 모두 푼다",
          "Unpin everything so updates arrive automatically"
        ],
        [
          "잠금을 영구히 동결하고 보안 업데이트를 건너뛴다",
          "Freeze the lock forever and skip security updates"
        ],
        [
          "학습 호스트에서 라이브러리를 직접 업데이트한다",
          "Update libraries directly on the training hosts"
        ]
      ],
      "explanation": [
        "업데이트가 기습이 아니라 검토된 변경으로 들어온다. 고정 해제는 같은 고장을 되풀이하고, 동결은 보안을 무시하며, 호스트 직접 수정은 기록에 남지 않는다.",
        "Updates arrive as reviewed changes rather than surprises. Unpinning repeats the breakage, freezing ignores security, and host edits go unrecorded."
      ],
      "concept": "controlled-lock-refresh",
      "reference": "https://pip.pypa.io/en/stable/topics/repeatable-installs/"
    },
    {
      "prompt": [
        "특징 버그가 90일 치에 영향을 줬다. 작업자 6개 풀에서 재처리하는 동안 일일 실행도 계속되어야 한다. 가장 안전한 계획은?",
        "A feature bug affected 90 days. Daily runs must continue during a backfill on a 6-worker pool. Which plan is safest?"
      ],
      "choices": [
        [
          "고정한 수정 커밋으로 별도 출력 영역에 동시성을 제한해 재처리하고, 날짜별 건수 검증 후 교체한다",
          "Backfill from a pinned fix commit into a separate output namespace with capped concurrency; swap after per-day counts validate"
        ],
        [
          "모든 작업자로 90일을 한꺼번에 제자리 재실행한다",
          "Rerun all 90 days in place at once on every worker"
        ],
        [
          "새 날짜만 고치고 과거는 그대로 둔다",
          "Fix only new days and leave history as is"
        ],
        [
          "재처리 동안 일일 실행을 멈추고 main 최신 코드를 쓴다",
          "Pause daily runs for the whole backfill and use main's latest code"
        ]
      ],
      "explanation": [
        "커밋 고정은 실행된 코드를 확정하고, 별도 영역은 검증 전까지 읽는 쪽에 일관된 자료를 주며, 동시성 제한은 일일 실행 자리를 남긴다. main 최신은 재처리 도중 바뀔 수 있다.",
        "Pinning the commit fixes what code ran; a separate namespace keeps readers on consistent data until validated; capped concurrency leaves room for daily runs. 'main latest' can change mid-backfill."
      ],
      "concept": "safe-backfill",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html"
    },
    {
      "prompt": [
        "팀 B가 관리하는 공용 전처리 단계를 팀 A가 쓴다. B의 변경이 A의 모델을 조용히 바꿨다. 재발을 막는 계획은?",
        "Team B maintains a shared preprocessing step used by team A. A change by B silently shifted A's model. Which plan prevents a repeat?"
      ],
      "choices": [
        [
          "단계 출력을 버전으로 관리하고, A는 버전을 고정한 채 새 버전에 계약 테스트를 돌린 뒤 올린다",
          "Version the step's outputs; A pins a version and runs contract tests against new ones before upgrading"
        ],
        [
          "팀 B가 단계를 바꾸지 못하게 한다",
          "Forbid team B from changing the step"
        ],
        [
          "A가 B의 코드를 복사하고 다시 맞추지 않는다",
          "Let A copy B's code and never resync"
        ],
        [
          "출시 후 채팅으로 변경을 알린다",
          "Announce changes in chat after release"
        ]
      ],
      "explanation": [
        "버전 관리로 B는 계속 개선하고 A는 의도적으로 올린다. 금지는 수정까지 막고, 복사본은 점점 어긋나며, 사후 공지는 조용한 변화를 막지 못한다.",
        "Versioning lets B keep improving while A upgrades deliberately. A ban blocks fixes, a fork drifts, and after-the-fact notices do not stop silent shifts."
      ],
      "concept": "shared-step-versioning",
      "reference": "https://www.kubeflow.org/docs/components/pipelines/user-guides/components/"
    },
    {
      "prompt": [
        "하이퍼파라미터 탐색이 100번 시도하며, 시도마다 같은 스냅샷으로 30분짜리 prep을 다시 돌린 뒤 10분 학습한다. 파이프라인을 어떻게 나누고 무엇으로 확인할까?",
        "A sweep runs 100 trials; each reruns a 30-min prep on the same snapshot before 10-min training. How should the pipeline be split, and what confirms it?"
      ],
      "choices": [
        [
          "prep을 캐시 단계로 한 번 실행하고 학습만 탐색한다. 모든 시도가 같은 prep 결과물 해시를 참조하는지 확인한다",
          "Run prep once as a cached stage and sweep only training; check every trial references one prep artifact hash"
        ],
        [
          "시도를 독립시키려고 시도마다 prep을 실행한다",
          "Run prep per trial to keep trials independent"
        ],
        [
          "prep을 학습에 합쳐 한 단계로 만든다",
          "Merge prep into training as a single stage"
        ],
        [
          "시간을 줄이려고 시도를 10번으로 줄인다",
          "Cut the sweep to 10 trials to save time"
        ]
      ],
      "explanation": [
        "같은 prep을 반복하면 50시간이 낭비되며, 공유하면 시도 간 비교 가능성도 높아진다. 독립성은 반복 prep이 아니라 기록된 매개변수와 시드에서 나온다.",
        "Repeating identical prep wastes 50 hours; sharing it also keeps trials comparable. Independence comes from recorded params and seeds, not repeated prep."
      ],
      "concept": "sweep-stage-split",
      "reference": "https://dvc.org/doc/user-guide/experiment-management"
    },
    {
      "prompt": [
        "운영 모델이 지난달 실행보다 나빠졌고 두 실행의 계보 기록이 있다. 가장 결정적인 조사 계획은?",
        "The production model regressed versus last month's run, and lineage records exist for both. Which investigation plan is most decisive?"
      ],
      "choices": [
        [
          "데이터 해시·커밋·잠금·이미지 다이제스트·매개변수·시드를 비교하고, 옛 지표를 재현한 뒤 한 요인씩 바꾼다",
          "Diff data hash, commit, lock, image digest, params and seed; reproduce the old metric, then swap one factor at a time"
        ],
        [
          "최신 데이터로 다시 학습해 비교한다",
          "Retrain on the newest data and compare"
        ],
        [
          "코드를 되돌리고 원인을 코드로 간주한다",
          "Roll back the code and assume the code was the cause"
        ],
        [
          "시간을 아끼려고 다른 요인을 한꺼번에 바꾼다",
          "Swap all differing factors at once to save time"
        ]
      ],
      "explanation": [
        "기준 지표를 먼저 재현하면 설정이 충실함이 증명되고, 한 요인씩 바꾸면 변화를 원인에 돌릴 수 있다. 한꺼번에 바꾸면 원인을 가를 수 없다.",
        "Reproducing the baseline first proves the setup is faithful, and isolated swaps attribute the change. Changing everything at once cannot separate causes."
      ],
      "concept": "regression-bisection",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    }
  ]
} satisfies AuthoredLesson;
