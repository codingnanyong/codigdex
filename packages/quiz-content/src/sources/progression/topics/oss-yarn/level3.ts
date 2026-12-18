import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·상태·진단 메시지 같은 구체적 증거로 YARN 문제의 원인을 근거 있게 진단한다.",
    "Diagnose YARN problems from concrete evidence such as logs, states and diagnostics, claiming only what the evidence supports."
  ],
  "example": "Container [pid=4121,containerID=container_1700000000000_0042_01_000012] is running beyond physical memory limits. Current usage: 2.1 GB of 2 GB physical memory used; 3.0 GB of 4.2 GB virtual memory used. Killing container.",
  "questions": [
    {
      "prompt": [
        "맵 컨테이너는 2048 MB, 힙은 -Xmx2048m이다. 로그에 'is running beyond physical memory limits. Current usage: 2.1 GB of 2 GB physical memory used. Killing container.'가 있다. 진단은?",
        "A map container is 2048 MB with -Xmx2048m. Its log says 'is running beyond physical memory limits. Current usage: 2.1 GB of 2 GB physical memory used. Killing container.' Diagnosis?"
      ],
      "choices": [
        [
          "NM이 물리 메모리 한도 초과로 종료했다. 힙이 컨테이너 크기와 같아 JVM의 다른 메모리를 쓸 여유가 없다",
          "The NM killed it for exceeding its physical limit; a heap equal to the container leaves no room for other JVM memory"
        ],
        [
          "JVM이 힙 OutOfMemoryError로 스스로 종료했다",
          "The JVM exited on its own with a heap OutOfMemoryError"
        ],
        [
          "가상 메모리 비율을 넘었다",
          "It exceeded the virtual-memory ratio"
        ],
        [
          "RM이 큐 선점으로 회수했다",
          "The RM reclaimed it through queue preemption"
        ]
      ],
      "explanation": [
        "로그가 물리 메모리 사용량과 'Killing container'를 보여 주므로 NM 한도 초과입니다. 힙 OOM이었다면 Java 예외가 남고, 가상 메모리는 이 로그에서 한도 안이며, 선점은 별도 종료 상태로 기록됩니다.",
        "The log shows physical usage and 'Killing container', so the NM limit was exceeded. A heap OOM would leave a Java exception, virtual memory is within its limit here, and preemption records a separate exit status."
      ],
      "concept": "yarn-pmem-kill-diagnosis",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-common/yarn-default.xml"
    },
    {
      "prompt": [
        "컨테이너는 4096 MB이고 mapreduce.map.java.opts=-Xmx1024m이다. 태스크 로그에 java.lang.OutOfMemoryError: Java heap space가 있지만 NM의 종료 메시지는 없다. 진단은?",
        "A container is 4096 MB with mapreduce.map.java.opts=-Xmx1024m. The task log shows java.lang.OutOfMemoryError: Java heap space, with no NM kill message. Diagnosis?"
      ],
      "choices": [
        [
          "1024 MB 힙 한도에 걸렸다. 컨테이너만 키워서는 안 되고 컨테이너 안에서 -Xmx를 늘려야 한다",
          "The 1024 MB heap cap was hit; enlarging only the container won't help, so raise -Xmx within it"
        ],
        [
          "NM이 물리 메모리 초과로 종료했다",
          "The NM killed it for exceeding physical memory"
        ],
        [
          "4096 MB 컨테이너가 너무 작다",
          "The 4096 MB container is too small"
        ],
        [
          "노드의 로컬 디스크가 가득 찼다",
          "The node's local disk is full"
        ]
      ],
      "explanation": [
        "NM 종료 메시지 없이 Java 힙 예외가 났으므로 JVM 힙 한도 문제입니다. 컨테이너에는 아직 여유가 있으니, 컨테이너 크기만 올리면 힙 한도는 그대로 남습니다.",
        "A Java heap exception with no NM kill message points to the JVM heap cap. The container still has headroom, so enlarging only the container leaves the heap cap unchanged."
      ],
      "concept": "yarn-heap-oom-vs-container-kill",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/mapred-default.xml"
    },
    {
      "prompt": [
        "로그: 'is running beyond virtual memory limits. Current usage: 620 MB of 1 GB physical memory used; 2.3 GB of 2.1 GB virtual memory used. Killing container.' 무엇이 한도를 넘었을까?",
        "Log: 'is running beyond virtual memory limits. Current usage: 620 MB of 1 GB physical memory used; 2.3 GB of 2.1 GB virtual memory used. Killing container.' What crossed a limit?"
      ],
      "choices": [
        [
          "가상 메모리 한도를 넘었고, 물리 메모리 사용은 한도 안이다",
          "The virtual-memory limit, while physical use stayed within its limit"
        ],
        [
          "물리 메모리 한도",
          "The physical-memory limit"
        ],
        [
          "Java 힙 한도",
          "The Java heap limit"
        ],
        [
          "ApplicationMaster가 직접 종료한 것이다",
          "Nothing; the ApplicationMaster stopped it"
        ]
      ],
      "explanation": [
        "물리 메모리는 620 MB/1 GB로 한도 안이고, 가상 메모리가 2.3 GB/2.1 GB로 넘었습니다. 그러니 물리 메모리를 늘리기 전에 가상 메모리 검사와 비율 설정부터 검토할 근거가 있습니다.",
        "Physical use is within limit (620 MB of 1 GB), and virtual use exceeded it (2.3 of 2.1 GB). That supports reviewing the virtual-memory check and ratio before adding physical memory."
      ],
      "concept": "yarn-vmem-kill-diagnosis",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-common/yarn-default.xml"
    },
    {
      "prompt": [
        "앱이 ACCEPTED에 머물고 진단 메시지는 'Application is added to the scheduler and is not yet activated. Queue's AM resource limit exceeded.'다. 클러스터 메모리는 남아 있다. 진단은?",
        "An app stays ACCEPTED with diagnostics 'Application is added to the scheduler and is not yet activated. Queue's AM resource limit exceeded.' Cluster memory is free. Diagnosis?"
      ],
      "choices": [
        [
          "큐의 AM 몫이 가득 차서 AM 시작을 기다리고 있다",
          "The queue's AM share is full, so the AM is waiting to start"
        ],
        [
          "클러스터 메모리가 모두 소진되었다",
          "Cluster memory is exhausted"
        ],
        [
          "잘못된 설정으로 제출이 거부되었다",
          "The submission was rejected for bad configuration"
        ],
        [
          "AM은 실행됐지만 태스크가 실패하고 있다",
          "The AM is running but its tasks are failing"
        ]
      ],
      "explanation": [
        "진단 메시지가 큐의 AM 한도를 직접 가리키고, 클러스터에는 여유가 있습니다. 거부되었다면 FAILED로 끝났을 것이고, AM이 시작됐다면 RUNNING으로 바뀌었을 것입니다.",
        "The diagnostic names the queue AM limit directly, and the cluster has free capacity. A rejection would end in FAILED, and a started AM would show RUNNING."
      ],
      "concept": "yarn-accepted-am-limit-diagnosis",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html"
    },
    {
      "prompt": [
        "`yarn node -list -all`에서 node3이 UNHEALTHY이고, 보고 내용은 '1/1 local-dirs usable space is below configured utilization percentage'다. 진단은?",
        "`yarn node -list -all` shows node3 UNHEALTHY with report '1/1 local-dirs usable space is below configured utilization percentage'. Diagnosis?"
      ],
      "choices": [
        [
          "로컬 디렉터리 디스크 사용률이 임계치를 넘어, 이 노드는 새 컨테이너를 받지 못한다",
          "Local-dir disk use crossed the health threshold, so the node gets no new containers"
        ],
        [
          "NodeManager의 메모리가 부족하다",
          "The NodeManager is short of memory"
        ],
        [
          "RM과의 연결이 끊겨 LOST 상태다",
          "It lost contact with the RM and is LOST"
        ],
        [
          "정상적으로 decommission되었다",
          "It was decommissioned normally"
        ]
      ],
      "explanation": [
        "상태 보고가 local-dirs의 사용 가능 공간을 직접 지목합니다. 연결이 끊긴 노드는 LOST, 퇴역한 노드는 DECOMMISSIONED로 표시되므로 UNHEALTHY와 구분됩니다.",
        "The health report names local-dir usable space directly. A disconnected node shows LOST and a retired node shows DECOMMISSIONED, both distinct from UNHEALTHY."
      ],
      "concept": "yarn-node-disk-health",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/NodeManager.html"
    },
    {
      "prompt": [
        "어떤 큐가 탄력적으로 초과 사용하던 중, 다른 큐가 보장 몫을 요구했다. 그 뒤 초과 사용 큐의 컨테이너가 exit status -102로 끝났고 앱은 결국 성공했다. 가장 근거 있는 해석은?",
        "A queue was over its capacity when another queue claimed its guarantee. A container then ended with exit status -102, and the app later succeeded. Best-supported reading?"
      ],
      "choices": [
        [
          "스케줄러 선점으로 회수된 것이며, 애플리케이션 코드 버그의 증거는 아니다",
          "It was reclaimed by scheduler preemption; this is not evidence of an application bug"
        ],
        [
          "물리 메모리 한도를 넘었다",
          "It exceeded its physical-memory limit"
        ],
        [
          "노드 디스크가 실패했다",
          "The node's disks failed"
        ],
        [
          "ApplicationMaster가 직접 종료했다",
          "The ApplicationMaster killed it"
        ]
      ],
      "explanation": [
        "ContainerExitStatus -102는 PREEMPTED입니다. 메모리 초과(-104)나 디스크 실패(-101)와는 값이 다르고, 큐 상황도 선점과 맞아떨어집니다.",
        "ContainerExitStatus -102 is PREEMPTED. Memory overuse (-104) and disk failure (-101) have different values, and the queue situation matches preemption."
      ],
      "concept": "yarn-exit-status-preempted",
      "reference": "https://hadoop.apache.org/docs/stable/api/org/apache/hadoop/yarn/api/records/ContainerExitStatus.html"
    },
    {
      "prompt": [
        "아직 실행 중인 앱에 `yarn logs -applicationId`를 실행하자, 로그 집계가 끝나지 않았거나 켜지지 않았다는 취지의 메시지가 나왔다. 가장 근거 있는 판단은?",
        "On a still-running app, `yarn logs -applicationId` reports that log aggregation has not completed or is not enabled. Best-supported reading?"
      ],
      "choices": [
        [
          "아직 집계되지 않았을 수 있으니 NM 로컬 로그를 보거나 종료 뒤 다시 확인한다",
          "Logs may not be aggregated yet; check NM-local logs or retry after completion"
        ],
        [
          "로그가 삭제되었다고 확정한다",
          "Conclude the logs were deleted"
        ],
        [
          "HDFS가 손상되었다고 확정한다",
          "Conclude HDFS is corrupted"
        ],
        [
          "애플리케이션 ID가 존재하지 않는다",
          "The application ID does not exist"
        ]
      ],
      "explanation": [
        "집계는 보통 애플리케이션이 끝난 뒤 업로드되므로, 실행 중에는 이 메시지가 나올 수 있습니다. 이 메시지만으로는 로그 삭제나 HDFS 손상을 확정할 근거가 없습니다.",
        "Aggregation usually uploads after the application ends, so this message can appear while it runs. The message alone does not prove deletion or HDFS damage."
      ],
      "concept": "yarn-log-aggregation-timing",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YarnCommands.html"
    },
    {
      "prompt": [
        "제출 결과: 'InvalidResourceRequestException ... requested memory > max configured, requestedMemory=16384, maxMemory=8192'. 무슨 일이 일어났을까?",
        "A submission returns 'InvalidResourceRequestException ... requested memory > max configured, requestedMemory=16384, maxMemory=8192'. What happened?"
      ],
      "choices": [
        [
          "요청이 yarn.scheduler.maximum-allocation-mb(8192)를 넘어 거부되었다",
          "The request exceeded yarn.scheduler.maximum-allocation-mb (8192) and was rejected"
        ],
        [
          "큐가 가득 차서 대기 중이다",
          "The queue is full and the request is waiting"
        ],
        [
          "노드 메모리가 부족해 대기 중이다",
          "Node memory is short and the request is waiting"
        ],
        [
          "요청이 8192 MB로 줄어든 채 할당되었다",
          "The request was shrunk to 8192 MB and allocated"
        ]
      ],
      "explanation": [
        "최대 할당을 넘는 요청은 기다리거나 잘리지 않고 예외로 거부됩니다. 큐나 노드가 가득 찬 경우라면 예외 없이 대기합니다.",
        "Requests above the maximum allocation are rejected with an exception, not queued or trimmed. A full queue or node would cause waiting without an exception."
      ],
      "concept": "yarn-max-allocation-rejection",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-common/yarn-default.xml"
    },
    {
      "prompt": [
        "am.max-attempts가 2다. 진단: 'Application application_…_0042 failed 2 times due to AM Container for appattempt_…_0042_000002 exited with exitCode: 1'. 진단과 첫 조치는?",
        "am.max-attempts is 2. Diagnostics: 'Application application_…_0042 failed 2 times due to AM Container for appattempt_…_0042_000002 exited with exitCode: 1'. Diagnosis and first step?"
      ],
      "choices": [
        [
          "AM 컨테이너가 두 시도 모두 실패해 한도에 도달했다. AM 컨테이너 로그부터 확인한다",
          "The AM container failed on both attempts, hitting the limit; inspect the AM container logs first"
        ],
        [
          "태스크 하나가 한 번 실패했을 뿐이다",
          "Only one task failed once"
        ],
        [
          "RM이 제출을 거부했다",
          "The RM rejected the submission"
        ],
        [
          "컨테이너가 선점되었다",
          "The container was preempted"
        ]
      ],
      "explanation": [
        "메시지가 AM 컨테이너와 시도 번호를 지목하므로 AM이 실패한 것입니다. 태스크 실패는 AM이 처리하며, 제출이 거부됐다면 attempt가 생기지도 않았을 것입니다.",
        "The message names the AM container and attempt number, so the AM failed. Task failures are handled by the AM, and a rejected submission would create no attempts."
      ],
      "concept": "yarn-am-attempt-failure",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-common/yarn-default.xml"
    },
    {
      "prompt": [
        "자동 장애 조치가 켜져 있다. `yarn rmadmin -getServiceState rm1`과 `rm2`가 모두 standby를 반환하고, 클라이언트 제출은 재시도만 반복한다. 다음 조치는?",
        "Automatic failover is on. `yarn rmadmin -getServiceState rm1` and `rm2` both return standby, and client submissions keep retrying. Next step?"
      ],
      "choices": [
        [
          "active RM이 없으니 ZooKeeper 연결을 포함해 리더 선출 상태를 확인한다",
          "No RM is active; check leader election, including ZooKeeper connectivity"
        ],
        [
          "정상 상태이니 그대로 제출한다",
          "This is normal; keep submitting"
        ],
        [
          "클라이언트의 rm-ids를 하나로 줄인다",
          "Reduce the client's rm-ids to one"
        ],
        [
          "모든 NodeManager를 재시작한다",
          "Restart every NodeManager"
        ]
      ],
      "explanation": [
        "HA에서는 RM 하나가 active여야 요청을 처리합니다. 자동 장애 조치는 ZooKeeper 기반 선출을 쓰므로 그 경로부터 확인합니다. 클라이언트 설정 변경이나 NM 재시작으로는 active RM 부재가 해결되지 않습니다.",
        "Under HA, one RM must be active to serve requests. Automatic failover uses ZooKeeper-based election, so check that path first. Changing client config or restarting NMs does not create an active RM."
      ],
      "concept": "yarn-rm-ha-no-active",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/ResourceManagerHA.html"
    }
  ]
} satisfies AuthoredLesson;
