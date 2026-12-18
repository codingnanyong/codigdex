import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "자원 계산기·퇴역·복구·레이블·사용자 한도 같은 YARN 경계 조건과 호환성을 검증한다.",
    "Verify YARN edge cases and boundaries: resource calculators, decommissioning, recovery, labels, user limits and HA compatibility."
  ],
  "example": "node: 16384 MB, 8 vcores | request: <1024 MB, 4 vcores>\nDefaultResourceCalculator  -> compares memory only\nDominantResourceCalculator -> compares memory and vcores",
  "questions": [
    {
      "prompt": [
        "노드는 16384 MB, 8 vcore이고 요청은 각각 <1024 MB, 4 vcore>다. CapacityScheduler에서 DefaultResourceCalculator일 때와 DominantResourceCalculator일 때, 이 노드에 놓일 수 있는 최대 컨테이너 수는?",
        "A node has 16384 MB and 8 vcores; each request is <1024 MB, 4 vcores>. Under CapacityScheduler, how many containers fit at most with DefaultResourceCalculator versus DominantResourceCalculator?"
      ],
      "choices": [
        [
          "Default 16개, Dominant 2개",
          "Default 16, Dominant 2"
        ],
        [
          "둘 다 2개",
          "2 with either"
        ],
        [
          "둘 다 16개",
          "16 with either"
        ],
        [
          "Default 2개, Dominant 16개",
          "Default 2, Dominant 16"
        ]
      ],
      "explanation": [
        "DefaultResourceCalculator는 메모리만 비교하므로 16384÷1024=16개가 들어가고, 그만큼 vcore가 초과 약속될 수 있습니다. Dominant는 CPU도 비교하므로 8÷4=2개에서 먼저 막힙니다.",
        "DefaultResourceCalculator compares memory only, so 16384÷1024=16 fit and vcores can be overcommitted. Dominant also compares CPU and stops first at 8÷4=2."
      ],
      "concept": "yarn-resource-calculator-boundary",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html"
    },
    {
      "prompt": [
        "실행 중인 컨테이너가 있는 노드를 `yarn rmadmin -refreshNodes -g 3600`으로 graceful decommission했다. 이 노드에서는 어떤 일이 일어날까?",
        "A node with running containers is gracefully decommissioned with `yarn rmadmin -refreshNodes -g 3600`. What happens on that node?"
      ],
      "choices": [
        [
          "새 컨테이너는 받지 않고, 기존 작업은 끝나거나 제한 시간이 될 때까지 계속된다",
          "It takes no new containers; existing work continues until done or the timeout"
        ],
        [
          "모든 컨테이너가 즉시 종료된다",
          "All containers are killed immediately"
        ],
        [
          "제한 시간까지 새 컨테이너도 계속 받는다",
          "It keeps accepting new containers until the timeout"
        ],
        [
          "노드가 다른 큐로 옮겨진다",
          "The node moves to a different queue"
        ]
      ],
      "explanation": [
        "DECOMMISSIONING 노드는 새 할당에서 빠지지만, 실행 중인 작업에는 끝낼 기회가 주어집니다. 제한 시간이 지나면 남은 작업이 있어도 퇴역합니다.",
        "A DECOMMISSIONING node is excluded from new allocations, but running work gets a chance to finish. After the timeout it is retired even if work remains."
      ],
      "concept": "yarn-graceful-decommission",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/GracefulDecommission.html"
    },
    {
      "prompt": [
        "yarn.resourcemanager.recovery.enabled=false인 단일 RM이 재시작되었다. 재시작 전에 실행 중이던 애플리케이션은 어떻게 될까?",
        "A single RM with yarn.resourcemanager.recovery.enabled=false restarts. What happens to applications that were running before the restart?"
      ],
      "choices": [
        [
          "상태가 복구되지 않아 다시 제출해야 한다",
          "Their state is not recovered, so they must be resubmitted"
        ],
        [
          "자동으로 이어서 실행된다",
          "They continue automatically"
        ],
        [
          "새 attempt로 자동 재시작된다",
          "They restart automatically as new attempts"
        ],
        [
          "ACCEPTED로 돌아가 기다린다",
          "They return to ACCEPTED and wait"
        ]
      ],
      "explanation": [
        "RM 재시작 복구는 recovery 설정과 상태 저장소가 있어야 동작합니다. 꺼져 있으면 새 RM은 이전 애플리케이션을 알지 못하므로, 이어서 실행하거나 재시도할 수 없습니다.",
        "RM restart recovery needs the recovery setting and a state store. With it off, the new RM does not know the earlier applications, so it can neither continue nor retry them."
      ],
      "concept": "yarn-rm-restart-recovery",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/ResourceManagerRestart.html"
    },
    {
      "prompt": [
        "로그 집계를 끄고 yarn.nodemanager.log.retain-seconds=10800으로 두었다. 애플리케이션이 끝난 다음 날 컨테이너 로그를 찾으면?",
        "Log aggregation is off and yarn.nodemanager.log.retain-seconds=10800. You look for container logs the day after the application ended. What do you find?"
      ],
      "choices": [
        [
          "3시간 보존 뒤 NM이 지웠을 것이므로 로그가 남아 있지 않다",
          "The NM deleted them after the 3-hour retention, so the logs are gone"
        ],
        [
          "HDFS 원격 경로에 영구 보관되어 있다",
          "They are kept permanently in a remote HDFS path"
        ],
        [
          "yarn logs가 언제나 가져올 수 있다",
          "yarn logs can always fetch them"
        ],
        [
          "디스크가 찰 때까지 남아 있다",
          "They remain until the disk fills"
        ]
      ],
      "explanation": [
        "집계가 꺼지면 로그는 노드 로컬에만 남고, retain-seconds가 지나면 정리됩니다. 원격 보관과 yarn logs 조회는 집계가 켜져 있을 때의 경로입니다.",
        "With aggregation off, logs stay node-local and are cleaned up after retain-seconds. Remote retention and yarn logs retrieval apply when aggregation is on."
      ],
      "concept": "yarn-local-log-retention",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-common/yarn-default.xml"
    },
    {
      "prompt": [
        "선점이 꺼져 있다(yarn.resourcemanager.scheduler.monitor.enable=false). 큐 A가 큐 B의 몫까지 빌려 쓰는 중에 B에 작업이 들어왔다. B는 보장 몫을 어떻게 되찾을까?",
        "Preemption is off (yarn.resourcemanager.scheduler.monitor.enable=false). Queue A is using B's share when B gets work. How does B regain its guarantee?"
      ],
      "choices": [
        [
          "A의 컨테이너가 끝나 자원이 반환될 때마다 B에 할당된다",
          "B gains resources as A's containers finish and release them"
        ],
        [
          "A의 컨테이너가 즉시 강제 종료된다",
          "A's containers are killed immediately"
        ],
        [
          "B의 작업이 실패한다",
          "B's jobs fail"
        ],
        [
          "RM이 A의 앱을 다른 큐로 옮긴다",
          "The RM moves A's apps to another queue"
        ]
      ],
      "explanation": [
        "선점이 없으면 실행 중인 컨테이너는 회수되지 않습니다. 반환되는 자원이 보장 몫이 부족한 B에 먼저 가고, 그동안 B는 실패하지 않고 기다립니다.",
        "Without preemption, running containers are not reclaimed. Released resources go first to B, which is below its guarantee, and B waits in the meantime instead of failing."
      ],
      "concept": "capacity-scheduler-no-preemption",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html"
    },
    {
      "prompt": [
        "노드 레이블 gpu를 exclusive로 만들어 gpu 노드에 붙였다. 큐 etl은 이 레이블에 접근 권한이 없다. gpu 노드가 비어 있을 때 etl의 컨테이너는 어떻게 될까?",
        "A node label gpu is exclusive and assigned to the gpu nodes. Queue etl has no access to it. When the gpu nodes are idle, what happens to etl's containers?"
      ],
      "choices": [
        [
          "gpu 노드에는 놓이지 않는다",
          "They are not placed on the gpu nodes"
        ],
        [
          "놀고 있으니 gpu 노드를 빌려 쓴다",
          "They borrow the gpu nodes while idle"
        ],
        [
          "gpu 노드에 놓였다가 선점된다",
          "They land on gpu nodes and are later preempted"
        ],
        [
          "레이블과 상관없이 아무 노드나 쓴다",
          "They use any node regardless of labels"
        ]
      ],
      "explanation": [
        "exclusive 파티션은 그 파티션을 요청한 컨테이너만 받습니다. 놀고 있는 자원을 다른 큐와 나누는 것은 non-exclusive 레이블의 동작입니다.",
        "An exclusive partition accepts only containers that request it. Sharing idle resources with other queues is the behavior of non-exclusive labels."
      ],
      "concept": "yarn-node-label-exclusivity",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/NodeLabel.html"
    },
    {
      "prompt": [
        "큐의 minimum-user-limit-percent가 25다. 사용자 5명이 동시에 자원을 원하면 어떻게 될까?",
        "A queue has minimum-user-limit-percent 25. Five users want resources at once. What happens?"
      ],
      "choices": [
        [
          "최대 4명이 각자 최소 25%씩 받고, 다섯 번째 사용자는 기다린다",
          "Up to four users each get at least 25%; the fifth waits"
        ],
        [
          "다섯 명이 20%씩 나눈다",
          "All five split 20% each"
        ],
        [
          "한 명이 100%를 쓴다",
          "One user takes 100%"
        ],
        [
          "다섯 번째 사용자의 제출이 거부된다",
          "The fifth user's submission is rejected"
        ]
      ],
      "explanation": [
        "이 값은 사용자당 최소 몫이므로 25%로는 4명까지만 보장됩니다. 다섯 번째 사용자는 거부되지 않고 자원이 풀릴 때까지 기다립니다.",
        "The value sets a per-user minimum share, so 25% guarantees at most four users. The fifth is not rejected; it waits until resources free up."
      ],
      "concept": "capacity-scheduler-minimum-user-limit",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html"
    },
    {
      "prompt": [
        "큐 state를 STOPPED로 바꾸고 refreshQueues를 실행했다. 이미 실행 중인 애플리케이션과 새 제출은 각각 어떻게 될까?",
        "A queue's state is set to STOPPED and refreshQueues is run. What happens to running applications and to new submissions?"
      ],
      "choices": [
        [
          "실행 중인 앱은 끝까지 실행되고, 새 제출은 거부된다",
          "Running apps run to completion; new submissions are rejected"
        ],
        [
          "둘 다 즉시 종료된다",
          "Both are stopped immediately"
        ],
        [
          "둘 다 계속 허용된다",
          "Both continue to be allowed"
        ],
        [
          "실행 중인 앱은 종료되고, 새 제출은 다른 큐로 간다",
          "Running apps are killed; new ones go to another queue"
        ]
      ],
      "explanation": [
        "STOPPED 큐는 새 애플리케이션을 받지 않지만, 실행 중인 것은 마치게 둡니다. 그래서 큐를 안전하게 비우는 단계로 쓰입니다.",
        "A STOPPED queue rejects new applications but lets running ones finish, which makes it a safe step for draining a queue."
      ],
      "concept": "capacity-scheduler-queue-stopped",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html"
    },
    {
      "prompt": [
        "RM HA로 rm1과 rm2를 구성했지만, 한 클라이언트는 rm1 주소만 고정해 두었다. rm2가 active로 전환된 뒤 이 클라이언트는 어떻게 될까?",
        "RM HA is configured with rm1 and rm2, but one client hard-codes only rm1's address. After rm2 becomes active, what happens to this client?"
      ],
      "choices": [
        [
          "active RM에 닿지 못해 제출과 조회가 실패하거나 재시도만 반복한다",
          "It cannot reach the active RM, so submissions and queries fail or keep retrying"
        ],
        [
          "자동으로 rm2를 찾아간다",
          "It finds rm2 automatically"
        ],
        [
          "standby인 rm1이 요청을 처리한다",
          "The standby rm1 serves its requests"
        ],
        [
          "작업이 NodeManager에 직접 제출된다",
          "Its jobs are submitted directly to NodeManagers"
        ]
      ],
      "explanation": [
        "장애 조치를 따라가려면 클라이언트도 HA 설정과 rm-ids를 알아야 합니다. standby RM은 요청을 처리하지 않고, NodeManager는 애플리케이션 제출을 받지 않습니다.",
        "To follow failover, a client must also have the HA settings and rm-ids. A standby RM does not serve requests, and NodeManagers do not accept application submissions."
      ],
      "concept": "yarn-rm-ha-client-config",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/ResourceManagerHA.html"
    },
    {
      "prompt": [
        "CapacityScheduler에서 큐 dev의 한 앱에 높은 application priority를 주었다. 큐 prod가 보장 몫을 쓰는 중일 때, 이 priority가 바꾸는 것은?",
        "Under CapacityScheduler, an app in queue dev gets a high application priority. While queue prod uses its guarantee, what does this priority change?"
      ],
      "choices": [
        [
          "dev 큐 안에서 어떤 앱이 먼저 자원을 받는지만 바뀐다",
          "Only which dev app is served first within the dev queue"
        ],
        [
          "dev가 prod의 보장 몫을 가져온다",
          "dev takes prod's guaranteed share"
        ],
        [
          "prod의 앱이 선점된다",
          "prod's apps are preempted"
        ],
        [
          "dev의 maximum-capacity가 커진다",
          "dev's maximum-capacity grows"
        ]
      ],
      "explanation": [
        "application priority는 같은 리프 큐 안의 순서에 적용됩니다. 큐 사이의 몫과 상한은 capacity 설정이 정하므로 priority로 바뀌지 않습니다.",
        "Application priority orders apps within the same leaf queue. Shares and caps between queues come from capacity settings, which priority does not change."
      ],
      "concept": "capacity-scheduler-application-priority",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html"
    }
  ]
} satisfies AuthoredLesson;
