import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 설정값과 숫자로 YARN의 할당·큐·한도 결과를 계산하고 예측한다.",
    "Apply small configs and numbers to predict YARN allocation, queue and limit outcomes."
  ],
  "example": "<property><name>yarn.scheduler.capacity.root.queues</name><value>prod,dev</value></property>\n<property><name>yarn.scheduler.capacity.root.prod.capacity</name><value>70</value></property>\n<property><name>yarn.scheduler.capacity.root.dev.maximum-capacity</name><value>100</value></property>",
  "questions": [
    {
      "prompt": [
        "가정: 스케줄러가 요청을 yarn.scheduler.minimum-allocation-mb(1024)의 배수로 올려 맞춘다. 컨테이너가 1500 MB를 요청하면 할당되는 메모리는?",
        "Assume the scheduler rounds requests up to a multiple of yarn.scheduler.minimum-allocation-mb (1024). A container asks for 1500 MB. What is allocated?"
      ],
      "choices": [
        [
          "2048 MB",
          "2048 MB"
        ],
        [
          "1500 MB",
          "1500 MB"
        ],
        [
          "1024 MB",
          "1024 MB"
        ],
        [
          "3072 MB",
          "3072 MB"
        ]
      ],
      "explanation": [
        "1500은 1024의 배수가 아니므로 다음 배수인 2048로 맞춰집니다. 1024로 내리면 요청보다 적게 주게 되어 올림 규칙과 맞지 않고, 3072는 배수 하나를 더 건너뛴 값입니다.",
        "1500 is not a multiple of 1024, so it is normalized to the next multiple, 2048. Rounding down to 1024 would grant less than requested, and 3072 skips a multiple."
      ],
      "concept": "yarn-allocation-normalization",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-common/yarn-default.xml"
    },
    {
      "prompt": [
        "NodeManager 한 대의 yarn.nodemanager.resource.memory-mb가 10240이고, 컨테이너마다 3072 MB가 할당된다. 메모리만 따지면 이 노드에 동시에 몇 개가 들어갈까?",
        "A NodeManager has yarn.nodemanager.resource.memory-mb=10240, and each container is allocated 3072 MB. Counting memory only, how many fit on this node at once?"
      ],
      "choices": [
        [
          "3개",
          "3"
        ],
        [
          "4개",
          "4"
        ],
        [
          "3.33개",
          "3.33"
        ],
        [
          "1개",
          "1"
        ]
      ],
      "explanation": [
        "3×3072=9216 MB로 10240 안에 들어가지만, 네 번째까지 넣으면 12288 MB로 넘칩니다. 컨테이너는 쪼갤 수 없고, 남는 1024 MB로는 3072 MB 요청을 채우지 못합니다.",
        "3×3072=9216 MB fits in 10240, but a fourth would need 12288 MB. Containers cannot be fractional, and the leftover 1024 MB cannot satisfy a 3072 MB request."
      ],
      "concept": "yarn-node-capacity-packing",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-common/yarn-default.xml"
    },
    {
      "prompt": [
        "Fair Scheduler에서 큐 A(weight 1)와 큐 B(weight 3)가 둘 다 100 GB 클러스터보다 많은 자원을 원한다. 최소·최대 제약이 없다면 각 큐의 공정 몫은?",
        "In the Fair Scheduler, queue A (weight 1) and queue B (weight 3) both want more than the 100 GB cluster. With no min/max limits, what is each queue's fair share?"
      ],
      "choices": [
        [
          "A 25 GB, B 75 GB",
          "A 25 GB, B 75 GB"
        ],
        [
          "각 50 GB",
          "50 GB each"
        ],
        [
          "A 75 GB, B 25 GB",
          "A 75 GB, B 25 GB"
        ],
        [
          "먼저 제출한 큐가 100 GB",
          "Whichever queue submitted first gets 100 GB"
        ]
      ],
      "explanation": [
        "weight는 활성 큐 사이의 몫 비율이므로 1:3이면 25:75로 나뉩니다. 같은 몫은 weight를 무시한 계산이고, 제출 순서는 공정 몫을 정하지 않습니다.",
        "Weights set the share ratio among active queues, so 1:3 splits 25:75. Equal shares ignore the weights, and submission order does not determine fair share."
      ],
      "concept": "fair-scheduler-weights",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/FairScheduler.html"
    },
    {
      "prompt": [
        "클러스터 200 GB에서 큐 analytics의 capacity는 25%, maximum-capacity는 50%다. 다른 큐가 모두 놀고 있다면 analytics가 쓸 수 있는 최대치는?",
        "A 200 GB cluster has queue analytics with capacity 25% and maximum-capacity 50%. If all other queues are idle, how much can analytics use at most?"
      ],
      "choices": [
        [
          "100 GB",
          "100 GB"
        ],
        [
          "50 GB",
          "50 GB"
        ],
        [
          "200 GB",
          "200 GB"
        ],
        [
          "25 GB",
          "25 GB"
        ]
      ],
      "explanation": [
        "capacity 25%(50 GB)는 보장 몫이고, 유휴 자원은 maximum-capacity 50%(100 GB)까지 빌려 쓸 수 있습니다. 클러스터 전체 200 GB는 maximum-capacity에 막힙니다.",
        "Capacity 25% (50 GB) is the guarantee, and idle resources can be borrowed up to maximum-capacity 50% (100 GB). The full 200 GB is blocked by maximum-capacity."
      ],
      "concept": "capacity-scheduler-elasticity",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html"
    },
    {
      "prompt": [
        "가정: AM 한도는 큐 자원 40 GB를 기준으로 계산된다. maximum-am-resource-percent는 0.1이고 AM 하나는 2 GB다. 태스크 자원은 넉넉하다면 동시에 실행될 수 있는 AM은 몇 개일까?",
        "Assume the AM limit is computed from 40 GB of queue resources. maximum-am-resource-percent is 0.1 and each AM uses 2 GB. With ample task resources, how many AMs can run at once?"
      ],
      "choices": [
        [
          "2개",
          "2"
        ],
        [
          "4개",
          "4"
        ],
        [
          "20개",
          "20"
        ],
        [
          "1개",
          "1"
        ]
      ],
      "explanation": [
        "AM 몫은 40 GB×0.1=4 GB이므로 2 GB짜리 AM 2개가 들어갑니다. 나머지 애플리케이션은 ACCEPTED로 기다립니다. 20개는 AM 한도를 무시하고 40 GB 전체를 나눈 값입니다.",
        "The AM share is 40 GB×0.1=4 GB, which holds two 2 GB AMs. Other applications wait in ACCEPTED. Twenty ignores the AM limit and divides the full 40 GB."
      ],
      "concept": "capacity-scheduler-am-limit",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html"
    },
    {
      "prompt": [
        "백분율 방식에서 root의 자식 큐가 prod와 dev이고 prod의 capacity가 70이다. 설정이 유효하려면 dev의 capacity는 얼마여야 할까?",
        "In percentage mode, root's child queues are prod and dev, and prod's capacity is 70. What dev capacity makes the configuration valid?"
      ],
      "choices": [
        [
          "30",
          "30"
        ],
        [
          "70",
          "70"
        ],
        [
          "100",
          "100"
        ],
        [
          "어떤 값이든 되며 maximum-capacity가 맞춰 준다",
          "Any value; maximum-capacity adjusts it"
        ]
      ],
      "explanation": [
        "같은 부모 아래 자식 큐의 capacity 백분율 합은 100이어야 하므로 dev는 30입니다. 초과 사용 상한은 maximum-capacity가 따로 정할 뿐, 합계를 대신 맞춰 주지 않습니다.",
        "Child-queue capacity percentages under one parent must sum to 100, so dev is 30. maximum-capacity separately caps overuse; it does not fix the sum."
      ],
      "concept": "capacity-scheduler-child-sum",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html"
    },
    {
      "prompt": [
        "큐의 capacity는 20 GB에 해당하고 maximum-capacity는 100%, user-limit-factor는 1이다. 사용자 한 명만 작업하고 클러스터는 비어 있다. 이 사용자가 받을 수 있는 최대치는?",
        "A queue's capacity equals 20 GB, maximum-capacity is 100% and user-limit-factor is 1. Only one user is active and the cluster is idle. How much can that user get?"
      ],
      "choices": [
        [
          "20 GB",
          "20 GB"
        ],
        [
          "클러스터 전체",
          "The whole cluster"
        ],
        [
          "40 GB",
          "40 GB"
        ],
        [
          "10 GB",
          "10 GB"
        ]
      ],
      "explanation": [
        "user-limit-factor 1은 사용자 한 명이 큐의 설정 용량을 넘지 못하게 합니다. 클러스터가 비어 있어도 maximum-capacity까지 늘어나지 않으며, 더 쓰게 하려면 factor를 높여야 합니다.",
        "user-limit-factor 1 keeps a single user within the queue's configured capacity. Even on an idle cluster the user cannot grow to maximum-capacity; the factor must be raised for that."
      ],
      "concept": "capacity-scheduler-user-limit-factor",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html"
    },
    {
      "prompt": [
        "capacity-scheduler.xml에 새 큐 reports를 추가했다. RM을 재시작하지 않고 반영하려면 어떤 명령을 실행할까?",
        "You added a new queue, reports, to capacity-scheduler.xml. Which command applies it without restarting the RM?"
      ],
      "choices": [
        [
          "yarn rmadmin -refreshQueues",
          "yarn rmadmin -refreshQueues"
        ],
        [
          "yarn rmadmin -refreshNodes",
          "yarn rmadmin -refreshNodes"
        ],
        [
          "yarn application -kill <id>",
          "yarn application -kill <id>"
        ],
        [
          "yarn queue -status reports",
          "yarn queue -status reports"
        ]
      ],
      "explanation": [
        "refreshQueues가 큐 설정을 다시 읽습니다. refreshNodes는 include/exclude 노드 목록을 위한 명령이고, queue -status는 반영된 뒤 확인하는 조회 명령입니다.",
        "refreshQueues reloads the queue configuration. refreshNodes is for the include/exclude node lists, and queue -status is a read-only check to run after the change applies."
      ],
      "concept": "yarn-refresh-queues",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YarnCommands.html"
    },
    {
      "prompt": [
        "컨테이너의 물리 메모리 한도가 2048 MB, yarn.nodemanager.vmem-pmem-ratio가 2.1이고 가상 메모리 검사가 켜져 있다. 가상 메모리 한도는?",
        "A container's physical-memory limit is 2048 MB, yarn.nodemanager.vmem-pmem-ratio is 2.1, and the virtual-memory check is on. What is the virtual-memory limit?"
      ],
      "choices": [
        [
          "약 4301 MB (2048×2.1)",
          "About 4301 MB (2048×2.1)"
        ],
        [
          "약 975 MB (2048÷2.1)",
          "About 975 MB (2048÷2.1)"
        ],
        [
          "2048 MB (물리 한도와 같음)",
          "2048 MB (same as physical)"
        ],
        [
          "한도 없음",
          "No limit"
        ]
      ],
      "explanation": [
        "가상 메모리 한도는 물리 한도에 비율을 곱한 값이므로 나누면 안 됩니다. 검사가 켜져 있으니 한도가 존재하고, 물리 한도와 같다고 보면 비율 설정을 무시하게 됩니다.",
        "The virtual limit is the physical limit multiplied by the ratio, not divided by it. With the check on, a limit exists, and treating it as equal to physical ignores the ratio."
      ],
      "concept": "yarn-vmem-pmem-ratio",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-common/yarn-default.xml"
    },
    {
      "prompt": [
        "YARN 클러스터가 애플리케이션별 AM 시도 횟수의 전역 상한을 명시적으로 2로 제한한다. 애플리케이션이 API로 4를 요청하면 적용되는 최대 횟수는?",
        "A YARN cluster explicitly caps application-master attempts at 2 globally. An application requests 4 through the API. What maximum applies?"
      ],
      "choices": [
        [
          "2",
          "2"
        ],
        [
          "4",
          "4"
        ],
        [
          "6",
          "6"
        ],
        [
          "무제한",
          "Unlimited"
        ]
      ],
      "explanation": [
        "이 사례에서 명시한 전역 상한은 2이므로 애플리케이션의 더 큰 요청은 2로 제한됩니다. 기본값과 전역 상한은 구분해야 하며 두 횟수를 더하지 않습니다.",
        "The explicit global cap in this scenario is 2, so the larger per-application request is limited to 2. A default and a global upper bound are distinct; the two attempt counts are not added."
      ],
      "concept": "yarn-am-max-attempts",
      "reference": "https://hadoop.apache.org/docs/current3/hadoop-yarn/hadoop-yarn-api/apidocs/org/apache/hadoop/yarn/conf/YarnConfiguration.html"
    }
  ]
} satisfies AuthoredLesson;
