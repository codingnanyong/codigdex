import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "경계 조건·예외·동시성에서 Airflow가 어떻게 동작하는지 검증한다.",
    "Verify Airflow behavior at edge cases, exceptions and concurrency boundaries."
  ],
  "example": "[a, b] >> [c, d]           # TypeError\ncross_downstream([a, b], [c, d])  # a,b -> c,d",
  "questions": [
    {
      "prompt": [
        "`[a, b] >> [c, d]`를 그대로 쓰면?",
        "What happens if you write `[a, b] >> [c, d]` as is?"
      ],
      "choices": [
        [
          "리스트끼리 >>는 지원되지 않아 오류. cross_downstream을 사용",
          "An error, since list >> list is unsupported; use cross_downstream"
        ],
        [
          "a·b에서 c·d로 4개 의존성이 생성됨",
          "It creates all 4 edges from a,b to c,d"
        ],
        [
          "a>>c, b>>d처럼 짝지어 연결",
          "It pairs them as a>>c and b>>d"
        ],
        [
          "c·d가 a·b보다 먼저 실행",
          "c and d run before a and b"
        ]
      ],
      "explanation": [
        ">>는 태스크와 리스트 사이에서만 동작하고, 리스트끼리는 Python에서 오류가 납니다. 모든 조합을 연결하려면 cross_downstream을 써야 합니다.",
        "`>>` works between a task and a list; list-to-list raises a Python error. Use cross_downstream to connect every pair."
      ],
      "concept": "airflow-cross-downstream",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "상위 태스크가 빈 리스트 []를 반환했고 `process.expand(file=...)`가 그 값을 받는다. process는?",
        "An upstream returns an empty list [] and `process.expand(file=...)` maps over it. What happens to process?"
      ],
      "choices": [
        [
          "인스턴스가 생기지 않고 skipped",
          "No instances are created and it is marked skipped"
        ],
        [
          "빈 입력으로 인스턴스 1개 실행",
          "One instance runs with empty input"
        ],
        [
          "failed",
          "It fails"
        ],
        [
          "입력이 생길 때까지 계속 대기",
          "It waits until input appears"
        ]
      ],
      "explanation": [
        "길이가 0인 입력이면 매핑된 태스크는 만들어지지 않고 skipped가 됩니다. 이어지는 태스크는 트리거 규칙에 따라 skip 영향을 받을 수 있습니다.",
        "A zero-length input creates no mapped instances, and the task is skipped. Downstream tasks may then be affected by the skip, depending on their trigger rules."
      ],
      "concept": "airflow-mapping-empty-input",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/dynamic-task-mapping.html"
    },
    {
      "prompt": [
        "retries=3인 태스크가 입력 검증 실패 시 `AirflowFailException`을 던졌다. 결과는?",
        "A task with retries=3 raises `AirflowFailException` on invalid input. What happens?"
      ],
      "choices": [
        [
          "재시도 없이 즉시 failed",
          "It fails immediately without retrying"
        ],
        [
          "3번 더 재시도",
          "It retries 3 more times"
        ],
        [
          "skipped",
          "It is skipped"
        ],
        [
          "up_for_retry에서 무기한 대기",
          "It stays up_for_retry indefinitely"
        ]
      ],
      "explanation": [
        "AirflowFailException은 재시도가 남아 있어도 바로 실패시키는 예외입니다. skipped로 만들려면 AirflowSkipException을 써야 합니다.",
        "AirflowFailException fails the task at once, even with retries left. Use AirflowSkipException if the goal is a skip."
      ],
      "concept": "airflow-fail-exception",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "execution_timeout=10분, retries=1. 첫 시도가 10분을 넘었다. 이후는?",
        "execution_timeout=10 minutes, retries=1. The first attempt exceeds 10 minutes. What follows?"
      ],
      "choices": [
        [
          "그 시도는 시간 초과로 실패하고 1회 재시도",
          "That attempt fails on timeout and is retried once"
        ],
        [
          "타임아웃은 재시도 대상이 아니라 바로 최종 failed",
          "Timeouts are never retried; it fails for good"
        ],
        [
          "태스크가 skipped",
          "The task is skipped"
        ],
        [
          "DAG run 전체가 시간 초과로 종료",
          "The whole DAG run times out"
        ]
      ],
      "explanation": [
        "execution_timeout을 넘기면 그 시도만 실패로 처리되고 일반 실패처럼 재시도됩니다. DAG run 전체가 종료되지는 않습니다.",
        "Exceeding execution_timeout fails only that attempt, and it is retried like any other failure. The DAG run as a whole does not end."
      ],
      "concept": "airflow-execution-timeout",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "load에 depends_on_past=True. 어제 run의 load는 failed, 오늘 run의 upstream은 성공. 오늘 load는?",
        "load has depends_on_past=True. Yesterday's load failed; today's upstream tasks succeeded. What does today's load do?"
      ],
      "choices": [
        [
          "이전 run의 load가 성공/skip될 때까지 시작되지 않음",
          "It does not start until the previous run's load succeeds or is skipped"
        ],
        [
          "정상 실행",
          "It runs normally"
        ],
        [
          "즉시 failed",
          "It fails immediately"
        ],
        [
          "skipped",
          "It is skipped"
        ]
      ],
      "explanation": [
        "depends_on_past는 같은 태스크의 이전 인스턴스 결과를 조건으로 봅니다. 이전 인스턴스가 failed면 오늘 인스턴스는 실패나 skip이 되지 않고 시작 조건을 기다립니다.",
        "depends_on_past checks the same task's previous instance. If that instance failed, today's instance waits for the condition rather than failing or skipping."
      ],
      "concept": "airflow-depends-on-past",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "센서: mode=\"reschedule\", soft_fail=True, timeout=1시간. 1시간 동안 조건이 거짓이었다. 상태는?",
        "A sensor with mode=\"reschedule\", soft_fail=True, timeout=1 hour stays false for the full hour. Final state?"
      ],
      "choices": [
        [
          "skipped",
          "skipped"
        ],
        [
          "failed",
          "failed"
        ],
        [
          "success",
          "success"
        ],
        [
          "무기한 계속 확인",
          "It keeps checking indefinitely"
        ]
      ],
      "explanation": [
        "soft_fail=True이면 타임아웃이 실패 대신 skip이 됩니다. reschedule 모드는 대기 중 워커 슬롯을 비워 둘 뿐 결과 상태에는 영향이 없습니다.",
        "With soft_fail=True, a timeout becomes a skip instead of a failure. Reschedule mode only frees the worker slot while waiting; it does not change the outcome."
      ],
      "concept": "airflow-sensor-soft-fail",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/sensors.html"
    },
    {
      "prompt": [
        "알림 태스크 alert는 trigger_rule=\"one_failed\". 모든 upstream이 성공했다. alert는?",
        "An alert task uses trigger_rule=\"one_failed\". Every upstream succeeded. What happens to alert?"
      ],
      "choices": [
        [
          "실행되지 않고 skipped",
          "It does not run and is skipped"
        ],
        [
          "성공 알림으로 실행",
          "It runs as a success notice"
        ],
        [
          "upstream_failed",
          "It becomes upstream_failed"
        ],
        [
          "다음 실패까지 계속 대기",
          "It waits for a future failure"
        ]
      ],
      "explanation": [
        "upstream이 모두 성공으로 끝나면 one_failed 조건은 더 이상 충족될 수 없으므로 alert는 skipped가 됩니다. 다음 run의 실패를 기다리지는 않습니다.",
        "Once every upstream finishes successfully, one_failed can no longer be met, so alert is skipped. It does not wait for failures in future runs."
      ],
      "concept": "airflow-trigger-rule-one-failed",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "매핑된 인스턴스 3개(retries=2) 중 index 1만 첫 시도에서 실패했다. 재시도 범위는?",
        "Of 3 mapped instances (retries=2), only index 1 fails its first attempt. What gets retried?"
      ],
      "choices": [
        [
          "index 1 인스턴스만 재시도",
          "Only the index 1 instance is retried"
        ],
        [
          "3개 인스턴스 모두 다시 실행",
          "All 3 instances rerun"
        ],
        [
          "DAG run 즉시 failed",
          "The DAG run fails immediately"
        ],
        [
          "index 1은 skipped 처리",
          "Index 1 is marked skipped"
        ]
      ],
      "explanation": [
        "매핑된 인스턴스는 각자 독립된 태스크 인스턴스로 상태와 재시도를 가집니다. 이미 성공한 index 0과 2는 다시 실행되지 않습니다.",
        "Each mapped instance is its own task instance with its own state and retries. Index 0 and 2 already succeeded and do not rerun."
      ],
      "concept": "airflow-mapped-instance-retry",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/dynamic-task-mapping.html"
    },
    {
      "prompt": [
        "load에 max_active_tis_per_dag=1. 서로 다른 날짜의 DAG run 2개가 동시에 load에 도달했다. 결과는?",
        "load has max_active_tis_per_dag=1. Two DAG runs for different dates reach load at the same time. What happens?"
      ],
      "choices": [
        [
          "load 하나만 실행되고 다른 하나는 대기",
          "One load runs; the other waits"
        ],
        [
          "둘 다 동시에 실행",
          "Both run concurrently"
        ],
        [
          "나중 run의 load는 skipped",
          "The later run's load is skipped"
        ],
        [
          "두 run 모두 failed",
          "Both runs fail"
        ]
      ],
      "explanation": [
        "이 설정은 모든 run에 걸쳐 해당 태스크의 동시 실행 수를 제한합니다. 초과분은 실패나 skip이 아니라 대기합니다.",
        "This setting caps concurrent instances of that task across all runs. Extra instances wait; they are not failed or skipped."
      ],
      "concept": "airflow-max-active-tis-per-dag",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/dynamic-task-mapping.html#placing-limits-on-mapped-tasks"
    },
    {
      "prompt": [
        "Pool 크기 3. A는 pool_slots=2, B·C는 각 1, 셋 다 준비됐다. 옳은 것은?",
        "Pool size 3. A uses pool_slots=2; B and C use 1 each. All are ready. Which is true?"
      ],
      "choices": [
        [
          "점유 슬롯이 3을 넘지 않으므로 A는 B·C 둘 다와 동시에 실행될 수 없음",
          "Occupied slots never exceed 3, so A cannot run alongside both B and C"
        ],
        [
          "Pool은 슬롯이 아닌 태스크 수를 세므로 셋 다 실행",
          "All three run, since pools count tasks, not slots"
        ],
        [
          "A는 슬롯 2개가 필요해 절대 실행되지 않음",
          "A never runs because it needs two slots"
        ],
        [
          "순서와 무관하게 B·C는 A가 끝나야 실행",
          "B and C always wait for A, regardless of order"
        ]
      ],
      "explanation": [
        "Pool은 pool_slots 합계로 동시 실행을 제한합니다. A와 B 또는 A와 C(합 3)는 함께 실행될 수 있지만 셋을 합하면 4라서 동시에 실행될 수 없습니다.",
        "A pool limits the sum of pool_slots. A with B, or A with C (total 3), fits, but all three together need 4."
      ],
      "concept": "airflow-pool-slots-weight",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/administration-and-deployment/pools.html"
    }
  ]
} satisfies AuthoredLesson;
