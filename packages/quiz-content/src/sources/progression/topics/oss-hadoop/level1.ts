import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Hadoop 클러스터의 구성 역할을 구분한다.",
    "Distinguish the Hadoop cluster component roles."
  ],
  "example": "HDFS input -> YARN containers -> MapReduce -> HDFS output",
  "questions": [
    {
      "prompt": [
        "큰 입력 파일을 분산 저장하고 병렬 처리한다. 역할 조합은?",
        "Large inputs need distributed storage and parallel processing. Roles?"
      ],
      "choices": [
        [
          "HDFS 저장·YARN 자원·MapReduce 계산",
          "HDFS stores, YARN allocates, MapReduce computes"
        ],
        [
          "YARN 저장·HDFS 계산",
          "YARN stores, HDFS computes"
        ],
        [
          "MapReduce가 모든 영구 저장",
          "MapReduce owns all durable storage"
        ],
        [
          "NameNode가 모든 map 실행",
          "NameNode executes every map"
        ]
      ],
      "explanation": [
        "계층이 협력해 작업을 수행한다.",
        "Layers cooperate to run a job."
      ],
      "concept": "hadoop-l1-q1",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "같은 호스트에 DataNode와 NodeManager를 두는 이점은?",
        "Benefit of colocating DataNode and NodeManager?"
      ],
      "choices": [
        [
          "입력 근처에서 계산 가능",
          "Compute near stored inputs"
        ],
        [
          "모든 장애 제거",
          "Eliminate every failure"
        ],
        [
          "Shuffle가 항상 불필요",
          "Shuffle never needed"
        ],
        [
          "NameNode 메타데이터 제거",
          "Remove NameNode metadata"
        ]
      ],
      "explanation": [
        "저장 위치를 계산 배치에 활용한다.",
        "Compute placement can exploit data location."
      ],
      "concept": "hadoop-l1-q2",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "작업의 입력 위치 정보와 실행 자원이 모두 필요하다. 협력은?",
        "A job needs input locations and execution resources. Cooperation?"
      ],
      "choices": [
        [
          "HDFS 위치·YARN 컨테이너",
          "HDFS locations and YARN containers"
        ],
        [
          "YARN block 복제만",
          "Only YARN block replication"
        ],
        [
          "HDFS가 모든 컨테이너 할당",
          "HDFS allocates all containers"
        ],
        [
          "Reducer가 클러스터 권한 발급",
          "Reducer issues cluster permissions"
        ]
      ],
      "explanation": [
        "데이터 위치와 자원 할당은 별도 책임이다.",
        "Data location differs from resource allocation."
      ],
      "concept": "hadoop-l1-q3",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "Map의 중간 출력은 보통 어디에서 reducer로 가는가?",
        "Where do reducers normally fetch intermediate map outputs from?"
      ],
      "choices": [
        [
          "Map 호스트의 로컬 디스크",
          "Local disks of map hosts"
        ],
        [
          "항상 HDFS 복제본",
          "Always HDFS replicas"
        ],
        [
          "NameNode 메모리",
          "NameNode memory"
        ],
        [
          "ResourceManager 상태 파일",
          "ResourceManager state file"
        ]
      ],
      "explanation": [
        "중간 shuffle 자료와 HDFS 입력을 구별한다.",
        "Distinguish shuffle data from HDFS input."
      ],
      "concept": "hadoop-l1-q4",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "최종 결과가 HDFS에 기록되려면 무엇이 모두 필요한가?",
        "What must cooperate to write final results to HDFS?"
      ],
      "choices": [
        [
          "실행 중 task와 HDFS 쓰기 경로",
          "Running tasks and an HDFS write path"
        ],
        [
          "YARN 자원만",
          "YARN resources only"
        ],
        [
          "NameNode UI만",
          "NameNode UI only"
        ],
        [
          "입력 파일명만",
          "Input filename only"
        ]
      ],
      "explanation": [
        "계산 자원과 저장 접근이 함께 필요하다.",
        "Compute resources and storage access are both needed."
      ],
      "concept": "hadoop-l1-q5",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "호스트 한 대 전원이 꺼져 DN·NM이 모두 사라졌다. 영향은?",
        "One host loses power, taking DN and NM down. Impact?"
      ],
      "choices": [
        [
          "저장 복제본과 실행 자원 동시 감소",
          "Both storage replicas and compute capacity decline"
        ],
        [
          "저장만 영향",
          "Storage only"
        ],
        [
          "계산만 영향",
          "Compute only"
        ],
        [
          "논리 파일 전체 항상 소실",
          "Entire logical file always lost"
        ]
      ],
      "explanation": [
        "물리 호스트는 여러 계층의 장애 영역이다.",
        "A physical host is a cross-layer failure domain."
      ],
      "concept": "hadoop-l1-q6",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "DistCp가 사용하는 주요 계층은?",
        "Which layers does DistCp use?"
      ],
      "choices": [
        [
          "MapReduce 실행과 파일시스템 API",
          "MapReduce execution and filesystem APIs"
        ],
        [
          "NameNode UI만",
          "NameNode UI only"
        ],
        [
          "YARN 없이 저장 장치 복제만",
          "Only device replication without YARN"
        ],
        [
          "Reducer만의 SQL",
          "Reducer-only SQL"
        ]
      ],
      "explanation": [
        "복사도 자원과 저장 경로를 사용한다.",
        "Copying uses both compute and storage paths."
      ],
      "concept": "hadoop-l1-q7",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-distcp/DistCp.html"
    },
    {
      "prompt": [
        "JobHistory가 분석에 돕는 것은?",
        "What does JobHistory help analyze?"
      ],
      "choices": [
        [
          "완료 작업의 시도·counter·시간",
          "Completed job attempts, counters and timing"
        ],
        [
          "HDFS 모든 블록 복원",
          "Restore every HDFS block"
        ],
        [
          "모든 자격증명 발급",
          "Issue all credentials"
        ],
        [
          "물리 디스크 수리",
          "Repair physical disks"
        ]
      ],
      "explanation": [
        "작업 증거를 클러스터 상태와 연결한다.",
        "Link job evidence with cluster state."
      ],
      "concept": "hadoop-l1-q8",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "Rack-aware 배치가 클러스터 설계에 중요한 이유는?",
        "Why does rack awareness matter at cluster level?"
      ],
      "choices": [
        [
          "복제·계산의 장애/네트워크 영역 고려",
          "Account for storage/compute failure and network domains"
        ],
        [
          "모든 rack 간 통신 제거",
          "Eliminate all cross-rack traffic"
        ],
        [
          "항상 단일 rack에 집중",
          "Always concentrate in one rack"
        ],
        [
          "권한 검증 대체",
          "Replace authorization"
        ]
      ],
      "explanation": [
        "토폴로지가 복원력과 통신 비용에 영향 준다.",
        "Topology affects resilience and communication cost."
      ],
      "concept": "hadoop-l1-q9",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "HDFS가 정상인데 작업이 대기할 수 있는 이유는?",
        "Why can a job wait while HDFS is healthy?"
      ],
      "choices": [
        [
          "YARN 실행 자원 미확보",
          "YARN resources not yet allocated"
        ],
        [
          "정상 HDFS가 계산 자동 실행",
          "Healthy HDFS automatically executes computation"
        ],
        [
          "모든 파일이 자동 손실",
          "All files automatically lost"
        ],
        [
          "NameNode가 코드를 거부한 것 확정",
          "NameNode certainly rejected the code"
        ]
      ],
      "explanation": [
        "저장 가용성과 계산 가용성은 다르다.",
        "Storage availability differs from compute availability."
      ],
      "concept": "hadoop-l1-q10",
      "reference": "https://hadoop.apache.org/docs/current/"
    }
  ]
} satisfies AuthoredLesson;
