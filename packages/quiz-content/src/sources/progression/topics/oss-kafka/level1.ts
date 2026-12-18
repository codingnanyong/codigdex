import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Kafka의 토픽·파티션·오프셋·브로커·소비자 그룹이 각각 무엇을 맡는지, 그리고 기본 동작을 구별한다.",
    "Distinguish what topics, partitions, offsets, brokers and consumer groups each do, and recognize their basic behavior."
  ],
  "example": "$ kafka-topics.sh --describe --topic orders\nTopic: orders  Partition: 0  Leader: 1  Replicas: 1,2,3  Isr: 1,2,3\nTopic: orders  Partition: 1  Leader: 2  Replicas: 2,3,1  Isr: 2,3,1",
  "questions": [
    {
      "prompt": [
        "생산자들이 'orders' 이벤트를 한 이름 아래 계속 기록하고, 여러 서비스가 그 이름으로 구독한다. 이 이름 붙은 이벤트 흐름의 Kafka 단위는?",
        "Producers keep writing 'orders' events under one name, and several services subscribe by that name. Which Kafka unit is this named event stream?"
      ],
      "choices": [
        [
          "토픽",
          "A topic"
        ],
        [
          "파티션",
          "A partition"
        ],
        [
          "오프셋",
          "An offset"
        ],
        [
          "소비자 그룹",
          "A consumer group"
        ]
      ],
      "explanation": [
        "토픽이 이름 붙은 이벤트 흐름이고, 파티션은 그 토픽을 나눈 순서 있는 로그입니다. 오프셋은 파티션 안의 위치, 소비자 그룹은 읽는 쪽의 묶음일 뿐 흐름 자체의 이름이 아닙니다.",
        "A topic is the named event stream; partitions are the ordered logs it is split into. An offset is a position inside a partition, and a consumer group is a set of readers, not the stream's name."
      ],
      "concept": "kafka-topic-role",
      "reference": "https://kafka.apache.org/documentation/#intro_concepts_and_terms"
    },
    {
      "prompt": [
        "orders 토픽 파티션 2의 한 기록에 오프셋 57이 붙어 있다. 57이 가리키는 것은?",
        "A record in partition 2 of the orders topic has offset 57. What does 57 identify?"
      ],
      "choices": [
        [
          "파티션 2 안에서 그 기록의 순차 위치",
          "The record's sequential position within partition 2"
        ],
        [
          "토픽 전체 파티션을 합친 순번",
          "Its sequence number across all partitions of the topic"
        ],
        [
          "그 기록을 저장한 브로커 번호",
          "The ID of the broker that stores it"
        ],
        [
          "그 기록을 읽은 소비자 수",
          "How many consumers have read it"
        ]
      ],
      "explanation": [
        "오프셋은 파티션마다 따로 증가합니다. 다른 파티션에도 오프셋 57이 있을 수 있으므로 토픽 전체 순번이 아니며, 브로커나 소비자 수와도 관계없습니다.",
        "Offsets increase independently per partition. Another partition can also have offset 57, so it is not a topic-wide sequence, and it says nothing about brokers or readers."
      ],
      "concept": "kafka-offset-meaning",
      "reference": "https://kafka.apache.org/documentation/#intro_concepts_and_terms"
    },
    {
      "prompt": [
        "기록 X는 파티션 0에, 기록 Y는 파티션 1에 쓰였다. 소비자가 받는 X와 Y의 순서에 대해 Kafka가 보장하는 것은?",
        "Record X was written to partition 0 and record Y to partition 1. What does Kafka guarantee about the order in which a consumer sees X and Y?"
      ],
      "choices": [
        [
          "두 파티션 사이의 순서는 보장하지 않는다",
          "No order is guaranteed between the two partitions"
        ],
        [
          "항상 먼저 쓴 기록이 먼저 전달된다",
          "The earlier-written record is always delivered first"
        ],
        [
          "파티션 번호가 작은 쪽이 먼저 전달된다",
          "The lower-numbered partition is always delivered first"
        ],
        [
          "같은 브로커에 있으면 쓴 순서가 보장된다",
          "Write order holds if both partitions are on one broker"
        ]
      ],
      "explanation": [
        "Kafka의 순서 보장은 한 파티션 안에서만 성립합니다. 쓴 시각, 파티션 번호, 같은 브로커 배치 중 어느 것도 파티션 사이 순서를 만들지 않습니다.",
        "Kafka only guarantees order within one partition. Write time, partition number, and broker placement do not create an order across partitions."
      ],
      "concept": "kafka-partition-ordering-scope",
      "reference": "https://kafka.apache.org/documentation/#intro_concepts_and_terms"
    },
    {
      "prompt": [
        "한 소비자가 기록을 읽고 오프셋까지 커밋했다. 브로커에 있는 그 기록은 어떻게 되는가?",
        "A consumer reads a record and commits its offset. What happens to that record on the broker?"
      ],
      "choices": [
        [
          "보존 정책이 지울 때까지 그대로 남는다",
          "It stays until the retention policy removes it"
        ],
        [
          "읽힌 즉시 삭제된다",
          "It is deleted as soon as it is read"
        ],
        [
          "모든 그룹이 커밋하면 삭제된다",
          "It is deleted once every group has committed past it"
        ],
        [
          "처리 완료 토픽으로 옮겨진다",
          "It is moved into a processed-records topic"
        ]
      ],
      "explanation": [
        "Kafka는 소비 여부와 무관하게 보존 설정(시간·크기·압축)에 따라 기록을 지웁니다. 그래서 다른 그룹이나 같은 그룹도 다시 읽을 수 있습니다. 큐처럼 읽으면 사라진다고 생각하기 쉽지만 틀립니다.",
        "Kafka removes records by retention settings (time, size, compaction), regardless of consumption, so other groups or a replay can still read them. Assuming a read removes the record, as in a queue, is the mistake."
      ],
      "concept": "kafka-retention-independent-of-consumption",
      "reference": "https://kafka.apache.org/documentation/#intro_concepts_and_terms"
    },
    {
      "prompt": [
        "billing 그룹과 analytics 그룹이 같은 토픽을 구독한다. 두 그룹이 받는 기록은?",
        "Groups 'billing' and 'analytics' both subscribe to the same topic. Which records does each group receive?"
      ],
      "choices": [
        [
          "각 그룹이 모든 기록을 독립적으로 받는다",
          "Each group independently receives every record"
        ],
        [
          "두 그룹이 기록을 절반씩 나눠 받는다",
          "The two groups split the records between them"
        ],
        [
          "먼저 구독한 그룹만 기록을 받는다",
          "Only the group that subscribed first receives records"
        ],
        [
          "billing이 커밋한 기록만 analytics가 받는다",
          "analytics only receives records billing has committed"
        ]
      ],
      "explanation": [
        "나눠 받기는 같은 그룹 안의 멤버 사이에서만 일어납니다. 서로 다른 그룹은 각자 오프셋을 따로 관리하며 전체 기록을 받습니다.",
        "Records are only divided among members of the same group. Different groups keep separate offsets and each receive all records."
      ],
      "concept": "kafka-groups-fan-out",
      "reference": "https://kafka.apache.org/documentation/#intro_concepts_and_terms"
    },
    {
      "prompt": [
        "같은 group.id를 쓰는 소비자 여러 개를 실행했다. 소비자 그룹이 이들 사이에서 하는 일은?",
        "Several consumers run with the same group.id. What does the consumer group do among them?"
      ],
      "choices": [
        [
          "파티션을 나눠 각 파티션을 한 멤버가 읽게 한다",
          "Divides partitions so each partition is read by one member"
        ],
        [
          "모든 멤버가 모든 파티션을 중복해서 읽게 한다",
          "Has every member read every partition in duplicate"
        ],
        [
          "멤버마다 다른 토픽을 자동으로 만들어 준다",
          "Creates a separate topic for each member"
        ],
        [
          "한 멤버만 읽고 나머지는 생산자로 바꾼다",
          "Lets one member read and turns the others into producers"
        ]
      ],
      "explanation": [
        "그룹 안에서 한 파티션은 한 시점에 한 멤버에게만 배정되어 작업이 분산됩니다. 모든 멤버가 같은 기록을 받는 것은 서로 다른 그룹일 때의 동작입니다.",
        "Within a group, each partition is assigned to one member at a time, which spreads the work. Every reader getting every record is what happens across different groups."
      ],
      "concept": "kafka-consumer-group-assignment",
      "reference": "https://kafka.apache.org/documentation/#intro_concepts_and_terms"
    },
    {
      "prompt": [
        "생산자가 키를 customerId로 정해 기록을 보낸다(기본 파티셔너, 파티션 수 변경 없음). 키가 주는 기본 동작은?",
        "A producer sets the key to customerId (default partitioner, partition count unchanged). What basic behavior does the key provide?"
      ],
      "choices": [
        [
          "같은 키의 기록은 같은 파티션으로 간다",
          "Records with the same key go to the same partition"
        ],
        [
          "같은 키의 기록은 하나로 중복 제거된다",
          "Records with the same key are deduplicated into one"
        ],
        [
          "키가 어느 소비자 그룹이 읽을지 정한다",
          "The key decides which consumer group reads the record"
        ],
        [
          "키가 기록 값을 암호화한다",
          "The key encrypts the record value"
        ]
      ],
      "explanation": [
        "기본 파티셔너는 null이 아닌 키를 해시해 파티션을 고르므로 같은 키는 같은 파티션에 모이고 그 안에서 순서가 유지됩니다. 일반 토픽에서 키는 중복 제거나 그룹 선택, 암호화를 하지 않습니다.",
        "The default partitioner hashes a non-null key to choose a partition, so equal keys land together and keep their order there. On a normal topic the key does not deduplicate, pick a group, or encrypt."
      ],
      "concept": "kafka-key-partitioning",
      "reference": "https://kafka.apache.org/documentation/#design_loadbalancing"
    },
    {
      "prompt": [
        "위 예시에서 Partition 0은 Leader: 1, Replicas: 1,2,3이다. 생산자의 쓰기 요청을 받아 기록하는 쪽은?",
        "In the example, Partition 0 shows Leader: 1, Replicas: 1,2,3. Which replica accepts producer writes for that partition?"
      ],
      "choices": [
        [
          "리더인 브로커 1의 복제본",
          "The leader replica on broker 1"
        ],
        [
          "복제본 목록의 마지막인 브로커 3",
          "Broker 3, the last replica in the list"
        ],
        [
          "세 복제본 모두가 각자 따로 받는다",
          "All three replicas each accept writes independently"
        ],
        [
          "클러스터에서 가장 한가한 브로커",
          "Whichever broker in the cluster is least busy"
        ]
      ],
      "explanation": [
        "각 파티션의 쓰기는 리더가 받고, 팔로워는 리더의 로그를 복제합니다. 세 복제본이 따로 쓰기를 받으면 로그가 서로 달라지므로 그렇게 동작하지 않습니다.",
        "Writes for a partition go to its leader, and followers replicate the leader's log. If all replicas accepted writes independently, their logs would diverge."
      ],
      "concept": "kafka-partition-leader",
      "reference": "https://kafka.apache.org/documentation/#design_replicatedlog",
      "includeExample": true
    },
    {
      "prompt": [
        "Kafka 클러스터를 이루는 '브로커'의 역할로 맞는 것은?",
        "Which describes the role of a broker in a Kafka cluster?"
      ],
      "choices": [
        [
          "파티션 데이터를 저장하고 생산자·소비자 요청을 처리하는 서버",
          "A server that stores partition data and serves producer and consumer requests"
        ],
        [
          "기록을 만들어 보내는 애플리케이션 라이브러리",
          "An application library that creates and sends records"
        ],
        [
          "같은 group.id를 공유하는 소비자들의 묶음",
          "The set of consumers that share a group.id"
        ],
        [
          "한 파티션 안의 기록 위치 번호",
          "A record's position number inside a partition"
        ]
      ],
      "explanation": [
        "브로커는 서버이고, 생산자·소비자는 그 서버에 접속하는 클라이언트입니다. 소비자 묶음은 소비자 그룹, 위치 번호는 오프셋입니다.",
        "A broker is the server; producers and consumers are clients that connect to it. The consumer set is a consumer group, and the position number is an offset."
      ],
      "concept": "kafka-broker-role",
      "reference": "https://kafka.apache.org/documentation/#intro_concepts_and_terms"
    },
    {
      "prompt": [
        "토픽에 cleanup.policy=compact를 설정했다. 이 토픽에서 Kafka가 보장하려는 것은?",
        "A topic has cleanup.policy=compact. What does Kafka aim to keep for this topic?"
      ],
      "choices": [
        [
          "각 키의 최소한 마지막 값",
          "At least the latest value for each key"
        ],
        [
          "설정 기간이 지난 모든 기록 삭제",
          "Deletion of every record after a time limit"
        ],
        [
          "키 순서대로 정렬된 기록",
          "Records re-sorted in key order"
        ],
        [
          "여러 파티션을 하나로 합친 로그",
          "One log made by merging all partitions"
        ]
      ],
      "explanation": [
        "로그 압축은 같은 키의 옛 값을 정리하되 키별 최신 값은 남깁니다. 시간 기준 삭제는 delete 정책의 동작이고, 압축은 기록을 정렬하거나 파티션을 합치지 않습니다.",
        "Compaction cleans up older values of a key while keeping the latest one. Time-based removal is the delete policy, and compaction neither re-sorts records nor merges partitions."
      ],
      "concept": "kafka-log-compaction-purpose",
      "reference": "https://kafka.apache.org/documentation/#design_compactionbasics"
    }
  ]
} satisfies AuthoredLesson;
