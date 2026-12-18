import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Hadoop 클러스터 관측 증거로 원인을 진단한다.",
    "Diagnose the Hadoop cluster from observed evidence."
  ],
  "example": "correlate DN/NM heartbeats, map attempts, shuffle errors and disk/network metrics",
  "questions": [
    {
      "prompt": [
        "같은 시각 DN·NM heartbeat가 끊기고 map fetch 실패가 늘었다. 우선은?",
        "DN/NM heartbeats vanish together and map fetch failures rise. Check first?"
      ],
      "choices": [
        [
          "호스트·전원·네트워크 공통 장애",
          "Shared host, power or network failure"
        ],
        [
          "HDFS 권한만 변경",
          "Only change HDFS permissions"
        ],
        [
          "Reducer 코드만 재작성",
          "Only rewrite reducer code"
        ],
        [
          "Queue 이름만 교체",
          "Only rename queue"
        ]
      ],
      "explanation": [
        "공통 장애 영역 증거를 먼저 본다.",
        "Start with the shared failure domain."
      ],
      "concept": "hadoop-l3-q1",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "HDFS 입력은 정상인데 죽은 map 호스트의 출력 fetch만 실패한다. 복구는?",
        "HDFS input is healthy but fetches from a dead map host fail. Recovery?"
      ],
      "choices": [
        [
          "필요 map 출력을 재계산",
          "Recompute needed map outputs"
        ],
        [
          "HDFS 입력 전체 복원",
          "Restore all HDFS input"
        ],
        [
          "NameNode format",
          "Format NameNode"
        ],
        [
          "Queue 전부 삭제",
          "Delete all queues"
        ]
      ],
      "explanation": [
        "로컬 중간 출력은 입력 복제와 별개다.",
        "Local intermediate output differs from replicated input."
      ],
      "concept": "hadoop-l3-q2",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "Data-local 비율이 낮고 입력 DN 호스트의 YARN 자원이 꽉 찼다. 원인은?",
        "Data locality is low and input DN hosts have no free YARN resources. Cause?"
      ],
      "choices": [
        [
          "데이터 위치와 자원 여유 불일치",
          "Mismatch between data location and resource availability"
        ],
        [
          "입력 복제본 없음 확정",
          "Certainly no input replicas"
        ],
        [
          "모든 map 코드 오류",
          "Every map is buggy"
        ],
        [
          "HDFS 권한 오류 확정",
          "Certainly HDFS permissions"
        ]
      ],
      "explanation": [
        "Locality는 저장 배치와 계산 여유를 함께 요구한다.",
        "Locality needs both placement and available compute."
      ],
      "concept": "hadoop-l3-q3",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "Disk busy와 shuffle fetch 지연이 함께 늘고 DN도 느리다. 우선은?",
        "Disk saturation coincides with slow shuffle fetches and DN reads. Check?"
      ],
      "choices": [
        [
          "로컬 shuffle와 HDFS의 디스크 경합",
          "Disk contention between shuffle and HDFS"
        ],
        [
          "Queue 이름 길이",
          "Queue-name length"
        ],
        [
          "모든 checksum 해제",
          "Disable all checksums"
        ],
        [
          "NameNode 포맷",
          "Format NameNode"
        ]
      ],
      "explanation": [
        "공유 디스크는 두 데이터 경로를 함께 늦춘다.",
        "Shared disks can slow both data paths."
      ],
      "concept": "hadoop-l3-q4",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "DistCp map은 적고 큐가 포화지만 양쪽 HDFS는 여유다. 병목은?",
        "DistCp has few running maps; queue is saturated but both HDFS sides have headroom. Bottleneck?"
      ],
      "choices": [
        [
          "실행 자원 대기",
          "Execution-resource contention"
        ],
        [
          "파일 저장 부족 확정",
          "Definitely storage shortage"
        ],
        [
          "Checksum 자체 손상",
          "Checksum corruption itself"
        ],
        [
          "원본 파일 없음",
          "Source files absent"
        ]
      ],
      "explanation": [
        "저장 대역폭만 늘려도 큐 병목은 남는다.",
        "More storage bandwidth does not remove queue contention."
      ],
      "concept": "hadoop-l3-q5",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-distcp/DistCp.html"
    },
    {
      "prompt": [
        "컨테이너는 실행되나 HDFS가 SafeMode라 output 생성 실패다. 다음은?",
        "Containers run but output creation fails because HDFS is in safe mode. Next?"
      ],
      "choices": [
        [
          "저장 제어면 복구 확인 후 작업 재시도",
          "Verify storage control-plane recovery, then retry"
        ],
        [
          "컨테이너 수만 늘림",
          "Only increase containers"
        ],
        [
          "Map 코드 압축",
          "Compress map code"
        ],
        [
          "Queue 우선순위만",
          "Only queue priority"
        ]
      ],
      "explanation": [
        "계산 상태와 저장 쓰기 가능성을 함께 본다.",
        "Check compute state with storage writability."
      ],
      "concept": "hadoop-l3-q6",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "두 rack 사이 네트워크만 포화하고 cross-rack shuffle이 크다. 확인은?",
        "Inter-rack links saturate with heavy cross-rack shuffle. Check?"
      ],
      "choices": [
        [
          "토폴로지·분할·배치·출력량",
          "Topology, partitioning, placement and output volume"
        ],
        [
          "파일 권한만",
          "File permissions only"
        ],
        [
          "모든 job 이름",
          "Every job name"
        ],
        [
          "NodeManager UI만",
          "NodeManager UI only"
        ]
      ],
      "explanation": [
        "통신 패턴을 실제 토폴로지와 연결한다.",
        "Connect traffic patterns to physical topology."
      ],
      "concept": "hadoop-l3-q7",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "장기 작업만 HDFS token 만료로 실패하고 초기 읽기는 된다. 확인은?",
        "Only long jobs fail with expired HDFS tokens; initial reads work. Check?"
      ],
      "choices": [
        [
          "인증 갱신·delegation token 경로",
          "Credential renewal and delegation-token path"
        ],
        [
          "Split 수만",
          "Split count only"
        ],
        [
          "Map 압축만",
          "Map compression only"
        ],
        [
          "Replica 수만",
          "Replica count only"
        ]
      ],
      "explanation": [
        "자원 생존과 자격증명 생존은 다르다.",
        "Resource lifetime differs from credential lifetime."
      ],
      "concept": "hadoop-l3-q8",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-project-dist/hadoop-common/SecureMode.html"
    },
    {
      "prompt": [
        "축소 뒤 HDFS는 정상이나 작업 대기열이 늘었다. NM도 함께 줄었다. 원인은?",
        "After shrinking, HDFS is healthy but job queues grow; NMs also declined. Cause?"
      ],
      "choices": [
        [
          "저장만 검증하고 계산 용량을 놓침",
          "Storage checked but compute capacity overlooked"
        ],
        [
          "입력 전체 손실",
          "All input lost"
        ],
        [
          "모든 job 데이터 오류",
          "All job data invalid"
        ],
        [
          "NameNode 복제 시작",
          "NameNode replication started"
        ]
      ],
      "explanation": [
        "클러스터 축소는 저장·계산 모두 줄인다.",
        "Cluster shrink reduces both storage and compute."
      ],
      "concept": "hadoop-l3-q9",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "Map은 끝났지만 reducer가 소수 키에서 오래 멈춘다. HDFS·큐는 정상이다. 확인은?",
        "Maps finish but reducers stall on a few keys; HDFS/queue healthy. Check?"
      ],
      "choices": [
        [
          "키 skew·분할과 shuffle 분포",
          "Key skew, partitioning and shuffle distribution"
        ],
        [
          "NameNode 재포맷",
          "Reformat NameNode"
        ],
        [
          "모든 DN 재시작",
          "Restart every DN"
        ],
        [
          "인증 전체 해제",
          "Disable all authentication"
        ]
      ],
      "explanation": [
        "계층 정상이어도 데이터 분포가 병목일 수 있다.",
        "Healthy layers can still face data-skew bottlenecks."
      ],
      "concept": "hadoop-l3-q10",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    }
  ]
} satisfies AuthoredLesson;
