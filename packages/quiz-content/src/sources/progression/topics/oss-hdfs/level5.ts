import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "비용·가용성·용량·보안·운영 위험을 함께 따져 실행 가능한 HDFS 운영 계획과 검증 방법을 고른다.",
    "Weigh cost, availability, capacity, security and operational risk together to choose an actionable HDFS operating plan and its verification."
  ],
  "example": "plan: hdfs ec -setPolicy -path /archive -policy RS-6-3-1024k\n      distcp /archive_old -> /archive\nverify: hdfs ec -getPolicy -path /archive; hdfs fsck /archive",
  "questions": [
    {
      "prompt": [
        "DataNode 20대가 5개 랙에 있다. 드물게 읽는 2PB 보관 데이터의 저장 비용을 줄이되 다중 장애 내성은 유지해야 한다. 최선의 계획은?",
        "20 DataNodes sit on 5 racks. Storage cost for 2 PB of rarely read archive data must drop while multi-failure tolerance is kept. What is the best plan?"
      ],
      "choices": [
        [
          "보관 디렉터리에 RS-6-3 EC를 설정하고 복사로 변환한다. verifyClusterSetup과 fsck로 검증한다",
          "Set RS-6-3 EC on the archive dir and convert by copying; verify with verifyClusterSetup and fsck"
        ],
        [
          "보관 데이터의 복제 수를 1로 낮춘다",
          "Lower archive replication to 1"
        ],
        [
          "자주 쓰는 작은 파일 디렉터리에 EC를 건다",
          "Apply EC to busy small-file directories"
        ],
        [
          "balancer만 돌려 공간을 확보한다",
          "Run only the balancer to reclaim space"
        ]
      ],
      "explanation": [
        "EC는 약 1.5배 공간으로 단위 3개 손실까지 견딥니다. 복제 1은 비용은 싸지만 장애 내성을 잃습니다. balancer는 데이터를 옮길 뿐 총사용량을 줄이지 않습니다.",
        "EC survives the loss of 3 units at about 1.5× space. Replication 1 is cheap but loses fault tolerance. The balancer only moves data; it does not cut total usage."
      ],
      "concept": "hdfs-ec-archive-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSErasureCoding.html"
    },
    {
      "prompt": [
        "수집 파이프라인이 하루에 50KB 파일 수백만 개를 만들고 NameNode 힙 사용이 계속 늘어난다. 적절한 계획은?",
        "An ingest pipeline creates millions of 50 KB files a day, and NameNode heap use keeps growing. What is an appropriate plan?"
      ],
      "choices": [
        [
          "업스트림에서 큰 파일로 합쳐 쓰고, fsck의 파일·블록 수와 NameNode 힙 추세로 검증한다",
          "Compact into larger files upstream; verify with fsck file/block counts and NameNode heap trend"
        ],
        [
          "DataNode만 추가한다",
          "Add DataNodes only"
        ],
        [
          "블록 크기를 50KB로 낮춘다",
          "Lower the block size to 50 KB"
        ],
        [
          "복제 수를 높여 읽기를 분산한다",
          "Raise replication to spread reads"
        ]
      ],
      "explanation": [
        "파일과 블록 하나하나가 NameNode 메모리를 차지하므로 객체 수를 줄여야 합니다. DataNode를 늘려도 메타데이터는 줄지 않고, 블록을 작게 하면 블록 수가 늘어납니다.",
        "Every file and block occupies NameNode memory, so the object count must shrink. More DataNodes do not reduce metadata, and smaller blocks increase the block count."
      ],
      "concept": "hdfs-small-files-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"
    },
    {
      "prompt": [
        "NameNode가 단일 장애점이다. 공유 NFS 없이 자동 장애 조치를 해야 한다. 계획과 검증은?",
        "The NameNode is a single point of failure. Automatic failover is needed without shared NFS. What plan and verification fit?"
      ],
      "choices": [
        [
          "QJM HA(별도 머신의 JournalNode 3대) + ZooKeeper·ZKFC + fencing. haadmin으로 장애 조치를 시험한다",
          "QJM HA (3 JournalNodes on separate machines) + ZooKeeper/ZKFC + fencing; test failover with haadmin"
        ],
        [
          "Secondary NameNode를 추가한다",
          "Add a Secondary NameNode"
        ],
        [
          "JournalNode 2대로 HA를 구성한다",
          "Build HA with 2 JournalNodes"
        ],
        [
          "NameNode 두 대를 모두 Active로 둔다",
          "Run both NameNodes as Active"
        ]
      ],
      "explanation": [
        "JournalNode 2대는 과반수 때문에 1대 장애도 견디지 못합니다. Active가 둘이면 split-brain이 생깁니다. Secondary NameNode는 장애 조치를 하지 않습니다.",
        "Two JournalNodes cannot survive even one failure because of the majority rule. Two Actives cause split-brain. The Secondary NameNode performs no failover."
      ],
      "concept": "hdfs-ha-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSHighAvailabilityWithQJM.html"
    },
    {
      "prompt": [
        "랙 하나(노드 4대)를 영구 철거한다. 데이터 위험과 재복제 폭주를 피하려면?",
        "One rack (4 nodes) is being retired permanently. How can data risk and a re-replication storm be avoided?"
      ],
      "choices": [
        [
          "exclude 파일과 refreshNodes로 decommission하고, Decommissioned 확인 후 fsck가 정상일 때 전원을 끈다",
          "Decommission via exclude file + refreshNodes; power off after Decommissioned and a clean fsck"
        ],
        [
          "랙 인식을 믿고 4대를 한꺼번에 끈다",
          "Power off all 4 at once, trusting rack awareness"
        ],
        [
          "노드를 하나씩 끄고 바로 다음 노드를 끈다",
          "Shut down nodes one after another without waiting"
        ],
        [
          "모든 파일의 복제 수를 1로 낮춘 뒤 끈다",
          "Lower all replication to 1, then power off"
        ]
      ],
      "explanation": [
        "한꺼번에 끄면 데이터는 남을 수 있어도 복제본 부족과 대량 재복제가 생깁니다. decommission은 미리 복제본을 다른 노드로 옮긴 뒤 노드를 뺍니다.",
        "Powering off at once may keep the data, but it causes under-replication and mass re-replication. Decommissioning copies replicas elsewhere first, then removes the node."
      ],
      "concept": "hdfs-decommission-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDataNodeAdminGuide.html"
    },
    {
      "prompt": [
        "/warehouse의 실수 삭제를 막아야 하며, 일부 작업은 -skipTrash를 쓴다. 적절한 보호책과 검증은?",
        "/warehouse must be protected from accidental deletion, and some jobs use -skipTrash. What protection and verification fit?"
      ],
      "choices": [
        [
          "스냅숏을 허용해 주기적으로 만들고, .snapshot에서 복원 리허설로 검증한다",
          "Allow and schedule snapshots; verify by rehearsing a restore from .snapshot"
        ],
        [
          "복제 수를 5로 올린다",
          "Raise replication to 5"
        ],
        [
          "휴지통 보존 기간만 늘린다",
          "Only lengthen the trash interval"
        ],
        [
          "Secondary NameNode 체크포인트를 더 자주 만든다",
          "Checkpoint the Secondary NameNode more often"
        ]
      ],
      "explanation": [
        "삭제하면 모든 복제본이 함께 사라집니다. -skipTrash는 휴지통을 우회합니다. 스냅숏은 두 경우 모두에서 읽기 전용 시점 사본을 남깁니다.",
        "A delete removes every replica together, and -skipTrash bypasses the trash. A snapshot keeps a read-only point-in-time copy in both cases."
      ],
      "concept": "hdfs-deletion-protection",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsSnapshots.html"
    },
    {
      "prompt": [
        "빈 DataNode 5대를 추가해 사용률이 크게 치우쳤다. 업무 시간의 작업 영향을 줄이며 고르게 하려면?",
        "Five empty DataNodes were added and utilization is heavily skewed. How can it be evened out while limiting impact on business-hour jobs?"
      ],
      "choices": [
        [
          "한산한 시간에 threshold와 대역폭 제한을 둔 balancer를 돌리고, dfsadmin -report로 확인한다",
          "Run the balancer off-peak with a threshold and bandwidth cap; verify with dfsadmin -report"
        ],
        [
          "노드 내부용 disk balancer만 실행한다",
          "Run only the intra-node disk balancer"
        ],
        [
          "복제 수를 일시적으로 올렸다 내린다",
          "Temporarily raise then lower replication"
        ],
        [
          "기존 노드를 decommission한다",
          "Decommission the old nodes"
        ]
      ],
      "explanation": [
        "disk balancer는 한 노드 안의 디스크 간 균형을 맞출 뿐 노드 사이 불균형은 해결하지 못합니다. 대역폭 제한은 작업 영향을 줄입니다.",
        "The disk balancer evens disks within one node only, not imbalance between nodes. A bandwidth cap limits the impact on running jobs."
      ],
      "concept": "hdfs-balancer-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSCommands.html"
    },
    {
      "prompt": [
        "HA 클러스터를 새 마이너 버전으로 올리며, 문제가 생기면 되돌릴 수 있어야 한다. 적절한 순서는?",
        "An HA cluster is moving to a new minor version and must stay rollback-capable if problems appear. What sequence fits?"
      ],
      "choices": [
        [
          "rollingUpgrade prepare → NameNode·DataNode 순차 업그레이드 → 검증 → 마지막에 finalize",
          "rollingUpgrade prepare → upgrade NameNodes and DataNodes in turn → validate → finalize last"
        ],
        [
          "먼저 finalize하고 나서 업그레이드한다",
          "Finalize first, then upgrade"
        ],
        [
          "모든 DataNode를 동시에 재시작한다",
          "Restart every DataNode simultaneously"
        ],
        [
          "Standby를 꺼 둔 채 Active만 올린다",
          "Upgrade only the Active with the Standby off"
        ]
      ],
      "explanation": [
        "finalize를 하면 되돌리기 위한 상태가 사라지므로 검증 후 마지막에 해야 합니다. DataNode를 동시에 재시작하면 가용성이 깨집니다.",
        "Finalizing discards the state needed for rollback, so it comes last, after validation. Restarting all DataNodes at once breaks availability."
      ],
      "concept": "hdfs-rolling-upgrade-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsRollingUpgrade.html"
    },
    {
      "prompt": [
        "세 팀이 한 클러스터를 공유하는데, 한 팀이 공간과 파일 수를 독점하는 일을 막아야 한다. 계획은?",
        "Three teams share one cluster, and no team may monopolize space or file count. What is the plan?"
      ],
      "choices": [
        [
          "팀 디렉터리마다 공간·이름 쿼터를 정하고 `hdfs dfs -count -q`로 감시한다",
          "Set space and name quotas per team directory; monitor with `hdfs dfs -count -q`"
        ],
        [
          "팀 디렉터리 권한만 분리한다",
          "Separate team directory permissions only"
        ],
        [
          "특정 팀의 복제 수를 1로 한다",
          "Set one team's replication to 1"
        ],
        [
          "balancer를 매시간 돌린다",
          "Run the balancer hourly"
        ]
      ],
      "explanation": [
        "권한은 누가 접근하는지를 정할 뿐 얼마나 쓰는지는 제한하지 않습니다. 쿼터가 공간과 객체 수를 둘 다 제한합니다.",
        "Permissions control who has access, not how much they use. Quotas cap both space and object count."
      ],
      "concept": "hdfs-multitenant-quota",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsQuotaAdminGuide.html"
    },
    {
      "prompt": [
        "팀별 민감 데이터를 저장 시점에 암호화하고 키를 분리해야 한다. 기존 데이터도 옮긴다. 계획과 검증은?",
        "Sensitive per-team data must be encrypted at rest with separate keys, and existing data moves too. What plan and verification fit?"
      ],
      "choices": [
        [
          "KMS 키별로 암호화 영역을 만들고 기존 데이터를 복사해 넣은 뒤 `hdfs crypto -listZones`로 확인한다",
          "Create encryption zones per KMS key, copy existing data in, verify with `hdfs crypto -listZones`"
        ],
        [
          "디렉터리 권한만 강화한다",
          "Only tighten directory permissions"
        ],
        [
          "기존 데이터를 영역 안으로 rename한다",
          "Rename existing data into the zones"
        ],
        [
          "스냅숏을 만들어 보호한다",
          "Protect it with snapshots"
        ]
      ],
      "explanation": [
        "rename은 데이터를 다시 암호화하지 않으며, 영역 경계를 넘을 수도 없으므로 복사해야 합니다. 권한만으로는 디스크에 저장된 데이터가 암호화되지 않습니다.",
        "A rename does not re-encrypt data and cannot cross a zone boundary, so a copy is required. Permissions alone leave the data on disk unencrypted."
      ],
      "concept": "hdfs-encryption-zone-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/TransparentEncryption.html"
    },
    {
      "prompt": [
        "사업부가 늘어 한 NameNode의 메타데이터 용량이 한계에 가깝다. DataNode는 공유하면서 네임스페이스를 늘리려면?",
        "Business units keep growing, and one NameNode's metadata capacity is near its limit. How can the namespace scale while DataNodes stay shared?"
      ],
      "choices": [
        [
          "Federation으로 독립 네임스페이스를 여러 개 두고, ViewFs 마운트로 클라이언트 경로를 유지한다",
          "Use Federation with multiple independent namespaces; keep client paths with a ViewFs mount table"
        ],
        [
          "HA Standby를 추가해 메타데이터를 나눈다",
          "Add an HA Standby to split metadata"
        ],
        [
          "블록 크기를 크게 한다",
          "Increase the block size"
        ],
        [
          "DataNode만 추가한다",
          "Add DataNodes only"
        ]
      ],
      "explanation": [
        "HA Standby는 같은 네임스페이스의 대기본일 뿐 용량을 나누지 않습니다. Federation은 네임스페이스마다 별도 블록 풀을 두고 DataNode를 공유합니다.",
        "An HA Standby is a standby of the same namespace and does not split capacity. Federation gives each namespace its own block pool over shared DataNodes."
      ],
      "concept": "hdfs-federation-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/Federation.html"
    }
  ]
} satisfies AuthoredLesson;
