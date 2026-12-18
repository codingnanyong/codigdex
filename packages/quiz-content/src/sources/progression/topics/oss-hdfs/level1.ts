import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "HDFS 구성요소(NameNode·DataNode·Secondary NameNode)의 역할과 블록·복제·안전모드의 기본 동작을 구별한다.",
    "Distinguish the roles of HDFS components (NameNode, DataNode, Secondary NameNode) and the basic behavior of blocks, replication and safemode."
  ],
  "example": "$ hdfs dfs -ls /data\n-rw-r--r--   3 alice analytics  314572800 2026-12-01 10:00 /data/events.log\n# column 2 = replication factor (3)",
  "questions": [
    {
      "prompt": [
        "클라이언트가 HDFS 파일을 읽는다. NameNode에게 무엇을 받은 뒤 실제 바이트는 어디서 읽을까?",
        "A client reads an HDFS file. After contacting the NameNode, where do the actual data bytes come from?"
      ],
      "choices": [
        [
          "NameNode가 준 블록 위치를 보고 DataNode에서 직접 읽는다",
          "From DataNodes directly, using block locations the NameNode returned"
        ],
        [
          "NameNode가 블록을 모아 클라이언트로 스트리밍한다",
          "The NameNode gathers blocks and streams them to the client"
        ],
        [
          "Secondary NameNode의 체크포인트 사본에서 읽는다",
          "From the Secondary NameNode's checkpoint copy"
        ],
        [
          "모든 DataNode가 동시에 같은 바이트를 보낸다",
          "Every DataNode sends the same bytes at once"
        ]
      ],
      "explanation": [
        "NameNode는 메타데이터만 다루고 데이터 경로에 끼지 않습니다. 데이터가 NameNode를 거친다고 생각하기 쉽지만, 그러면 NameNode가 병목이 되므로 HDFS는 그렇게 설계되지 않았습니다.",
        "The NameNode handles metadata only and stays out of the data path. It is tempting to think data flows through it, but that would make it a bottleneck, so HDFS is not designed that way."
      ],
      "concept": "hdfs-read-path",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"
    },
    {
      "prompt": [
        "NameNode가 FsImage와 EditLog에 영구 저장하는 것은?",
        "What does the NameNode persist in its FsImage and EditLog?"
      ],
      "choices": [
        [
          "네임스페이스와 파일→블록 매핑(블록 위치는 DataNode 보고로 재구성)",
          "The namespace and file-to-block mapping (block locations rebuilt from DataNode reports)"
        ],
        [
          "모든 파일 블록의 실제 데이터",
          "The actual data of every file block"
        ],
        [
          "블록 위치만 저장하고 파일 이름은 DataNode에서 재구성",
          "Only block locations; file names are rebuilt from DataNodes"
        ],
        [
          "각 클라이언트의 열린 읽기 스트림 목록",
          "The list of each client's open read streams"
        ]
      ],
      "explanation": [
        "블록이 어느 DataNode에 있는지는 영구 저장하지 않고, 시작 시 DataNode의 블록 보고로 다시 만듭니다. 위치까지 디스크에 저장된다고 오해하기 쉽습니다.",
        "Which DataNode holds a block is not persisted; it is rebuilt from DataNode block reports at startup. It is easy to wrongly assume locations are stored on disk too."
      ],
      "concept": "hdfs-namenode-metadata",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"
    },
    {
      "prompt": [
        "비HA 클러스터에서 Secondary NameNode가 하는 일은?",
        "In a non-HA cluster, what does the Secondary NameNode do?"
      ],
      "choices": [
        [
          "주기적으로 EditLog를 FsImage에 병합하는 체크포인트를 만든다",
          "Periodically checkpoints by merging the EditLog into the FsImage"
        ],
        [
          "NameNode가 죽으면 즉시 Active로 전환된다",
          "Immediately becomes active when the NameNode dies"
        ],
        [
          "DataNode 블록의 세 번째 복제본을 보관한다",
          "Stores the third replica of DataNode blocks"
        ],
        [
          "클라이언트 읽기 요청을 NameNode와 나눠 처리한다",
          "Shares client read requests with the NameNode"
        ]
      ],
      "explanation": [
        "이름 때문에 대기(standby) NameNode로 착각하기 쉽지만, 자동 장애 조치를 하지 않습니다. 장애 조치는 HA 구성의 Standby NameNode가 담당합니다.",
        "The name suggests a standby NameNode, but it performs no failover. Failover is the job of the Standby NameNode in an HA setup."
      ],
      "concept": "hdfs-secondary-namenode",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsUserGuide.html"
    },
    {
      "prompt": [
        "앱이 기존 HDFS 파일의 50MB 지점 바이트만 고쳐 쓰려 한다. HDFS의 쓰기 모델에서 가능한 것은?",
        "An app wants to overwrite bytes at offset 50 MB inside an existing HDFS file. What does the HDFS write model allow?"
      ],
      "choices": [
        [
          "중간 수정은 안 되며, 끝에 추가하거나 파일을 새로 써야 한다",
          "No in-place edits; append at the end or rewrite the file"
        ],
        [
          "어느 오프셋이든 제자리 수정할 수 있다",
          "In-place edits at any offset"
        ],
        [
          "블록 경계에서만 제자리 수정할 수 있다",
          "In-place edits only at block boundaries"
        ],
        [
          "NameNode에서 수정한 뒤 DataNode로 전파한다",
          "Edit on the NameNode, then propagate to DataNodes"
        ]
      ],
      "explanation": [
        "HDFS는 한 번 쓰고 여러 번 읽는 모델입니다. 블록 경계라면 수정할 수 있을 것 같지만, 임의 위치 쓰기는 지원하지 않습니다.",
        "HDFS follows a write-once-read-many model. Editing at a block boundary may sound possible, but random writes are not supported."
      ],
      "concept": "hdfs-write-once",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"
    },
    {
      "prompt": [
        "DataNode의 하트비트가 설정된 시간 넘게 끊겼다. NameNode의 반응은?",
        "A DataNode's heartbeats stop beyond the configured timeout. How does the NameNode react?"
      ],
      "choices": [
        [
          "죽은 노드로 보고 새 I/O를 보내지 않으며 부족해진 복제본을 다시 만든다",
          "Marks it dead, stops sending it I/O, and re-replicates affected blocks"
        ],
        [
          "클러스터 전체를 안전모드로 바꾼다",
          "Puts the whole cluster into safemode"
        ],
        [
          "그 노드의 블록이 있는 파일을 삭제한다",
          "Deletes files that had blocks on it"
        ],
        [
          "노드가 돌아올 때까지 아무 조치도 하지 않는다",
          "Takes no action until the node returns"
        ]
      ],
      "explanation": [
        "노드 하나가 빠졌다고 전체가 멈추거나 파일이 지워지지 않습니다. 다른 복제본을 기준으로 복제 수를 회복합니다.",
        "Losing one node neither halts the cluster nor deletes files. The NameNode restores the replica count from the surviving replicas."
      ],
      "concept": "hdfs-heartbeat",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"
    },
    {
      "prompt": [
        "`ls` 결과 /a는 복제 수 3, /b는 복제 수 2다. 이것이 의미하는 것은?",
        "`ls` shows /a with replication 3 and /b with replication 2. What does this indicate?"
      ],
      "choices": [
        [
          "복제 수는 파일별 속성이라 파일마다 다를 수 있다",
          "Replication is a per-file attribute and can differ between files"
        ],
        [
          "클러스터가 손상되어 /b의 복제본 하나를 잃었다",
          "The cluster is damaged and lost one replica of /b"
        ],
        [
          "복제 수는 디렉터리 깊이에 따라 자동으로 정해진다",
          "Replication is set automatically by directory depth"
        ],
        [
          "/b는 Secondary NameNode에만 저장되어 있다",
          "/b is stored only on the Secondary NameNode"
        ]
      ],
      "explanation": [
        "ls의 복제 열은 실제 남은 복제본 수가 아니라 파일에 지정된 목표값입니다. 복제본을 잃었다고 해석하기 쉽지만, 그것은 fsck가 보여 주는 정보입니다.",
        "The ls replication column is the file's target, not a count of surviving replicas. It is easy to read it as lost replicas, but that information comes from fsck."
      ],
      "concept": "hdfs-per-file-replication",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-common/FileSystemShell.html"
    },
    {
      "prompt": [
        "랙 인식이 설정되고 복제 수가 3이다. 기본 배치 정책에서 한 블록의 복제본은 랙에 어떻게 놓일까?",
        "Rack awareness is configured and replication is 3. Under the default placement policy, how are one block's replicas spread across racks?"
      ],
      "choices": [
        [
          "두 랙에 걸치며, 한 랙에 1개, 다른 랙의 서로 다른 두 노드에 2개",
          "Across two racks: one on one rack, two on different nodes of another rack"
        ],
        [
          "세 개 모두 서로 다른 세 랙에",
          "All three on three different racks"
        ],
        [
          "세 개 모두 쓰는 노드와 같은 랙에",
          "All three on the writer's rack"
        ],
        [
          "세 개 모두 같은 DataNode의 서로 다른 디스크에",
          "All three on different disks of the same DataNode"
        ]
      ],
      "explanation": [
        "세 랙에 하나씩 둘 것 같지만, 기본 정책은 쓰기 비용과 랙 장애 내성 사이에서 균형을 잡아 두 랙을 씁니다.",
        "Spreading across three racks sounds natural, but the default policy uses two racks to balance write cost against rack-failure tolerance."
      ],
      "concept": "hdfs-rack-placement",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"
    },
    {
      "prompt": [
        "NameNode를 재시작한 직후 잠시 안전모드에 있다. 이때 상태는?",
        "Right after a restart, the NameNode is briefly in safemode. What is true during this state?"
      ],
      "choices": [
        [
          "네임스페이스 변경이 막히고, 충분한 블록 보고를 기다린다",
          "Namespace changes are blocked while it waits for enough block reports"
        ],
        [
          "읽기와 쓰기가 모두 평소대로 된다",
          "Reads and writes work as normal"
        ],
        [
          "DataNode가 모든 블록을 삭제하고 다시 받는다",
          "DataNodes delete and re-fetch all blocks"
        ],
        [
          "Secondary NameNode가 요청을 대신 처리한다",
          "The Secondary NameNode serves requests instead"
        ]
      ],
      "explanation": [
        "안전모드는 사실상 읽기 전용이며, 블록 위치가 모일 때까지 복제나 변경을 하지 않습니다. 다른 노드가 대신 처리한다고 생각하기 쉽지만 그렇지 않습니다.",
        "Safemode is effectively read-only: no replication or changes happen until block locations are collected. It is tempting to think another node takes over, but none does."
      ],
      "concept": "hdfs-safemode",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsUserGuide.html"
    },
    {
      "prompt": [
        "클라이언트가 읽은 블록 복제본의 체크섬이 맞지 않는다. 기본 동작은?",
        "A client finds a checksum mismatch on a block replica it read. What is the default behavior?"
      ],
      "choices": [
        [
          "다른 복제본에서 읽고 손상된 복제본을 NameNode에 알린다",
          "Reads another replica and reports the corrupt one to the NameNode"
        ],
        [
          "파일 전체를 즉시 삭제한다",
          "Deletes the whole file immediately"
        ],
        [
          "손상된 바이트를 그대로 앱에 반환한다",
          "Returns the corrupt bytes to the application"
        ],
        [
          "클러스터를 안전모드로 바꾼다",
          "Puts the cluster into safemode"
        ]
      ],
      "explanation": [
        "체크섬 검사는 손상 데이터가 앱으로 가는 것을 막습니다. 복제본이 여럿이므로 파일을 버릴 필요가 없습니다.",
        "Checksum verification keeps corrupt data away from the application. Because other replicas exist, there is no need to discard the file."
      ],
      "concept": "hdfs-checksum",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"
    },
    {
      "prompt": [
        "휴지통이 켜진 상태에서 `hdfs dfs -rm /tmp/report.csv`를 실행했다. 파일은 어떻게 될까?",
        "With trash enabled, you run `hdfs dfs -rm /tmp/report.csv`. What happens to the file?"
      ],
      "choices": [
        [
          "사용자 홈의 .Trash로 이동해 보존 기간 동안 복구할 수 있다",
          "It moves to .Trash in the user's home and stays recoverable for the retention interval"
        ],
        [
          "블록이 즉시 지워져 복구할 수 없다",
          "Its blocks are erased immediately and cannot be recovered"
        ],
        [
          "Secondary NameNode로 옮겨진다",
          "It is moved to the Secondary NameNode"
        ],
        [
          "복제 수만 1로 줄어든다",
          "Only its replication drops to 1"
        ]
      ],
      "explanation": [
        "-skipTrash를 붙여야 즉시 삭제됩니다. 휴지통은 HDFS 셸의 기능이며, 보존 기간은 fs.trash.interval로 정해집니다.",
        "Immediate deletion needs -skipTrash. Trash is a feature of the HDFS shell, and its retention period is set by fs.trash.interval."
      ],
      "concept": "hdfs-trash",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-common/FileSystemShell.html"
    }
  ]
} satisfies AuthoredLesson;
