import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "오류 로그, 명령 출력, 설정 같은 구체적 증거로 Kafka 문제의 가장 근거 있는 원인을 진단한다.",
    "Diagnose the best-supported cause of a Kafka problem from concrete evidence such as error logs, command output and configuration."
  ],
  "example": "WARN [Producer clientId=pay] Got error produce response: NOT_ENOUGH_REPLICAS\n$ kafka-topics.sh --describe --topic payments\nPartition: 0  Leader: 1  Replicas: 1,2,3  Isr: 1\nmin.insync.replicas=2  acks=all",
  "questions": [
    {
      "prompt": [
        "위 예시: acks=all 생산자가 NOT_ENOUGH_REPLICAS를 받고, 파티션 0의 Isr은 1뿐이며 min.insync.replicas=2이다. 증거와 맞는 원인은?",
        "In the example, an acks=all producer gets NOT_ENOUGH_REPLICAS, partition 0 has Isr: 1, and min.insync.replicas=2. Which cause fits the evidence?"
      ],
      "choices": [
        [
          "ISR 크기가 min.insync.replicas보다 작아 쓰기를 거부했다",
          "The ISR is smaller than min.insync.replicas, so the write was refused"
        ],
        [
          "토픽이 존재하지 않는다",
          "The topic does not exist"
        ],
        [
          "소비자 지연이 너무 커서 생산을 막았다",
          "Consumer lag grew too large and blocked producing"
        ],
        [
          "기록 키가 null이라 거부됐다",
          "The record key was null"
        ]
      ],
      "explanation": [
        "Leader가 있으니 토픽은 존재하고, Isr 1개는 요구치 2보다 적어 acks=all 쓰기가 거부됩니다. 소비자 지연이나 키 유무는 생산 승인 조건이 아닙니다.",
        "A leader is listed, so the topic exists; 1 in-sync replica is below the required 2, so acks=all writes are refused. Consumer lag and key presence are not produce-acknowledgment conditions."
      ],
      "concept": "kafka-diagnose-not-enough-replicas",
      "reference": "https://kafka.apache.org/documentation/#topicconfigs_min.insync.replicas",
      "includeExample": true
    },
    {
      "prompt": [
        "`--describe --members` 결과: 그룹 멤버 4개 중 2개는 #PARTITIONS 1, 2개는 0이다. 토픽 파티션은 2개다. 가장 근거 있는 진단은?",
        "`--describe --members` shows 4 group members: two have #PARTITIONS 1 and two have 0. The topic has 2 partitions. What is the best-supported diagnosis?"
      ],
      "choices": [
        [
          "소비자가 파티션보다 많아 2개가 유휴 상태다",
          "There are more consumers than partitions, so 2 are idle"
        ],
        [
          "유휴 멤버 2개가 다른 그룹에서 파티션을 가져갔다",
          "The 2 idle members took partitions in another group"
        ],
        [
          "파티션 2개가 오프라인이라 배정되지 않았다",
          "2 partitions are offline and unassigned"
        ],
        [
          "유휴 멤버의 커밋이 실패해 배정이 취소됐다",
          "The idle members' commits failed, cancelling their assignment"
        ]
      ],
      "explanation": [
        "파티션 2개가 이미 두 멤버에 배정되어 있으니 나머지 둘은 맡을 파티션이 없습니다. 오프라인 파티션이나 커밋 실패를 보여 주는 증거는 없습니다.",
        "Both partitions are already assigned to two members, leaving none for the other two. Nothing in the evidence shows offline partitions or failed commits."
      ],
      "concept": "kafka-diagnose-idle-members",
      "reference": "https://kafka.apache.org/documentation/#basic_ops_consumer_group"
    },
    {
      "prompt": [
        "로그: 'consumer poll timeout has expired… time between poll() exceeded max.poll.interval.ms'에 이어 commitSync에서 CommitFailedException이 났다. 원인은?",
        "Log: 'consumer poll timeout has expired… time between poll() exceeded max.poll.interval.ms', then commitSync throws CommitFailedException. What is the cause?"
      ],
      "choices": [
        [
          "poll 사이 처리 시간이 max.poll.interval.ms를 넘어 그룹에서 빠졌다",
          "Processing between polls exceeded max.poll.interval.ms, so it left the group"
        ],
        [
          "브로커 디스크가 가득 찼다",
          "The broker disk is full"
        ],
        [
          "토픽이 압축 정책이라 커밋할 수 없다",
          "The topic is compacted, so offsets cannot be committed"
        ],
        [
          "값 직렬화기가 키 직렬화기와 다르다",
          "The value serializer differs from the key serializer"
        ]
      ],
      "explanation": [
        "poll 간격이 한도를 넘으면 소비자가 실패한 것으로 보고 리밸런스되며, 이후 커밋은 거부됩니다. 로그가 바로 그 한도를 가리키며, 디스크나 직렬화기에 대한 증거는 없습니다.",
        "Exceeding the poll interval marks the consumer failed and triggers a rebalance, after which its commit is rejected. The log names exactly that limit, and there is no evidence about disks or serializers."
      ],
      "concept": "kafka-diagnose-max-poll-interval",
      "reference": "https://kafka.apache.org/documentation/#consumerconfigs_max.poll.interval.ms"
    },
    {
      "prompt": [
        "지연: p0 LAG 90000, p1 20, p2 15. 같은 소비자 코드가 세 파티션을 처리한다. 생산자 지표에서 키 'tenant-1'이 전체 트래픽의 80%다. 가장 일관된 설명은?",
        "Lag: p0 90000, p1 20, p2 15. The same consumer code handles all three partitions. Producer metrics show key 'tenant-1' is 80% of traffic. Most consistent explanation?"
      ],
      "choices": [
        [
          "한 키에 쏠린 트래픽이 p0 한 파티션에 몰렸다",
          "Traffic skewed to one key is concentrated on partition p0"
        ],
        [
          "세 소비자가 모두 똑같이 느리다",
          "All three consumers are equally slow"
        ],
        [
          "보존 기간이 너무 짧다",
          "Retention is too short"
        ],
        [
          "복제 계수가 너무 낮다",
          "The replication factor is too low"
        ]
      ],
      "explanation": [
        "같은 키는 같은 파티션으로 가므로 80% 트래픽이 한 파티션에 쌓이고, 다른 파티션 지연은 거의 0입니다. 고르게 느린 것이라면 지연이 고르게 나타나야 하고, 보존이나 복제 설정은 파티션 간 지연 차이를 설명하지 못합니다.",
        "Equal keys share a partition, so 80% of traffic piles onto one partition while the others stay near zero. Uniform slowness would show uniform lag, and retention or replication does not explain the per-partition gap."
      ],
      "concept": "kafka-diagnose-hot-key-skew",
      "reference": "https://kafka.apache.org/documentation/#design_loadbalancing"
    },
    {
      "prompt": [
        "로그: 'Revoking partitions [orders-0]' 뒤 새 소유자가 오프셋 500~520을 다시 처리했다. 자동 커밋은 5초 간격이다. 이 중복에 대한 가장 근거 있는 설명은?",
        "Log: 'Revoking partitions [orders-0]', then the new owner reprocesses offsets 500-520. Auto-commit runs every 5 s. Best-supported explanation for the duplicates?"
      ],
      "choices": [
        [
          "처리했지만 아직 커밋되지 않은 오프셋을 새 소유자가 마지막 커밋부터 다시 읽었다",
          "Processed but uncommitted offsets were re-read from the last commit by the new owner"
        ],
        [
          "브로커가 같은 기록을 두 번 저장했다",
          "The broker stored those records twice"
        ],
        [
          "두 소비자가 같은 파티션을 동시에 배정받았다",
          "Two consumers were assigned the same partition at once"
        ],
        [
          "압축 정책이 오프셋을 되돌렸다",
          "Compaction rewound the offsets"
        ]
      ],
      "explanation": [
        "파티션이 넘어가면 새 소유자는 커밋된 위치에서 시작하므로, 커밋 주기 사이에 처리한 기록은 다시 처리됩니다. 그룹 안에서 한 파티션은 한 멤버에게만 배정되며, 브로커 중복 저장의 증거는 없습니다.",
        "A new owner starts from the committed position, so records processed between auto-commits are replayed. A partition is assigned to one member at a time, and nothing shows duplicate storage."
      ],
      "concept": "kafka-diagnose-rebalance-replay",
      "reference": "https://kafka.apache.org/documentation/#semantics"
    },
    {
      "prompt": [
        "새 그룹 reporting을 시작했는데 기록을 하나도 받지 못한다. 토픽에는 어제까지의 기록이 남아 있고, 그 뒤 새 생산은 없다. 설정은 auto.offset.reset=latest이다. 원인은?",
        "A new group 'reporting' starts but receives nothing. The topic still holds records up to yesterday, with no new production since. Config: auto.offset.reset=latest. Cause?"
      ],
      "choices": [
        [
          "커밋이 없어 로그 끝에서 시작했고, 그 뒤 새 기록이 없다",
          "With no commit it started at the log end, and nothing new has arrived"
        ],
        [
          "이전 그룹이 읽어서 기록이 삭제됐다",
          "Records were deleted because a previous group read them"
        ],
        [
          "소비자 그룹은 미리 생성해 두어야 한다",
          "Consumer groups must be pre-created before use"
        ],
        [
          "다른 그룹이 파티션을 잠갔다",
          "Another group has locked the partitions"
        ]
      ],
      "explanation": [
        "커밋 오프셋이 없는 새 그룹은 latest에 따라 끝에서 시작하므로 기존 기록을 건너뜁니다. 읽었다고 기록이 지워지지 않고, 그룹들은 파티션을 서로 잠그지 않습니다.",
        "A new group with no committed offset starts at the end under latest, skipping existing records. Reading does not delete records, and groups do not lock partitions from each other."
      ],
      "concept": "kafka-diagnose-latest-reset",
      "reference": "https://kafka.apache.org/documentation/#consumerconfigs_auto.offset.reset"
    },
    {
      "prompt": [
        "주문 #9의 'shipped'가 'created'보다 먼저 처리됐다. 두 이벤트는 다른 파티션에서 왔고, 생산자 코드는 `new ProducerRecord<>(\"orders\", null, event)`이다. 가장 근거 있는 원인은?",
        "Order #9's 'shipped' was handled before 'created'. They came from different partitions, and the producer uses `new ProducerRecord<>(\"orders\", null, event)`. Best-supported cause?"
      ],
      "choices": [
        [
          "키가 없어 같은 주문의 이벤트가 다른 파티션에 흩어졌다",
          "With no key, the same order's events spread across partitions"
        ],
        [
          "소비자가 오프셋을 거꾸로 읽었다",
          "The consumer read offsets in reverse"
        ],
        [
          "복제 지연으로 파티션 안의 순서가 바뀌었다",
          "Replication lag reordered records within a partition"
        ],
        [
          "토픽 보존 기간이 지나 순서가 섞였다",
          "Retention expiry shuffled the order"
        ]
      ],
      "explanation": [
        "키가 null이면 같은 주문이라도 같은 파티션으로 간다는 보장이 없고, 파티션 사이 순서는 보장되지 않습니다. 증거가 서로 다른 파티션을 보여 주므로, 한 파티션 안의 역전이 아닙니다.",
        "With a null key, events of one order are not guaranteed to share a partition, and there is no order across partitions. The evidence shows different partitions, not reordering within one."
      ],
      "concept": "kafka-diagnose-missing-key-order",
      "reference": "https://kafka.apache.org/documentation/#design_loadbalancing"
    },
    {
      "prompt": [
        "로그: 'Fetch position offset=1200 is out of range for partition orders-0, resetting offset'. 현재 로그 시작 오프셋은 5000이다. 그룹은 2주간 멈춰 있었고 retention은 7일이다. 진단은?",
        "Log: 'Fetch position offset=1200 is out of range for partition orders-0, resetting offset'. Log start offset is 5000; the group was stopped 2 weeks; retention is 7 days. Diagnosis?"
      ],
      "choices": [
        [
          "커밋 위치의 기록이 보존 정책으로 지워져 재설정 정책이 적용됐다",
          "Records at the committed position were removed by retention, so the reset policy applied"
        ],
        [
          "오프셋 1200이 다른 파티션으로 옮겨졌다",
          "Offset 1200 was moved to another partition"
        ],
        [
          "생산자가 오프셋을 1200부터 다시 매겼다",
          "The producer renumbered offsets starting at 1200"
        ],
        [
          "그룹 ID가 바뀌어 다른 오프셋을 읽었다",
          "The group ID changed, so it read another group's offset"
        ]
      ],
      "explanation": [
        "멈춘 기간이 보존 기간보다 길어 1200~4999가 지워졌고, 커밋 위치가 범위를 벗어나 auto.offset.reset이 적용됐습니다. 오프셋은 파티션 사이로 옮겨지거나 다시 매겨지지 않습니다.",
        "The pause outlasted retention, so 1200-4999 were removed; the committed position fell out of range and auto.offset.reset applied. Offsets are never moved between partitions or renumbered."
      ],
      "concept": "kafka-diagnose-offset-out-of-range",
      "reference": "https://kafka.apache.org/documentation/#consumerconfigs_auto.offset.reset"
    },
    {
      "prompt": [
        "토픽 생성 실패: 'InvalidReplicationFactorException: Replication factor: 3 larger than available brokers: 2'. 가장 직접적인 원인은?",
        "Topic creation fails: 'InvalidReplicationFactorException: Replication factor: 3 larger than available brokers: 2'. What is the most direct cause?"
      ],
      "choices": [
        [
          "사용 가능한 브로커가 2대뿐이라 복제본 3개를 둘 수 없다",
          "Only 2 brokers are available, so 3 replicas cannot be placed"
        ],
        [
          "파티션 수가 복제 계수보다 작다",
          "The partition count is lower than the replication factor"
        ],
        [
          "min.insync.replicas가 너무 낮다",
          "min.insync.replicas is too low"
        ],
        [
          "토픽 이름이 이미 사용 중이다",
          "The topic name is already taken"
        ]
      ],
      "explanation": [
        "한 파티션의 복제본은 서로 다른 브로커에 있어야 하므로 복제 계수는 사용 가능한 브로커 수를 넘을 수 없습니다. 파티션 수는 복제 계수와 무관하며, 이름 충돌은 다른 오류로 나타납니다.",
        "A partition's replicas must sit on distinct brokers, so the replication factor cannot exceed the available brokers. Partition count is unrelated, and a name clash produces a different error."
      ],
      "concept": "kafka-diagnose-replication-factor",
      "reference": "https://kafka.apache.org/documentation/#replication"
    },
    {
      "prompt": [
        "압축 토픽(cleanup.policy=compact)을 처음부터 읽으니 계좌마다 최신 잔액만 보이고, 오프셋에 간격이 있다. 생산자·소비자에서 오류는 없다. 판단은?",
        "Reading a compacted topic (cleanup.policy=compact) from the start shows only the latest balance per account, with gaps in offsets. No producer or consumer errors. Assessment?"
      ],
      "choices": [
        [
          "압축이 같은 키의 옛 값을 정리한 정상 동작이다",
          "Expected: compaction removed older values of the same keys"
        ],
        [
          "소비자가 오프셋을 건너뛰는 버그가 있다",
          "The consumer has a bug that skips offsets"
        ],
        [
          "생산자가 acks=0이라 기록이 유실됐다",
          "Records were lost because the producer used acks=0"
        ],
        [
          "파티션 재배정으로 기록이 다른 토픽에 갔다",
          "Reassignment moved records to another topic"
        ]
      ],
      "explanation": [
        "압축된 로그는 키별 최신 값을 남기고 옛 기록을 지우므로 오프셋 간격이 생기는 것이 정상입니다. 오류가 없고 키별 최신 값이 그대로 있으니 유실이나 소비자 버그의 증거가 아닙니다.",
        "A compacted log keeps the latest value per key and drops older records, so offset gaps are expected. With no errors and every key's latest value present, this is not evidence of loss or a consumer bug."
      ],
      "concept": "kafka-diagnose-compaction-gaps",
      "reference": "https://kafka.apache.org/documentation/#design_compactionbasics"
    }
  ]
} satisfies AuthoredLesson;
