import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "블록 크기·복제 수·쿼터·스냅숏·이레이저 코딩 설정을 적용해 실제 결과를 계산하고 예측한다.",
    "Apply block size, replication, quota, snapshot and erasure-coding settings to compute and predict actual outcomes."
  ],
  "example": "dfs.blocksize = 134217728   # 128 MiB\ndfs.replication = 3\n$ hdfs dfs -setrep -w 2 /logs/app.log",
  "questions": [
    {
      "prompt": [
        "블록 크기 128MB, 복제 수 3에서 300MB 파일을 쓴다. 블록 수와 DataNode에 저장되는 블록 복제본 총수는?",
        "With 128 MB blocks and replication 3, a 300 MB file is written. How many blocks, and how many block replicas are stored on DataNodes in total?"
      ],
      "choices": [
        [
          "블록 3개, 복제본 9개",
          "3 blocks, 9 replicas"
        ],
        [
          "블록 2개, 복제본 6개",
          "2 blocks, 6 replicas"
        ],
        [
          "블록 3개, 복제본 3개",
          "3 blocks, 3 replicas"
        ],
        [
          "블록 1개, 복제본 3개",
          "1 block, 3 replicas"
        ]
      ],
      "explanation": [
        "128+128+44MB로 블록은 3개이고, 각 블록이 3번 복제되어 9개입니다. 나머지 44MB를 버림하면 2개로 잘못 셉니다.",
        "128 + 128 + 44 MB makes 3 blocks, each replicated 3 times for 9 replicas. Dropping the 44 MB remainder gives the wrong count of 2."
      ],
      "concept": "hdfs-block-count",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"
    },
    {
      "prompt": [
        "같은 300MB 파일(128MB 블록, 복제 3)이 DataNode 디스크에서 차지하는 원시 공간은 대략?",
        "Roughly how much raw DataNode disk does that same 300 MB file use (128 MB blocks, replication 3)?"
      ],
      "choices": [
        [
          "약 900MB",
          "About 900 MB"
        ],
        [
          "약 1152MB (384MB×3)",
          "About 1152 MB (384 MB × 3)"
        ],
        [
          "약 300MB",
          "About 300 MB"
        ],
        [
          "약 384MB",
          "About 384 MB"
        ]
      ],
      "explanation": [
        "마지막 블록은 블록 크기만큼이 아니라 실제 44MB만 차지합니다. 블록 수×128MB로 계산하면 1152MB로 과대 추정합니다.",
        "The last block occupies only its actual 44 MB, not the full block size. Multiplying block count by 128 MB overestimates the total as 1152 MB."
      ],
      "concept": "hdfs-partial-block",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"
    },
    {
      "prompt": [
        "복제 수 3인 /logs/app.log에 `hdfs dfs -setrep -w 2 /logs/app.log`를 실행했다. 예상 결과는?",
        "You run `hdfs dfs -setrep -w 2 /logs/app.log` on a file with replication 3. What is the expected result?"
      ],
      "choices": [
        [
          "목표가 2로 바뀌고 초과 복제본이 제거되며, -w로 완료까지 기다린다",
          "Target becomes 2, excess replicas are removed, and -w waits for completion"
        ],
        [
          "새 파일에만 적용되고 이 파일은 3을 유지한다",
          "Applies only to new files; this file stays at 3"
        ],
        [
          "복제본 2개가 더 생겨 총 5개가 된다",
          "Two more replicas are added, making 5"
        ],
        [
          "-w 때문에 파일이 쓰기 잠금되어 삭제된다",
          "The -w flag write-locks and deletes the file"
        ]
      ],
      "explanation": [
        "setrep은 기존 파일의 목표를 바꿉니다. -w는 '쓰기'가 아니라 '복제 변경이 끝날 때까지 대기'라는 뜻입니다.",
        "setrep changes the target of an existing file. The -w flag does not mean 'write'; it means wait until the replication change finishes."
      ],
      "concept": "hdfs-setrep",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-common/FileSystemShell.html"
    },
    {
      "prompt": [
        "한 클라이언트의 설정에서 dfs.replication을 3→2로 바꿨다. 이미 있는 파일과 이 클라이언트가 새로 만드는 파일은?",
        "One client's config changes dfs.replication from 3 to 2. What happens to existing files and to new files this client creates?"
      ],
      "choices": [
        [
          "기존 파일은 3을 유지하고, 새 파일은 2로 만들어진다",
          "Existing files stay at 3; new files are created with 2"
        ],
        [
          "모든 기존 파일이 즉시 2로 줄어든다",
          "All existing files immediately drop to 2"
        ],
        [
          "NameNode가 거부해 새 파일도 3으로 만들어진다",
          "The NameNode rejects it, so new files are also 3"
        ],
        [
          "기존 파일은 2가 되고 새 파일은 3이 된다",
          "Existing files become 2; new files become 3"
        ]
      ],
      "explanation": [
        "dfs.replication은 파일을 만들 때 적용되는 기본값입니다. 기존 파일의 복제 수를 바꾸려면 setrep을 써야 합니다.",
        "dfs.replication is a default applied when a file is created. Changing existing files requires setrep."
      ],
      "concept": "hdfs-replication-default",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/hdfs-default.xml"
    },
    {
      "prompt": [
        "/team에 공간 쿼터 1GB가 있고 복제 수는 3이다. 400MB 파일을 쓰면 결과는?",
        "/team has a 1 GB space quota and replication is 3. What happens when a 400 MB file is written?"
      ],
      "choices": [
        [
          "복제 포함 사용량이 1GB를 넘어 쿼터 초과로 쓰기가 실패한다",
          "The write fails with a quota error because replicated usage exceeds 1 GB"
        ],
        [
          "논리 크기 400MB만 계산하므로 성공한다",
          "It succeeds because only the 400 MB logical size counts"
        ],
        [
          "성공하지만 복제 수가 자동으로 2로 줄어든다",
          "It succeeds, but replication drops to 2 automatically"
        ],
        [
          "파일 개수 쿼터만 확인하므로 성공한다",
          "It succeeds because only the file-count quota is checked"
        ]
      ],
      "explanation": [
        "공간 쿼터는 복제본까지 포함한 바이트를 셉니다. 400MB×3은 1GB를 넘습니다. 논리 크기만 센다고 생각하기 쉽지만 그렇지 않습니다.",
        "Space quotas count bytes including replicas, and 400 MB × 3 exceeds 1 GB. Counting only the logical size is a common but wrong assumption."
      ],
      "concept": "hdfs-space-quota",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsQuotaAdminGuide.html"
    },
    {
      "prompt": [
        "빈 디렉터리 /proj에 이름 쿼터 3을 설정했다. 파일은 몇 개까지 만들 수 있을까?",
        "An empty directory /proj gets a name quota of 3. How many files can be created in it?"
      ],
      "choices": [
        [
          "2개 (디렉터리 자신도 1개로 센다)",
          "2 (the directory itself counts as 1)"
        ],
        [
          "3개",
          "3"
        ],
        [
          "4개",
          "4"
        ],
        [
          "0개 (쿼터가 있으면 비어 있어야 한다)",
          "0 (a quota forces it to stay empty)"
        ]
      ],
      "explanation": [
        "이름 쿼터는 디렉터리 자신을 포함해 셉니다. 그래서 3에서 디렉터리 1을 빼면 파일 2개입니다. 비어 있어야 하는 경우는 쿼터가 1일 때입니다.",
        "The name quota counts the directory itself, so 3 minus 1 leaves room for 2 files. A directory is forced to stay empty only when the quota is 1."
      ],
      "concept": "hdfs-name-quota",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsQuotaAdminGuide.html"
    },
    {
      "prompt": [
        "600MB 데이터를 RS-6-3-1024k 이레이저 코딩으로 저장한다. 복제 3과 비교한 대략의 원시 사용량은?",
        "600 MB of data is stored with RS-6-3-1024k erasure coding. Roughly how much raw storage does it use compared with replication 3?"
      ],
      "choices": [
        [
          "약 900MB(1.5배), 복제 3이면 약 1800MB",
          "About 900 MB (1.5×) vs about 1800 MB with replication 3"
        ],
        [
          "약 1800MB로 복제 3과 같다",
          "About 1800 MB, same as replication 3"
        ],
        [
          "약 600MB로 추가 공간이 없다",
          "About 600 MB, no extra space"
        ],
        [
          "약 5400MB(9배)",
          "About 5400 MB (9×)"
        ]
      ],
      "explanation": [
        "데이터 6단위에 패리티 3단위가 붙으므로 9/6=1.5배입니다. 9를 곱하면 단위 수를 배수로 착각한 것입니다.",
        "Six data units carry three parity units, so the overhead is 9/6 = 1.5×. Multiplying by 9 mistakes the unit count for the multiplier."
      ],
      "concept": "hdfs-ec-overhead",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSErasureCoding.html"
    },
    {
      "prompt": [
        "/data에 스냅숏 s1을 만든 뒤 /data/a.csv를 삭제했다(휴지통 우회). 이후 결과는?",
        "After creating snapshot s1 of /data, /data/a.csv is deleted (bypassing trash). What follows?"
      ],
      "choices": [
        [
          "/data/.snapshot/s1/a.csv로 읽을 수 있고, 블록 공간은 아직 해제되지 않는다",
          "It is readable at /data/.snapshot/s1/a.csv, and its block space is not yet freed"
        ],
        [
          "스냅숏도 함께 지워져 복구할 수 없다",
          "The snapshot entry is removed too and it is unrecoverable"
        ],
        [
          "스냅숏은 메타데이터만 있으므로 내용을 읽을 수 없다",
          "The snapshot holds only metadata, so contents are unreadable"
        ],
        [
          "/data/a.csv가 자동으로 복원된다",
          "/data/a.csv is restored automatically"
        ]
      ],
      "explanation": [
        "스냅숏은 블록을 복사하지 않지만, 참조하는 블록을 유지합니다. 그래서 데이터를 읽을 수 있고 공간은 스냅숏을 지울 때 해제됩니다.",
        "Snapshots do not copy blocks, but they keep the blocks they reference alive. The data stays readable, and its space is freed only when the snapshot is deleted."
      ],
      "concept": "hdfs-snapshot-read",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsSnapshots.html"
    },
    {
      "prompt": [
        "클러스터 평균 사용률이 60%이고 balancer -threshold 10을 쓴다. 노드 사용률이 45%, 58%, 66%, 75%라면 기준 밖 노드는?",
        "Cluster average utilization is 60% and the balancer runs with -threshold 10. Nodes are at 45%, 58%, 66% and 75%. Which nodes are outside the threshold?"
      ],
      "choices": [
        [
          "45%와 75% 노드",
          "The 45% and 75% nodes"
        ],
        [
          "75% 노드만",
          "Only the 75% node"
        ],
        [
          "66%와 75% 노드",
          "The 66% and 75% nodes"
        ],
        [
          "모든 노드",
          "All nodes"
        ]
      ],
      "explanation": [
        "허용 범위는 50~70%입니다. 과사용 노드만 문제라고 보기 쉽지만, 저사용 노드(45%)도 기준 밖이라 블록을 받아야 합니다.",
        "The allowed band is 50–70%. Over-utilized nodes look like the only problem, but the under-utilized 45% node is also outside and should receive blocks."
      ],
      "concept": "hdfs-balancer-threshold",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSCommands.html"
    },
    {
      "prompt": [
        "HA NameNode가 JournalNode 5대로 공유 편집 로그를 쓴다. 동시에 몇 대까지 장애를 견딜까?",
        "An HA NameNode pair writes shared edits to 5 JournalNodes. How many JournalNode failures can it tolerate at once?"
      ],
      "choices": [
        [
          "2대",
          "2"
        ],
        [
          "4대",
          "4"
        ],
        [
          "1대",
          "1"
        ],
        [
          "0대",
          "0"
        ]
      ],
      "explanation": [
        "편집을 확정하려면 과반수(3대)가 필요하므로 (5−1)/2=2대까지 견딥니다. 1대만 남아도 된다고 생각하면 과반수 규칙을 놓친 것입니다.",
        "Committing edits needs a majority (3 of 5), so the cluster tolerates (5−1)/2 = 2 failures. Assuming one survivor suffices ignores the majority rule."
      ],
      "concept": "hdfs-qjm-quorum",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSHighAvailabilityWithQJM.html"
    }
  ]
} satisfies AuthoredLesson;
