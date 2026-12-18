import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·상태·UI 증거로 실패 원인을 진단하고 근거 없는 추측을 피한다.",
    "Diagnose failures from concrete logs, states and UI evidence without unsupported guesses."
  ],
  "example": "Broken DAG: [/opt/airflow/dags/sales.py]\nModuleNotFoundError: No module named 'pandas_gbq'",
  "questions": [
    {
      "prompt": [
        "UI에 `Broken DAG: [/dags/sales.py] ModuleNotFoundError: No module named 'pandas_gbq'`. 무엇을 해야 할까?",
        "The UI shows `Broken DAG: [/dags/sales.py] ModuleNotFoundError: No module named 'pandas_gbq'`. What should be fixed?"
      ],
      "choices": [
        [
          "DAG 파일을 파싱·실행하는 환경에 해당 패키지 설치",
          "Install the package in the environment that parses and runs the DAG files"
        ],
        [
          "sales DAG의 retries 늘리기",
          "Increase retries on the sales DAG"
        ],
        [
          "max_active_runs 늘리기",
          "Increase max_active_runs"
        ],
        [
          "Pool 슬롯 늘리기",
          "Add pool slots"
        ]
      ],
      "explanation": [
        "import 단계에서 실패했기 때문에 DAG가 로드되지 않았고 태스크는 실행된 적이 없습니다. retries, 동시성, Pool은 실행 단계의 설정이라 효과가 없습니다.",
        "The file failed at import, so the DAG never loaded and no task ever ran. Retries, concurrency and pools act at run time, so they cannot help."
      ],
      "concept": "airflow-import-errors",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "커스텀 오퍼레이터 인자 `path=\"/raw/{{ ds }}\"`가 로그에 그대로 `/raw/{{ ds }}`로 찍힌다. 원인은?",
        "A custom operator's `path=\"/raw/{{ ds }}\"` appears in the log literally as `/raw/{{ ds }}`. What is the cause?"
      ],
      "choices": [
        [
          "path가 오퍼레이터의 template_fields에 포함되지 않음",
          "path is not listed in the operator's template_fields"
        ],
        [
          "ds가 시간대 설정 때문에 비어 있음",
          "ds is empty because of the timezone setting"
        ],
        [
          "DAG가 일시정지 상태",
          "The DAG is paused"
        ],
        [
          "XCom 값이 너무 커서 잘림",
          "An XCom value was too large and truncated"
        ]
      ],
      "explanation": [
        "Jinja는 template_fields에 등록된 필드만 렌더링합니다. 값이 비었다면 빈 문자열이 찍혔을 텐데 원문이 그대로 남았으니, 렌더링 자체가 일어나지 않은 것입니다.",
        "Jinja renders only fields listed in template_fields. An empty ds would print an empty string, but the raw text survived, so rendering never happened."
      ],
      "concept": "airflow-template-fields",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/operators.html"
    },
    {
      "prompt": [
        "그래프: load=failed, report=upstream_failed. report 코드는 바뀌지 않았다. 먼저 볼 곳은?",
        "Graph: load=failed, report=upstream_failed. report's code is unchanged. Where should you look first?"
      ],
      "choices": [
        [
          "load 태스크의 로그",
          "load's task log"
        ],
        [
          "report 태스크의 코드",
          "report's code"
        ],
        [
          "report의 retries 설정",
          "report's retries setting"
        ],
        [
          "report만 단독 재실행",
          "Rerun report alone"
        ]
      ],
      "explanation": [
        "upstream_failed는 report가 실행되지 않았다는 뜻입니다. 원인은 failed 상태인 load에 있으므로, report를 고치거나 다시 실행해도 해결되지 않습니다.",
        "upstream_failed means report never ran. The cause is in load, which failed, so fixing or rerunning report changes nothing."
      ],
      "concept": "airflow-diagnose-upstream-failed",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "분기 후 path_a 성공, path_b skipped. 합류 태스크 join(기본 규칙)도 skipped다. 고칠 설정은?",
        "After a branch, path_a succeeded and path_b was skipped. The join task (default rule) is also skipped. What setting fixes it?"
      ],
      "choices": [
        [
          "join의 trigger_rule을 none_failed_min_one_success로",
          "Set join's trigger_rule to none_failed_min_one_success"
        ],
        [
          "join의 retries 증가",
          "Increase join's retries"
        ],
        [
          "path_b에 depends_on_past=True",
          "Set depends_on_past=True on path_b"
        ],
        [
          "DAG의 max_active_runs 증가",
          "Increase the DAG's max_active_runs"
        ]
      ],
      "explanation": [
        "기본 all_success 규칙에서는 upstream의 skip이 합류 태스크까지 전파됩니다. 실패가 없고 성공이 하나라도 있으면 실행되는 규칙으로 바꿔야 합니다.",
        "Under the default all_success rule, an upstream skip propagates to the join. Use a rule that runs when nothing failed and at least one upstream succeeded."
      ],
      "concept": "airflow-branch-join-trigger-rule",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "태스크가 오래 scheduled 상태다. Pools 화면에서 그 태스크의 Pool 열린 슬롯이 0이다. 가장 근거 있는 해석은?",
        "A task sits in scheduled for a long time. The Pools view shows 0 open slots in its pool. What is the best-supported reading?"
      ],
      "choices": [
        [
          "Pool 슬롯이 반환되길 기다리는 중",
          "It is waiting for a slot in its pool to free up"
        ],
        [
          "DAG 파일에 문법 오류가 있음",
          "The DAG file has a syntax error"
        ],
        [
          "태스크 코드가 조용히 실패함",
          "The task code failed silently"
        ],
        [
          "재시도를 모두 소진함",
          "It has exhausted its retries"
        ]
      ],
      "explanation": [
        "열린 슬롯이 0이라는 것은 동시성 한도에 걸렸다는 직접 증거입니다. 문법 오류였다면 DAG가 로드되지 않았을 것이고, 실패했다면 failed나 up_for_retry 상태로 보였을 것입니다.",
        "Zero open slots is direct evidence of a concurrency limit. A syntax error would stop the DAG from loading, and a code failure would show failed or up_for_retry."
      ],
      "concept": "airflow-pool-starvation",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/administration-and-deployment/pools.html"
    },
    {
      "prompt": [
        "extract 로그에 반환값이 있다. 하위 태스크의 `ti.xcom_pull(task_ids=\"extract_data\")`는 None. extract의 task_id는 \"extract\"다. 원인은?",
        "extract's log shows a returned value. Downstream, `ti.xcom_pull(task_ids=\"extract_data\")` returns None. extract's task_id is \"extract\". Why?"
      ],
      "choices": [
        [
          "pull하는 task_ids가 실제 task_id와 다름",
          "The pulled task_ids does not match the real task_id"
        ],
        [
          "XCom은 문자열을 저장할 수 없음",
          "XCom cannot store strings"
        ],
        [
          "extract의 retries가 부족함",
          "extract has too few retries"
        ],
        [
          "Pool이 XCom을 막음",
          "The pool blocks XCom"
        ]
      ],
      "explanation": [
        "값이 push된 것은 로그로 확인됐습니다. 남은 차이는 조회하는 키뿐이고, 존재하지 않는 task_id로 조회하면 None이 반환됩니다.",
        "The log proves the value was pushed. The only remaining difference is the lookup key, and pulling by a task_id that does not exist returns None."
      ],
      "concept": "airflow-xcom-pull-mismatch",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/xcoms.html"
    },
    {
      "prompt": [
        "로그: attempt 1, 2에서 `ConnectionError` 후 UP_FOR_RETRY, attempt 3에서 같은 오류 후 FAILED. 해석은?",
        "Log: attempts 1 and 2 hit `ConnectionError` then UP_FOR_RETRY; attempt 3 hits it again then FAILED. What does this show?"
      ],
      "choices": [
        [
          "재시도를 모두 소진했고 원인은 반복된 ConnectionError",
          "Retries were exhausted; the cause is the repeated ConnectionError"
        ],
        [
          "스케줄러가 멈춰 태스크가 실행되지 않음",
          "The scheduler stopped, so the task never ran"
        ],
        [
          "DAG가 일시정지됨",
          "The DAG was paused"
        ],
        [
          "하위 태스크가 실패를 일으킴",
          "A downstream task caused the failure"
        ]
      ],
      "explanation": [
        "세 번의 시도 모두 실행됐고 같은 오류를 냈습니다. 스케줄러나 일시정지 문제였다면 시도 기록 자체가 없었을 것입니다. 다음으로 대상 서비스의 연결 상태를 확인해야 합니다.",
        "All three attempts ran and hit the same error. A scheduler or pause problem would leave no attempts at all. Next, check connectivity to the target service."
      ],
      "concept": "airflow-read-retry-logs",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "DAG 처리 통계에서 sales.py 파싱이 매우 느리다. 파일 최상단에 `requests.get(API)`와 `Variable.get(\"cfg\")`가 있다. 조치는?",
        "DAG processing stats show sales.py parses very slowly. Its top level calls `requests.get(API)` and `Variable.get(\"cfg\")`. What helps?"
      ],
      "choices": [
        [
          "이 호출들을 태스크 함수 안이나 템플릿으로 옮김",
          "Move these calls inside task callables or into templates"
        ],
        [
          "태스크 retries 증가",
          "Increase task retries"
        ],
        [
          "워커 수 증가",
          "Add more workers"
        ],
        [
          "catchup을 False로",
          "Set catchup=False"
        ]
      ],
      "explanation": [
        "최상단 코드는 실행할 때가 아니라 파일을 파싱할 때마다 돌아갑니다. 워커나 재시도는 파싱 단계와 무관하므로 효과가 없습니다.",
        "Top-level code runs on every parse of the file, not when tasks run. Workers and retries act at execution time, so they do not help."
      ],
      "concept": "airflow-top-level-code",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "2026-01-01 구간을 재처리했는데 오늘 날짜 파티션이 다시 적재됐다. 코드는 `datetime.now()`로 파티션을 고른다. 고칠 방향은?",
        "Reprocessing the 2026-01-01 interval reloaded today's partition. The code picks the partition with `datetime.now()`. What is the fix?"
      ],
      "choices": [
        [
          "run의 data_interval_start나 논리 날짜로 파티션 선택",
          "Choose the partition from the run's data_interval_start or logical date"
        ],
        [
          "retries를 0으로",
          "Set retries to 0"
        ],
        [
          "max_active_runs를 1로",
          "Set max_active_runs to 1"
        ],
        [
          "Executor 변경",
          "Change the executor"
        ]
      ],
      "explanation": [
        "now()는 실제 실행 시각이라 어떤 run이든 오늘 데이터를 고릅니다. run의 구간 값을 써야 과거 구간을 재처리할 때 올바른 날짜가 선택됩니다.",
        "now() is the wall-clock time, so every run picks today. Using the run's interval values selects the right date when reprocessing a past interval."
      ],
      "concept": "airflow-data-interval-not-now",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "태스크 로그 끝: `Task exited with return code Negsignal.SIGKILL`. 근거에 맞는 다음 단계는?",
        "The task log ends with `Task exited with return code Negsignal.SIGKILL`. What next step fits the evidence?"
      ],
      "choices": [
        [
          "외부에서 신호로 종료됐으니 워커 메모리 한도·시스템 로그로 원인 확인",
          "It was killed by an external signal; check worker memory limits and system logs for the cause"
        ],
        [
          "Python 문법 오류이니 코드 수정",
          "It is a Python syntax error; fix the code"
        ],
        [
          "의존성 화살표가 잘못됨",
          "The dependency arrows are wrong"
        ],
        [
          "XCom 키 이름이 틀림",
          "The XCom key name is wrong"
        ]
      ],
      "explanation": [
        "SIGKILL은 프로세스가 외부에서 강제 종료됐다는 사실만 알려 줍니다. 메모리 초과가 흔한 원인이지만 단정하지 말고 리소스 지표와 시스템 로그로 확인해야 합니다. 문법 오류였다면 traceback이 남았을 것입니다.",
        "SIGKILL only shows the process was killed from outside. Memory limits are a common cause, but confirm with resource metrics and system logs before concluding. A syntax error would leave a traceback."
      ],
      "concept": "airflow-sigkill-diagnosis",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    }
  ]
} satisfies AuthoredLesson;
