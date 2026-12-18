import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "dfsadmin·fsck 출력과 로그 같은 구체적 증거를 읽고 HDFS 문제의 원인과 다음 확인 단계를 판단한다.",
    "Read concrete evidence such as dfsadmin and fsck output and logs to judge the cause of an HDFS problem and the next check."
  ],
  "example": "$ hdfs fsck /\n Under-replicated blocks: 1200 (3.1 %)\n Missing blocks: 0\n Corrupt blocks: 0\nThe filesystem under path '/' is HEALTHY",
  "questions": [
    {
      "prompt": [
        "재시작 후 쓰기가 SafeModeException으로 실패한다. `-safemode get`은 ON이고, 보고된 블록은 85%로 임계값보다 낮다. 가장 적절한 판단은?",
        "After a restart, writes fail with SafeModeException. `-safemode get` reports ON, and reported blocks are 85%, below the threshold. What is the best judgment?"
      ],
      "choices": [
        [
          "블록 보고가 부족해 안전모드에 머문다. 강제 해제 전에 보고하지 않은 DataNode를 확인한다",
          "Safemode persists from missing block reports; check unreported DataNodes before forcing it off"
        ],
        [
          "클라이언트의 쓰기 권한이 없다",
          "The client lacks write permission"
        ],
        [
          "HDFS는 재시작 후 항상 읽기 전용이 된다",
          "HDFS is always read-only after a restart"
        ],
        [
          "클라이언트의 로컬 디스크가 가득 찼다",
          "The client's local disk is full"
        ]
      ],
      "explanation": [
        "증거는 블록 보고가 임계값에 못 미친다는 것입니다. 바로 강제로 해제하면 누락된 블록을 놓칠 수 있으므로 DataNode 상태부터 확인합니다.",
        "The evidence is that block reports are below the threshold. Forcing safemode off right away can hide missing blocks, so check DataNode health first."
      ],
      "concept": "hdfs-safemode-diagnosis",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsUserGuide.html"
    },
    {
      "prompt": [
        "DataNode 1대가 방금 죽었다. fsck는 Under-replicated 1200, Missing 0, Corrupt 0, HEALTHY를 보여 준다. 해석은?",
        "A DataNode just died. fsck shows Under-replicated 1200, Missing 0, Corrupt 0, HEALTHY. What is the interpretation?"
      ],
      "choices": [
        [
          "복제본이 줄었지만 데이터 손실은 없으며, NameNode가 재복제 중이므로 추세를 지켜본다",
          "Replicas are reduced but no data is lost; the NameNode is re-replicating, so watch the trend"
        ],
        [
          "1200개 블록이 손상되어 복구가 필요하다",
          "1200 blocks are corrupt and need restoring"
        ],
        [
          "모든 파일의 복제 수를 1로 낮춰야 한다",
          "Replication must be lowered to 1 for all files"
        ],
        [
          "파일 1200개를 잃었다",
          "1200 files were lost"
        ]
      ],
      "explanation": [
        "Under-replicated는 '목표보다 복제본이 적다'는 뜻이지 손상이 아닙니다. Missing과 Corrupt가 0이므로 데이터는 남아 있습니다.",
        "Under-replicated means fewer replicas than the target, not corruption. Missing and Corrupt are 0, so the data is still intact."
      ],
      "concept": "hdfs-fsck-underreplicated",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSCommands.html"
    },
    {
      "prompt": [
        "/a/part-0의 읽기가 BlockMissingException으로 실패하고, fsck가 그 파일의 블록을 MISSING, 파일을 CORRUPT로 보고한다. 타당한 다음 조치는?",
        "Reading /a/part-0 fails with BlockMissingException, and fsck reports its block MISSING and the file CORRUPT. What is a sound next step?"
      ],
      "choices": [
        [
          "그 블록을 가졌던 DataNode를 되살리거나 백업에서 복원한다",
          "Bring back DataNodes that held the block, or restore from backup"
        ],
        [
          "setrep으로 복제 수를 높인다",
          "Raise replication with setrep"
        ],
        [
          "balancer를 실행한다",
          "Run the balancer"
        ],
        [
          "NameNode 안전모드에 진입한다",
          "Enter NameNode safemode"
        ]
      ],
      "explanation": [
        "모든 복제본을 잃은 블록은 복제할 원본이 없습니다. 그래서 복제 수를 높이거나 균형을 맞춰도 데이터는 돌아오지 않습니다.",
        "A block that lost every replica has no source to copy from. Raising replication or rebalancing cannot bring the data back."
      ],
      "concept": "hdfs-missing-block",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSCommands.html"
    },
    {
      "prompt": [
        "오류: `Permission denied: user=alice, access=WRITE, inode=\"/shared\":bob:analytics:drwxr-xr-x`. 원인은?",
        "Error: `Permission denied: user=alice, access=WRITE, inode=\"/shared\":bob:analytics:drwxr-xr-x`. What is the cause?"
      ],
      "choices": [
        [
          "alice는 소유자가 아니고, 그룹·기타에 디렉터리 쓰기 권한이 없다",
          "alice is not the owner, and group/other lack write permission on the directory"
        ],
        [
          "파일의 실행 비트가 꺼져 있다",
          "The file's execute bit is off"
        ],
        [
          "/shared의 공간 쿼터를 초과했다",
          "/shared exceeded its space quota"
        ],
        [
          "NameNode가 안전모드다",
          "The NameNode is in safemode"
        ]
      ],
      "explanation": [
        "rwxr-xr-x에서 쓰기는 소유자 bob만 가능합니다. 쿼터나 안전모드였다면 다른 예외가 나옵니다.",
        "With rwxr-xr-x, only the owner bob can write. A quota or safemode problem would raise a different exception."
      ],
      "concept": "hdfs-permission-denied",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsPermissionsGuide.html"
    },
    {
      "prompt": [
        "두 작업이 같은 파일에 append하자 두 번째 작업이 '다른 DFSClient가 이미 lease를 보유' 오류로 실패한다. 판단은?",
        "Two jobs append to the same file; the second fails because 'the lease is already held by another DFSClient'. What is the judgment?"
      ],
      "choices": [
        [
          "HDFS는 파일당 쓰기 클라이언트 한 명만 허용하며, 첫 작업이 lease를 쥐고 있다",
          "HDFS allows one writer per file, and the first job holds the lease"
        ],
        [
          "DataNode 디스크가 가득 찼다",
          "A DataNode disk is full"
        ],
        [
          "append 기능 자체가 HDFS에 없다",
          "HDFS has no append at all"
        ],
        [
          "복제 수가 너무 높다",
          "Replication is too high"
        ]
      ],
      "explanation": [
        "lease는 단일 쓰기 클라이언트를 보장합니다. 오류 메시지가 lease 보유자를 가리키므로 append 지원 여부나 디스크 문제는 아닙니다.",
        "The lease enforces a single writer. The error names a lease holder, so the cause is neither missing append support nor a disk problem."
      ],
      "concept": "hdfs-single-writer-lease",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"
    },
    {
      "prompt": [
        "장시간 실행 중인 writer가 아직 close나 hflush를 하지 않았다. 새 reader에게 최근 쓴 데이터가 보이지 않는다. 판단은?",
        "A long-running writer has not called close or hflush yet. A new reader cannot see recently written data. What is the judgment?"
      ],
      "choices": [
        [
          "flush/close 전 데이터는 보이는 것이 보장되지 않으므로 writer가 hflush하거나 닫아야 한다",
          "Data is not guaranteed visible before flush/close; the writer should hflush or close"
        ],
        [
          "복제본이 손상되었다",
          "Replicas are corrupt"
        ],
        [
          "reader의 권한이 부족하다",
          "The reader lacks permission"
        ],
        [
          "NameNode가 데이터를 지웠다",
          "The NameNode deleted the data"
        ]
      ],
      "explanation": [
        "쓰고 있는 마지막 블록의 데이터는 hflush나 close 이후에야 새 reader에게 보이는 것이 보장됩니다. 증거만으로 손상이나 권한 문제라고 단정할 수 없습니다.",
        "Data in the block being written is guaranteed visible to new readers only after hflush or close. The evidence does not support concluding corruption or a permission issue."
      ],
      "concept": "hdfs-hflush-visibility",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"
    },
    {
      "prompt": [
        "`dfsadmin -report`에서 모든 DataNode가 /default-rack에 있고, 한 랙 장애로 여러 블록의 모든 복제본이 함께 사라졌다. 원인은?",
        "`dfsadmin -report` lists every DataNode under /default-rack, and one rack failure removed all replicas of several blocks. What is the cause?"
      ],
      "choices": [
        [
          "랙 토폴로지(net.topology.script.file.name)가 설정되지 않아 랙 분산 배치가 불가능했다",
          "Rack topology (net.topology.script.file.name) was not configured, so replicas could not be spread across racks"
        ],
        [
          "복제 수가 3보다 높았다",
          "Replication was higher than 3"
        ],
        [
          "balancer가 블록을 지웠다",
          "The balancer deleted blocks"
        ],
        [
          "Secondary NameNode가 꺼져 있었다",
          "The Secondary NameNode was off"
        ]
      ],
      "explanation": [
        "토폴로지 정보가 없으면 HDFS는 모든 노드를 같은 랙으로 봅니다. balancer는 블록을 옮길 뿐 복제본을 없애지 않습니다.",
        "Without topology information, HDFS treats every node as one rack. The balancer moves blocks; it does not remove replicas."
      ],
      "concept": "hdfs-rack-topology-missing",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-common/RackAwareness.html"
    },
    {
      "prompt": [
        "DataNode 로그: `Too many failed volumes - valid volumes: 11, configured: 12, failed: 1, tolerated: 0` 뒤에 프로세스가 종료됐다. 원인과 조치는?",
        "DataNode log: `Too many failed volumes - valid volumes: 11, configured: 12, failed: 1, tolerated: 0`, then the process exits. What is the cause and action?"
      ],
      "choices": [
        [
          "디스크 1개 고장에 허용치가 0이라 노드가 멈췄다. 디스크를 교체하거나 허용치를 검토한다",
          "One disk failed with tolerance 0, so the node stopped; replace the disk or review the tolerance"
        ],
        [
          "NameNode가 이 노드를 decommission했다",
          "The NameNode decommissioned this node"
        ],
        [
          "11개 디스크 모두 손상되었다",
          "All 11 disks are corrupt"
        ],
        [
          "블록 크기 설정이 잘못되었다",
          "The block size setting is wrong"
        ]
      ],
      "explanation": [
        "로그는 고장 1, 허용 0을 명시합니다(dfs.datanode.failed.volumes.tolerated). 나머지 11개는 유효하다고 나오므로 '모두 손상'은 증거와 맞지 않습니다.",
        "The log states 1 failed and 0 tolerated (dfs.datanode.failed.volumes.tolerated). It reports the other 11 as valid, so 'all corrupt' contradicts the evidence."
      ],
      "concept": "hdfs-failed-volumes",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/hdfs-default.xml"
    },
    {
      "prompt": [
        "/ez/file을 /plain/file로 rename하려는데 '암호화 영역 밖으로 이동할 수 없다'는 오류가 난다. /ez는 암호화 영역이다. 판단은?",
        "Renaming /ez/file to /plain/file fails because it 'can't be moved out of an encryption zone'. /ez is an encryption zone. What is the judgment?"
      ],
      "choices": [
        [
          "암호화 영역 경계를 넘는 rename은 허용되지 않으므로 복사로 옮겨야 한다",
          "Renames across encryption-zone boundaries are not allowed; copy the data instead"
        ],
        [
          "대상 디렉터리의 쿼터가 초과되었다",
          "The target directory exceeded its quota"
        ],
        [
          "파일이 손상되었다",
          "The file is corrupt"
        ],
        [
          "NameNode가 안전모드다",
          "The NameNode is in safemode"
        ]
      ],
      "explanation": [
        "rename은 메타데이터만 바꾸므로 데이터를 다시 암호화하거나 복호화할 수 없습니다. 그래서 영역 경계를 넘는 이동은 복사로 해야 합니다.",
        "A rename changes only metadata, so it cannot re-encrypt or decrypt data. Moving across a zone boundary therefore requires a copy."
      ],
      "concept": "hdfs-encryption-zone-rename",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/TransparentEncryption.html"
    },
    {
      "prompt": [
        "`hdfs dfs -du -s -h /logs`가 `10 G  30 G  /logs`를 출력했다. 사용자는 10G만 쓴다고 생각한다. 30G의 의미는?",
        "`hdfs dfs -du -s -h /logs` prints `10 G  30 G  /logs`. The user thinks only 10G is used. What does 30G mean?"
      ],
      "choices": [
        [
          "모든 복제본을 포함한 디스크 사용량(복제 3)",
          "Disk space consumed including all replicas (replication 3)"
        ],
        [
          "휴지통에 있는 데이터",
          "Data sitting in the trash"
        ],
        [
          "스냅숏이 따로 복사한 데이터",
          "Data copied separately by snapshots"
        ],
        [
          "공간 쿼터 한도",
          "The space quota limit"
        ]
      ],
      "explanation": [
        "첫 열은 논리 크기, 둘째 열은 복제본까지 포함한 사용량입니다. 10G×3=30G로 정확히 맞습니다.",
        "The first column is the logical size; the second includes all replicas. 10G × 3 = 30G matches exactly."
      ],
      "concept": "hdfs-du-columns",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-common/FileSystemShell.html"
    }
  ]
} satisfies AuthoredLesson;
