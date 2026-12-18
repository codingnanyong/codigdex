import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Hadoop 클러스터 경계 조건과 실패 의미를 판단한다.",
    "Reason about the Hadoop cluster limits and failure semantics."
  ],
  "example": "HDFS replication != replication of local shuffle output",
  "questions": [
    {
      "prompt": [
        "HDFS 입력은 복제 수 3이고 map 중간 출력은 실패 호스트의 로컬 디스크에만 있다. 그 호스트가 사라졌을 때 필요한 처리는?\n\nOther input replicas remain available; no replicated shuffle service is configured.",
        "HDFS input has replication three, but intermediate map output exists only on a failed host's local disk. What recovery is needed?\n\nOther input replicas remain available; no replicated shuffle service is configured."
      ],
      "choices": [
        [
          "입력은 남아도 잃은 map 출력을 재계산해야 한다",
          "Inputs can survive while lost map outputs need recomputation"
        ],
        [
          "복제 수 3이므로 map 출력도 자동 세 사본",
          "Replication three automatically gives map output three copies"
        ],
        [
          "모든 HDFS 입력이 반드시 소실",
          "All HDFS input must be lost"
        ],
        [
          "reduce 결과가 항상 이미 완료",
          "Reduce output must already be complete"
        ]
      ],
      "explanation": [
        "저장 입력과 계산 중간 출력의 보존 경로는 다릅니다.",
        "Storage input and intermediate computation output have different preservation paths."
      ],
      "concept": "hadoop-l4-q1",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "한 호스트에서 NodeManager만 종료되고 DataNode는 정상이다. 확정할 수 있는 영향은?\n\nNo host or disk failure occurred; running-container recovery policy requires separate inspection.",
        "Only NodeManager stops on a host while its DataNode remains healthy. Which impact is established?\n\nNo host or disk failure occurred; running-container recovery policy requires separate inspection."
      ],
      "choices": [
        [
          "계산 관리 장애와 HDFS 읽기 가용성을 구분해야 한다",
          "Distinguish compute-management failure from HDFS read availability"
        ],
        [
          "해당 호스트의 HDFS 복제본도 모두 삭제",
          "All HDFS replicas on that host are deleted"
        ],
        [
          "NameNode가 반드시 종료",
          "The NameNode must stop"
        ],
        [
          "모든 YARN 노드가 중단",
          "Every YARN node stops"
        ]
      ],
      "explanation": [
        "같은 호스트의 두 서비스라도 장애 범위가 같다고 단정할 수 없습니다.",
        "Two services on the same host do not necessarily share one failure scope."
      ],
      "concept": "hadoop-l4-q2",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "A 호스트에 입력 복제본이 있지만 모든 컨테이너 슬롯이 사용 중이다. B에 여유가 있으면 가능한 실행은?\n\nScheduler policy permits nonlocal placement; network reads are available.",
        "Host A holds an input replica but all container slots are occupied. Host B has capacity. Which execution is possible?\n\nScheduler policy permits nonlocal placement; network reads are available."
      ],
      "choices": [
        [
          "B에서 실행하며 네트워크로 입력을 읽는다",
          "Execute on B and read input over the network"
        ],
        [
          "locality 힌트 때문에 영구 실행 불가",
          "A locality hint permanently prevents execution"
        ],
        [
          "입력 파일을 삭제해 슬롯 확보",
          "Delete input files to create slots"
        ],
        [
          "DataNode만 있으면 CPU 제한 무시",
          "Ignore compute limits whenever a DataNode exists"
        ]
      ],
      "explanation": [
        "데이터 locality는 배치 선호도이며 이 조건에서는 네트워크 읽기로 실행할 수 있습니다.",
        "Data locality is a placement preference; under these assumptions, remote reads permit execution."
      ],
      "concept": "hadoop-l4-q3",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "map이 외부 결제를 호출한 뒤 응답을 잃고 재시도됐다. Hadoop 작업 성공만으로 보장하지 못하는 것은?\n\nThe payment API has no idempotency key or reconciliation endpoint in this design.",
        "A map calls an external payment, loses the response, and retries. What is not established by Hadoop job success alone?\n\nThe payment API has no idempotency key or reconciliation endpoint in this design."
      ],
      "choices": [
        [
          "외부 결제가 정확히 한 번이었다는 사실",
          "That the external payment occurred exactly once"
        ],
        [
          "재시도가 있었다는 사실",
          "That a retry occurred"
        ],
        [
          "map 계산을 다시 실행했다는 사실",
          "That map computation ran again"
        ],
        [
          "입력을 다시 읽을 수 있었다는 사실",
          "That input could be reread"
        ]
      ],
      "explanation": [
        "작업 재시도와 외부 업무 효과의 중복 방지는 서로 다른 계약입니다.",
        "Task retries and deduplication of external business effects are different contracts."
      ],
      "concept": "hadoop-l4-q4",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "ResourceManager HA 전환은 성공했지만 active NameNode가 중단됐다. 추가로 검증할 경로는?\n\nHDFS metadata access is required for the job; NameNode recovery has not been exercised.",
        "ResourceManager HA failover succeeds while the active NameNode is down. Which additional path needs verification?\n\nHDFS metadata access is required for the job; NameNode recovery has not been exercised."
      ],
      "choices": [
        [
          "HDFS 제어면 복구와 메타데이터·입력 읽기",
          "HDFS control-plane recovery plus metadata/input reads"
        ],
        [
          "YARN HA 성공만으로 전체 복구 선언",
          "Declare total recovery from YARN HA success alone"
        ],
        [
          "복제 수 표시만 확인",
          "Check only the replication setting"
        ],
        [
          "MapReduce 프로그램 이름 변경",
          "Rename the MapReduce program"
        ]
      ],
      "explanation": [
        "YARN과 HDFS 제어면의 복구는 별도입니다.",
        "YARN and HDFS control-plane recovery are separate."
      ],
      "concept": "hadoop-l4-q5",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "DistCp가 성공했지만 복사 도중 원본 파일들이 서로 다른 시각에 바뀌었다. 무엇이 입증되지 않았는가?\n\nNo stable snapshot or source freeze was used.",
        "DistCp succeeds while source files change at different times during the copy. What has not been established?\n\nNo stable snapshot or source freeze was used."
      ],
      "choices": [
        [
          "복사본 전체가 한 시점의 일관된 데이터라는 것",
          "That the complete copy represents one consistent point in time"
        ],
        [
          "복사 작업이 실행됐다는 것",
          "That a copy job ran"
        ],
        [
          "대상 경로가 존재한다는 것",
          "That the target path exists"
        ],
        [
          "일부 파일이 읽혔다는 것",
          "That some files were read"
        ]
      ],
      "explanation": [
        "전송 성공과 원본 전체의 시점 일관성은 다릅니다.",
        "Transfer success and source-wide point-in-time consistency are different guarantees."
      ],
      "concept": "hadoop-l4-q6",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-distcp/DistCp.html"
    },
    {
      "prompt": [
        "12개 공용 DN/NM 호스트 중 4개를 동시에 내린다. 호스트당 계산 슬롯이 2개일 때 남는 최대 슬롯은?\n\nAssume equal capacity; no spare hosts; storage availability must also be checked separately.",
        "Four of twelve shared DN/NM hosts stop simultaneously. With two compute slots per host, what maximum slot count remains?\n\nAssume equal capacity; no spare hosts; storage availability must also be checked separately."
      ],
      "choices": [
        [
          "16",
          "16"
        ],
        [
          "24",
          "24"
        ],
        [
          "20",
          "20"
        ],
        [
          "8",
          "8"
        ]
      ],
      "explanation": [
        "남는 8개 호스트×2=16입니다. HA 제어면이 데이터·계산 용량을 만들어 주지는 않습니다.",
        "Eight remaining hosts times two gives sixteen. Control-plane HA does not create data or compute capacity."
      ],
      "concept": "hadoop-l4-q7",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "DN decommission은 끝났지만 같은 호스트에서 map 6개가 실행 중이다. 호스트 제거 전 추가 조건은?\n\nNo completed checkpoint or replacement computation has been verified.",
        "DataNode decommission finishes, but six maps still run on the same host. What else is required before removing it?\n\nNo completed checkpoint or replacement computation has been verified."
      ],
      "choices": [
        [
          "계산 작업 drain·재시도 여유와 출력 대사",
          "Compute draining/retry headroom and output reconciliation"
        ],
        [
          "DN 완료만으로 즉시 전원 차단",
          "Power off immediately after DN completion"
        ],
        [
          "작업 이름만 보관",
          "Keep only job names"
        ],
        [
          "HDFS 복제 수를 0으로 설정",
          "Set HDFS replication to zero"
        ]
      ],
      "explanation": [
        "저장 복제본의 이동과 계산 작업의 안전한 종료는 다른 완료 조건입니다.",
        "Storage decommissioning and safe compute termination have different completion criteria."
      ],
      "concept": "hadoop-l4-q8",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "Kerberos 인증은 성공했는데 HDFS 쓰기는 Permission denied다. 어떤 경계를 분리해야 하는가?\n\nThe authenticated principal lacks target-directory write authorization.",
        "Kerberos authentication succeeds but HDFS writing returns Permission denied. Which boundary must be distinguished?\n\nThe authenticated principal lacks target-directory write authorization."
      ],
      "choices": [
        [
          "신원 인증과 경로 쓰기 권한",
          "Identity authentication and path-write authorization"
        ],
        [
          "파일 크기와 압축률",
          "File size and compression ratio"
        ],
        [
          "map 수와 reduce 수",
          "Map and reduce counts"
        ],
        [
          "원격 URL과 화면 제목",
          "Remote URL and display title"
        ]
      ],
      "explanation": [
        "누구인지 확인되는 것과 해당 경로를 수정할 수 있는 것은 다릅니다.",
        "Establishing identity is different from authorization to modify the path."
      ],
      "concept": "hadoop-l4-q9",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-project-dist/hadoop-common/SecureMode.html"
    },
    {
      "prompt": [
        "MapReduce 파일 출력은 commit됐지만 외부 DB 쓰기는 실패했다. 성공 판정 전에 필요한 검증은?\n\nThe file output committer does not coordinate a transaction with that database.",
        "MapReduce file output commits but the external database write fails. What must be checked before declaring business success?\n\nThe file output committer does not coordinate a transaction with that database."
      ],
      "choices": [
        [
          "저장소별 결과와 보상·재시도·대사 경로",
          "Per-system outcomes plus compensation/retry/reconciliation paths"
        ],
        [
          "파일 commit만으로 DB도 성공 처리",
          "Treat the database as successful from file commit alone"
        ],
        [
          "DB 오류 로그 삭제",
          "Delete the database error log"
        ],
        [
          "출력 경로 이름 변경",
          "Rename the output path"
        ]
      ],
      "explanation": [
        "하나의 출력 commit이 모든 외부 시스템의 원자성을 보장하지 않습니다.",
        "One output commit does not guarantee atomicity across external systems."
      ],
      "concept": "hadoop-l4-q10",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    }
  ]
} satisfies AuthoredLesson;
