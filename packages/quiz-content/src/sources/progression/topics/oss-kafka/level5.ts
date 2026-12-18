import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "내구성·가용성·순서·확장·재처리·보존 요구를 함께 따져 실행 가능한 Kafka 설계를 고르고 검증 방법까지 정한다.",
    "Weigh durability, availability, ordering, scaling, reprocessing and retention together to choose an actionable Kafka plan and how to verify it."
  ],
  "example": "topic payments: partitions=12, replication.factor=3\n  min.insync.replicas=2, retention.ms=432000000\nproducer: acks=all, enable.idempotence=true\nconsumer: enable.auto.commit=false, max.poll.records=100",
  "questions": [
    {
      "prompt": [
        "결제 토픽 요구: 브로커 1대가 멈춰도 쓰기는 계속되고, 확인받은 기록은 유실되지 않아야 한다. 브로커는 3대다. 가장 알맞은 계획과 검증은?",
        "Payments: writes must continue if 1 broker stops, and acknowledged records must not be lost. There are 3 brokers. Best plan and verification?"
      ],
      "choices": [
        [
          "RF=3, min.insync.replicas=2, acks=all; 부하 중 1대를 멈춰 쓰기 성공·빈틈 없음을 확인",
          "RF=3, min.insync.replicas=2, acks=all; stop 1 broker under load and confirm writes succeed with no gaps"
        ],
        [
          "RF=2, min.insync.replicas=2, acks=all; 브로커 1대 정지 시험",
          "RF=2, min.insync.replicas=2, acks=all; test by stopping 1 broker"
        ],
        [
          "RF=3, acks=1; 처리량 시험만 수행",
          "RF=3, acks=1; run only a throughput test"
        ],
        [
          "RF=3, min.insync.replicas=3, acks=all; 정상 상태에서만 시험",
          "RF=3, min.insync.replicas=3, acks=all; test only while healthy"
        ]
      ],
      "explanation": [
        "RF 3, 최소 ISR 2면 1대가 멈춰도 2개가 남아 acks=all 쓰기가 가능합니다. RF2·최소2나 최소 ISR 3은 1대만 멈춰도 쓰기가 막히고, acks=1은 리더 장애 시 확인된 기록을 잃을 수 있습니다. 장애 주입으로 검증해야 이 조건을 확인할 수 있습니다.",
        "RF 3 with min ISR 2 leaves 2 replicas after one stops, so acks=all still succeeds. RF2/min2 or min ISR 3 blocks writes after one failure, and acks=1 can lose acknowledged records on leader failure. Only failure injection verifies the requirement."
      ],
      "concept": "kafka-plan-durability-availability",
      "reference": "https://kafka.apache.org/documentation/#topicconfigs_min.insync.replicas"
    },
    {
      "prompt": [
        "계좌별 처리 순서가 필요하고, 1년 안에 소비자를 12개까지 늘릴 계획이다. 지금 트래픽은 소비자 4개면 충분하다. 파티션 계획은?",
        "Per-account order is required, and consumers may scale to 12 within a year; 4 suffice today. Which partition plan fits?"
      ],
      "choices": [
        [
          "accountId 키로 처음부터 12개 이상 만들고, 키별 파티션 고정을 테스트로 확인",
          "Key by accountId with 12+ partitions from the start, and test that each key stays on one partition"
        ],
        [
          "4개로 시작해 필요할 때 늘린다",
          "Start with 4 and add partitions when needed"
        ],
        [
          "순서를 위해 1개로 만들고 소비자 12개를 붙인다",
          "Use 1 partition for order and attach 12 consumers"
        ],
        [
          "무작위 UUID 키로 고르게 분산한다",
          "Use random UUID keys for even spread"
        ]
      ],
      "explanation": [
        "나중에 파티션을 늘리면 키 매핑이 바뀌어 계좌별 순서가 깨질 수 있으므로 예상 최대 병렬성만큼 미리 확보합니다. 파티션 1개로는 병렬 소비자가 1개뿐이고, 무작위 키는 계좌별 순서를 잃습니다.",
        "Adding partitions later remaps keys and can break per-account order, so provision for peak parallelism upfront. One partition allows only one active consumer, and random keys lose per-account order."
      ],
      "concept": "kafka-plan-partition-count",
      "reference": "https://kafka.apache.org/documentation/#basic_ops_modify_topic"
    },
    {
      "prompt": [
        "Kafka 토픽을 읽어 변환한 결과를 다른 Kafka 토픽에 쓴다. 장애 후 재시도에도 하위 소비자가 중복·중단 결과를 보지 않아야 한다. 계획은?",
        "A job reads a Kafka topic, transforms, and writes to another Kafka topic. After failures, downstream readers must not see duplicate or aborted results. Plan?"
      ],
      "choices": [
        [
          "트랜잭션 프로듀서로 출력과 입력 오프셋을 함께 커밋하고 하위는 read_committed; 처리 중 강제 종료로 검증",
          "Commit output and input offsets in one transaction, downstream read_committed; verify by killing mid-transaction"
        ],
        [
          "멱등 프로듀서만 켜고 자동 커밋을 쓴다",
          "Enable only the idempotent producer and use auto-commit"
        ],
        [
          "처리 전에 오프셋을 커밋한다",
          "Commit offsets before processing"
        ],
        [
          "acks=0으로 쓰고 하위에서 정렬한다",
          "Write with acks=0 and sort downstream"
        ]
      ],
      "explanation": [
        "입력 오프셋을 출력과 같은 트랜잭션에 넣어야 소비-생산이 함께 원자적으로 반영되고, read_committed 소비자만 그 결과를 봅니다. 멱등성만으로는 재처리 중복을 막지 못하고, 처리 전 커밋은 유실을 일으킵니다.",
        "Putting input offsets in the same transaction as the output makes consume-and-produce atomic, and read_committed readers see only committed results. Idempotence alone does not stop reprocessing duplicates, and committing first can lose data."
      ],
      "concept": "kafka-plan-transactional-pipeline",
      "reference": "https://kafka.apache.org/documentation/#semantics"
    },
    {
      "prompt": [
        "Kafka 기록을 읽어 외부 데이터베이스에 반영한다. DB에 중복 반영이 없어야 하고, 기록 유실도 안 된다. 가장 실행 가능한 계획은?",
        "Records are read from Kafka and applied to an external database. No duplicate DB effects, and no lost records. Most actionable plan?"
      ],
      "choices": [
        [
          "DB 반영 후 커밋하고, 업무 ID로 멱등 upsert; 커밋 전 강제 종료로 재처리 무해성 확인",
          "Commit after the DB write, make writes idempotent upserts by business ID; kill before commit to verify replays are harmless"
        ],
        [
          "Kafka 트랜잭션이 외부 DB 쓰기까지 원자적으로 묶는다고 보고 그대로 쓴다",
          "Rely on Kafka transactions to include the external DB write atomically"
        ],
        [
          "DB 쓰기 전에 오프셋을 커밋한다",
          "Commit offsets before the DB write"
        ],
        [
          "소비자에 read_committed만 설정한다",
          "Only set read_committed on the consumer"
        ]
      ],
      "explanation": [
        "Kafka 트랜잭션은 외부 DB를 포함하지 않으므로, 최소 한 번 처리에 멱등 쓰기를 더해야 합니다. 먼저 커밋하면 장애 시 유실되고, read_committed는 입력을 거를 뿐 DB 중복을 막지 않습니다.",
        "Kafka transactions do not cover an external DB, so combine at-least-once with idempotent writes. Committing first loses records on failure, and read_committed only filters input; it does not prevent DB duplicates."
      ],
      "concept": "kafka-plan-external-sink-idempotent",
      "reference": "https://kafka.apache.org/documentation/#semantics"
    },
    {
      "prompt": [
        "새 기능이 최근 3일 이벤트를 다시 계산해야 한다. retention은 7일이고, 운영 그룹 billing의 진행은 바꾸면 안 된다. 계획은?",
        "A new feature must recompute the last 3 days of events. Retention is 7 days, and production group billing must not be disturbed. Plan?"
      ],
      "choices": [
        [
          "새 그룹의 오프셋을 3일 전 시각으로 재설정해 읽고, 그 그룹의 지연이 0이 되는지 확인",
          "Reset a new group's offsets to 3 days ago by timestamp, read, and watch that group's lag reach 0"
        ],
        [
          "billing 그룹을 earliest로 재설정한다",
          "Reset billing to earliest"
        ],
        [
          "토픽을 지우고 다시 만들어 처음부터 쓴다",
          "Delete and recreate the topic to rewrite from the start"
        ],
        [
          "파티션을 늘려 옛 기록을 새 파티션에 복사한다",
          "Add partitions so old records are copied into them"
        ]
      ],
      "explanation": [
        "그룹마다 오프셋이 따로 있으므로 별도 그룹을 시각 기준으로 되감으면 운영 그룹에 영향 없이 재처리할 수 있습니다. billing 재설정은 운영을 흔들고, 토픽 재생성은 데이터를 잃으며, 파티션 추가는 옛 기록을 복사하지 않습니다.",
        "Offsets are per group, so rewinding a separate group by timestamp replays without touching production. Resetting billing disturbs it, recreating the topic loses data, and adding partitions copies nothing."
      ],
      "concept": "kafka-plan-replay-new-group",
      "reference": "https://kafka.apache.org/documentation/#basic_ops_consumer_group"
    },
    {
      "prompt": [
        "고객 프로필의 '현재 값'을 빠르게 복원하고, 동시에 모든 변경 이력을 1년간 감사해야 한다. 토픽 설계는?",
        "You must quickly rebuild each customer's current profile and also audit every change for 1 year. Topic design?"
      ],
      "choices": [
        [
          "현재 값용 압축 토픽과 1년 보존 이력 토픽을 따로 두고, 각 토픽의 정책과 디스크 용량을 확인",
          "A compacted topic for current state plus a separate 1-year retention history topic; verify each policy and disk capacity"
        ],
        [
          "압축 토픽 하나로 현재 값과 1년 이력을 모두 맡긴다",
          "Use one compacted topic for both current state and 1-year history"
        ],
        [
          "retention.ms를 1일로 하고 소비자 오프셋을 이력으로 쓴다",
          "Set retention.ms to 1 day and use consumer offsets as history"
        ],
        [
          "이력 토픽만 두고 현재 값은 매번 1년치를 끝까지 읽는다",
          "Keep only the history topic and replay a full year for each rebuild"
        ]
      ],
      "explanation": [
        "압축은 옛 값을 지우므로 감사 이력이 될 수 없고, 시간 보존 토픽만 쓰면 현재 값 복원이 매번 느려집니다. 두 요구는 서로 다른 정리 정책이 필요합니다. 커밋 오프셋은 위치일 뿐 이력이 아닙니다.",
        "Compaction drops old values, so it cannot serve as audit history, while a time-retained topic alone makes every rebuild a slow full replay. The two needs require different cleanup policies. Committed offsets are positions, not history."
      ],
      "concept": "kafka-plan-compact-vs-history",
      "reference": "https://kafka.apache.org/documentation/#topicconfigs_cleanup.policy"
    },
    {
      "prompt": [
        "한 배치(max.poll.records=500) 처리가 최대 8분 걸리는데 max.poll.interval.ms는 5분이라 리밸런스가 반복된다. 처리 로직은 그대로다. 계획과 검증은?",
        "A batch (max.poll.records=500) takes up to 8 min, but max.poll.interval.ms is 5 min, so rebalances repeat. Processing logic is fixed. Plan and verification?"
      ],
      "choices": [
        [
          "max.poll.records를 줄이고 필요하면 poll 간격 한도를 늘린 뒤, 리밸런스 횟수와 지연을 관찰",
          "Lower max.poll.records and raise the poll-interval limit if needed, then monitor rebalance count and lag"
        ],
        [
          "session.timeout.ms만 늘린다",
          "Only increase session.timeout.ms"
        ],
        [
          "파티션보다 많은 소비자를 추가한다",
          "Add more consumers than partitions"
        ],
        [
          "오프셋 커밋을 끈다",
          "Disable offset commits"
        ]
      ],
      "explanation": [
        "poll 간격 한도는 한 번 받은 기록을 처리하는 시간과 비교되므로, 배치를 줄이거나 한도를 늘려야 합니다. 세션 타임아웃은 하트비트 기준이라 이 문제를 고치지 못하고, 파티션보다 많은 소비자는 유휴 상태가 됩니다.",
        "The poll-interval limit is compared with the time spent on each batch, so shrink batches or raise the limit. Session timeout tracks heartbeats and does not fix this, and consumers beyond the partition count sit idle."
      ],
      "concept": "kafka-plan-poll-tuning",
      "reference": "https://kafka.apache.org/documentation/#consumerconfigs_max.poll.interval.ms"
    },
    {
      "prompt": [
        "키 tenantId 때문에 한 테넌트가 한 파티션을 과부하시킨다. 순서는 주문 단위로만 필요하다. 계획과 검증은?",
        "Keying by tenantId lets one tenant overload one partition. Ordering is only needed per order. Plan and verification?"
      ],
      "choices": [
        [
          "키를 tenantId:orderId로 바꾸고, 파티션별 부하와 주문별 순서를 함께 확인",
          "Key by tenantId:orderId, then check per-partition load and per-order ordering together"
        ],
        [
          "키는 그대로 두고 파티션만 늘린다",
          "Keep the key and only add partitions"
        ],
        [
          "무작위 키로 바꿔 완전히 분산한다",
          "Switch to random keys for perfect spread"
        ],
        [
          "파티션 수보다 소비자를 많이 붙인다",
          "Attach more consumers than partitions"
        ]
      ],
      "explanation": [
        "순서 요구가 주문 단위라면 키를 주문까지 세분화해 한 테넌트의 트래픽을 여러 파티션에 나눌 수 있습니다. 같은 키는 파티션을 늘려도 한 파티션에 남고, 무작위 키는 주문별 순서를 깨며, 추가 소비자는 한 파티션을 나눠 읽지 못합니다.",
        "Since order is only needed per order, a finer key spreads one tenant across partitions. The same key stays on one partition however many you add, random keys break per-order order, and extra consumers cannot share one partition."
      ],
      "concept": "kafka-plan-hot-key-rekey",
      "reference": "https://kafka.apache.org/documentation/#design_loadbalancing"
    },
    {
      "prompt": [
        "주말 장애로 소비자가 최대 3일 멈출 수 있는데 retention.ms는 1일이다. 기록이 유실되지 않아야 한다. 계획과 검증은?",
        "Weekend outages can stop consumers for up to 3 days, but retention.ms is 1 day. Records must not be lost. Plan and verification?"
      ],
      "choices": [
        [
          "retention.ms를 최대 중단 시간보다 여유 있게(예: 5일) 늘리고 디스크를 확인한 뒤, 지연이 보존 한계에 가까워지면 경보",
          "Raise retention.ms above the worst outage with margin (e.g. 5 days), check disk, and alert as lag nears the retention limit"
        ],
        [
          "auto.offset.reset=latest로 바꿔 범위 오류를 피한다",
          "Set auto.offset.reset=latest to avoid range errors"
        ],
        [
          "cleanup.policy를 compact로 바꾼다",
          "Switch cleanup.policy to compact"
        ],
        [
          "오프셋 커밋 주기를 줄인다",
          "Commit offsets more often"
        ]
      ],
      "explanation": [
        "보존 기간이 소비자 최대 중단보다 길어야 재개 시 기록이 남아 있습니다. latest로 바꾸면 오류만 숨기고 기록을 건너뛰며, 압축은 같은 키의 옛 값을 지우고, 커밋 주기는 보존과 무관합니다.",
        "Retention must outlast the longest consumer outage so records remain on resume. latest only hides the error by skipping records, compaction drops older values per key, and commit frequency does not affect retention."
      ],
      "concept": "kafka-plan-retention-sizing",
      "reference": "https://kafka.apache.org/documentation/#topicconfigs_retention.ms"
    },
    {
      "prompt": [
        "billing과 analytics가 모두 전체 이벤트를 받아야 한다. analytics는 최대 2일 늦어질 수 있지만 billing을 늦추면 안 된다. retention은 7일이다. 계획은?",
        "billing and analytics both need every event. analytics may fall 2 days behind but must not delay billing. Retention is 7 days. Plan?"
      ],
      "choices": [
        [
          "두 개의 소비자 그룹으로 나누고 그룹별 지연을 따로 경보",
          "Use two separate consumer groups and alert on each group's lag"
        ],
        [
          "두 서비스를 한 그룹에 넣는다",
          "Put both services in one group"
        ],
        [
          "billing이 analytics의 커밋을 기다리게 한다",
          "Make billing wait for analytics' commits"
        ],
        [
          "생산자가 같은 이벤트를 서비스별 토픽에 두 번 쓴다",
          "Have the producer write each event twice, once per service topic"
        ]
      ],
      "explanation": [
        "그룹마다 오프셋이 독립이라 analytics가 늦어도 billing은 영향을 받지 않고, 7일 보존이 2일 지연을 감당합니다. 한 그룹에 넣으면 기록이 나뉘고, 이중 쓰기는 불필요하며 두 토픽이 어긋날 위험이 생깁니다.",
        "Offsets are independent per group, so a lagging analytics does not slow billing, and 7-day retention covers a 2-day lag. One group would split the records, and dual writes are unnecessary and risk the topics diverging."
      ],
      "concept": "kafka-plan-independent-groups",
      "reference": "https://kafka.apache.org/documentation/#intro_concepts_and_terms"
    }
  ]
} satisfies AuthoredLesson;
