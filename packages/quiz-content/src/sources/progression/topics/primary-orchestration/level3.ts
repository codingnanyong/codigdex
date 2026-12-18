import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "의존성·트리거·분기의 증거로 막힌 실행을 진단합니다.",
    "Diagnose blocked runs from dependencies, trigger rules and branching."
  ],
  "example": "A -> [B,C] -> D; D uses all_success unless stated otherwise",
  "questions": [
    {
      "prompt": [
        "B가 실패하고 D는 all_success로 B,C를 기다린다. D가 실행되지 않는 이유는?",
        "B fails; D requires all_success from B and C. Why does D not run?"
      ],
      "choices": [
        [
          "선행 성공 조건이 충족되지 않았다",
          "The upstream success condition is unmet"
        ],
        [
          "D가 반드시 순환에 있다",
          "D must be in a cycle"
        ],
        [
          "C가 항상 삭제됐다",
          "C was always deleted"
        ],
        [
          "D 이름이 중복이 아니다",
          "D's name is not duplicated"
        ]
      ],
      "explanation": [
        "필수 선행 작업 하나가 실패했습니다.",
        "One required upstream task failed."
      ],
      "concept": "dependency-upstream-fail",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html#trigger-rules"
    },
    {
      "prompt": [
        "분기에서 B만 선택해 C는 skipped다. 합류 D가 all_success라 막힌다. 원인은?",
        "A branch selects B and skips C; join D uses all_success and is blocked. Why?"
      ],
      "choices": [
        [
          "스킵을 허용하지 않는 합류 조건",
          "A join condition that does not allow skipping"
        ],
        [
          "B와 C를 반드시 둘 다 실행해야 해서",
          "Branches must always execute both paths"
        ],
        [
          "D의 파일 크기 때문",
          "Because of D's file size"
        ],
        [
          "실행 날짜가 없어서",
          "Because no execution date exists"
        ]
      ],
      "explanation": [
        "분기 합류는 실패와 스킵 의미에 맞는 조건이 필요합니다.",
        "Branch joins need rules matching failure and skip semantics."
      ],
      "concept": "dependency-branch-join",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html#trigger-rules"
    },
    {
      "prompt": [
        "후행 작업이 이전 날짜의 파일을 읽었다. 간선은 맞지만 경로에 고정 날짜가 있다. 원인은?",
        "A downstream task reads yesterday's file despite correct edges; its path has a fixed date. Why?"
      ],
      "choices": [
        [
          "제어 의존과 데이터 참조가 불일치",
          "Control dependency and data reference disagree"
        ],
        [
          "간선이 파일 내용을 자동 바꿔서",
          "Edges automatically rewrite file contents"
        ],
        [
          "동시 실행은 항상 금지여서",
          "Concurrency is always prohibited"
        ],
        [
          "모든 입력이 자동 최신이어서",
          "All inputs are automatically latest"
        ]
      ],
      "explanation": [
        "완료 순서만으로 올바른 산출물 참조가 보장되지 않습니다.",
        "Correct ordering does not guarantee the right artifact reference."
      ],
      "concept": "dependency-data-mismatch",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html#trigger-rules"
    },
    {
      "prompt": [
        "정리 태스크를 all_done 리프로 두자 중간 실패에도 DAG가 성공으로 보인다. 원인은?",
        "An all_done cleanup leaf makes a DAG appear successful despite a middle failure. Why?"
      ],
      "choices": [
        [
          "리프 상태 기반 결과가 실패를 가렸다",
          "Leaf-based run status masked the failure"
        ],
        [
          "all_done이 오류를 수정했다",
          "all_done repaired the error"
        ],
        [
          "실패한 태스크가 실제 성공했다",
          "The failed task actually succeeded"
        ],
        [
          "모든 retry가 실행됐다",
          "Every retry was executed"
        ]
      ],
      "explanation": [
        "정리 성공이 전체 업무 성공의 증거가 되어서는 안 됩니다.",
        "Successful cleanup must not substitute for workflow success."
      ],
      "concept": "dependency-cleanup-mask",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html#trigger-rules"
    },
    {
      "prompt": [
        "A -> B -> C에 C -> A를 추가해 정의가 거부됐다. 원인은?",
        "Adding C -> A to A -> B -> C makes the definition rejected. Why?"
      ],
      "choices": [
        [
          "새 간선이 순환을 만들었다",
          "The new edge introduced a cycle"
        ],
        [
          "태스크가 세 개라 너무 많다",
          "Three tasks are too many"
        ],
        [
          "재시도 간격이 짧다",
          "The retry interval is short"
        ],
        [
          "작업 이름이 영어다",
          "Task names use English"
        ]
      ],
      "explanation": [
        "이미 이어진 경로의 끝에서 시작으로 돌아갔습니다.",
        "The new edge returns from the end of a path to its beginning."
      ],
      "concept": "dependency-new-cycle",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html#trigger-rules"
    },
    {
      "prompt": [
        "B가 A 완료 전에 실행돼 파일 없음이 난다. 두 작업은 간선 없이 선언만 됐다. 원인은?",
        "B starts before A finishes and finds no file; tasks were declared without an edge. Why?"
      ],
      "choices": [
        [
          "필수 의존 관계를 정의하지 않았다",
          "A required dependency was not declared"
        ],
        [
          "선언 순서가 항상 보장돼서",
          "Declaration order always guarantees execution"
        ],
        [
          "파일이 너무 작아서",
          "The file is too small"
        ],
        [
          "retry가 항상 0이어서",
          "Retries are always zero"
        ]
      ],
      "explanation": [
        "코드에 나열한 순서가 실행 의존성을 대신하지 않습니다.",
        "Listing order in code does not replace an execution dependency."
      ],
      "concept": "dependency-missing-edge",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html#trigger-rules"
    },
    {
      "prompt": [
        "독립 작업들이 긴 직렬 체인에 있어 전체가 느리다. 원인은?",
        "Independent tasks form a long serial chain and completion is slow. What is the cause?"
      ],
      "choices": [
        [
          "불필요한 간선이 병렬성을 제한한다",
          "Unnecessary edges restrict parallelism"
        ],
        [
          "간선이 너무 적다",
          "There are too few edges"
        ],
        [
          "전체 입력이 항상 틀리다",
          "All input is always wrong"
        ],
        [
          "워커가 반드시 부족하다",
          "Workers are necessarily insufficient"
        ]
      ],
      "explanation": [
        "실제 데이터 의존이 없는 순서를 강제했습니다.",
        "The graph forces ordering without actual data dependencies."
      ],
      "concept": "dependency-overconstraint",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html#trigger-rules"
    },
    {
      "prompt": [
        "외부 DAG의 성공을 기다리는데 서로 다른 논리 날짜를 비교한다. 증상 원인은?",
        "A sensor waits for another DAG but compares different logical dates. Why might it never finish?"
      ],
      "choices": [
        [
          "의존 실행 인스턴스가 잘못 매핑됐다",
          "The dependent run instance is mapped incorrectly"
        ],
        [
          "모든 외부 의존은 불가능",
          "All external dependencies are impossible"
        ],
        [
          "태스크 이름이 같아서 항상 성공",
          "Matching names always ensure success"
        ],
        [
          "센서가 데이터를 자동 삭제",
          "The sensor automatically deletes data"
        ]
      ],
      "explanation": [
        "외부 의존은 어느 실행을 기다리는지도 명시해야 합니다.",
        "External dependencies must identify which execution they await."
      ],
      "concept": "dependency-run-map",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html#trigger-rules"
    },
    {
      "prompt": [
        "일부 작업은 성공했지만 D가 pool 슬롯을 기다린다. 의존 실패인가?",
        "Some upstream work succeeded, but D waits for a pool slot. Is this a dependency failure?"
      ],
      "choices": [
        [
          "아니다. 실행 자원 제한 대기다",
          "No; it is waiting on an execution-capacity limit"
        ],
        [
          "그렇다. 모든 성공이 무효다",
          "Yes; all success is invalid"
        ],
        [
          "그렇다. DAG에 순환이 있다",
          "Yes; the DAG contains a cycle"
        ],
        [
          "아니다. D는 이미 완료다",
          "No; D has already completed"
        ]
      ],
      "explanation": [
        "준비 조건 충족 후에도 자원 배정을 기다릴 수 있습니다.",
        "A task can await capacity after its dependency conditions are satisfied."
      ],
      "concept": "dependency-versus-capacity",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html#trigger-rules"
    },
    {
      "prompt": [
        "A가 파일을 일부 쓴 뒤 성공했지만 B는 불완전 데이터를 읽는다. 빠진 경계는?",
        "A reports success after a partial write; B reads incomplete data. What boundary is missing?"
      ],
      "choices": [
        [
          "완료 마커·원자 공개 등 산출물 준비 계약",
          "An output-readiness contract such as a completion marker or atomic publication"
        ],
        [
          "B 이름에 A 포함",
          "Including A in B's name"
        ],
        [
          "간선을 역방향으로 변경",
          "Reversing the dependency edge"
        ],
        [
          "모든 작업을 같은 이름으로",
          "Giving every task the same name"
        ]
      ],
      "explanation": [
        "태스크 성공은 소비 가능한 결과의 준비를 의미해야 합니다.",
        "Task success should mean the output is ready for consumption."
      ],
      "concept": "dependency-output-readiness",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html#trigger-rules"
    }
  ]
} satisfies AuthoredLesson;
