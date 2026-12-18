import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Airflow의 구성 요소와 기본 동작을 구체적으로 구별한다.",
    "Recognize Airflow's building blocks and their basic behavior."
  ],
  "example": "extract = BashOperator(task_id=\"extract\", bash_command=\"python extract.py\", retries=2)\nextract >> transform >> load",
  "questions": [
    {
      "prompt": [
        "Airflow DAG 파일이 주로 정의하는 것은?",
        "What does an Airflow DAG file primarily define?"
      ],
      "choices": [
        [
          "작업들과 그 실행 순서·일정",
          "Tasks plus their dependency order and schedule"
        ],
        [
          "작업 사이를 계속 흐르는 데이터 행",
          "The data rows continuously streamed between tasks"
        ],
        [
          "결과를 영구 보관하는 데이터베이스 테이블",
          "The database tables that permanently store results"
        ],
        [
          "스케줄러가 재시도 횟수를 정하는 단일 작업",
          "A single task whose retry count the scheduler decides"
        ]
      ],
      "explanation": [
        "DAG는 무엇을 어떤 순서·일정으로 실행할지를 기술합니다. 데이터 자체를 흘리거나 저장하지 않으므로 스트림·테이블로 보면 틀립니다.",
        "A DAG describes what runs, in what order, on what schedule. It does not stream or store the data itself, so the stream and table options are wrong."
      ],
      "concept": "airflow-dag-definition",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "`extract >> transform`은 어떤 순서를 뜻할까?",
        "What order does `extract >> transform` declare?"
      ],
      "choices": [
        [
          "extract가 먼저, transform은 그 다음",
          "extract runs first; transform runs after it"
        ],
        [
          "transform이 먼저, extract는 그 다음",
          "transform runs first; extract runs after it"
        ],
        [
          "두 작업이 순서 없이 동시에 실행",
          "Both run at the same time with no order"
        ],
        [
          "transform 출력이 extract 입력으로 전달",
          "transform's output is fed into extract"
        ]
      ],
      "explanation": [
        "`>>`는 왼쪽을 upstream으로 둡니다. 화살표 방향을 반대로 읽는 실수가 흔하며, 의존성 선언은 데이터 전달과는 별개입니다.",
        "`>>` makes the left side upstream. Reading the arrow backwards is a common mistake, and a dependency does not by itself pass any data."
      ],
      "concept": "airflow-bitshift-dependency",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "DAG 안에 `BashOperator(task_id=\"load\", ...)`를 썼다. 'load'는 무엇일까?",
        "Inside a DAG you write `BashOperator(task_id=\"load\", ...)`. What is 'load'?"
      ],
      "choices": [
        [
          "해당 오퍼레이터로 만든 DAG의 태스크",
          "A task: an instance of that operator in the DAG"
        ],
        [
          "한 날짜에 대한 DAG 실행(DAG run)",
          "A DAG run for one date"
        ],
        [
          "DB 접속 정보를 담은 Connection",
          "A Connection holding database credentials"
        ],
        [
          "동시 실행 수를 제한하는 Pool",
          "A Pool limiting concurrency"
        ]
      ],
      "explanation": [
        "오퍼레이터는 틀이고, DAG 안에서 task_id를 붙여 만든 것은 태스크입니다. DAG run은 DAG 전체의 한 번 실행입니다.",
        "An operator is a template. Instantiating it in a DAG with a task_id creates a task. A DAG run is one execution of the whole DAG, not a single task."
      ],
      "concept": "airflow-operator-vs-task",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/operators.html"
    },
    {
      "prompt": [
        "일 단위 DAG가 3개 날짜로 실행됐고 태스크가 4개다. 특정 날짜의 'load' 한 번 실행을 부르는 이름은?",
        "A daily DAG has run for 3 dates and has 4 tasks. What is one execution of 'load' for one date called?"
      ],
      "choices": [
        [
          "태스크 인스턴스",
          "A task instance"
        ],
        [
          "DAG run",
          "A DAG run"
        ],
        [
          "오퍼레이터",
          "An operator"
        ],
        [
          "타임테이블",
          "A timetable"
        ]
      ],
      "explanation": [
        "DAG run은 날짜별 DAG 전체 실행이고, 그 안의 특정 태스크 실행이 태스크 인스턴스입니다(이 예시에서는 3×4=12개).",
        "A DAG run is the whole DAG for one date. Each task's execution inside it is a task instance (12 in this example)."
      ],
      "concept": "airflow-task-instance",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "파일이 도착할 때까지 기다렸다가 다음 단계로 가야 한다. 이 대기 용도로 설계된 오퍼레이터 종류는?",
        "A step must wait until a file arrives before continuing. Which operator type is designed for this waiting?"
      ],
      "choices": [
        [
          "센서(Sensor)",
          "A Sensor"
        ],
        [
          "분기 오퍼레이터(BranchPythonOperator)",
          "A branch operator (BranchPythonOperator)"
        ],
        [
          "아무 일도 하지 않는 EmptyOperator",
          "An EmptyOperator that does nothing"
        ],
        [
          "슬롯을 나누는 Pool",
          "A Pool that divides slots"
        ]
      ],
      "explanation": [
        "센서는 조건이 참이 될 때까지 확인을 반복하는 오퍼레이터입니다. 분기는 경로를 고르고, EmptyOperator는 기다리지 않습니다.",
        "A Sensor repeatedly checks a condition until it is true. A branch operator chooses a path, and an EmptyOperator does not wait."
      ],
      "concept": "airflow-sensor-purpose",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/sensors.html"
    },
    {
      "prompt": [
        "DAG run과 태스크 인스턴스가 실행 준비됐는지 판단해 실행 대상으로 보내는 구성 요소는?",
        "Which component decides when DAG runs and task instances are ready and submits them for execution?"
      ],
      "choices": [
        [
          "스케줄러",
          "The scheduler"
        ],
        [
          "메타데이터 데이터베이스",
          "The metadata database"
        ],
        [
          "웹 UI",
          "The web UI"
        ],
        [
          "DAG 파일의 import 문",
          "The DAG file's import statements"
        ]
      ],
      "explanation": [
        "스케줄러가 준비 상태를 판단해 실행기로 넘깁니다. 메타데이터 DB는 상태를 저장할 뿐이고, UI는 보여주고 조작하는 곳입니다.",
        "The scheduler decides readiness and hands work to the executor. The metadata database only stores state, and the UI only displays and controls it."
      ],
      "concept": "airflow-scheduler-role",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/overview.html"
    },
    {
      "prompt": [
        "retries=2인 태스크의 첫 시도가 일시적 오류로 실패했다. 다음 상태는?",
        "A task with retries=2 fails its first attempt on a transient error. What happens next?"
      ],
      "choices": [
        [
          "up_for_retry가 되어 retry_delay 후 다시 시도",
          "It becomes up_for_retry and runs again after retry_delay"
        ],
        [
          "DAG run 전체가 즉시 failed",
          "The whole DAG run is marked failed immediately"
        ],
        [
          "하위 태스크가 실패를 무시하고 바로 실행",
          "Downstream tasks run immediately, ignoring the failure"
        ],
        [
          "태스크가 skipped로 표시되고 끝",
          "The task is marked skipped and stops"
        ]
      ],
      "explanation": [
        "재시도가 남아 있으면 태스크는 up_for_retry 상태로 대기합니다. 재시도가 모두 끝나야 failed가 되며, 그 전에는 하위 태스크도 시작되지 않습니다.",
        "With retries left, the task waits as up_for_retry. It becomes failed only after the retries run out, and downstream tasks wait until then."
      ],
      "concept": "airflow-retry-state",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "한 태스크가 만든 파일 경로 같은 작은 값을 다음 태스크로 넘기는 기본 메커니즘은?",
        "What is the built-in mechanism for passing a small value, like a file path, from one task to the next?"
      ],
      "choices": [
        [
          "XCom",
          "XCom"
        ],
        [
          "Pool",
          "A Pool"
        ],
        [
          "트리거 규칙",
          "A trigger rule"
        ],
        [
          "Executor 설정",
          "The executor setting"
        ]
      ],
      "explanation": [
        "XCom은 태스크 간에 작은 값을 주고받는 용도입니다. Pool과 트리거 규칙은 언제 실행할지를 정할 뿐 값을 전달하지 않습니다.",
        "XCom exchanges small values between tasks. Pools and trigger rules control when tasks run; they carry no values."
      ],
      "concept": "airflow-xcom-purpose",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/xcoms.html"
    },
    {
      "prompt": [
        "훅이 쓰는 DB 호스트·계정·비밀번호를 DAG 코드에 직접 쓰지 않으려면 어디에 두고 참조할까?",
        "Where should a hook's database host, login and password live instead of being hardcoded in the DAG?"
      ],
      "choices": [
        [
          "Connection에 저장하고 conn_id로 참조",
          "In an Airflow Connection, referenced by conn_id"
        ],
        [
          "첫 태스크가 XCom으로 push",
          "Pushed as an XCom by the first task"
        ],
        [
          "DAG의 default_args에 평문으로",
          "In plain text inside the DAG's default_args"
        ],
        [
          "task_id 이름에 포함",
          "Embedded in the task_id"
        ]
      ],
      "explanation": [
        "Connection은 접속 정보를 코드 밖에서 관리하고, 훅은 conn_id로 불러옵니다. default_args나 XCom에 넣으면 코드나 메타데이터에 비밀값이 그대로 노출됩니다.",
        "Connections keep access details outside the code, and hooks load them by conn_id. Putting secrets in default_args or XCom exposes them in code or metadata."
      ],
      "concept": "airflow-connections",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/connections.html"
    },
    {
      "prompt": [
        "태스크를 로컬 프로세스로 돌릴지 Kubernetes 파드로 돌릴지 같은 '실행 방식'을 정하는 설정은?",
        "Which setting decides how task instances actually run, such as local processes versus Kubernetes pods?"
      ],
      "choices": [
        [
          "Executor",
          "The executor"
        ],
        [
          "Timetable",
          "The timetable"
        ],
        [
          "트리거 규칙",
          "The trigger rule"
        ],
        [
          "XCom 백엔드",
          "The XCom backend"
        ]
      ],
      "explanation": [
        "Executor가 태스크를 어디서 어떻게 실행할지 정합니다. Timetable은 실행 시점을, 트리거 규칙은 upstream 결과에 따른 실행 조건을 정합니다.",
        "The executor decides where and how tasks run. A timetable decides when runs happen, and a trigger rule decides whether a task runs given its upstream results."
      ],
      "concept": "airflow-executor",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/executor/index.html"
    }
  ]
} satisfies AuthoredLesson;
