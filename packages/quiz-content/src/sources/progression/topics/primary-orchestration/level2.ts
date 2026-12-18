import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "태스크 실행·산출물·timeout의 결과를 예측합니다.",
    "Predict task execution, outputs and timeout outcomes."
  ],
  "example": "task extract writes s3://bucket/run-7/input; return that location",
  "questions": [
    {
      "prompt": [
        "태스크가 exit 0으로 끝나고 도구가 종료 코드를 사용한다. 상태는?",
        "A task exits with code 0, and its operator uses exit status. What state is expected?"
      ],
      "choices": [
        [
          "성공",
          "Success"
        ],
        [
          "실패",
          "Failure"
        ],
        [
          "재시도 대기",
          "Waiting to retry"
        ],
        [
          "선행 실패",
          "Upstream failure"
        ]
      ],
      "explanation": [
        "정상 종료 코드는 성공 신호로 해석됩니다.",
        "A normal exit status is interpreted as success."
      ],
      "concept": "task-exit",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "태스크가 처리 예외를 잡고 아무 오류도 알리지 않고 끝난다. 오케스트레이터는?",
        "A task catches a processing error and finishes without reporting failure. What may the orchestrator see?"
      ],
      "choices": [
        [
          "성공으로 오인할 수 있다",
          "It may see success"
        ],
        [
          "반드시 원래 예외를 감지",
          "It must detect the original exception"
        ],
        [
          "자동으로 파일 내용을 검증",
          "It automatically validates file contents"
        ],
        [
          "항상 모든 후행 작업 취소",
          "It always cancels all downstream tasks"
        ]
      ],
      "explanation": [
        "실패를 실행 상태로 전달해야 합니다.",
        "Failure must propagate into execution status."
      ],
      "concept": "task-swallowed-error",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "태스크 A는 로컬 /tmp/x를 쓰고 B는 다른 워커에서 실행된다. B는?",
        "A writes /tmp/x locally; B runs on another worker. What should B expect?"
      ],
      "choices": [
        [
          "파일이 자동 공유되지 않는다",
          "The file is not automatically shared"
        ],
        [
          "같은 경로라 항상 같은 내용",
          "The same path always has the same contents"
        ],
        [
          "워커 메모리가 합쳐진다",
          "Worker memories merge"
        ],
        [
          "오케스트레이터가 파일을 자동 복사",
          "The orchestrator automatically copies it"
        ]
      ],
      "explanation": [
        "로컬 파일은 실행 호스트에 속합니다.",
        "Local files belong to their execution host."
      ],
      "concept": "task-local-output",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "실행 제한 10분인데 태스크가 12분 걸린다. 제한이 적용되면?",
        "A task has a ten-minute execution limit but needs twelve minutes. If enforced, what happens?"
      ],
      "choices": [
        [
          "제한 초과로 중단·실패 처리될 수 있다",
          "It may be terminated and marked failed"
        ],
        [
          "자동 성공 처리",
          "It automatically succeeds"
        ],
        [
          "시간이 자동 연장",
          "The limit automatically extends"
        ],
        [
          "DAG 정의가 삭제",
          "The DAG definition is deleted"
        ]
      ],
      "explanation": [
        "실행 시간 제한은 오래 걸리는 작업을 중단할 수 있습니다.",
        "An execution timeout can stop overlong work."
      ],
      "concept": "task-timeout",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "한 태스크가 파일 3개를 처리하고 2번째에 실패한다. 재시도 기본 단위는?",
        "One task processes three files and fails on the second. What is the usual retry unit?"
      ],
      "choices": [
        [
          "해당 태스크 시도 전체",
          "The whole task attempt"
        ],
        [
          "항상 두 번째 파일만",
          "Always only the second file"
        ],
        [
          "전체 DAG 코드 삭제",
          "Deleting the whole DAG definition"
        ],
        [
          "후행 태스크만",
          "Only downstream tasks"
        ]
      ],
      "explanation": [
        "내부 진행점은 별도 구현 없이는 재개되지 않습니다.",
        "Internal progress is not resumed without explicit support."
      ],
      "concept": "task-retry-unit",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "파일별 독립 태스크 3개 중 하나만 실패했다. 선택 재실행의 이점은?",
        "One of three independent per-file tasks fails. What does selective rerun allow?"
      ],
      "choices": [
        [
          "실패한 파일 작업만 다시 실행",
          "Rerun only the failed file task"
        ],
        [
          "성공 파일을 반드시 모두 삭제",
          "Necessarily delete every successful file"
        ],
        [
          "원천 파일을 자동 복구",
          "Automatically repair source files"
        ],
        [
          "실패 기록을 없앰",
          "Erase failure history"
        ]
      ],
      "explanation": [
        "작업 경계가 재실행 범위를 결정합니다.",
        "Task boundaries define the scope of rerun."
      ],
      "concept": "task-granularity",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "동일 태스크 정의가 날짜 두 개에 실행된다. 태스크 인스턴스는?",
        "One task definition runs for two different dates. How many task instances are represented?"
      ],
      "choices": [
        [
          "2개",
          "Two"
        ],
        [
          "1개",
          "One"
        ],
        [
          "0개",
          "Zero"
        ],
        [
          "날짜와 관계없이 무한개",
          "Infinitely many regardless of date"
        ]
      ],
      "explanation": [
        "실행별 태스크 상태는 별도입니다.",
        "Task state is separate for each execution."
      ],
      "concept": "task-instance",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "sensor가 외부 파일을 기다리다 아직 없음을 확인했다. 의미는?",
        "A sensor checks for an external file and finds it absent. What does this mean?"
      ],
      "choices": [
        [
          "기다리는 조건이 아직 충족되지 않았다",
          "The awaited condition is not yet satisfied"
        ],
        [
          "파일이 영구적으로 존재 불가",
          "The file can never exist"
        ],
        [
          "모든 후행 작업이 성공",
          "Every downstream task succeeded"
        ],
        [
          "데이터 변환이 완료",
          "Transformation completed"
        ]
      ],
      "explanation": [
        "대기 조건의 미충족과 영구 실패는 다릅니다.",
        "An unmet waiting condition differs from permanent failure."
      ],
      "concept": "task-sensor",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "태스크가 run_id별 경로에 출력한다. 서로 다른 실행을 동시에 돌리면?",
        "A task writes to a run_id-specific path. What does this help with concurrent runs?"
      ],
      "choices": [
        [
          "출력 경로 충돌 감소",
          "Reducing output-path collisions"
        ],
        [
          "모든 원천 중복 자동 제거",
          "Automatically removing all source duplicates"
        ],
        [
          "CPU 사용량 항상 절반",
          "Always halving CPU usage"
        ],
        [
          "네트워크 장애 제거",
          "Eliminating network failures"
        ]
      ],
      "explanation": [
        "실행별 이름 공간이 쓰기 간섭을 줄입니다.",
        "Per-run namespaces reduce write interference."
      ],
      "concept": "task-run-output",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    },
    {
      "prompt": [
        "태스크가 성공했지만 출력 파일이 없다. 후행 작업 전에 무엇을 추가할까?",
        "A task succeeds but its output file is absent. What should be added before downstream use?"
      ],
      "choices": [
        [
          "필수 산출물 존재·형식 검증",
          "Required-output existence and format checks"
        ],
        [
          "로그 수준만 낮추기",
          "Only lower log severity"
        ],
        [
          "성공 상태를 반복 기록",
          "Repeatedly record success"
        ],
        [
          "실행 제한 삭제",
          "Remove execution limits"
        ]
      ],
      "explanation": [
        "실행 종료와 유효한 산출물 생성은 별개입니다.",
        "Execution completion differs from producing valid output."
      ],
      "concept": "task-output-contract",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html"
    }
  ]
} satisfies AuthoredLesson;
