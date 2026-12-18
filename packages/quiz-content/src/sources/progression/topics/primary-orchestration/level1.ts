import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "DAG의 노드·방향·의존·실행 인스턴스를 구별합니다.",
    "Distinguish DAG nodes, directions, dependencies and run instances."
  ],
  "example": "extract -> transform -> load; transform -> quality_check",
  "questions": [
    {
      "prompt": [
        "위 그래프에서 노드 extract가 나타내는 것은?",
        "What does node extract represent in the example graph?"
      ],
      "choices": [
        [
          "작업",
          "A task"
        ],
        [
          "매일 실행 시각",
          "A daily start time"
        ],
        [
          "재시도 횟수",
          "A retry count"
        ],
        [
          "메타데이터 DB 전체",
          "The whole metadata database"
        ]
      ],
      "explanation": [
        "노드는 수행할 작업을 나타냅니다.",
        "Nodes represent work to execute."
      ],
      "concept": "dag-node",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html",
      "includeExample": true
    },
    {
      "prompt": [
        "extract -> transform의 화살표는?",
        "What does the arrow extract -> transform mean?"
      ],
      "choices": [
        [
          "transform의 선행 의존성이 extract다",
          "transform depends on extract"
        ],
        [
          "둘은 반드시 같은 프로세스다",
          "Both must run in the same process"
        ],
        [
          "둘은 같은 작업이다",
          "Both are the same task"
        ],
        [
          "extract가 transform 결과를 읽는다",
          "extract reads transform's result"
        ]
      ],
      "explanation": [
        "방향은 선행 작업에서 후행 작업으로 향합니다.",
        "The direction runs from upstream to downstream."
      ],
      "concept": "dag-edge",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "A -> B -> A인 그래프가 DAG가 아닌 이유는?",
        "Why is A -> B -> A not a DAG?"
      ],
      "choices": [
        [
          "순환이 있다",
          "It contains a cycle"
        ],
        [
          "노드가 두 개뿐이다",
          "It has only two nodes"
        ],
        [
          "작업 이름이 짧다",
          "The task names are short"
        ],
        [
          "스케줄이 없다",
          "There is no schedule"
        ]
      ],
      "explanation": [
        "DAG는 방향이 있고 순환이 없어야 합니다.",
        "A DAG is directed and acyclic."
      ],
      "concept": "dag-cycle",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "A -> B와 A -> C에서 B와 C 사이 관계는?",
        "Given A -> B and A -> C, what is the dependency between B and C?"
      ],
      "choices": [
        [
          "서로 직접 의존하지 않는다",
          "Neither directly depends on the other"
        ],
        [
          "B가 반드시 C보다 선행",
          "B must precede C"
        ],
        [
          "C가 반드시 B보다 선행",
          "C must precede B"
        ],
        [
          "둘이 같은 노드다",
          "They are the same node"
        ]
      ],
      "explanation": [
        "둘은 공통 선행 작업만 공유합니다.",
        "They only share an upstream task."
      ],
      "concept": "dag-branch",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "같은 DAG의 월요일 실행과 화요일 실행은?",
        "What are Monday's and Tuesday's executions of the same DAG?"
      ],
      "choices": [
        [
          "별도 DAG run",
          "Separate DAG runs"
        ],
        [
          "하나의 task 정의",
          "One task definition"
        ],
        [
          "동일 retry 시도",
          "The same retry attempt"
        ],
        [
          "새로운 DAG 코드 종류",
          "New kinds of DAG code"
        ]
      ],
      "explanation": [
        "정의는 같아도 실행 인스턴스는 구별됩니다.",
        "The definition can be shared while executions are distinct."
      ],
      "concept": "dag-run",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "선행 작업이 없는 노드는 일반적으로 어떤 위치인가?",
        "What position does a node with no upstream tasks generally occupy?"
      ],
      "choices": [
        [
          "시작 가능한 루트",
          "A root eligible to start"
        ],
        [
          "항상 마지막 노드",
          "Always the final node"
        ],
        [
          "반드시 순환 노드",
          "Necessarily a cycle node"
        ],
        [
          "항상 재시도 노드",
          "Always a retry node"
        ]
      ],
      "explanation": [
        "다른 노드 완료를 기다리는 선행 간선이 없습니다.",
        "It has no upstream edge requiring another node's completion."
      ],
      "concept": "dag-root",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "후행 작업이 없는 노드는?",
        "What is a node with no downstream tasks called?"
      ],
      "choices": [
        [
          "리프",
          "A leaf"
        ],
        [
          "루트만",
          "Only a root"
        ],
        [
          "스케줄",
          "A schedule"
        ],
        [
          "재시도",
          "A retry"
        ]
      ],
      "explanation": [
        "리프는 그 뒤에 이어지는 노드가 없습니다.",
        "A leaf has no node following it."
      ],
      "concept": "dag-leaf",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "DAG 정의와 실행 상태의 차이는?",
        "How does a DAG definition differ from execution state?"
      ],
      "choices": [
        [
          "정의는 구조, 상태는 특정 실행의 진행 결과",
          "Definition is structure; state is progress and outcome of one execution"
        ],
        [
          "정의는 로그 원문, 상태는 코드",
          "Definition is raw logs; state is code"
        ],
        [
          "정의는 항상 실패, 상태는 항상 성공",
          "Definition always fails; state always succeeds"
        ],
        [
          "둘은 같은 객체 정보",
          "Both contain identical information"
        ]
      ],
      "explanation": [
        "반복 실행되는 구조와 개별 실행의 결과를 구분합니다.",
        "Separate repeatable structure from each execution's result."
      ],
      "concept": "dag-definition-state",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "독립 노드가 병렬 가능하다는 말이 보장하지 않는 것은?",
        "What does eligibility for parallel execution not guarantee for independent nodes?"
      ],
      "choices": [
        [
          "충분한 실행 자원이 항상 있다는 것",
          "That sufficient execution resources always exist"
        ],
        [
          "직접 의존 간선이 없다는 것",
          "That no direct dependency edge exists"
        ],
        [
          "그래프에서 서로 별도 노드라는 것",
          "That they are separate graph nodes"
        ],
        [
          "순서를 의존성으로 강제하지 않는다는 것",
          "That dependency does not force their order"
        ]
      ],
      "explanation": [
        "병렬 가능성과 실제 동시 실행 용량은 다릅니다.",
        "Parallel eligibility differs from available execution capacity."
      ],
      "concept": "dag-parallel-capacity",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "큰 데이터셋을 작업 사이에 전달할 때 일반적인 참조는?",
        "What reference is generally passed between tasks for a large dataset?"
      ],
      "choices": [
        [
          "공유 저장소 위치와 식별자",
          "A shared-storage location and identifier"
        ],
        [
          "모든 행을 작은 메타데이터 필드에 직렬화",
          "All rows serialized into a small metadata field"
        ],
        [
          "프로세스의 메모리 주소",
          "A process memory address"
        ],
        [
          "다른 호스트의 지역 변수명",
          "A local variable name on another host"
        ]
      ],
      "explanation": [
        "큰 자료는 외부에 저장하고 접근 가능한 위치를 전달합니다.",
        "Store large data externally and pass an accessible reference."
      ],
      "concept": "dag-data-reference",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    }
  ]
} satisfies AuthoredLesson;
