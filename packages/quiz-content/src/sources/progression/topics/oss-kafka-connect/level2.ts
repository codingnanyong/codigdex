import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 설정·스케줄·숫자를 보고 Kafka Connect의 실제 결과를 예측한다.",
    "Predict actual Kafka Connect outcomes from small configs, schedules and numbers."
  ],
  "example": "transforms=route\ntransforms.route.type=org.apache.kafka.connect.transforms.RegexRouter\ntransforms.route.regex=(.*)\ntransforms.route.replacement=mirror-$1",
  "questions": [
    {
      "prompt": [
        "싱크 커넥터의 tasks.max=8이고 태스크 8개가 생성됐다. 읽는 토픽은 파티션 3개짜리 하나다. 동시에 레코드를 받는 태스크는 최대 몇 개일까?",
        "A sink has tasks.max=8 and created 8 tasks. It reads one topic with 3 partitions. At most how many tasks receive records at once?"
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
          "1개",
          "1"
        ],
        [
          "24개",
          "24"
        ]
      ],
      "explanation": [
        "싱크 태스크는 한 소비자 그룹을 이루고, 파티션 하나는 한 번에 한 태스크에만 할당됩니다. 나머지 5개 태스크는 할 일이 없습니다.",
        "Sink tasks form one consumer group, and each partition is assigned to only one task at a time. The other 5 tasks sit idle."
      ],
      "concept": "sink-parallelism-partitions",
      "reference": "https://kafka.apache.org/documentation/#connect_connectorsandtasks"
    },
    {
      "prompt": [
        "RegexRouter가 regex=(.*), replacement=mirror-$1로 설정됐다. 토픽 orders의 레코드는 어느 토픽 이름으로 나갈까?",
        "A RegexRouter has regex=(.*) and replacement=mirror-$1. What topic name does a record from orders get?"
      ],
      "choices": [
        [
          "mirror-orders",
          "mirror-orders"
        ],
        [
          "orders-mirror",
          "orders-mirror"
        ],
        [
          "mirror-$1",
          "mirror-$1"
        ],
        [
          "orders",
          "orders"
        ]
      ],
      "explanation": [
        "$1이 첫 캡처 그룹(전체 토픽 이름)으로 치환되어 접두사가 붙습니다. 리터럴 mirror-$1은 치환이 일어나지 않았다고 볼 때의 오답입니다.",
        "$1 is replaced by the first capture group (the whole topic name), which adds a prefix. The literal mirror-$1 is what you would get only if no substitution happened."
      ],
      "concept": "regexrouter-rename",
      "reference": "https://kafka.apache.org/documentation/#connect_transforms"
    },
    {
      "prompt": [
        "transforms=add,drop. add는 InsertField로 env=prod를 넣고, drop은 ReplaceField로 exclude=env다. 출력 레코드에서 env는?",
        "transforms=add,drop. add is InsertField setting env=prod; drop is ReplaceField with exclude=env. What happens to env in the output?"
      ],
      "choices": [
        [
          "없다(add 뒤에 drop이 실행됨)",
          "It is absent, because drop runs after add"
        ],
        [
          "env=prod로 남는다",
          "It stays as env=prod"
        ],
        [
          "두 변환이 충돌해 태스크가 실패한다",
          "The two transforms conflict and the task fails"
        ],
        [
          "원본에 env가 있을 때만 남는다",
          "It stays only if the source already had env"
        ]
      ],
      "explanation": [
        "SMT는 transforms에 적힌 순서대로 체인 실행됩니다. add가 넣은 필드를 바로 뒤의 drop이 제거하며, 이것은 충돌이 아니라 순서의 결과입니다.",
        "SMTs run as a chain in the order listed in transforms. drop removes the field that add just inserted; this is the result of ordering, not a conflict."
      ],
      "concept": "smt-chain-order",
      "reference": "https://kafka.apache.org/documentation/#connect_transforms"
    },
    {
      "prompt": [
        "value.converter=JsonConverter, schemas.enable=false다. Connect 값이 {id: 7}인 구조체라면 토픽에 쓰이는 값은?",
        "value.converter=JsonConverter with schemas.enable=false. If the Connect value is a struct {id: 7}, what is written to the topic?"
      ],
      "choices": [
        [
          "{\"id\":7}",
          "{\"id\":7}"
        ],
        [
          "{\"schema\":{...},\"payload\":{\"id\":7}}",
          "{\"schema\":{...},\"payload\":{\"id\":7}}"
        ],
        [
          "Avro 바이너리",
          "Avro binary"
        ],
        [
          "아무것도 쓰이지 않는다",
          "Nothing is written"
        ]
      ],
      "explanation": [
        "schemas.enable=false이면 스키마 봉투 없이 데이터만 JSON으로 씁니다. schema/payload 봉투는 true일 때의 형식이고, JsonConverter는 Avro를 만들지 않습니다.",
        "With schemas.enable=false, only the data is written as JSON, with no schema envelope. The schema/payload envelope is the format used when it is true, and JsonConverter never produces Avro."
      ],
      "concept": "jsonconverter-schemas-enable",
      "reference": "https://kafka.apache.org/documentation/#connect_configuring"
    },
    {
      "prompt": [
        "offset.flush.interval.ms=60000이고 exactly-once는 꺼져 있다. 소스 태스크가 마지막 오프셋 커밋 50초 뒤에 죽었다가 재시작했다. 예상 결과는?",
        "offset.flush.interval.ms=60000 and exactly-once is off. A source task crashes 50 s after its last offset commit, then restarts. What is expected?"
      ],
      "choices": [
        [
          "마지막 커밋 이후 보낸 레코드가 다시 생성될 수 있다(중복)",
          "Records sent after the last commit may be produced again (duplicates)"
        ],
        [
          "중복도 손실도 없이 정확히 이어진다",
          "It resumes exactly, with no duplicates or loss"
        ],
        [
          "그 50초 동안의 레코드가 반드시 사라진다",
          "Records from those 50 s are always lost"
        ],
        [
          "처음부터 전부 다시 읽는다",
          "It rereads everything from the beginning"
        ]
      ],
      "explanation": [
        "소스 오프셋은 주기적으로 커밋되므로, 재시작하면 마지막 커밋 위치부터 다시 읽습니다. 그래서 기본 보장은 손실이 아니라 중복 가능성이 있는 at-least-once입니다.",
        "Source offsets are committed periodically, so a restart resumes from the last committed position. The default guarantee is therefore at-least-once: possible duplicates, not loss."
      ],
      "concept": "source-at-least-once",
      "reference": "https://kafka.apache.org/documentation/#connectconfigs"
    },
    {
      "prompt": [
        "싱크에 errors.tolerance=all과 errors.deadletterqueue.topic.name=dlq가 설정됐다. 레코드 하나가 JSON 변환에 실패하면?",
        "A sink has errors.tolerance=all and errors.deadletterqueue.topic.name=dlq. One record fails JSON conversion. What happens?"
      ],
      "choices": [
        [
          "그 레코드는 dlq로 가고 태스크는 계속 진행한다",
          "The record goes to dlq and the task keeps going"
        ],
        [
          "태스크가 FAILED가 된다",
          "The task becomes FAILED"
        ],
        [
          "아무 흔적 없이 버려진다",
          "It is dropped with no trace anywhere"
        ],
        [
          "성공할 때까지 무한 재시도한다",
          "It is retried forever until it succeeds"
        ]
      ],
      "explanation": [
        "tolerance=all은 변환 오류를 건너뛰게 하고, DLQ가 설정돼 있으면 그 레코드를 해당 토픽으로 보냅니다. FAILED는 기본값 none일 때의 동작입니다.",
        "tolerance=all skips conversion errors, and with a DLQ configured the failing record is sent to that topic. FAILED is the behavior under the default, none."
      ],
      "concept": "dead-letter-queue",
      "reference": "https://kafka.apache.org/documentation/#connect_errorreporting"
    },
    {
      "prompt": [
        "TimestampRouter를 기본 topic.format과 timestamp.format으로 쓴다. 토픽 clicks, 레코드 타임스탬프 2024-03-05의 새 토픽 이름은?",
        "TimestampRouter uses the default topic.format and timestamp.format. Topic clicks, record timestamp 2024-03-05. What is the new topic name?"
      ],
      "choices": [
        [
          "clicks-20240305",
          "clicks-20240305"
        ],
        [
          "20240305-clicks",
          "20240305-clicks"
        ],
        [
          "clicks-2024-03-05",
          "clicks-2024-03-05"
        ],
        [
          "clicks",
          "clicks"
        ]
      ],
      "explanation": [
        "기본 topic.format은 ${topic}-${timestamp}, 기본 timestamp.format은 yyyyMMdd입니다. 하이픈이 들어간 날짜는 기본 형식이 아닙니다.",
        "The default topic.format is ${topic}-${timestamp} and the default timestamp.format is yyyyMMdd. A hyphenated date is not the default format."
      ],
      "concept": "timestamprouter-defaults",
      "reference": "https://kafka.apache.org/documentation/#connect_transforms"
    },
    {
      "prompt": [
        "싱크가 topics.regex=orders-.*로 설정됐다. 토픽은 orders-eu, orders-us, payments다. 무엇을 소비할까?",
        "A sink uses topics.regex=orders-.*. The topics are orders-eu, orders-us and payments. What does it consume?"
      ],
      "choices": [
        [
          "orders-eu와 orders-us(이후 생기는 일치 토픽 포함)",
          "orders-eu and orders-us, plus matching topics created later"
        ],
        [
          "세 토픽 모두",
          "All three topics"
        ],
        [
          "정확히 orders-.*라는 이름의 토픽만",
          "Only a topic literally named orders-.*"
        ],
        [
          "orders-eu만",
          "Only orders-eu"
        ]
      ],
      "explanation": [
        "topics.regex는 정규식에 맞는 토픽을 구독하며, 새로 생긴 일치 토픽도 포함됩니다. payments는 패턴과 맞지 않습니다.",
        "topics.regex subscribes to every topic that matches the pattern, including matching topics created later. payments does not match."
      ],
      "concept": "topics-regex",
      "reference": "https://kafka.apache.org/documentation/#sinkconnectconfigs"
    },
    {
      "prompt": [
        "PUT /connectors/sync/pause를 호출한 뒤 GET /connectors/sync/status에 나올 상태는?",
        "After calling PUT /connectors/sync/pause, what state does GET /connectors/sync/status show?"
      ],
      "choices": [
        [
          "커넥터와 태스크가 PAUSED",
          "PAUSED for the connector and its tasks"
        ],
        [
          "STOPPED이고 태스크 목록이 비어 있음",
          "STOPPED, with an empty task list"
        ],
        [
          "UNASSIGNED",
          "UNASSIGNED"
        ],
        [
          "FAILED",
          "FAILED"
        ]
      ],
      "explanation": [
        "pause는 처리만 멈추고 태스크는 할당된 채로 둡니다. 태스크를 내리는 것은 별도의 stop 동작이며, 일시정지는 오류 상태가 아닙니다.",
        "pause suspends processing but leaves the tasks assigned. Shutting tasks down is the separate stop action, and a pause is not an error state."
      ],
      "concept": "pause-state",
      "reference": "https://kafka.apache.org/documentation/#connect_rest"
    },
    {
      "prompt": [
        "아직 존재하지 않는 inventory 이름으로 PUT /connectors/inventory/config에 설정 JSON을 보냈다. 결과는?",
        "You send a config JSON to PUT /connectors/inventory/config, but inventory does not exist yet. What happens?"
      ],
      "choices": [
        [
          "그 설정으로 커넥터가 새로 생성된다",
          "A new connector is created with that config"
        ],
        [
          "404가 나므로 POST가 필수다",
          "It returns 404, so POST is required"
        ],
        [
          "409 충돌이 난다",
          "It returns a 409 conflict"
        ],
        [
          "워커를 재시작해야 생성된다",
          "It is created only after a worker restart"
        ]
      ],
      "explanation": [
        "PUT /connectors/{name}/config는 기존 커넥터를 수정하고, 없으면 새로 만듭니다. 그래서 생성과 수정에 같은 요청을 쓸 수 있습니다.",
        "PUT /connectors/{name}/config updates an existing connector or creates it if absent, so the same request works for both create and update."
      ],
      "concept": "rest-put-config-upsert",
      "reference": "https://kafka.apache.org/documentation/#connect_rest"
    }
  ]
} satisfies AuthoredLesson;
