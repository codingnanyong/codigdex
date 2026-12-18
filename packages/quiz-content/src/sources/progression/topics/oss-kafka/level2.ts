import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 설정·숫자·오프셋 예시로 Kafka의 실제 결과(배정, 재개 위치, 지연, 보존, 압축)를 예측한다.",
    "Predict actual Kafka outcomes (assignment, resume position, lag, retention, compaction) from small configurations, numbers and offsets."
  ],
  "example": "$ kafka-consumer-groups.sh --describe --group billing\nTOPIC   PARTITION  CURRENT-OFFSET  LOG-END-OFFSET  LAG\norders  0          450             500             50\norders  1          980             980             0",
  "questions": [
    {
      "prompt": [
        "토픽에 파티션이 6개이고, 같은 그룹의 소비자 3개가 구독한다. 고르게 나누는 할당 전략을 쓸 때 각 소비자가 맡는 파티션 수는?",
        "A topic has 6 partitions and 3 consumers in one group subscribe. With an assignor that balances evenly, how many partitions does each consumer get?"
      ],
      "choices": [
        [
          "2개씩",
          "2 each"
        ],
        [
          "6개씩",
          "6 each"
        ],
        [
          "1개씩, 나머지 3개는 미배정",
          "1 each, with 3 left unassigned"
        ],
        [
          "한 소비자가 6개 모두",
          "All 6 on one consumer"
        ]
      ],
      "explanation": [
        "그룹 안에서 모든 파티션이 멤버들에게 나뉘므로 6÷3=2입니다. 6개씩은 서로 다른 그룹일 때의 결과이고, 파티션을 남겨 두는 배정은 하지 않습니다.",
        "All partitions are divided among the group's members, so 6÷3 = 2. Getting 6 each is what separate groups would see, and the group does not leave partitions unassigned."
      ],
      "concept": "kafka-assignment-even-split",
      "reference": "https://kafka.apache.org/documentation/#intro_concepts_and_terms"
    },
    {
      "prompt": [
        "파티션이 3개인 토픽을 같은 그룹 소비자 5개가 구독한다. 예상 결과는?",
        "A topic has 3 partitions, and 5 consumers in one group subscribe. What is the expected result?"
      ],
      "choices": [
        [
          "3개 소비자가 1개씩 맡고 2개는 유휴 상태",
          "3 consumers get one partition each, and 2 stay idle"
        ],
        [
          "5개 소비자가 파티션을 나눠 동시에 읽는다",
          "All 5 share the partitions and read concurrently"
        ],
        [
          "Kafka가 파티션을 5개로 자동 늘린다",
          "Kafka automatically grows the topic to 5 partitions"
        ],
        [
          "그룹 가입이 거부되어 오류가 난다",
          "The extra members are refused and raise an error"
        ]
      ],
      "explanation": [
        "그룹 안에서 한 파티션은 한 멤버만 맡으므로 파티션 수보다 많은 소비자는 대기합니다. Kafka는 파티션을 자동으로 늘리지 않고, 추가 멤버를 오류로 거부하지도 않습니다.",
        "Only one group member reads a partition, so consumers beyond the partition count wait idle. Kafka does not add partitions automatically or reject the extra members with an error."
      ],
      "concept": "kafka-idle-consumers",
      "reference": "https://kafka.apache.org/documentation/#intro_concepts_and_terms"
    },
    {
      "prompt": [
        "그룹 billing이 파티션 0에 커밋한 오프셋이 120이다. 소비자가 재시작하면 파티션 0에서 처음 받는 기록의 오프셋은?",
        "Group billing's committed offset for partition 0 is 120. When the consumer restarts, which offset does it read first on partition 0?"
      ],
      "choices": [
        [
          "120",
          "120"
        ],
        [
          "121",
          "121"
        ],
        [
          "0",
          "0"
        ],
        [
          "현재 로그 끝 오프셋",
          "The current log-end offset"
        ]
      ],
      "explanation": [
        "커밋된 오프셋은 '다음에 읽을 위치'를 뜻하므로 120부터 이어 읽습니다. 마지막으로 처리한 기록 번호로 착각해 121을 고르기 쉽습니다.",
        "A committed offset means the next record to read, so reading resumes at 120. Treating it as the last processed record leads to the wrong answer 121."
      ],
      "concept": "kafka-committed-offset-semantics",
      "reference": "https://kafka.apache.org/documentation/#design_consumerposition"
    },
    {
      "prompt": [
        "새 그룹이라 커밋한 오프셋이 없고 auto.offset.reset=earliest이다. 파티션에 남아 있는 오프셋은 300~899이다. 첫 기록의 오프셋은?",
        "A new group has no committed offset and auto.offset.reset=earliest. The partition still holds offsets 300-899. Which offset is read first?"
      ],
      "choices": [
        [
          "300",
          "300"
        ],
        [
          "0",
          "0"
        ],
        [
          "900",
          "900"
        ],
        [
          "오프셋이 없어 오류가 난다",
          "None; it raises a missing-offset error"
        ]
      ],
      "explanation": [
        "earliest는 현재 남아 있는 가장 이른 오프셋으로 시작하며, 0~299는 이미 보존 정책으로 지워졌습니다. 900부터는 latest의 결과이고, 오류는 none으로 설정했을 때의 동작입니다.",
        "earliest starts at the earliest offset still retained; 0-299 were already removed by retention. Starting at 900 is latest, and raising an error is what none does."
      ],
      "concept": "kafka-auto-offset-reset-earliest",
      "reference": "https://kafka.apache.org/documentation/#consumerconfigs_auto.offset.reset"
    },
    {
      "prompt": [
        "토픽에 retention.ms=172800000(2일)이 설정돼 있다. 3일 전에 쓴 기록을 아무 그룹도 읽지 않았다. 예상할 것은?",
        "A topic has retention.ms=172800000 (2 days). A record written 3 days ago was never read by any group. What should you expect?"
      ],
      "choices": [
        [
          "삭제 대상이 되어 아직 읽힐 수 있다고 보장할 수 없다",
          "It is eligible for deletion, so it is not guaranteed to be readable"
        ],
        [
          "읽힐 때까지 보존 기간이 자동 연장된다",
          "Retention is extended until someone reads it"
        ],
        [
          "2일이 지난 순간 오류 토픽으로 옮겨진다",
          "It moves to an error topic once 2 days pass"
        ],
        [
          "보존 시간은 키가 있는 기록에만 적용된다",
          "Retention time only applies to keyed records"
        ]
      ],
      "explanation": [
        "보존은 소비 여부를 따지지 않습니다. 삭제는 세그먼트 단위로 일어나 잠시 남아 있을 수도 있지만, 이에 기대면 안 됩니다. 기간 연장이나 다른 토픽으로 옮기는 동작은 없습니다.",
        "Retention ignores consumption. Deletion happens per segment, so it may linger briefly, but you cannot rely on that. Nothing extends retention or moves the record elsewhere."
      ],
      "concept": "kafka-retention-time",
      "reference": "https://kafka.apache.org/documentation/#topicconfigs_retention.ms"
    },
    {
      "prompt": [
        "압축 토픽에 A=1, B=5, A=2, B=null, A=3 순서로 쓰였다. 압축이 끝나고 tombstone 보존 기간도 지났다고 하자. 남는 것은?",
        "A compacted topic receives A=1, B=5, A=2, B=null, A=3 in order. Assume compaction has finished and tombstone retention has passed. What remains?"
      ],
      "choices": [
        [
          "A=3만",
          "Only A=3"
        ],
        [
          "A=3과 B=5",
          "A=3 and B=5"
        ],
        [
          "A=1, A=2, A=3",
          "A=1, A=2 and A=3"
        ],
        [
          "B=null만",
          "Only B=null"
        ]
      ],
      "explanation": [
        "키별 최신 값만 남으므로 A는 3입니다. B의 최신 값은 null(tombstone)이라 B=5가 지워지고, tombstone 보존 기간이 지나면 tombstone도 사라집니다.",
        "Only the latest value per key remains, so A is 3. B's latest value is null, a tombstone, which removes B=5; after tombstone retention passes, the tombstone goes too."
      ],
      "concept": "kafka-compaction-tombstone-result",
      "reference": "https://kafka.apache.org/documentation/#design_compactionbasics"
    },
    {
      "prompt": [
        "복제 계수 3, min.insync.replicas=2, 생산자 acks=all이다. ISR이 {1,2,3}일 때 브로커 3이 멈춰 ISR이 {1,2}가 되었다. 새 쓰기 결과는?",
        "Replication factor 3, min.insync.replicas=2, producer acks=all. ISR was {1,2,3}; broker 3 stops and ISR becomes {1,2}. What happens to new writes?"
      ],
      "choices": [
        [
          "ISR 2개가 기준을 만족해 쓰기가 계속 성공한다",
          "They keep succeeding because 2 in-sync replicas meet the minimum"
        ],
        [
          "복제본 3개가 모두 없으므로 쓰기가 거부된다",
          "They are rejected because not all 3 replicas are present"
        ],
        [
          "acks=all이 자동으로 acks=1로 바뀐다",
          "acks=all is automatically downgraded to acks=1"
        ],
        [
          "브로커 3이 돌아올 때까지 생산자가 기록을 버린다",
          "The producer discards records until broker 3 returns"
        ]
      ],
      "explanation": [
        "acks=all은 현재 ISR 전원의 확인을 기다리며, ISR 수가 min.insync.replicas(2) 이상이면 성공합니다. 원래 복제본 3개를 모두 요구하는 것이 아닙니다.",
        "acks=all waits for the current ISR, and succeeds while the ISR size is at least min.insync.replicas (2). It does not require all 3 original replicas."
      ],
      "concept": "kafka-acks-all-min-isr",
      "reference": "https://kafka.apache.org/documentation/#topicconfigs_min.insync.replicas"
    },
    {
      "prompt": [
        "위 예시에서 orders 파티션 0은 CURRENT-OFFSET 450, LOG-END-OFFSET 500이다. 이 그룹이 아직 처리하지 않은 기록 수는?",
        "In the example, orders partition 0 shows CURRENT-OFFSET 450 and LOG-END-OFFSET 500. How many records has this group not yet consumed?"
      ],
      "choices": [
        [
          "50",
          "50"
        ],
        [
          "450",
          "450"
        ],
        [
          "500",
          "500"
        ],
        [
          "950",
          "950"
        ]
      ],
      "explanation": [
        "LAG = 로그 끝 오프셋 − 커밋된 오프셋 = 500 − 450 = 50입니다. 450은 이미 지나간 위치, 500은 다음에 쓰일 위치입니다.",
        "Lag = log-end offset − committed offset = 500 − 450 = 50. 450 is the position already reached, and 500 is where the next record will be written."
      ],
      "concept": "kafka-consumer-lag-reading",
      "reference": "https://kafka.apache.org/documentation/#basic_ops_consumer_group",
      "includeExample": true
    },
    {
      "prompt": [
        "소비자는 처리를 마친 뒤 커밋한다. 오프셋 10~14를 처리했지만 커밋 전에 죽었고, 마지막 커밋은 10이다. 재시작 뒤 결과는?",
        "A consumer commits after processing. It processed offsets 10-14 but crashed before committing; the last commit is 10. What happens after restart?"
      ],
      "choices": [
        [
          "10~14를 다시 처리한다",
          "It processes 10-14 again"
        ],
        [
          "15부터 이어 처리한다",
          "It resumes from 15"
        ],
        [
          "10~14는 유실되고 건너뛴다",
          "10-14 are lost and skipped"
        ],
        [
          "로그 끝으로 건너뛴다",
          "It jumps to the end of the log"
        ]
      ],
      "explanation": [
        "커밋 위치 10부터 다시 읽으므로 10~14가 재처리됩니다(최소 한 번 처리). 처리 후 커밋하는 순서에서는 유실이 아니라 중복이 생깁니다.",
        "It reads again from the committed position 10, so 10-14 are reprocessed (at-least-once). With commit-after-processing, the risk is duplicates, not loss."
      ],
      "concept": "kafka-at-least-once-replay",
      "reference": "https://kafka.apache.org/documentation/#semantics"
    },
    {
      "prompt": [
        "브로커 3대에 파티션 4개, 복제 계수 3인 토픽을 만든다. 클러스터에 생기는 파티션 복제본은 모두 몇 개인가?",
        "With 3 brokers, you create a topic with 4 partitions and replication factor 3. How many partition replicas exist in total?"
      ],
      "choices": [
        [
          "12",
          "12"
        ],
        [
          "4",
          "4"
        ],
        [
          "3",
          "3"
        ],
        [
          "7",
          "7"
        ]
      ],
      "explanation": [
        "파티션마다 복제본 3개이므로 4 × 3 = 12입니다. 각 파티션은 리더 1개와 팔로워 2개를 가지며, 복제 계수는 파티션 수와 더하는 값이 아닙니다.",
        "Each partition has 3 replicas, so 4 × 3 = 12: one leader and two followers per partition. Replication factor multiplies, not adds to, the partition count."
      ],
      "concept": "kafka-replica-count",
      "reference": "https://kafka.apache.org/documentation/#design_replicatedlog"
    }
  ]
} satisfies AuthoredLesson;
