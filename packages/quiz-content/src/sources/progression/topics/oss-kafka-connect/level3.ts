import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·상태·설정 증거를 읽고, 증거가 뒷받침하는 범위 안에서만 원인을 진단한다.",
    "Diagnose from logs, status and config evidence, staying within what the evidence supports."
  ],
  "example": "{\"name\":\"orders-sink\",\"connector\":{\"state\":\"RUNNING\"},\"tasks\":[{\"id\":0,\"state\":\"RUNNING\"},{\"id\":1,\"state\":\"FAILED\",\"trace\":\"org.apache.kafka.connect.errors.DataException: ...\"}]}",
  "questions": [
    {
      "prompt": [
        "싱크 로그: \"JsonConverter with schemas.enable requires 'schema' and 'payload' fields\". 생산자는 {\"id\":7} 같은 일반 JSON을 보낸다. 가장 직접적인 원인은?",
        "Sink log: \"JsonConverter with schemas.enable requires 'schema' and 'payload' fields\". Producers send plain JSON like {\"id\":7}. Most direct cause?"
      ],
      "choices": [
        [
          "컨버터는 스키마 봉투를 기대하는데 데이터는 봉투 없는 JSON이다",
          "The converter expects a schema envelope, but the data is plain JSON"
        ],
        [
          "대상 토픽이 존재하지 않는다",
          "The target topic does not exist"
        ],
        [
          "tasks.max가 너무 낮다",
          "tasks.max is too low"
        ],
        [
          "커넥터 플러그인이 설치되지 않았다",
          "The connector plugin is not installed"
        ]
      ],
      "explanation": [
        "메시지 자체가 schemas.enable=true의 봉투 요구를 가리킵니다. 생산 형식을 봉투로 바꾸거나 schemas.enable=false로 맞추면 됩니다. 토픽이나 병렬성 문제는 이 메시지를 내지 않습니다.",
        "The message itself points to the envelope that schemas.enable=true requires. Either produce the envelope or set schemas.enable=false. Topic or parallelism problems do not produce this message."
      ],
      "concept": "diagnose-jsonconverter-envelope",
      "reference": "https://kafka.apache.org/documentation/#connect_configuring"
    },
    {
      "prompt": [
        "상태: 커넥터 RUNNING, 태스크 0·2 RUNNING, 태스크 1 FAILED(trace 있음). 이 증거로 말할 수 있는 것은?",
        "Status: connector RUNNING, tasks 0 and 2 RUNNING, task 1 FAILED with a trace. What does this evidence support?"
      ],
      "choices": [
        [
          "실패는 태스크 1에 국한되므로 그 trace부터 읽는다",
          "The failure is limited to task 1, so read its trace first"
        ],
        [
          "커넥터 전체가 실패했으니 삭제 후 재생성한다",
          "The whole connector failed, so delete and recreate it"
        ],
        [
          "워커 프로세스가 다운됐다",
          "The worker process is down"
        ],
        [
          "커넥터가 RUNNING이니 문제없다",
          "The connector is RUNNING, so nothing is wrong"
        ]
      ],
      "explanation": [
        "커넥터 상태와 태스크 상태는 따로 보고되며, 여기서는 한 태스크만 FAILED입니다. 다른 태스크가 RUNNING이므로 워커 전체가 다운됐다는 증거도 없습니다.",
        "Connector and task states are reported separately, and only one task is FAILED here. The other tasks are RUNNING, so there is no evidence the whole worker is down."
      ],
      "concept": "read-task-status",
      "reference": "https://kafka.apache.org/documentation/#connect_rest"
    },
    {
      "prompt": [
        "커넥터 생성 응답: \"Failed to find any class that implements Connector and which name matches com.example.FooSource\". 무엇을 확인해야 할까?",
        "Creating a connector returns: \"Failed to find any class that implements Connector and which name matches com.example.FooSource\". What should be checked?"
      ],
      "choices": [
        [
          "플러그인이 워커의 plugin.path에 설치되어 로드됐는지",
          "Whether the plugin is installed under the worker's plugin.path and was loaded"
        ],
        [
          "소스 토픽의 파티션 수",
          "The source topic's partition count"
        ],
        [
          "오프셋 토픽의 손상 여부",
          "Whether the offset topic is corrupted"
        ],
        [
          "DLQ 토픽 이름",
          "The DLQ topic name"
        ]
      ],
      "explanation": [
        "워커가 그 커넥터 클래스를 찾지 못했다는 오류입니다. 플러그인 탐색 경로나 클래스 이름 오타를 확인하고, GET /connector-plugins로 실제 로드된 목록을 보면 됩니다.",
        "The error says the worker could not find that connector class. Check the plugin discovery path or a typo in the class name; GET /connector-plugins lists what actually loaded."
      ],
      "concept": "diagnose-plugin-not-found",
      "reference": "https://kafka.apache.org/documentation/#connect_plugindiscovery"
    },
    {
      "prompt": [
        "브로커 1대인 개발 환경에서 DLQ를 설정한 싱크가 실패한다: \"Replication factor: 3 larger than available brokers: 1\". DLQ 관련 설정은 이름만 정했다. 원인은?",
        "On a 1-broker dev cluster, a sink with a DLQ fails: \"Replication factor: 3 larger than available brokers: 1\". Only the DLQ name was set. Cause?"
      ],
      "choices": [
        [
          "DLQ 토픽 복제 계수 기본값 3이 브로커 수를 넘는다",
          "The DLQ topic's default replication factor of 3 exceeds the broker count"
        ],
        [
          "싱크 소비자 그룹 이름이 중복됐다",
          "The sink consumer group name is duplicated"
        ],
        [
          "tasks.max가 3이다",
          "tasks.max is 3"
        ],
        [
          "컨버터가 잘못됐다",
          "The converter is wrong"
        ]
      ],
      "explanation": [
        "errors.deadletterqueue.topic.replication.factor의 기본값은 3입니다. 개발 환경에서는 1로 설정하거나 DLQ 토픽을 미리 만들어야 합니다. tasks.max는 복제 계수와 관계없습니다.",
        "errors.deadletterqueue.topic.replication.factor defaults to 3. In dev, set it to 1 or create the DLQ topic yourself. tasks.max has nothing to do with replication."
      ],
      "concept": "dlq-replication-factor",
      "reference": "https://kafka.apache.org/documentation/#sinkconnectconfigs"
    },
    {
      "prompt": [
        "싱크의 모든 태스크가 RUNNING인데 소비자 그룹 connect-s3-sink의 지연이 계속 늘어난다. 실패 기록은 없다. 맞는 판단은?",
        "All sink tasks are RUNNING, but lag on consumer group connect-s3-sink keeps growing. No failures are recorded. Which judgment is sound?"
      ],
      "choices": [
        [
          "상태는 처리량을 보여 주지 않으니 파티션별 지연과 대상 쓰기 시간을 비교한다",
          "Status does not show throughput, so compare per-partition lag with destination write timing"
        ],
        [
          "컨버터 오류가 원인이라고 결론 낸다",
          "Conclude a converter error is the cause"
        ],
        [
          "오프셋이 유실됐다고 결론 낸다",
          "Conclude offsets were lost"
        ],
        [
          "원인 확인 없이 클러스터 전체를 재시작한다",
          "Restart the whole cluster without finding a cause"
        ]
      ],
      "explanation": [
        "RUNNING은 실패하지 않았다는 뜻일 뿐 속도를 보장하지 않습니다. 오류 기록이 없으니 컨버터 오류나 오프셋 유실은 근거 없는 추정이며, 지연 분포와 쓰기 시간을 먼저 측정해야 합니다.",
        "RUNNING only means not failed; it says nothing about speed. With no errors recorded, blaming the converter or lost offsets is unsupported. Measure lag distribution and write time first."
      ],
      "concept": "diagnose-sink-lag",
      "reference": "https://kafka.apache.org/documentation/#connect_administration"
    },
    {
      "prompt": [
        "워커 A와 B는 group.id=connect-prod가 같지만 config.storage.topic이 각각 cfg-a, cfg-b다. A에서 만든 커넥터가 B에서는 보이지 않는다. 진단은?",
        "Workers A and B share group.id=connect-prod, but config.storage.topic is cfg-a on A and cfg-b on B. Connectors created on A don't show on B. Diagnosis?"
      ],
      "choices": [
        [
          "같은 클러스터의 워커가 서로 다른 내부 토픽을 쓴다",
          "Workers in one cluster are using different internal topics"
        ],
        [
          "B의 plugin.path가 비어 있다",
          "B has an empty plugin.path"
        ],
        [
          "커넥터의 tasks.max가 1이다",
          "The connector has tasks.max=1"
        ],
        [
          "REST 포트가 같다",
          "The REST ports are the same"
        ]
      ],
      "explanation": [
        "같은 클러스터의 워커는 group.id뿐 아니라 config·offset·status 토픽도 동일해야 합니다. 설정 토픽이 다르면 서로의 커넥터 설정을 읽지 못합니다.",
        "Workers in one cluster must share not only group.id but also the config, offset and status topics. With different config topics, they cannot read each other's connector configs."
      ],
      "concept": "mismatched-internal-topics",
      "reference": "https://kafka.apache.org/documentation/#connect_running"
    },
    {
      "prompt": [
        "싱크 설정: errors.tolerance=all, DLQ 없음, errors.log.enable=false. 태스크는 RUNNING인데 대상에 일부 레코드가 없다. 가능한 설명과 다음 조치는?",
        "Sink config: errors.tolerance=all, no DLQ, errors.log.enable=false. The task is RUNNING but some records are missing downstream. Explanation and next step?"
      ],
      "choices": [
        [
          "실패 레코드가 조용히 건너뛰어졌을 수 있으니 errors.log.enable이나 DLQ로 드러낸다",
          "Failing records may have been skipped silently; expose them with errors.log.enable or a DLQ"
        ],
        [
          "태스크가 RUNNING이니 Connect는 레코드를 놓칠 수 없다",
          "The task is RUNNING, so Connect cannot have missed records"
        ],
        [
          "오프셋 토픽이 손상됐다고 확정한다",
          "Conclude for certain that the offset topic is corrupted"
        ],
        [
          "tasks.max를 올리면 누락이 사라진다",
          "Raising tasks.max will make the missing records appear"
        ]
      ],
      "explanation": [
        "tolerance=all은 오류 레코드를 건너뛰고 태스크를 계속 실행합니다. 로그와 DLQ가 모두 꺼져 있으면 흔적이 남지 않으므로, 먼저 오류를 기록하도록 바꿔 가설을 확인해야 합니다.",
        "tolerance=all skips bad records and keeps the task running. With logging and the DLQ both off, nothing is left behind, so turn on error reporting first to test the hypothesis."
      ],
      "concept": "silent-skip-tolerance",
      "reference": "https://kafka.apache.org/documentation/#connect_errorreporting"
    },
    {
      "prompt": [
        "소스 태스크가 대상 토픽이 없다는 오류를 반복한다. 브로커는 auto.create.topics.enable=false이고, 커넥터에는 topic.creation.* 설정이 없다. 조치는?",
        "A source task keeps failing because its target topic doesn't exist. Brokers set auto.create.topics.enable=false, and the connector has no topic.creation.* settings. Fix?"
      ],
      "choices": [
        [
          "토픽을 미리 만들거나 커넥터에 topic.creation.default.* 설정을 추가",
          "Create the topic first, or add topic.creation.default.* to the connector"
        ],
        [
          "싱크 커넥터로 바꾼다",
          "Switch to a sink connector"
        ],
        [
          "offset.flush.interval.ms를 줄인다",
          "Lower offset.flush.interval.ms"
        ],
        [
          "value.converter를 바꾼다",
          "Change value.converter"
        ]
      ],
      "explanation": [
        "브로커 자동 생성이 꺼져 있으면, 토픽을 미리 만들거나 Connect의 토픽 생성 설정(replication.factor·partitions)을 커넥터에 줘야 합니다. 오프셋 주기나 컨버터는 토픽 존재와 무관합니다.",
        "With broker auto-creation off, either create the topic first or give the connector Connect's topic-creation settings (replication.factor and partitions). Offset interval and converter do not create topics."
      ],
      "concept": "source-topic-creation",
      "reference": "https://kafka.apache.org/documentation/#sourceconnectconfigs"
    },
    {
      "prompt": [
        "싱크 설정에 topics=orders와 topics.regex=orders-.*가 함께 있어 검증이 실패했다. 이유는?",
        "A sink config sets both topics=orders and topics.regex=orders-.*, and validation fails. Why?"
      ],
      "choices": [
        [
          "topics와 topics.regex는 함께 쓸 수 없다",
          "topics and topics.regex are mutually exclusive"
        ],
        [
          "정규식에 점(.)을 쓸 수 없다",
          "A regex cannot contain a dot"
        ],
        [
          "싱크는 토픽을 하나만 읽을 수 있다",
          "A sink can read only one topic"
        ],
        [
          "orders 토픽이 아직 비어 있다",
          "The orders topic is still empty"
        ]
      ],
      "explanation": [
        "싱크는 topics 또는 topics.regex 중 하나만 받습니다. 싱크는 여러 토픽을 읽을 수 있고, 토픽이 비어 있다고 검증이 실패하지는 않습니다.",
        "A sink accepts topics or topics.regex, never both. Sinks can read many topics, and an empty topic does not fail validation."
      ],
      "concept": "topics-regex-exclusive",
      "reference": "https://kafka.apache.org/documentation/#sinkconnectconfigs"
    },
    {
      "prompt": [
        "POST /connectors/orders/restart를 쿼리 없이 호출했다. 이후 상태에서 커넥터는 RUNNING이지만 태스크 0은 같은 trace로 여전히 FAILED다. 이유는?",
        "You call POST /connectors/orders/restart with no query parameters. Afterward the connector is RUNNING, but task 0 is still FAILED with the same trace. Why?"
      ],
      "choices": [
        [
          "기본 restart는 커넥터 객체만 재시작한다(includeTasks 등 필요)",
          "The default restart restarts only the connector object (includeTasks or similar is needed)"
        ],
        [
          "태스크는 재시작이 불가능하다",
          "Tasks cannot be restarted"
        ],
        [
          "restart가 오프셋을 지웠다",
          "The restart deleted the offsets"
        ],
        [
          "워커가 상태 토픽을 읽지 못한다",
          "The worker cannot read the status topic"
        ]
      ],
      "explanation": [
        "매개변수 없는 restart는 커넥터 인스턴스만 다시 시작합니다. 실패한 태스크는 includeTasks=true&onlyFailed=true나 태스크별 restart 엔드포인트로 재시작합니다. restart는 오프셋을 지우지 않습니다.",
        "A restart without parameters restarts only the connector instance. Restart failed tasks with includeTasks=true&onlyFailed=true or the per-task restart endpoint. Restarting does not delete offsets."
      ],
      "concept": "restart-includetasks",
      "reference": "https://kafka.apache.org/documentation/#connect_rest"
    }
  ]
} satisfies AuthoredLesson;
