import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "소스·싱크·워커·태스크·컨버터·SMT의 역할을 구체적인 설정으로 구분한다.",
    "Tell apart sources, sinks, workers, tasks, converters and SMTs from concrete configuration."
  ],
  "example": "{\"name\":\"orders-sink\",\"config\":{\"connector.class\":\"...SinkConnector\",\"tasks.max\":\"3\",\"topics\":\"orders\",\"value.converter\":\"org.apache.kafka.connect.json.JsonConverter\",\"transforms\":\"addEnv\"}}",
  "questions": [
    {
      "prompt": [
        "외부 데이터베이스 테이블의 새 행을 Kafka 토픽의 이벤트로 만들려고 한다. 어떤 커넥터 유형이 필요할까?",
        "New rows in an external database table must become events in a Kafka topic. Which connector type does this?"
      ],
      "choices": [
        [
          "소스 커넥터",
          "A source connector"
        ],
        [
          "싱크 커넥터",
          "A sink connector"
        ],
        [
          "값 컨버터",
          "A value converter"
        ],
        [
          "단일 메시지 변환(SMT)",
          "A single message transform (SMT)"
        ]
      ],
      "explanation": [
        "외부 시스템에서 Kafka로 들어오는 방향은 소스입니다. 싱크는 반대로 Kafka에서 외부로 씁니다. 컨버터와 SMT는 레코드를 바꿀 뿐 데이터를 가져오지 않습니다.",
        "Data flowing from an external system into Kafka is a source. A sink writes the other way, out of Kafka. Converters and SMTs only reshape records; they do not fetch data."
      ],
      "concept": "source-vs-sink-direction",
      "reference": "https://kafka.apache.org/documentation/#connect_overview"
    },
    {
      "prompt": [
        "상태 응답에 커넥터 RUNNING과 함께 tasks id 0, 1, 2가 보인다. 0~2는 무엇일까?",
        "A status response shows the connector RUNNING with task ids 0, 1 and 2. What are tasks 0–2?"
      ],
      "choices": [
        [
          "실제로 데이터를 복사하는 병렬 실행 단위",
          "Parallel units that actually copy the data"
        ],
        [
          "서로 다른 워커 프로세스 세 개",
          "Three separate worker processes"
        ],
        [
          "토픽의 파티션 번호",
          "The topic's partition numbers"
        ],
        [
          "실패 후 재시도 횟수",
          "Retry attempts after a failure"
        ]
      ],
      "explanation": [
        "커넥터는 작업을 태스크로 나누고, 데이터를 옮기는 것은 태스크입니다. 태스크는 워커 위에서 실행되지만 워커 자체는 아니며, 파티션 번호와도 다릅니다.",
        "A connector splits its work into tasks, and the tasks move the data. Tasks run on workers but are not workers, and task ids are not partition numbers."
      ],
      "concept": "connector-tasks",
      "reference": "https://kafka.apache.org/documentation/#connect_connectorsandtasks"
    },
    {
      "prompt": [
        "Connect 워커(worker)의 역할로 맞는 것은?",
        "Which description matches a Kafka Connect worker?"
      ],
      "choices": [
        [
          "커넥터와 태스크를 실행하는 JVM 프로세스",
          "A JVM process that runs connectors and tasks"
        ],
        [
          "레코드를 바이트로 바꾸는 플러그인",
          "A plugin that turns records into bytes"
        ],
        [
          "외부 시스템의 테이블 하나",
          "One table in the external system"
        ],
        [
          "커넥터 JAR가 담긴 디렉터리",
          "The directory that holds connector JARs"
        ]
      ],
      "explanation": [
        "워커는 커넥터와 태스크를 호스팅하는 프로세스입니다. 바이트 변환은 컨버터가 하고, JAR 위치는 plugin.path가 정합니다.",
        "A worker is the process that hosts connectors and tasks. Converting records to bytes is the converter's job, and the JAR location comes from plugin.path."
      ],
      "concept": "worker-process",
      "reference": "https://kafka.apache.org/documentation/#connect_running"
    },
    {
      "prompt": [
        "value.converter 설정이 결정하는 것은?",
        "What does the value.converter setting decide?"
      ],
      "choices": [
        [
          "Connect 내부 데이터를 Kafka에 저장할 바이트 형식과 그 역변환",
          "The byte format used to store Connect data in Kafka, and the reverse conversion"
        ],
        [
          "어느 외부 시스템에 연결할지",
          "Which external system to connect to"
        ],
        [
          "태스크를 몇 개 만들지",
          "How many tasks to create"
        ],
        [
          "어느 토픽을 읽을지",
          "Which topics to read"
        ]
      ],
      "explanation": [
        "컨버터는 Connect 데이터와 Kafka의 키·값 바이트 사이를 변환합니다. 연결 대상은 커넥터 클래스, 병렬성은 tasks.max, 토픽은 topics 설정이 정합니다.",
        "A converter translates between Connect data and Kafka key/value bytes. The target system comes from the connector class, parallelism from tasks.max, and topics from the topics setting."
      ],
      "concept": "converter-role",
      "reference": "https://kafka.apache.org/documentation/#connect_configuring"
    },
    {
      "prompt": [
        "커스텀 커넥터를 만들지 않고 모든 레코드에 고정 필드 env=prod를 추가하고 싶다. 무엇을 쓸까?",
        "You want to add a static field env=prod to every record without writing a custom connector. What fits?"
      ],
      "choices": [
        [
          "커넥터 설정의 SMT(예: InsertField)",
          "An SMT in the connector config, such as InsertField"
        ],
        [
          "tasks.max 증가",
          "Increasing tasks.max"
        ],
        [
          "offset.storage.topic 변경",
          "Changing offset.storage.topic"
        ],
        [
          "워커 group.id 변경",
          "Changing the worker group.id"
        ]
      ],
      "explanation": [
        "SMT는 레코드 단위의 가벼운 수정을 설정만으로 적용합니다. 병렬성, 오프셋 저장 위치, 클러스터 소속을 바꿔도 레코드 내용은 바뀌지 않습니다.",
        "SMTs apply lightweight per-record changes through configuration alone. Changing parallelism, offset storage or cluster membership does not change record contents."
      ],
      "concept": "single-message-transform",
      "reference": "https://kafka.apache.org/documentation/#connect_transforms"
    },
    {
      "prompt": [
        "운영 환경에서 여러 워커가 부하를 나누고, 워커 하나가 죽어도 작업이 다른 워커로 옮겨 가야 한다. 어떤 모드일까?",
        "In production, several workers must share load, and work must move elsewhere if one worker dies. Which mode fits?"
      ],
      "choices": [
        [
          "같은 group.id를 쓰는 분산 모드",
          "Distributed mode with workers sharing one group.id"
        ],
        [
          "로컬 오프셋 파일을 쓰는 독립(standalone) 모드",
          "Standalone mode with a local offset file"
        ],
        [
          "워커마다 다른 group.id를 쓰는 분산 모드",
          "Distributed mode with a different group.id per worker"
        ],
        [
          "JVM마다 커넥터 하나를 둔 독립 모드",
          "Standalone mode with one connector per JVM"
        ]
      ],
      "explanation": [
        "분산 모드에서 group.id가 같은 워커들이 하나의 클러스터를 이루고 작업을 재분배합니다. group.id가 다르면 서로 다른 클러스터가 되고, standalone은 장애 조치를 하지 않습니다.",
        "In distributed mode, workers sharing a group.id form one cluster and redistribute work. Different group.ids make separate clusters, and standalone mode has no failover."
      ],
      "concept": "distributed-mode",
      "reference": "https://kafka.apache.org/documentation/#connect_running"
    },
    {
      "prompt": [
        "분산 모드에서 커넥터 설정, 소스 오프셋, 상태 정보는 어디에 저장될까?",
        "In distributed mode, where are connector configs, source offsets and statuses stored?"
      ],
      "choices": [
        [
          "config/offset/status.storage.topic으로 지정한 Kafka 토픽",
          "In the Kafka topics named by config/offset/status.storage.topic"
        ],
        [
          "각 워커의 로컬 properties 파일",
          "In each worker's local properties file"
        ],
        [
          "워커 JVM 메모리에만",
          "Only in worker JVM memory"
        ],
        [
          "커넥터 JAR 내부",
          "Inside the connector JAR"
        ]
      ],
      "explanation": [
        "분산 워커는 세 개의 내부 토픽을 공유해 상태를 유지합니다. 로컬 파일이나 메모리에만 저장하면 다른 워커가 이어받을 수 없습니다.",
        "Distributed workers keep shared state in three internal topics. State kept only in local files or memory could not be picked up by another worker."
      ],
      "concept": "internal-topics",
      "reference": "https://kafka.apache.org/documentation/#connect_running"
    },
    {
      "prompt": [
        "실행 중인 분산 Connect 클러스터에 새 커넥터를 추가하는 표준 방법은?",
        "What is the standard way to add a connector to a running distributed Connect cluster?"
      ],
      "choices": [
        [
          "REST API의 /connectors에 JSON 설정을 POST",
          "POST a JSON config to /connectors on the REST API"
        ],
        [
          "모든 워커의 properties를 고치고 재시작",
          "Edit every worker's properties file and restart"
        ],
        [
          "설정 토픽에 직접 레코드를 produce",
          "Produce a record directly into the config topic"
        ],
        [
          "plugin.path에 설정 파일을 복사",
          "Copy a config file into plugin.path"
        ]
      ],
      "explanation": [
        "분산 모드에서는 커넥터를 REST API로 관리합니다. 워커 properties는 워커 설정이고, 내부 토픽에 직접 쓰면 Connect의 검증을 우회하게 됩니다.",
        "In distributed mode, connectors are managed through the REST API. Worker properties configure workers, not connectors, and writing to internal topics directly bypasses Connect's validation."
      ],
      "concept": "rest-create-connector",
      "reference": "https://kafka.apache.org/documentation/#connect_rest"
    },
    {
      "prompt": [
        "새 커넥터 플러그인 JAR를 워커가 찾게 하려면?",
        "How do you make a worker discover a new connector plugin JAR?"
      ],
      "choices": [
        [
          "워커의 plugin.path에 포함된 디렉터리에 설치",
          "Install it in a directory listed in the worker's plugin.path"
        ],
        [
          "커넥터 설정의 topics에 JAR 경로 지정",
          "Put the JAR path in the connector's topics setting"
        ],
        [
          "tasks.max를 늘려 재검색 유도",
          "Raise tasks.max to force a rescan"
        ],
        [
          "JAR를 Kafka 토픽에 produce",
          "Produce the JAR into a Kafka topic"
        ]
      ],
      "explanation": [
        "워커는 plugin.path의 디렉터리에서 플러그인을 찾아 격리해 로드합니다. topics와 tasks.max는 플러그인 탐색과 관계없습니다.",
        "Workers discover plugins from the directories in plugin.path and load each one in isolation. The topics and tasks.max settings play no part in plugin discovery."
      ],
      "concept": "plugin-path",
      "reference": "https://kafka.apache.org/documentation/#connect_plugindiscovery"
    },
    {
      "prompt": [
        "싱크 커넥터는 Kafka에서 어디까지 읽었는지를 어떻게 기록할까?",
        "How does a sink connector record how far it has read from Kafka?"
      ],
      "choices": [
        [
          "소비자 그룹 오프셋(기본 그룹명 connect-<커넥터 이름>)",
          "As consumer group offsets (default group connect-<connector name>)"
        ],
        [
          "offset.storage.topic에 소스 방식으로",
          "In offset.storage.topic, the way sources do"
        ],
        [
          "대상 시스템의 행 수를 세서",
          "By counting rows in the destination"
        ],
        [
          "REST 상태 응답에만",
          "Only in the REST status response"
        ]
      ],
      "explanation": [
        "싱크 태스크는 Kafka 소비자이므로 일반 소비자 그룹 오프셋을 커밋합니다. offset.storage.topic은 소스 커넥터의 오프셋용이고, 대상의 행 수는 읽은 위치가 아닙니다.",
        "Sink tasks are Kafka consumers, so they commit ordinary consumer group offsets. offset.storage.topic holds source connector offsets, and a destination row count is not a read position."
      ],
      "concept": "sink-offsets",
      "reference": "https://kafka.apache.org/documentation/#sinkconnectconfigs"
    }
  ]
} satisfies AuthoredLesson;
