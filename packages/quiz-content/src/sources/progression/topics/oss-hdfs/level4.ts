import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "노드 수·쿼터·스냅숏·이레이저 코딩·lease·HA·업그레이드의 경계 조건에서 무엇이 되고 안 되는지 검증한다.",
    "Verify what works and what does not at the boundaries of node counts, quotas, snapshots, erasure coding, leases, HA and upgrades."
  ],
  "example": "$ hdfs ec -verifyClusterSetup -policy RS-6-3-1024k\n# checks DataNode/rack counts for the policy\n$ hdfs debug recoverLease -path /in/part-7 -retries 3",
  "questions": [
    {
      "prompt": [
        "DataNode가 2대뿐인 클러스터에서 복제 수 3으로 파일을 쓴다(기본 최소 복제 1 가정). 결과는?",
        "On a cluster with only 2 DataNodes, a file is written with replication 3 (assume the default minimum replication of 1). What is the result?"
      ],
      "choices": [
        [
          "쓰기는 성공하지만 블록은 복제본 2개로 under-replicated 상태가 된다",
          "The write succeeds, but blocks stay under-replicated with 2 replicas"
        ],
        [
          "한 노드에 복제본 2개를 둬 3개를 맞춘다",
          "One node stores 2 replicas to reach 3"
        ],
        [
          "쓰기가 즉시 거부된다",
          "The write is rejected immediately"
        ],
        [
          "복제 수가 영구적으로 2로 바뀐다",
          "Replication is permanently changed to 2"
        ]
      ],
      "explanation": [
        "같은 DataNode에 같은 블록의 복제본을 두 개 두지 않습니다. 목표 복제 수 3은 유지되며, 노드가 추가되면 그때 채워집니다.",
        "HDFS never stores two replicas of one block on the same DataNode. The target of 3 is kept and gets filled once more nodes join."
      ],
      "concept": "hdfs-replication-exceeds-nodes",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"
    },
    {
      "prompt": [
        "DataNode가 6대인 클러스터에 RS-6-3-1024k 정책을 적용하려 한다. 적용 전 확인할 사실은?",
        "You want to apply RS-6-3-1024k on a cluster with 6 DataNodes. What should be verified before applying it?"
      ],
      "choices": [
        [
          "블록 그룹 9단위를 서로 다른 노드에 둘 수 없으므로, verifyClusterSetup으로 확인하고 더 작은 정책을 고려한다",
          "Its 9-unit block groups cannot fit on distinct nodes; check with verifyClusterSetup and consider a smaller policy"
        ],
        [
          "노드 6대면 데이터 단위 수와 같아 충분하다",
          "6 nodes match the data units, so it is enough"
        ],
        [
          "패리티는 NameNode에 저장되므로 문제없다",
          "Parity is stored on the NameNode, so it is fine"
        ],
        [
          "복제 수를 9로 올리면 해결된다",
          "Raising replication to 9 solves it"
        ]
      ],
      "explanation": [
        "장애 내성을 온전히 얻으려면 데이터와 패리티를 합친 수(9) 이상의 DataNode가 필요합니다. 데이터 단위 수만 맞추면 패리티를 빠뜨린 것입니다.",
        "Full fault tolerance needs at least data + parity (9) DataNodes. Matching only the data units forgets the parity units."
      ],
      "concept": "hdfs-ec-min-nodes",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSErasureCoding.html"
    },
    {
      "prompt": [
        "복제 파일이 이미 있는 /archive에 EC 정책을 설정했다. 기존 파일은 어떻게 될까?",
        "An EC policy is set on /archive, which already holds replicated files. What happens to the existing files?"
      ],
      "choices": [
        [
          "새로 만드는 파일만 EC가 되며, 기존 파일은 다시 쓰거나 복사해야 바뀐다",
          "Only newly created files use EC; existing files change only when rewritten or copied"
        ],
        [
          "기존 파일이 백그라운드에서 즉시 EC로 변환된다",
          "Existing files are converted to EC in the background immediately"
        ],
        [
          "기존 파일이 읽기 불가가 된다",
          "Existing files become unreadable"
        ],
        [
          "정책 설정이 실패한다",
          "Setting the policy fails"
        ]
      ],
      "explanation": [
        "디렉터리 정책은 그 뒤에 만드는 파일에 적용됩니다. 자동 변환을 기대하기 쉽지만, 변환하려면 distcp 같은 방법으로 데이터를 다시 써야 합니다.",
        "A directory policy applies to files created afterwards. Automatic conversion is a tempting assumption, but converting requires rewriting the data, for example with distcp."
      ],
      "concept": "hdfs-ec-existing-files",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSErasureCoding.html"
    },
    {
      "prompt": [
        "스냅숏 s1, s2가 남아 있는 스냅숏 가능 디렉터리 /proj를 삭제하려 한다. 결과는?",
        "You try to delete snapshottable directory /proj, which still has snapshots s1 and s2. What happens?"
      ],
      "choices": [
        [
          "거부된다. 먼저 모든 스냅숏을 삭제해야 한다",
          "It is refused; all snapshots must be deleted first"
        ],
        [
          "디렉터리와 스냅숏이 함께 삭제된다",
          "The directory and its snapshots are deleted together"
        ],
        [
          "디렉터리만 지워지고 스냅숏은 남는다",
          "Only the directory is deleted; the snapshots remain"
        ],
        [
          "휴지통으로 이동해 30일 후 삭제된다",
          "It moves to trash and is deleted after 30 days"
        ]
      ],
      "explanation": [
        "스냅숏 가능 디렉터리는 스냅숏이 남아 있는 동안 삭제나 rename을 할 수 없습니다. 이 규칙이 실수로 백업을 잃는 일을 막습니다.",
        "A snapshottable directory cannot be deleted or renamed while snapshots remain. That rule protects against losing backups by accident."
      ],
      "concept": "hdfs-snapshot-delete-guard",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsSnapshots.html"
    },
    {
      "prompt": [
        "QJM 기반 HA에서 네트워크 분리 후 장애 조치가 일어났다. 옛 Active가 아직 살아 있다고 믿는다. 두 NameNode가 동시에 편집을 쓰지 못하게 막는 것은?",
        "In QJM-based HA, a failover happens after a network partition, and the old Active still thinks it is active. What stops both NameNodes from writing edits?"
      ],
      "choices": [
        [
          "JournalNode는 한 번에 한 writer의 편집만 받으며, fencing이 옛 Active를 막는다",
          "JournalNodes accept edits from only one writer at a time, and fencing stops the old Active"
        ],
        [
          "Secondary NameNode가 둘 중 하나를 고른다",
          "The Secondary NameNode picks one"
        ],
        [
          "DataNode가 다수결로 Active를 정한다",
          "DataNodes vote on the Active"
        ],
        [
          "막을 방법이 없어 수동 복구가 필요하다",
          "Nothing prevents it; manual repair is needed"
        ]
      ],
      "explanation": [
        "QJM은 한 번에 한 writer만 쓰도록 강제하고, fencing은 옛 Active가 더 이상 요청을 처리하지 않게 합니다. HA 구성에는 Secondary NameNode가 없습니다.",
        "QJM enforces a single writer at a time, and fencing keeps the old Active from serving requests. An HA setup has no Secondary NameNode."
      ],
      "concept": "hdfs-ha-split-brain",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSHighAvailabilityWithQJM.html"
    },
    {
      "prompt": [
        "복제본을 포함한 공간 쿼터가 1GiB인 경로에서 이미 900MiB를 사용한다. 복제 수 3인 새 100MiB 파일을 완전히 추가할 수 있나?",
        "A directory has a 1 GiB space quota and already uses 900 MiB including replicas. Can it fully add a new 100 MiB file at replication 3?"
      ],
      "choices": [
        [
          "아니요. 새 파일은 약 300MiB를 더 요구해 쿼터를 넘는다",
          "No. The new file requires about 300 MiB more and exceeds the quota"
        ],
        [
          "예. 논리적 파일 크기 100MiB만 계산한다",
          "Yes. Only the 100 MiB logical file size counts"
        ],
        [
          "예. 쿼터가 복제 수를 자동으로 1로 줄인다",
          "Yes. The quota automatically lowers replication to 1"
        ],
        [
          "예. HDFS가 기존 파일을 자동 삭제해 공간을 만든다",
          "Yes. HDFS automatically deletes existing files to make room"
        ]
      ],
      "explanation": [
        "공간 쿼터는 설정한 복제 수를 반영합니다. 논리적 100MiB는 약 300MiB를 추가로 요구하므로 900+300=1200MiB로 1024MiB를 넘습니다. 블록 할당 시 보수적 계산으로 더 일찍 거부될 수도 있으며 기존 파일을 자동 삭제하지 않습니다.",
        "Space quotas account for the configured replication factor. The new data needs about 300 MiB, so 900+300=1200 MiB exceeds 1024 MiB. Conservative block allocation can reject a write earlier; existing files are not automatically deleted."
      ],
      "concept": "hdfs-quota-below-usage",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsQuotaAdminGuide.html"
    },
    {
      "prompt": [
        "블록이 이미 DISK에 있는 디렉터리에 COLD 저장 정책을 설정했다(ARCHIVE 저장소는 있다고 가정). 기존 블록은?",
        "A COLD storage policy is set on a directory whose blocks already sit on DISK (assume ARCHIVE storage exists). What happens to the existing blocks?"
      ],
      "choices": [
        [
          "정책만 기록되며, `hdfs mover`를 실행해야 ARCHIVE로 옮겨진다",
          "Only the policy is recorded; running `hdfs mover` migrates them to ARCHIVE"
        ],
        [
          "즉시 ARCHIVE로 이동한다",
          "They move to ARCHIVE immediately"
        ],
        [
          "삭제되고 새로 쓰여야 한다",
          "They are deleted and must be rewritten"
        ],
        [
          "정책 설정이 실패한다",
          "Setting the policy fails"
        ]
      ],
      "explanation": [
        "저장 정책을 바꿔도 이미 있는 블록은 움직이지 않습니다. mover가 정책에 맞게 블록을 이동합니다.",
        "Changing a storage policy does not move existing blocks. The mover relocates them to match the policy."
      ],
      "concept": "hdfs-storage-policy-mover",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/ArchivalStorage.html"
    },
    {
      "prompt": [
        "블록 크기 128MiB에서 정확히 256MiB인 파일과 256MiB+1바이트인 파일의 블록 수는?",
        "With 128 MiB blocks, how many blocks do a file of exactly 256 MiB and a file of 256 MiB + 1 byte have?"
      ],
      "choices": [
        [
          "2개와 3개",
          "2 and 3"
        ],
        [
          "2개와 2개",
          "2 and 2"
        ],
        [
          "3개와 3개",
          "3 and 3"
        ],
        [
          "2개와 4개",
          "2 and 4"
        ]
      ],
      "explanation": [
        "경계에 딱 맞으면 2개이고, 1바이트만 넘어도 마지막 블록이 하나 더 생깁니다. 그 블록은 1바이트만 차지합니다.",
        "Exactly on the boundary gives 2 blocks; one extra byte adds a third block, which holds only that 1 byte."
      ],
      "concept": "hdfs-block-boundary",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"
    },
    {
      "prompt": [
        "writer 클라이언트가 close 없이 강제 종료되어, 다른 작업이 /in/part-7을 열 수 없다. 기다리지 않고 확인할 방법은?",
        "A writer client crashed without closing, so another job cannot open /in/part-7. How can this be handled without waiting?"
      ],
      "choices": [
        [
          "`hdfs debug recoverLease`로 lease 복구를 요청한 뒤 다시 연다",
          "Request lease recovery with `hdfs debug recoverLease`, then reopen"
        ],
        [
          "NameNode를 포맷한다",
          "Format the NameNode"
        ],
        [
          "파일 복제 수를 0으로 바꾼다",
          "Set the file's replication to 0"
        ],
        [
          "DataNode를 모두 재시작한다",
          "Restart all DataNodes"
        ]
      ],
      "explanation": [
        "lease는 결국 만료되지만, recoverLease로 복구를 앞당길 수 있습니다. NameNode 포맷은 네임스페이스 전체를 지우는 파괴적인 작업입니다.",
        "Leases eventually expire, but recoverLease speeds up recovery. Formatting the NameNode is destructive and wipes the whole namespace."
      ],
      "concept": "hdfs-lease-recovery",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSCommands.html"
    },
    {
      "prompt": [
        "비HA(NameNode 1대) 클러스터를 중단 없이 rolling upgrade하려 한다. 맞는 판단은?",
        "You want a rolling upgrade, with no downtime, on a non-HA cluster with one NameNode. What is the correct judgment?"
      ],
      "choices": [
        [
          "NameNode를 재시작해야 하므로 비HA에서는 중단 없는 업그레이드가 불가능하다",
          "Not possible without downtime, because the NameNode must restart"
        ],
        [
          "DataNode를 먼저 올리면 중단이 없다",
          "Upgrading DataNodes first avoids downtime"
        ],
        [
          "Secondary NameNode가 업그레이드 중 요청을 처리한다",
          "The Secondary NameNode serves requests during the upgrade"
        ],
        [
          "안전모드에서는 업그레이드 중에도 쓰기가 된다",
          "Writes keep working in safemode during the upgrade"
        ]
      ],
      "explanation": [
        "중단 없는 rolling upgrade는 HA를 전제로 합니다. Secondary NameNode는 요청을 처리하지 않으므로 대신 서비스할 수 없습니다.",
        "A rolling upgrade without downtime assumes HA. The Secondary NameNode serves no requests, so it cannot stand in."
      ],
      "concept": "hdfs-rolling-upgrade-ha",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsRollingUpgrade.html"
    }
  ]
} satisfies AuthoredLesson;
