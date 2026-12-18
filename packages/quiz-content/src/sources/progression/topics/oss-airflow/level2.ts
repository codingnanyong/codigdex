import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 DAG 설정과 숫자로 실제 실행 결과를 예측·적용한다.",
    "Predict and apply actual outcomes from small DAG configurations and numbers."
  ],
  "example": "[a, b] >> c            # default trigger_rule=all_success\nPool \"api\": slots=2\nprocess.expand(file=[\"a\", \"b\", \"c\"])",
  "questions": [
    {
      "prompt": [
        "retries=3인 태스크가 매번 실패한다. 실패로 끝나기까지 최대 몇 번 실행될까?",
        "A task with retries=3 fails every time. At most how many attempts run before it ends as failed?"
      ],
      "choices": [
        [
          "4번(첫 시도 1 + 재시도 3)",
          "4 (1 initial + 3 retries)"
        ],
        [
          "3번",
          "3"
        ],
        [
          "1번",
          "1"
        ],
        [
          "6번",
          "6"
        ]
      ],
      "explanation": [
        "retries는 첫 시도 이후 추가로 하는 시도의 수입니다. 그래서 3을 총 시도 횟수로 읽으면 하나가 모자랍니다.",
        "retries counts the extra attempts after the first one. Reading 3 as the total number of attempts undercounts by one."
      ],
      "concept": "airflow-retries-count",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "`[a, b] >> c`, c는 기본 트리거 규칙이다. a는 성공, b는 재시도 후 failed. c의 상태는?",
        "`[a, b] >> c` with c on the default trigger rule. a succeeds; b ends failed after retries. What is c's state?"
      ],
      "choices": [
        [
          "upstream_failed로 실행되지 않음",
          "upstream_failed; it does not run"
        ],
        [
          "a만 보고 실행됨",
          "It runs because a succeeded"
        ],
        [
          "skipped",
          "skipped"
        ],
        [
          "b를 다시 기다리며 영원히 대기",
          "It waits forever for b"
        ]
      ],
      "explanation": [
        "기본 all_success는 모든 upstream이 성공해야 합니다. 하나라도 failed면 c는 skipped가 아니라 upstream_failed가 됩니다.",
        "The default all_success requires every upstream task to succeed. Any failed upstream makes c upstream_failed, not skipped."
      ],
      "concept": "airflow-upstream-failed",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "`a >> [b, c]`이고 실행 여유 슬롯이 충분하다. a 성공 후 b와 c는?",
        "`a >> [b, c]` with enough free slots. After a succeeds, what happens to b and c?"
      ],
      "choices": [
        [
          "둘 다 실행 가능해져 병렬로 실행될 수 있음",
          "Both become runnable and can run in parallel"
        ],
        [
          "b가 끝난 뒤 c가 실행",
          "c runs only after b finishes"
        ],
        [
          "c가 끝난 뒤 b가 실행",
          "b runs only after c finishes"
        ],
        [
          "둘 중 하나만 선택되어 실행",
          "Only one of them is chosen to run"
        ]
      ],
      "explanation": [
        "리스트는 b와 c 각각에 대한 a의 의존성일 뿐이고, b와 c 사이에는 순서가 없습니다. 하나만 고르는 동작은 분기 오퍼레이터를 써야 일어납니다.",
        "The list only makes a upstream of b and of c; b and c have no order between them. Choosing just one of them requires a branch operator."
      ],
      "concept": "airflow-fan-out",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "Pool 'api'는 슬롯 2개. pool_slots=1인 태스크 5개가 동시에 준비됐다. 결과는?",
        "Pool 'api' has 2 slots. Five ready tasks each use pool='api', pool_slots=1. What happens?"
      ],
      "choices": [
        [
          "2개가 실행되고 3개는 슬롯이 빌 때까지 대기",
          "2 run; 3 wait until slots free up"
        ],
        [
          "5개 모두 즉시 실행",
          "All 5 run immediately"
        ],
        [
          "2개 실행, 3개는 failed",
          "2 run; 3 are marked failed"
        ],
        [
          "2개 실행, 3개는 skipped",
          "2 run; 3 are skipped"
        ]
      ],
      "explanation": [
        "Pool은 동시 실행을 제한할 뿐 태스크를 실패나 skip으로 만들지 않습니다. 남은 3개는 슬롯이 반환되면 차례로 실행됩니다.",
        "A pool only limits concurrency; it never fails or skips tasks. The other 3 run as slots are released."
      ],
      "concept": "airflow-pool-slots",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/administration-and-deployment/pools.html"
    },
    {
      "prompt": [
        "정리 태스크 cleanup은 trigger_rule=\"all_done\". upstream 하나는 성공, 하나는 failed. cleanup은?",
        "cleanup has trigger_rule=\"all_done\". One upstream succeeded and one failed. What does cleanup do?"
      ],
      "choices": [
        [
          "실행됨",
          "It runs"
        ],
        [
          "upstream_failed",
          "It becomes upstream_failed"
        ],
        [
          "skipped",
          "It is skipped"
        ],
        [
          "실패한 upstream이 성공할 때까지 대기",
          "It waits until the failed upstream succeeds"
        ]
      ],
      "explanation": [
        "all_done은 결과와 관계없이 모든 upstream이 끝나기만 하면 실행됩니다. 그래서 정리 작업에 쓰입니다. upstream_failed는 all_success 같은 규칙에서 나오는 결과입니다.",
        "all_done fires once every upstream task finishes, whatever the outcome, which is why it suits cleanup. upstream_failed is the result under rules like all_success."
      ],
      "concept": "airflow-trigger-rule-all-done",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "`process.expand(file=[\"a\", \"b\", \"c\"])`가 실행되면 무엇이 생길까?",
        "At runtime, what does `process.expand(file=[\"a\", \"b\", \"c\"])` create?"
      ],
      "choices": [
        [
          "같은 DAG run 안에 매핑된 태스크 인스턴스 3개",
          "3 mapped task instances in the same DAG run"
        ],
        [
          "리스트 전체를 받는 인스턴스 1개",
          "1 instance receiving the whole list"
        ],
        [
          "파일마다 DAG run 3개",
          "3 separate DAG runs, one per file"
        ],
        [
          "파일마다 별도 DAG 3개",
          "3 separate DAGs"
        ]
      ],
      "explanation": [
        "동적 태스크 매핑은 입력 원소마다 하나씩 태스크 인스턴스를 같은 DAG run 안에 만듭니다. 리스트를 통째로 넘기려면 expand가 아니라 일반 인자로 전달해야 합니다.",
        "Dynamic task mapping creates one task instance per element, inside the same DAG run. To pass the whole list, use a normal argument instead of expand."
      ],
      "concept": "airflow-dynamic-task-mapping",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/dynamic-task-mapping.html"
    },
    {
      "prompt": [
        "catchup=True, max_active_runs=1인 일 단위 DAG에 밀린 구간 3개가 있다. 어떻게 실행될까?",
        "A daily DAG with catchup=True and max_active_runs=1 has 3 missed intervals. How do they execute?"
      ],
      "choices": [
        [
          "밀린 구간마다 DAG run이 만들어지고 한 번에 하나씩 실행",
          "A DAG run is created for each missed interval and they run one at a time"
        ],
        [
          "세 run이 동시에 실행",
          "All three runs execute concurrently"
        ],
        [
          "가장 최근 구간 하나만 실행",
          "Only the latest interval runs"
        ],
        [
          "밀린 run은 모두 skipped",
          "All missed runs are skipped"
        ]
      ],
      "explanation": [
        "catchup=True이면 밀린 구간마다 run이 생기고, max_active_runs=1이 동시 실행을 1개로 제한합니다. 최근 구간 하나만 실행되는 것은 catchup=False일 때의 동작입니다.",
        "catchup=True creates a run for each missed interval, and max_active_runs=1 limits them to one at a time. Running only the latest interval is the catchup=False behavior."
      ],
      "concept": "airflow-catchup-max-active-runs",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html"
    },
    {
      "prompt": [
        "`BashOperator(bash_command=\"echo {{ ds }}\")`. 논리 날짜(logical date)가 2026-03-05인 run의 출력은?",
        "`BashOperator(bash_command=\"echo {{ ds }}\")`. For a run whose logical date is 2026-03-05, what is printed?"
      ],
      "choices": [
        [
          "2026-03-05",
          "2026-03-05"
        ],
        [
          "문자 그대로 {{ ds }}",
          "The literal text {{ ds }}"
        ],
        [
          "DAG 파일이 파싱된 날짜",
          "The date the DAG file was parsed"
        ],
        [
          "워커가 실행한 시점의 실제 오늘 날짜",
          "The worker's wall-clock date at execution"
        ]
      ],
      "explanation": [
        "bash_command는 템플릿 필드라서 실행 시점에 렌더링되고, ds는 run의 논리 날짜입니다. 실제 실행 날짜와 다를 수 있으며, 그래서 재처리에 안전합니다.",
        "bash_command is a templated field rendered at run time, and ds is the run's logical date. It can differ from the actual run date, which is what makes reprocessing safe."
      ],
      "concept": "airflow-jinja-ds",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/templates-ref.html"
    },
    {
      "prompt": [
        "분기 태스크가 \"path_a\"를 반환했다. 바로 아래에 path_a와 path_b가 있다. path_b는?",
        "A branch task returns \"path_a\". Its direct downstreams are path_a and path_b. What happens to path_b?"
      ],
      "choices": [
        [
          "skipped",
          "It is skipped"
        ],
        [
          "path_a와 함께 실행",
          "It runs alongside path_a"
        ],
        [
          "failed",
          "It fails"
        ],
        [
          "upstream_failed",
          "It becomes upstream_failed"
        ]
      ],
      "explanation": [
        "분기 오퍼레이터는 선택되지 않은 직속 하위 경로를 skipped로 표시합니다. 이것은 실패가 아니므로 failed나 upstream_failed가 되지 않습니다.",
        "A branch operator marks the unchosen direct downstream paths as skipped. That is not a failure, so they do not become failed or upstream_failed."
      ],
      "concept": "airflow-branching",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "TaskFlow: `@task def extract(): return \"/data/f.csv\"`, 그리고 `load(extract())`. load가 받는 값은?",
        "TaskFlow: `@task def extract(): return \"/data/f.csv\"`, then `load(extract())`. What does load receive?"
      ],
      "choices": [
        [
          "XCom으로 전달된 문자열 \"/data/f.csv\"",
          "The string \"/data/f.csv\" passed via XCom"
        ],
        [
          "파일 내용 전체",
          "The full contents of the file"
        ],
        [
          "항상 None",
          "Always None"
        ],
        [
          "extract 태스크 객체 자체",
          "The extract task object itself"
        ]
      ],
      "explanation": [
        "반환값은 XCom에 저장되고 하위 태스크 실행 시 그 값으로 전달됩니다. 파일을 읽어 주지는 않으므로 경로 문자열만 넘어갑니다.",
        "The return value is stored in XCom and passed to the downstream task when it runs. Airflow does not read the file, so only the path string arrives."
      ],
      "concept": "airflow-taskflow-xcom",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/xcoms.html"
    }
  ]
} satisfies AuthoredLesson;
