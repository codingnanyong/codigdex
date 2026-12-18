import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Hadoop 클러스터 코드와 설정의 결과를 예측한다.",
    "Predict the Hadoop cluster code and configuration results."
  ],
  "example": "hadoop distcp -Dmapreduce.job.queuename=bulk -m 8 -bandwidth 6 hdfs://src/data hdfs://dst/data",
  "questions": [
    {
      "prompt": [
        "DistCp -m 8, 큐가 동시 map 3개만 허용한다. 실행 상한은?",
        "DistCp -m 8; queue permits only three simultaneous maps. Running maximum?"
      ],
      "choices": [
        [
          "3개",
          "3"
        ],
        [
          "8개",
          "8"
        ],
        [
          "11개",
          "11"
        ],
        [
          "24개",
          "24"
        ]
      ],
      "explanation": [
        "요청 map 수가 큐 자원을 넘어설 수 없다.",
        "Requested parallelism cannot bypass queue capacity."
      ],
      "concept": "hadoop-l2-q1",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-distcp/DistCp.html"
    },
    {
      "prompt": [
        "DistCp map 4개가 각각 -bandwidth 6 MB/s다. 다른 병목 없을 때 합계 상한은?",
        "Four DistCp maps each use -bandwidth 6 MB/s, no other bottleneck. Aggregate cap?"
      ],
      "choices": [
        [
          "24 MB/s",
          "24 MB/s"
        ],
        [
          "6 MB/s",
          "6 MB/s"
        ],
        [
          "1.5 MB/s",
          "1.5 MB/s"
        ],
        [
          "10 MB/s",
          "10 MB/s"
        ]
      ],
      "explanation": [
        "대역 제한은 map별이므로 4×6이다.",
        "Bandwidth is per map, so 4×6."
      ],
      "concept": "hadoop-l2-q2",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-distcp/DistCp.html"
    },
    {
      "prompt": [
        "노드 A가 입력 복제본을 갖지만 컨테이너는 B에 배치됐다. 읽기 경로는?",
        "A holds an input replica but the container runs on B. Read path?"
      ],
      "choices": [
        [
          "B가 네트워크로 복제본 읽기 가능",
          "B can read a replica over the network"
        ],
        [
          "실행 불가 확정",
          "Execution certainly impossible"
        ],
        [
          "입력을 B에 영구 이동 필수",
          "Must permanently move input to B"
        ],
        [
          "모든 블록 삭제",
          "Delete every block"
        ]
      ],
      "explanation": [
        "Locality는 성능 이점이며 유일한 실행 조건은 아니다.",
        "Locality helps performance but is not mandatory."
      ],
      "concept": "hadoop-l2-q3",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "총 6호스트에 DN·NM이 함께 있다. 2호스트를 내리면 직접 사라지는 서비스 인스턴스는?",
        "Six hosts each run DN and NM. Two hosts stop. Directly lost instances?"
      ],
      "choices": [
        [
          "DN 2개·NM 2개",
          "Two DNs and two NMs"
        ],
        [
          "DN만 2개",
          "Only two DNs"
        ],
        [
          "NM만 2개",
          "Only two NMs"
        ],
        [
          "NameNode 2개",
          "Two NameNodes"
        ]
      ],
      "explanation": [
        "호스트 장애가 두 계층에 함께 전달된다.",
        "Host failure affects both colocated layers."
      ],
      "concept": "hadoop-l2-q4",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "Map output 40GB를 4 reducer가 균등 fetch한다. reducer당 양은?",
        "40GB of map output is evenly fetched by four reducers. Per reducer?"
      ],
      "choices": [
        [
          "10GB",
          "10GB"
        ],
        [
          "40GB",
          "40GB"
        ],
        [
          "160GB",
          "160GB"
        ],
        [
          "4GB",
          "4GB"
        ]
      ],
      "explanation": [
        "균등 가정에서 40/4다.",
        "Under the stated balance, 40/4."
      ],
      "concept": "hadoop-l2-q5",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "입력 60GB, map 필터가 10%만 출력한다. 압축 없으면 shuffle 양은?",
        "60GB input; maps emit 10%, no compression. Shuffle volume?"
      ],
      "choices": [
        [
          "6GB",
          "6GB"
        ],
        [
          "60GB",
          "60GB"
        ],
        [
          "54GB",
          "54GB"
        ],
        [
          "600GB",
          "600GB"
        ]
      ],
      "explanation": [
        "Shuffle는 map 출력량을 이동한다.",
        "Shuffle transfers emitted map data."
      ],
      "concept": "hadoop-l2-q6",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "Map input split 12개, 현재 실행 슬롯 4개, 각 1분이다. 실패·overhead 없으면 최소 완료 시간은?",
        "12 map splits, four concurrent slots, one minute each, no failure/overhead. Minimum finish time?"
      ],
      "choices": [
        [
          "3분",
          "3 minutes"
        ],
        [
          "1분",
          "1 minute"
        ],
        [
          "12분",
          "12 minutes"
        ],
        [
          "4분",
          "4 minutes"
        ]
      ],
      "explanation": [
        "세 번의 실행 묶음이 필요하다.",
        "Three waves of work are needed."
      ],
      "concept": "hadoop-l2-q7",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "YARN에 여유가 있어도 HDFS 출력 쓰기 권한이 없다. 작업 결과는?",
        "YARN has free capacity but HDFS output write permission is denied. Outcome?"
      ],
      "choices": [
        [
          "쓰기 단계 실패 가능",
          "Write stage can fail"
        ],
        [
          "자원만 있으면 성공",
          "Resources guarantee success"
        ],
        [
          "입력 권한 자동 상승",
          "Input permissions increase"
        ],
        [
          "권한을 YARN이 무시",
          "YARN bypasses permissions"
        ]
      ],
      "explanation": [
        "자원 할당은 저장 권한을 부여하지 않는다.",
        "Resource allocation does not grant storage permissions."
      ],
      "concept": "hadoop-l2-q8",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "DistCp가 mapreduce.job.queuename=bulk로 제출됐다. 제어하는 것은?",
        "DistCp uses mapreduce.job.queuename=bulk. What is selected?"
      ],
      "choices": [
        [
          "실행 자원 큐",
          "Execution-resource queue"
        ],
        [
          "HDFS 파일 소유자",
          "HDFS file owner"
        ],
        [
          "대상 block 크기만",
          "Only destination block size"
        ],
        [
          "Checksum 알고리즘만",
          "Only checksum algorithm"
        ]
      ],
      "explanation": [
        "실행 큐와 파일 속성은 다르다.",
        "Execution queues differ from file attributes."
      ],
      "concept": "hadoop-l2-q9",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-distcp/DistCp.html"
    },
    {
      "prompt": [
        "HDFS 읽기 200MB/s, shuffle 한계 50MB/s이고 출력량=입력량이다. 공통 병목은?",
        "HDFS read cap 200MB/s; shuffle cap 50MB/s; output equals input. Bottleneck?"
      ],
      "choices": [
        [
          "Shuffle 50MB/s",
          "Shuffle 50MB/s"
        ],
        [
          "항상 HDFS 200MB/s",
          "Always HDFS 200MB/s"
        ],
        [
          "합계 250MB/s",
          "Combined 250MB/s"
        ],
        [
          "평균 125MB/s",
          "Mean 125MB/s"
        ]
      ],
      "explanation": [
        "직렬 경로 처리량은 느린 단계에 제한된다.",
        "A serial path is limited by its slowest stage."
      ],
      "concept": "hadoop-l2-q10",
      "reference": "https://hadoop.apache.org/docs/current/"
    }
  ]
} satisfies AuthoredLesson;
