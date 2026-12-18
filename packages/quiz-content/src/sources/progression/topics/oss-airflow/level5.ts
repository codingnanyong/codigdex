import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "여러 제약을 묶어 실행 가능한 Airflow 설계를 고르고 검증 방법까지 정한다.",
    "Integrate multiple constraints into an actionable Airflow plan with a way to verify it."
  ],
  "example": "| Constraint             | Choice                         |\n| API: max 5 concurrent  | pool \"api\" slots=5             |\n| 200 files/day          | process.expand(file=files)     |\n| rerun-safe loads       | overwrite partition by interval|",
  "questions": [
    {
      "prompt": [
        "일 단위 적재: 재시도 켜짐, 과거 일자 재처리 필요, 대상 테이블은 날짜 파티션. 재실행해도 중복이 없게 하는 계획과 검증은?",
        "Daily load: retries on, past days must be reprocessable, target table partitioned by date. Which plan avoids duplicates on rerun, and how is it verified?"
      ],
      "choices": [
        [
          "run의 구간 날짜로 해당 파티션을 덮어쓰기/병합하고, 같은 날짜를 두 번 실행해 행 수가 같은지 확인",
          "Overwrite/merge the partition keyed by the run's interval date; run the same date twice and compare row counts"
        ],
        [
          "그대로 append하고 월말에 중복 제거 작업 실행",
          "Keep appending and run a dedup job at month end"
        ],
        [
          "중복을 막기 위해 retries를 0으로",
          "Set retries to 0 to prevent duplicates"
        ],
        [
          "파티션을 datetime.now()로 고르고 결과를 눈으로 확인",
          "Pick the partition with datetime.now() and eyeball the result"
        ]
      ],
      "explanation": [
        "재시도와 재처리는 같은 구간을 여러 번 실행하게 되므로, 구간 키로 덮어쓰는 멱등성이 필요합니다. 재시도를 끄면 일시적 오류에 대한 복구를 잃고, 월말 중복 제거는 그 사이에 잘못된 데이터를 노출합니다.",
        "Retries and reprocessing both execute the same interval again, so the load must be idempotent by overwriting on the interval key. Disabling retries gives up recovery from transient errors, and a month-end dedup leaves bad data visible until then."
      ],
      "concept": "airflow-idempotent-load-plan",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "하루 200개 파일을 외부 API로 처리. API는 여러 DAG를 합쳐 동시 5건까지 허용, 일시 오류 있음. 계획은?",
        "200 files/day go through an external API allowing 5 concurrent calls across all DAGs, with transient errors. Which plan fits?"
      ],
      "choices": [
        [
          "파일별 동적 매핑 + 슬롯 5개 Pool 공유 + retries·retry_delay, Pool 화면에서 실행 수 ≤5 확인",
          "Map over files, share a 5-slot pool, add retries with retry_delay; confirm ≤5 running in the Pools view"
        ],
        [
          "DAG마다 max_active_runs=5만 설정",
          "Only set max_active_runs=5 on each DAG"
        ],
        [
          "한 태스크에서 200개를 순차 처리하고 재시도 없음",
          "Loop over all 200 in one task with no retries"
        ],
        [
          "파일마다 별도 DAG 200개 생성",
          "Generate 200 separate DAGs, one per file"
        ]
      ],
      "explanation": [
        "Pool은 여러 DAG에 걸친 동시 호출 수를 제한하고, 매핑은 파일 단위로 따로 재시도할 수 있게 합니다. max_active_runs는 DAG 하나의 run 수만 제한하므로 API 한도를 지킬 수 없습니다.",
        "A pool caps concurrent calls across DAGs, and mapping gives each file its own retries. max_active_runs only limits runs of one DAG, so it cannot enforce the API limit."
      ],
      "concept": "airflow-rate-limited-fanout",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/administration-and-deployment/pools.html"
    },
    {
      "prompt": [
        "상위 파일을 최대 6시간 기다려야 하는데 워커 슬롯이 부족하다. 늦으면 알려야 한다. 계획은?",
        "You must wait up to 6 hours for an upstream file, worker slots are scarce, and lateness must alert. Which plan?"
      ],
      "choices": [
        [
          "센서를 reschedule(또는 deferrable)로, timeout=6시간과 실패 알림 설정. 대기 중 슬롯이 비는지 확인",
          "Use a sensor in reschedule (or deferrable) mode with a 6h timeout and failure alert; confirm slots free while waiting"
        ],
        [
          "poke 모드 센서에 긴 timeout",
          "A poke-mode sensor with a long timeout"
        ],
        [
          "PythonOperator 안에서 time.sleep 반복",
          "A time.sleep loop inside a PythonOperator"
        ],
        [
          "매분 실행 DAG로 바꾸고 catchup=True",
          "Run the DAG every minute with catchup=True"
        ]
      ],
      "explanation": [
        "poke 모드나 sleep 반복은 6시간 내내 워커 슬롯을 점유합니다. reschedule과 deferrable 방식은 대기 중 슬롯을 놓아 주고, timeout을 두면 늦을 때 실패로 끝나 알림이 나갑니다.",
        "Poke mode and sleep loops hold a worker slot for all six hours. Reschedule and deferrable modes release it while waiting, and a timeout turns lateness into a failure that triggers the alert."
      ],
      "concept": "airflow-sensor-capacity-plan",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/deferring.html"
    },
    {
      "prompt": [
        "변환 결과가 수 GB 데이터프레임이고 다음 태스크가 이를 쓴다. 단계별 재시도도 유지하고 싶다. 계획은?",
        "A transform produces a multi-GB dataframe for the next task, and per-step retries must remain. Which plan?"
      ],
      "choices": [
        [
          "객체 저장소에 쓰고 경로만 XCom으로 넘김. XCom 값이 작은지 확인",
          "Write it to object storage and pass only the path via XCom; check the XCom value stays small"
        ],
        [
          "데이터프레임을 그대로 반환해 XCom으로 전달",
          "Return the dataframe directly through XCom"
        ],
        [
          "Variable에 데이터를 저장",
          "Store the data in a Variable"
        ],
        [
          "모든 단계를 한 태스크로 합침",
          "Merge all steps into one task"
        ]
      ],
      "explanation": [
        "XCom과 Variable은 메타데이터 DB에 작은 값을 저장하는 용도라 GB 단위 데이터에 맞지 않습니다. 단계를 하나로 합치면 대용량 전달 문제는 사라지지만 단계별 재시도라는 요구를 잃습니다.",
        "XCom and Variables store small values in the metadata database, which does not suit gigabytes of data. Merging the steps avoids the large transfer but drops the per-step retries the plan requires."
      ],
      "concept": "airflow-large-data-handoff",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/xcoms.html"
    },
    {
      "prompt": [
        "start_date가 2년 전인 새 일 단위 DAG를 운영에 배포한다. 원치 않는 대량 run을 막고 필요한 과거 3개월만 채우려면?",
        "A new daily DAG with a start_date 2 years ago goes to production. How do you avoid a flood of runs yet fill only the needed last 3 months?"
      ],
      "choices": [
        [
          "catchup=False를 명시하고, 3개월 범위만 제한된 동시성으로 backfill한 뒤 run 목록 확인",
          "Set catchup=False explicitly, backfill just the 3-month range with limited concurrency, then check the run list"
        ],
        [
          "catchup 기본값에 맡김",
          "Rely on the default catchup value"
        ],
        [
          "start_date를 datetime.now()로",
          "Set start_date to datetime.now()"
        ],
        [
          "run이 쌓이면 나중에 수동 삭제",
          "Delete the runs manually once they pile up"
        ]
      ],
      "explanation": [
        "catchup 기본값은 설정과 버전에 따라 다르므로 명시해야 합니다. 동적인 start_date는 공식적으로 권장되지 않으며, 이미 시작된 run을 지워도 그 사이 발생한 부하는 되돌릴 수 없습니다.",
        "The catchup default depends on config and version, so set it explicitly. A dynamic start_date is discouraged by the docs, and deleting runs after they start cannot undo the load they already caused."
      ],
      "concept": "airflow-rollout-backfill-plan",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html"
    },
    {
      "prompt": [
        "분기 경로 중 하나가 실패하거나 skip돼도 요약 보고는 항상 보내고, 실패는 별도로 즉시 알려야 한다. 설계는?",
        "A summary must always be sent even if a branch path fails or is skipped, and failures need an immediate separate alert. Design?"
      ],
      "choices": [
        [
          "요약 태스크는 trigger_rule=all_done, 실패는 on_failure_callback으로 알림. 강제 실패로 두 경로 테스트",
          "Summary on trigger_rule=all_done, failures alerted via on_failure_callback; test both by forcing a failure"
        ],
        [
          "요약 태스크를 기본 all_success로",
          "Keep the summary on the default all_success"
        ],
        [
          "요약 태스크를 one_success로",
          "Put the summary on one_success"
        ],
        [
          "요약 태스크를 DAG 맨 앞에 둠",
          "Place the summary at the start of the DAG"
        ]
      ],
      "explanation": [
        "all_success나 one_success 규칙에서는 실패나 skip이 있으면 요약이 빠질 수 있습니다. all_done은 어떤 경우에도 실행되며, 콜백으로 보내는 알림은 요약과 별개로 즉시 나갑니다.",
        "all_success or one_success can drop the summary when a path fails or is skipped. all_done always runs, and the callback alert goes out immediately, independent of the summary."
      ],
      "concept": "airflow-always-report-plan",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/administration-and-deployment/logging-monitoring/callbacks.html"
    },
    {
      "prompt": [
        "dev와 prod에서 같은 DAG 코드가 서로 다른 DB 자격증명을 써야 한다. 비밀값은 코드에 두면 안 된다. 계획은?",
        "The same DAG code must use different DB credentials in dev and prod, with no secrets in code. Which plan?"
      ],
      "choices": [
        [
          "환경마다 같은 conn_id로 Connection(또는 secrets backend)을 정의하고, 각 환경에서 연결 테스트",
          "Define the same conn_id per environment as a Connection (or secrets backend); test the connection in each"
        ],
        [
          "코드에서 환경을 if로 나눠 prod 비밀번호 하드코딩",
          "Branch on environment in code and hardcode the prod password"
        ],
        [
          "첫 태스크가 자격증명을 XCom으로 전달",
          "Have the first task pass credentials via XCom"
        ],
        [
          "수동 실행 시 params로 비밀번호 입력",
          "Type the password into params at each manual trigger"
        ]
      ],
      "explanation": [
        "conn_id는 그대로 두고 그 값을 환경별로 바꾸면 코드를 고치지 않아도 됩니다. XCom이나 params에 넣은 비밀값은 메타데이터와 UI에 남습니다.",
        "Keeping the conn_id fixed and varying its value per environment needs no code change. Secrets placed in XCom or params persist in metadata and the UI."
      ],
      "concept": "airflow-multi-env-connections",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/connections.html"
    },
    {
      "prompt": [
        "DAG 수가 늘며 파싱이 느려졌다. 많은 파일이 최상단에서 Variable.get으로 설정을 읽는다. 값은 실행 시점 최신이면 된다. 계획은?",
        "Parsing slows as DAGs grow; many files read config via top-level Variable.get. Values only need to be current at run time. Plan?"
      ],
      "choices": [
        [
          "`{{ var.value.x }}` 템플릿이나 태스크 내부 조회로 옮기고, 변경 전후 파싱 시간 비교",
          "Move to `{{ var.value.x }}` templates or in-task lookups; compare parse times before and after"
        ],
        [
          "워커 수를 늘림",
          "Add more workers"
        ],
        [
          "모든 태스크 retries 증가",
          "Increase retries on every task"
        ],
        [
          "모든 DAG에 catchup=False",
          "Set catchup=False on all DAGs"
        ]
      ],
      "explanation": [
        "값이 실행 시점에만 필요하다면 파싱 때마다 DB를 조회할 이유가 없습니다. 워커, 재시도, catchup은 실행 단계의 설정이라 파싱 비용을 줄이지 못합니다.",
        "If the value is only needed at run time, there is no reason to query the DB on every parse. Workers, retries and catchup act at execution, so they do not reduce parse cost."
      ],
      "concept": "airflow-parse-cost-plan",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "DAG 수정을 배포하기 전에 운영 데이터를 건드리지 않고 특정 날짜 실행을 확인하려 한다. 가장 적절한 검증은?",
        "Before deploying a DAG change, you want to check a specific date's run without touching production data. Best verification?"
      ],
      "choices": [
        [
          "개발 환경에서 해당 날짜로 dag.test() 또는 `airflow dags test` 실행 후 import 오류와 태스크 로그 확인",
          "In a dev environment, run dag.test() or `airflow dags test` for that date, then check import errors and task logs"
        ],
        [
          "운영에 배포하고 다음 스케줄을 기다림",
          "Deploy to production and wait for the next schedule"
        ],
        [
          "문법 검사만 통과하면 배포",
          "Deploy once a syntax lint passes"
        ],
        [
          "운영에서 수동 trigger 후 결과 확인",
          "Trigger it manually in production and inspect"
        ]
      ],
      "explanation": [
        "로컬이나 개발 환경에서 특정 날짜로 한 번 실행해 보면 템플릿, 의존성, 로그를 실제처럼 확인할 수 있습니다. 문법 검사로는 실행 동작을 검증할 수 없고, 운영에서 실행하면 데이터를 건드리게 됩니다.",
        "A one-off run for a specific date in local or dev exercises templates, dependencies and logs realistically. A lint check cannot verify runtime behavior, and running in production touches real data."
      ],
      "concept": "airflow-test-before-deploy",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "새벽에 외부 서비스가 가끔 일시 오류를 낸다. 반면 입력 데이터가 잘못되면 재시도해도 소용없다. 두 경우를 모두 처리하는 계획은?",
        "An external service sometimes errors transiently at night, while bad input data can never succeed on retry. Which plan handles both?"
      ],
      "choices": [
        [
          "일시 오류는 retries와 지연(백오프)으로, 데이터 오류는 AirflowFailException으로 즉시 실패, 실패 콜백으로 알림. 두 경로를 테스트",
          "Retries with delay/backoff for transient errors, AirflowFailException for bad data, alerts via failure callback; test both paths"
        ],
        [
          "모든 오류에 retries=10",
          "retries=10 for every error"
        ],
        [
          "모든 예외를 잡아 성공으로 반환",
          "Catch every exception and return success"
        ],
        [
          "오류가 나면 항상 skip 처리",
          "Always skip the task on any error"
        ]
      ],
      "explanation": [
        "재시도로 고칠 수 없는 데이터 오류까지 재시도하면 시간만 쓰고 알림이 늦어집니다. 예외를 삼키거나 skip으로 바꾸면 실패가 성공이나 skip처럼 보여 아무도 알아채지 못합니다.",
        "Retrying data errors that retries cannot fix wastes time and delays the alert. Swallowing exceptions or converting them to skips hides failures behind success or skip states."
      ],
      "concept": "airflow-error-class-handling",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    }
  ]
} satisfies AuthoredLesson;
