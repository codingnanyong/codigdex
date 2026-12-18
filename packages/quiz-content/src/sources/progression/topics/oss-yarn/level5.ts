import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "여러 제약과 트레이드오프를 함께 따져 실행 가능한 YARN 운영 계획과 검증 방법을 고른다.",
    "Weigh multiple constraints and tradeoffs to choose an actionable YARN operating plan with a verification step."
  ],
  "example": "plan: change -> yarn rmadmin -refreshQueues -> run test load\nverify: yarn queue -status etl ; yarn node -list -all ; yarn logs -applicationId <id>",
  "questions": [
    {
      "prompt": [
        "야간 ETL은 06시까지 끝나야 하고 약 60%의 자원이 필요하다. 낮의 ad-hoc 작업은 놀고 있는 자원을 쓰고 싶어 한다. 어떤 계획이 가장 적절할까?",
        "Nightly ETL must finish by 06:00 and needs about 60% of resources. Daytime ad-hoc work wants idle capacity. Which plan fits best?"
      ],
      "choices": [
        [
          "etl 60, adhoc 40으로 나누고 adhoc의 maximum-capacity를 높게 두며 선점을 켠다. 야간 부하 시험에서 yarn queue -status로 확인한다",
          "Set etl 60 and adhoc 40, keep adhoc's maximum-capacity high, enable preemption, and verify with yarn queue -status under a night load test"
        ],
        [
          "adhoc의 maximum-capacity를 40으로 고정해 낮에도 유휴 자원을 막는다",
          "Cap adhoc at maximum-capacity 40, blocking idle capacity even by day"
        ],
        [
          "두 작업을 한 큐에 두고 ETL의 priority만 높인다",
          "Put both in one queue and only raise ETL's priority"
        ],
        [
          "선점 없이 etl의 capacity를 100으로 설정한다",
          "Set etl's capacity to 100 without preemption"
        ]
      ],
      "explanation": [
        "보장 몫, 탄력적 사용, 선점을 함께 써야 낮에는 유휴 자원을 쓰고 밤에는 ETL이 몫을 되찾습니다. priority만으로는 이미 실행 중인 긴 ad-hoc 컨테이너를 회수하지 못하고, 40% 고정은 낮의 자원을 낭비합니다.",
        "Combining guarantees, elasticity and preemption lets ad-hoc use idle capacity by day while ETL reclaims its share at night. Priority alone cannot reclaim long-running ad-hoc containers, and a fixed 40% cap wastes daytime capacity."
      ],
      "concept": "yarn-queue-plan-elastic-preemption",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html"
    },
    {
      "prompt": [
        "태스크가 물리 메모리 초과로 자주 kill된다. 컨테이너는 3072 MB, 힙은 -Xmx3072m이고 노드는 12288 MB다. 처리량 손실도 고려해야 한다. 어떤 계획이 적절할까?",
        "Tasks are often killed for exceeding physical memory. Containers are 3072 MB with -Xmx3072m on 12288 MB nodes. Throughput loss also matters. Which plan fits?"
      ],
      "choices": [
        [
          "컨테이너를 4096 MB로 올리고 힙은 약 3 GB로 유지한다. 노드당 컨테이너가 4개에서 3개로 줄어드는 영향을 재고 kill 횟수를 비교한다",
          "Raise containers to 4096 MB, keep the heap near 3 GB, measure the drop from 4 to 3 per node, and compare kill counts"
        ],
        [
          "힙을 4096 MB로 올리고 컨테이너는 그대로 둔다",
          "Raise the heap to 4096 MB and keep the container as is"
        ],
        [
          "물리 메모리 검사를 꺼서 kill을 없앤다",
          "Disable the physical-memory check to stop the kills"
        ],
        [
          "maximum-allocation-mb만 올린다",
          "Raise only maximum-allocation-mb"
        ]
      ],
      "explanation": [
        "힙 바깥 JVM 메모리를 위한 여유를 만들되, 줄어드는 노드 밀도를 측정해 처리량 비용을 확인해야 합니다. 힙만 키우면 초과가 더 심해지고, 검사를 끄면 노드 메모리를 과다 사용할 위험이 커지며, 최대 할당만 올려서는 실제 요청이 바뀌지 않습니다.",
        "Create headroom for non-heap JVM memory, and measure the lower node density to confirm the throughput cost. A larger heap worsens the overrun, disabling the check risks node overcommit, and raising only the maximum does not change actual requests."
      ],
      "concept": "yarn-memory-tuning-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/mapred-default.xml"
    },
    {
      "prompt": [
        "NodeManager 10대에 OS 패치를 적용해야 하고, 실행 중인 작업이 실패하면 안 된다. 어떤 진행 계획이 적절할까?",
        "Ten NodeManagers need OS patches without failing running jobs. Which rollout plan fits?"
      ],
      "choices": [
        [
          "몇 대씩 제한 시간을 둔 graceful decommission → DECOMMISSIONED 확인 → 패치 → 노드 목록 복구 후 refreshNodes → 다음 묶음",
          "Gracefully decommission a few at a time with a timeout, confirm DECOMMISSIONED, patch, restore the node list with refreshNodes, then the next batch"
        ],
        [
          "NodeManager 10대를 동시에 중지한다",
          "Stop all ten NodeManagers at once"
        ],
        [
          "AM이 다시 실행해 줄 테니 노드를 즉시 퇴역시킨다",
          "Decommission nodes abruptly since AMs will rerun tasks"
        ],
        [
          "RM을 재시작해 노드를 정리한다",
          "Restart the RM to clean up nodes"
        ]
      ],
      "explanation": [
        "묶음 단위 graceful decommission은 실행 중인 작업이 끝날 시간을 주고, 상태 확인으로 다음 단계를 검증합니다. 즉시 퇴역시키면 AM의 재시도 한도와 시간을 소모하고, 한꺼번에 중지하면 클러스터 용량이 사라집니다.",
        "Batched graceful decommissioning gives running work time to finish, and the state check gates each step. Abrupt decommissioning burns AM retries and time, and stopping all nodes removes the cluster's capacity."
      ],
      "concept": "yarn-rolling-node-maintenance",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/GracefulDecommission.html"
    },
    {
      "prompt": [
        "RM 장애에도 제출이 이어지고 실행 중인 앱이 유지되어야 한다. 어떤 HA 도입 계획이 적절할까?",
        "Submissions must survive an RM failure and running apps must be kept. Which HA rollout plan fits?"
      ],
      "choices": [
        [
          "ZooKeeper 기반 자동 장애 조치와 ZK 상태 저장소 recovery를 켜고, 클라이언트·NM에 rm-ids를 배포한다. 시험 앱 실행 중 active를 내려 getServiceState와 앱 지속을 확인한다",
          "Enable ZooKeeper-based automatic failover with ZK-store recovery, distribute rm-ids to clients and NMs, then stop the active during a test app and check getServiceState and app continuity"
        ],
        [
          "HA만 켜고 recovery는 끈다",
          "Enable HA but leave recovery off"
        ],
        [
          "standby 없이 RM 프로세스 감시 재시작만 둔다",
          "Use only process-watchdog restarts without a standby"
        ],
        [
          "클라이언트는 rm1 주소에 고정한다",
          "Keep clients pinned to rm1"
        ]
      ],
      "explanation": [
        "장애 조치(가용성), 상태 복구(앱 유지), 클라이언트 설정(접속 경로)이 모두 갖춰져야 목표를 채웁니다. recovery 없는 HA는 앱 상태를 잃고, 주소 고정은 전환된 active를 찾지 못하며, 시험 전환으로 실제 동작을 검증해야 합니다.",
        "The goal needs failover for availability, state recovery for app continuity and client config for reachability. HA without recovery loses app state, a pinned address misses the new active, and a test failover verifies the real behavior."
      ],
      "concept": "yarn-rm-ha-rollout",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/ResourceManagerHA.html"
    },
    {
      "prompt": [
        "GPU 노드는 가끔 놀더라도 ML 작업에 항상 비어 있어야 한다. 다른 큐가 이 노드의 메모리를 차지하면 안 된다. 어떤 계획이 적절할까?",
        "GPU nodes must stay free for ML jobs even if sometimes idle. Other queues must not occupy their memory. Which plan fits?"
      ],
      "choices": [
        [
          "GPU 노드를 exclusive 레이블로 나누고 ml 큐에만 접근 권한과 용량을 주며 GPU 자원 유형을 설정한다. 다른 큐 시험 앱이 그 노드에 오지 않는지 확인한다",
          "Put GPU nodes in an exclusive label, grant only the ml queue access and capacity, configure the GPU resource type, and confirm other queues' test apps avoid them"
        ],
        [
          "non-exclusive로 두어 놀 때는 아무 큐나 쓰게 한다",
          "Make the label non-exclusive so any queue can use idle nodes"
        ],
        [
          "ML 앱의 priority만 높인다",
          "Only raise ML apps' priority"
        ],
        [
          "모든 노드를 GPU 큐 하나에 넣는다",
          "Put every node in one GPU queue"
        ]
      ],
      "explanation": [
        "exclusive 레이블은 유휴 GPU 노드를 다른 큐가 못 쓰는 비용을 치르는 대신, 요구된 가용성을 보장합니다. non-exclusive는 활용도는 높지만 다른 큐가 노드를 점유할 수 있고, priority는 큐 사이에 영향을 주지 않습니다.",
        "An exclusive label pays the cost of idle GPU nodes in exchange for the required availability. Non-exclusive raises utilization but lets other queues occupy the nodes, and priority has no cross-queue effect."
      ],
      "concept": "yarn-gpu-partition-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/NodeLabel.html"
    },
    {
      "prompt": [
        "CPU를 많이 쓰는 작업이 늘면서 노드가 과부하된다. 스케줄러는 DefaultResourceCalculator를 쓰고, 메모리 사용률은 적당하다. 어떤 계획이 적절할까?",
        "CPU-heavy jobs overload nodes. The scheduler uses DefaultResourceCalculator, and memory use is moderate. Which plan fits?"
      ],
      "choices": [
        [
          "DominantResourceCalculator로 바꿔 vcore도 할당에 반영하고, 필요하면 cgroups로 CPU를 제한한다. 노드당 컨테이너 감소를 감안해 처리량과 CPU 사용률을 비교한다",
          "Switch to DominantResourceCalculator so vcores count, add cgroups CPU limits if needed, and compare throughput and CPU use given fewer containers per node"
        ],
        [
          "메모리 요청을 부풀려 컨테이너 수를 간접적으로 줄인다",
          "Inflate memory requests to indirectly cut container counts"
        ],
        [
          "maximum-allocation-vcores만 낮춘다",
          "Lower only maximum-allocation-vcores"
        ],
        [
          "선점을 켠다",
          "Enable preemption"
        ]
      ],
      "explanation": [
        "문제는 스케줄러가 CPU를 세지 않는 데 있으므로, 계산기를 바꾸고 그 결과를 측정해야 합니다. 메모리를 부풀리면 메모리가 낭비되고, vcore 상한만 낮춰서는 할당 시 CPU를 비교하지 않으며, 선점은 과부하를 막지 못합니다.",
        "The root issue is that the scheduler does not count CPU, so change the calculator and measure the effect. Inflating memory wastes memory, lowering only the vcore maximum still skips CPU comparison, and preemption does not prevent overload."
      ],
      "concept": "yarn-cpu-aware-scheduling-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/NodeManagerCgroups.html"
    },
    {
      "prompt": [
        "감사를 위해 컨테이너 로그를 애플리케이션 종료 후 30일간 보관해야 하는데, NM 로컬 디스크는 작다. 어떤 계획이 적절할까?",
        "Audits require container logs for 30 days after an app ends, but NM local disks are small. Which plan fits?"
      ],
      "choices": [
        [
          "로그 집계를 켜 원격(HDFS) 경로로 올리고 yarn.log-aggregation.retain-seconds를 2592000으로 둔다. HDFS 용량을 산정하고 종료된 앱을 yarn logs로 확인한다",
          "Enable aggregation to a remote HDFS path with yarn.log-aggregation.retain-seconds=2592000, size HDFS capacity, and check a finished app with yarn logs"
        ],
        [
          "NM의 로컬 log.retain-seconds를 30일로 늘린다",
          "Raise the NM-local log.retain-seconds to 30 days"
        ],
        [
          "집계를 끄고 로그를 사람이 직접 복사한다",
          "Disable aggregation and copy logs by hand"
        ],
        [
          "로그 레벨을 낮춰 로그 양을 줄인다",
          "Lower log levels to shrink log volume"
        ]
      ],
      "explanation": [
        "집계를 쓰면 작은 로컬 디스크 대신 원격 저장소에 보관 기간을 걸 수 있고, 그 대가로 HDFS 용량을 산정해야 합니다. 로컬 보존을 늘리면 작은 디스크가 차서 노드가 UNHEALTHY가 될 수 있고, 수작업 복사는 감사 요구를 확실히 지키지 못합니다.",
        "Aggregation moves retention to remote storage instead of the small local disks, at the cost of sizing HDFS. Longer local retention can fill small disks and mark nodes UNHEALTHY, and manual copying cannot reliably meet the audit."
      ],
      "concept": "yarn-log-retention-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-common/yarn-default.xml"
    },
    {
      "prompt": [
        "작은 앱이 많은 큐에서 앱들이 ACCEPTED로 오래 기다린다. 진단은 AM 한도 초과를 가리키고, 큐에는 태스크 자원이 남는다. 어떤 계획이 적절할까?",
        "In a queue of many small apps, apps wait long in ACCEPTED. Diagnostics show the AM limit exceeded, and task resources remain free. Which plan fits?"
      ],
      "choices": [
        [
          "이 큐의 maximum-am-resource-percent를 적정하게 올린다(예: 0.1→0.25). 그 뒤 ACCEPTED 대기가 줄고 AM이 태스크 자원을 잠식하지 않는지 관찰한다",
          "Raise this queue's maximum-am-resource-percent moderately (e.g. 0.1→0.25), then watch that ACCEPTED waits drop and AMs don't crowd out tasks"
        ],
        [
          "값을 1.0으로 올려 AM 제한을 없앤다",
          "Set it to 1.0 to remove the AM limit"
        ],
        [
          "클러스터의 maximum-allocation-mb를 올린다",
          "Raise the cluster's maximum-allocation-mb"
        ],
        [
          "대기 중인 앱을 kill하고 다시 제출한다",
          "Kill and resubmit the waiting apps"
        ]
      ],
      "explanation": [
        "병목이 AM 몫임이 확인됐으므로 그 한도를 큐 단위로 적정하게 조정하고 부작용을 관찰합니다. 1.0이면 AM이 자원을 모두 차지해 태스크가 시작하지 못할 수 있고, 최대 할당이나 재제출은 AM 한도를 바꾸지 않습니다.",
        "The AM share is the confirmed bottleneck, so tune that limit per queue and watch for side effects. At 1.0, AMs can take everything and block tasks, and the maximum allocation or resubmission does not change the AM limit."
      ],
      "concept": "yarn-am-limit-tuning-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html"
    },
    {
      "prompt": [
        "분석가 4명이 한 큐를 함께 쓰는데 한 명의 작업이 큐를 독차지한다. 혼자 쓸 때는 더 많이 써도 괜찮다. 어떤 계획이 적절할까?",
        "Four analysts share a queue, but one person's jobs monopolize it. Using more while alone is acceptable. Which plan fits?"
      ],
      "choices": [
        [
          "minimum-user-limit-percent를 25로 두어 4명까지 몫을 보장하고, user-limit-factor를 1보다 높여 혼자일 때 더 쓰게 한다. 4명 동시 시험으로 사용량을 확인한다",
          "Set minimum-user-limit-percent 25 to guarantee four users, raise user-limit-factor above 1 for solo use, and verify with a four-user concurrent test"
        ],
        [
          "user-limit-factor만 크게 하고 minimum-user-limit-percent는 100으로 둔다",
          "Raise only user-limit-factor and keep minimum-user-limit-percent at 100"
        ],
        [
          "사용자별 큐 4개를 maximum-capacity 25로 고정한다",
          "Create four per-user queues fixed at maximum-capacity 25"
        ],
        [
          "독차지한 사용자의 앱 priority를 낮춘다",
          "Lower the monopolizing user's app priority"
        ]
      ],
      "explanation": [
        "최소 사용자 몫은 동시 사용 시 공정성을, factor는 혼자일 때의 탄력을 맡아 두 요구를 함께 채웁니다. factor만 키우면 독차지가 심해지고, 25% 고정 큐는 혼자 쓸 때 자원을 낭비하며, priority는 사용자 몫을 보장하지 않습니다.",
        "The minimum user share gives fairness under contention, and the factor gives elasticity when alone, covering both needs. Raising only the factor worsens monopolizing, fixed 25% queues waste solo capacity, and priority guarantees no user share."
      ],
      "concept": "yarn-multi-user-fairness-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html"
    },
    {
      "prompt": [
        "네트워크가 불안정한 일부 노드에서 태스크가 간헐적으로 실패한다. 증거는 노드별로 섞여 있다. 용량 손실과 오탐도 고려해야 한다. 어떤 계획이 적절할까?",
        "Tasks fail intermittently on some nodes with flaky networking. Evidence is mixed across nodes. Capacity loss and false positives matter. Which plan fits?"
      ],
      "choices": [
        [
          "NM 헬스 체크 스크립트에 네트워크 점검을 넣어 실패 시 UNHEALTHY로 표시되게 하고, 주기와 기준을 시험해 오탐을 줄인다. yarn node -list -all로 상태와 새 할당 중단을 확인한다",
          "Add a network check to the NM health script so failures mark nodes UNHEALTHY, tune interval and criteria against false positives, and confirm state and paused allocation with yarn node -list -all"
        ],
        [
          "의심 노드를 모두 영구 퇴역시킨다",
          "Permanently decommission every suspect node"
        ],
        [
          "AM 최대 시도 횟수만 크게 늘린다",
          "Only raise the AM max attempts"
        ],
        [
          "태스크 타임아웃만 늘린다",
          "Only lengthen task timeouts"
        ]
      ],
      "explanation": [
        "헬스 스크립트는 증거가 있을 때만 노드를 할당에서 빼므로, 노드를 일괄로 잃지 않으면서 오탐을 시험으로 조정할 수 있습니다. 영구 퇴역은 근거 없이 용량을 잃고, 재시도나 타임아웃 연장은 증상만 늦출 뿐입니다.",
        "A health script removes a node from allocation only on evidence, so capacity is not lost wholesale and false positives can be tuned by testing. Permanent decommissioning drops capacity without proof, and more retries or longer timeouts only delay the symptom."
      ],
      "concept": "yarn-node-health-script-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/NodeManager.html"
    }
  ]
} satisfies AuthoredLesson;
