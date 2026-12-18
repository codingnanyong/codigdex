import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "YARN의 ResourceManager·NodeManager·ApplicationMaster·컨테이너·큐 역할을 구체적으로 구분한다.",
    "Distinguish the concrete roles of YARN's ResourceManager, NodeManager, ApplicationMaster, containers and queues."
  ],
  "example": "$ yarn application -list\nApplication-Id                  State     Queue  Progress\napplication_1700000000000_0007  ACCEPTED  dev    0%\napplication_1700000000000_0006  RUNNING   prod   42%",
  "questions": [
    {
      "prompt": [
        "YARN에서 여러 애플리케이션 중 어느 쪽이 클러스터 자원을 받을지 결정하는 구성요소는?",
        "In YARN, which component decides which of several applications receives cluster resources?"
      ],
      "choices": [
        [
          "ResourceManager의 스케줄러",
          "The ResourceManager's scheduler"
        ],
        [
          "각 작업 노드의 NodeManager",
          "The NodeManager on each worker node"
        ],
        [
          "각 애플리케이션의 ApplicationMaster",
          "Each application's ApplicationMaster"
        ],
        [
          "태스크를 실행 중인 컨테이너",
          "The container running a task"
        ]
      ],
      "explanation": [
        "ResourceManager 스케줄러가 큐 정책에 따라 클러스터 자원을 배분합니다. ApplicationMaster는 자원을 요청할 뿐 배분을 결정하지 않고, NodeManager는 자기 노드만 관리합니다.",
        "The RM scheduler allocates cluster resources according to queue policy. An ApplicationMaster only requests resources, and a NodeManager manages only its own node."
      ],
      "concept": "yarn-resourcemanager-scheduler",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html"
    },
    {
      "prompt": [
        "작업 노드에서 컨테이너를 실행하고 노드 자원과 상태를 ResourceManager에 보고하는 데몬은?",
        "Which daemon on a worker node launches containers and reports node resources and health to the ResourceManager?"
      ],
      "choices": [
        [
          "NodeManager",
          "NodeManager"
        ],
        [
          "ResourceManager 안의 ApplicationsManager",
          "The ApplicationsManager inside the ResourceManager"
        ],
        [
          "ApplicationMaster",
          "ApplicationMaster"
        ],
        [
          "YARN Timeline Server",
          "YARN Timeline Server"
        ]
      ],
      "explanation": [
        "NodeManager는 노드마다 있는 에이전트로, 컨테이너를 띄우고 사용량을 감시해 RM에 보고합니다. ApplicationsManager는 RM 안에서 제출을 받고 첫 AM 컨테이너를 협상하는 역할입니다.",
        "The NodeManager is the per-node agent that launches containers, monitors their usage and reports to the RM. The ApplicationsManager runs inside the RM, accepts submissions and negotiates the first AM container."
      ],
      "concept": "yarn-nodemanager-role",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html"
    },
    {
      "prompt": [
        "한 애플리케이션이 진행 상황에 맞춰 컨테이너를 더 요청하고, NodeManager에 그 실행을 맡겨야 한다. 이 일을 애플리케이션마다 맡는 것은?",
        "An application must request more containers as it progresses and ask NodeManagers to start them. What handles this for each application?"
      ],
      "choices": [
        [
          "그 애플리케이션의 ApplicationMaster",
          "That application's ApplicationMaster"
        ],
        [
          "ResourceManager의 스케줄러",
          "The ResourceManager's scheduler"
        ],
        [
          "클러스터 전체에 하나뿐인 NodeManager",
          "A single cluster-wide NodeManager"
        ],
        [
          "애플리케이션을 제출한 클라이언트 셸",
          "The client shell that submitted the application"
        ]
      ],
      "explanation": [
        "AM은 애플리케이션마다 하나씩 실행되며, RM과 자원을 협상하고 NM과 함께 컨테이너를 실행·감시합니다. 클라이언트는 제출 뒤 조율을 AM에 맡기고, NodeManager는 노드마다 하나씩 있습니다.",
        "One AM runs per application. It negotiates resources with the RM and works with NMs to launch and monitor containers. The client hands coordination to the AM after submission, and there is one NodeManager per node."
      ],
      "concept": "yarn-applicationmaster-role",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/WritingYarnApplications.html"
    },
    {
      "prompt": [
        "YARN의 컨테이너가 나타내는 것은?",
        "What does a YARN container represent?"
      ],
      "choices": [
        [
          "특정 노드 한 대에 할당된 메모리·vcore 같은 자원 묶음",
          "A bundle of allocated resources, such as memory and vcores, on one specific node"
        ],
        [
          "여러 노드에 나뉘어 걸친 하나의 자원 조각",
          "One resource slice spread across several nodes"
        ],
        [
          "큐의 용량 비율을 정하는 설정 항목",
          "A setting that defines a queue's capacity share"
        ],
        [
          "항상 Docker 이미지가 필요한 실행 단위",
          "An execution unit that always requires a Docker image"
        ]
      ],
      "explanation": [
        "컨테이너는 노드 한 대에 묶인 자원 할당이며 여러 노드에 걸치지 않습니다. Docker 런타임은 선택 사항이고, 기본 실행 방식은 일반 프로세스입니다.",
        "A container is a resource allocation bound to one node; it never spans nodes. The Docker runtime is optional, and containers run as ordinary processes by default."
      ],
      "concept": "yarn-container-definition",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html"
    },
    {
      "prompt": [
        "애플리케이션의 태스크 하나가 실패했다. 그 태스크를 다시 실행할지 결정하는 쪽은?",
        "One task of an application fails. Who decides whether to rerun that task?"
      ],
      "choices": [
        [
          "그 애플리케이션의 ApplicationMaster",
          "That application's ApplicationMaster"
        ],
        [
          "자동으로 재시작하는 ResourceManager 스케줄러",
          "The ResourceManager scheduler, automatically"
        ],
        [
          "같은 노드에서 무한히 재시도하는 NodeManager",
          "The same node's NodeManager, retrying indefinitely"
        ],
        [
          "항상 애플리케이션 전체를 재제출해야 하는 클라이언트",
          "The client, which must always resubmit the whole application"
        ]
      ],
      "explanation": [
        "스케줄러는 할당만 하며 실패한 태스크의 재시작을 보장하지 않습니다. 태스크 실패를 처리하고 컨테이너를 다시 요청하는 것은 AM의 책임이라, 애플리케이션 전체를 재제출할 필요가 없습니다.",
        "The scheduler only allocates and does not guarantee restarting failed tasks. Handling task failure and requesting new containers is the AM's job, so the whole application need not be resubmitted."
      ],
      "concept": "yarn-task-failure-ownership",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html"
    },
    {
      "prompt": [
        "두 팀이 클러스터 하나를 공유하며 각자 보장된 몫이 필요하다. YARN에서 이를 표현하는 개념은?",
        "Two teams share one cluster and each needs a guaranteed share. Which YARN concept models this?"
      ],
      "choices": [
        [
          "팀별로 용량을 설정한 스케줄러 큐",
          "Separate scheduler queues with configured capacities"
        ],
        [
          "팀마다 애플리케이션 우선순위 높이기",
          "Raising each team's application priority"
        ],
        [
          "yarn.scheduler.maximum-allocation-mb 늘리기",
          "Increasing yarn.scheduler.maximum-allocation-mb"
        ],
        [
          "팀마다 다른 로그 집계 경로 쓰기",
          "Using a different log-aggregation path per team"
        ]
      ],
      "explanation": [
        "Capacity Scheduler와 Fair Scheduler는 큐 단위로 자원 몫을 보장합니다. 우선순위는 같은 큐 안의 순서일 뿐 몫을 보장하지 않고, 최대 할당은 컨테이너 하나의 크기 상한입니다.",
        "The Capacity and Fair schedulers guarantee shares per queue. Priority only orders apps within a queue and guarantees no share, and the maximum allocation caps the size of one container."
      ],
      "concept": "yarn-queue-guarantee",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html"
    },
    {
      "prompt": [
        "`yarn application -list`에서 State가 ACCEPTED로 보인다. 무슨 뜻일까?",
        "`yarn application -list` shows State ACCEPTED. What does it mean?"
      ],
      "choices": [
        [
          "RM이 받아들였지만 ApplicationMaster가 아직 실행되지 않았다",
          "The RM accepted it, but its ApplicationMaster is not running yet"
        ],
        [
          "ApplicationMaster와 태스크가 실행 중이다",
          "Its ApplicationMaster and tasks are running"
        ],
        [
          "성공적으로 끝났다",
          "It finished successfully"
        ],
        [
          "잘못된 설정 때문에 거부되었다",
          "It was rejected for an invalid configuration"
        ]
      ],
      "explanation": [
        "ACCEPTED는 스케줄러가 받았지만 AM 컨테이너가 시작되기 전 단계입니다. 실행 중이면 RUNNING, 끝나면 FINISHED·FAILED·KILLED로 표시됩니다.",
        "ACCEPTED means the scheduler has the app but its AM container has not started. A running app shows RUNNING, and an ended app shows FINISHED, FAILED or KILLED."
      ],
      "concept": "yarn-application-states",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YarnCommands.html"
    },
    {
      "prompt": [
        "로그 집계가 켜진 클러스터에서 이미 끝난 애플리케이션의 컨테이너 로그를 읽는 명령은?",
        "With log aggregation enabled, which command reads a finished application's container logs?"
      ],
      "choices": [
        [
          "yarn logs -applicationId <id>",
          "yarn logs -applicationId <id>"
        ],
        [
          "yarn node -list",
          "yarn node -list"
        ],
        [
          "yarn queue -status <queue>",
          "yarn queue -status <queue>"
        ],
        [
          "yarn rmadmin -refreshQueues",
          "yarn rmadmin -refreshQueues"
        ]
      ],
      "explanation": [
        "yarn logs는 집계된 컨테이너 로그를 가져옵니다. node -list는 노드 상태를, queue -status는 큐 정보를 보여 주고, refreshQueues는 큐 설정을 다시 읽어 들입니다.",
        "yarn logs fetches aggregated container logs. node -list shows node states, queue -status shows queue information, and refreshQueues reloads the queue configuration."
      ],
      "concept": "yarn-logs-command",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YarnCommands.html"
    },
    {
      "prompt": [
        "ResourceManager HA로 active RM과 standby RM을 두는 목적은?",
        "Why run an active and a standby ResourceManager with RM HA?"
      ],
      "choices": [
        [
          "RM 단일 장애점을 없애 장애 시 standby가 넘겨받게 한다",
          "Remove the RM single point of failure so the standby can take over"
        ],
        [
          "두 RM이 동시에 스케줄링해 처리량을 두 배로 늘린다",
          "Let both RMs schedule at once to double throughput"
        ],
        [
          "standby RM이 ApplicationMaster를 대신 실행한다",
          "Let the standby RM run ApplicationMasters"
        ],
        [
          "RM이 HDFS 블록 복제를 맡게 한다",
          "Make the RM responsible for HDFS block replication"
        ]
      ],
      "explanation": [
        "한 시점에 active RM은 하나뿐이고, standby는 장애가 나면 전환하려고 대기합니다. 두 RM이 처리량을 나누지 않으며, 블록 복제는 HDFS의 일입니다.",
        "Only one RM is active at a time; the standby waits to take over on failure. The two RMs do not split throughput, and block replication belongs to HDFS."
      ],
      "concept": "yarn-rm-high-availability",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/ResourceManagerHA.html"
    },
    {
      "prompt": [
        "자원 요청이 <memory:2048, vCores:2>다. 이 값의 의미는?",
        "A resource request is <memory:2048, vCores:2>. What does it mean?"
      ],
      "choices": [
        [
          "컨테이너 하나에 메모리 2048 MB와 가상 코어 2개",
          "One container with 2048 MB of memory and 2 virtual cores"
        ],
        [
          "노드 2대에 컨테이너 2048개",
          "2048 containers on 2 nodes"
        ],
        [
          "디스크 2048 MB와 GPU 2개",
          "2048 MB of disk and 2 GPUs"
        ],
        [
          "큐 용량 2048%와 우선순위 2",
          "2048% queue capacity and priority 2"
        ]
      ],
      "explanation": [
        "YARN의 기본 자원 유형은 메모리(MB)와 vcore입니다. GPU 같은 다른 자원은 별도 자원 유형으로 설정해야 하며, 이 표기는 컨테이너 수나 큐 용량을 뜻하지 않습니다.",
        "YARN's default resource types are memory (MB) and vcores. Other resources, such as GPUs, must be configured as extra resource types, and this notation does not mean a container count or queue capacity."
      ],
      "concept": "yarn-resource-request-units",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/ResourceModel.html"
    }
  ]
} satisfies AuthoredLesson;
