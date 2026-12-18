import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "파티션 변경, 복제 실패, 멱등성·트랜잭션 범위, 리밸런스 경쟁, 압축의 경계 사례에서 무엇이 보장되고 무엇이 보장되지 않는지 검증한다.",
    "Verify what is and is not guaranteed at edge cases: partition changes, replication failure, idempotence and transaction scope, rebalance races and compaction boundaries."
  ],
  "example": "# producer\nacks=1\nenable.idempotence=true\n# consumer\nisolation.level=read_uncommitted\nenable.auto.commit=false\n# topic\ncleanup.policy=compact\ndelete.retention.ms=86400000",
  "questions": [
    {
      "prompt": [
        "키 기반 토픽(기본 파티셔너)의 파티션을 3개에서 6개로 늘렸다. 기존 키 user-7의 기록 순서에 대해 맞는 것은?",
        "A keyed topic (default partitioner) grows from 3 to 6 partitions. What is true about record order for an existing key user-7?"
      ],
      "choices": [
        [
          "새 기록이 다른 파티션으로 갈 수 있어 변경 전후 순서가 보장되지 않는다",
          "New records may map to another partition, so order across the change is not guaranteed"
        ],
        [
          "Kafka가 기존 기록을 새 파티션으로 옮겨 매핑을 유지한다",
          "Kafka moves existing records to keep the mapping"
        ],
        [
          "소비자가 실행 중이면 파티션 증가가 거부된다",
          "The increase is refused while consumers are running"
        ],
        [
          "해시가 키만 보므로 아무 영향이 없다",
          "There is no effect because the hash only uses the key"
        ]
      ],
      "explanation": [
        "파티션 선택은 키 해시를 파티션 수로 나눈 나머지라서, 파티션 수가 바뀌면 같은 키가 다른 파티션으로 갈 수 있습니다. Kafka는 기존 데이터를 다시 분배하지 않습니다.",
        "The partition is chosen from the key hash modulo the partition count, so changing the count can move a key to another partition. Kafka does not redistribute existing data."
      ],
      "concept": "kafka-edge-add-partitions-remap",
      "reference": "https://kafka.apache.org/documentation/#basic_ops_modify_topic"
    },
    {
      "prompt": [
        "파티션 6개인 토픽을 3개로 줄여 소비자 수와 맞추려 한다. 확인해야 할 경계는?",
        "You want to shrink a 6-partition topic to 3 to match the consumer count. Which boundary must you verify?"
      ],
      "choices": [
        [
          "파티션 수는 줄일 수 없으므로 새 토픽으로 옮겨야 한다",
          "Partitions cannot be reduced, so data must move to a new topic"
        ],
        [
          "줄이면 남은 파티션으로 기록이 자동 병합된다",
          "Reducing merges records into the remaining partitions automatically"
        ],
        [
          "소비자가 0개일 때만 줄일 수 있다",
          "It can only be reduced with zero consumers connected"
        ],
        [
          "압축 토픽만 줄일 수 있다",
          "Only compacted topics can be reduced"
        ]
      ],
      "explanation": [
        "Kafka는 파티션 감소를 지원하지 않습니다. 줄여야 한다면 원하는 파티션 수로 새 토픽을 만들고 데이터를 옮겨야 합니다. 소비자 수는 파티션보다 적어도 되므로 맞출 필요는 없습니다.",
        "Kafka does not support reducing partitions; you create a new topic with the desired count and migrate. Fewer consumers than partitions is fine anyway, so matching is not required."
      ],
      "concept": "kafka-edge-cannot-reduce-partitions",
      "reference": "https://kafka.apache.org/documentation/#basic_ops_modify_topic"
    },
    {
      "prompt": [
        "acks=1이다. 리더가 기록을 받아 성공 응답을 보낸 직후, 팔로워가 복제하기 전에 죽었다. 그 기록이 없는 팔로워가 새 리더가 됐다. 결과는?",
        "acks=1. The leader appends a record and acknowledges, then dies before followers replicate it. A follower without it becomes leader. What is the outcome?"
      ],
      "choices": [
        [
          "생산자는 성공을 받았지만 그 기록은 유실될 수 있다",
          "The producer saw success, yet the record can be lost"
        ],
        [
          "새 리더가 옛 리더의 디스크에서 기록을 가져온다",
          "The new leader fetches the record from the old leader's disk"
        ],
        [
          "acks=1이므로 Kafka가 실패를 다시 알린다",
          "Kafka retroactively reports failure because acks=1"
        ],
        [
          "생산자가 성공 기록을 자동으로 다시 보낸다",
          "The producer automatically resends successful records"
        ]
      ],
      "explanation": [
        "acks=1은 리더 기록만 확인하므로 복제 전 리더 장애 시 확인된 기록도 잃을 수 있습니다. 이 구간을 막는 것이 acks=all과 min.insync.replicas입니다. 이미 성공한 요청을 Kafka가 실패로 바꾸거나 재전송하지 않습니다.",
        "acks=1 only confirms the leader's write, so an acknowledged record can be lost if the leader fails before replication. acks=all with min.insync.replicas closes that window. Kafka neither revokes nor resends acknowledged requests."
      ],
      "concept": "kafka-edge-acks1-loss-window",
      "reference": "https://kafka.apache.org/documentation/#producerconfigs_acks"
    },
    {
      "prompt": [
        "unclean.leader.election.enable=false이다. 한 파티션의 ISR 복제본이 모두 멈췄고, 동기화가 뒤처진 복제본 하나만 살아 있다. 그 파티션은?",
        "unclean.leader.election.enable=false. All ISR replicas of a partition are down; only one out-of-sync replica is alive. What happens to that partition?"
      ],
      "choices": [
        [
          "ISR 복제본이 돌아올 때까지 사용할 수 없다",
          "It stays unavailable until an ISR replica returns"
        ],
        [
          "뒤처진 복제본이 리더가 되어 즉시 쓰기를 받는다",
          "The out-of-sync replica becomes leader and accepts writes at once"
        ],
        [
          "생산자 쓰기를 다른 파티션으로 자동 전환한다",
          "Producer writes are rerouted to another partition automatically"
        ],
        [
          "소비자만 계속 쓰기를 할 수 있다",
          "Only consumers can continue writing"
        ]
      ],
      "explanation": [
        "이 설정이 false이면 커밋된 기록 유실을 막기 위해 ISR 밖 복제본을 리더로 선출하지 않으므로 가용성을 포기합니다. true로 하면 가용성을 얻는 대신 유실 위험이 생깁니다.",
        "With false, Kafka will not elect an out-of-sync replica, trading availability to avoid losing committed records. Setting true restores availability at the risk of data loss."
      ],
      "concept": "kafka-edge-unclean-leader-election",
      "reference": "https://kafka.apache.org/documentation/#design_uncleanleader"
    },
    {
      "prompt": [
        "enable.idempotence=true다. 앱이 send 결과를 받기 전 죽었고, 재시작 뒤 새 프로듀서 인스턴스로 같은 업무 이벤트를 다시 보냈다(transactional.id 없음). 중복이 막히는가?",
        "enable.idempotence=true. The app dies before learning a send's result, restarts, and resends the same business event with a new producer instance (no transactional.id). Is the duplicate prevented?"
      ],
      "choices": [
        [
          "아니다. 멱등성은 한 프로듀서 세션의 내부 재시도 중복만 막는다",
          "No; idempotence only removes duplicates from one producer session's internal retries"
        ],
        [
          "그렇다. 같은 값의 기록은 항상 한 번만 저장된다",
          "Yes; records with the same value are always stored once"
        ],
        [
          "그렇다. 같은 키면 브로커가 이전 기록을 덮어쓴다",
          "Yes; with the same key the broker overwrites the earlier record"
        ],
        [
          "아니다. 멱등성은 압축 토픽에서만 동작한다",
          "No; idempotence only works on compacted topics"
        ]
      ],
      "explanation": [
        "멱등 프로듀서는 프로듀서 ID와 시퀀스 번호로 그 세션 안의 재시도 중복을 제거합니다. 새 인스턴스가 앱 차원에서 다시 보낸 기록은 별개로 보이므로, 소비 측 중복 제거가 필요합니다.",
        "The idempotent producer drops retry duplicates using its producer ID and sequence numbers within one session. An app-level resend from a new instance looks like a new record, so downstream deduplication is still needed."
      ],
      "concept": "kafka-edge-idempotence-scope",
      "reference": "https://kafka.apache.org/documentation/#producerconfigs_enable.idempotence"
    },
    {
      "prompt": [
        "트랜잭션 프로듀서가 기록 3개를 보낸 뒤 트랜잭션을 abort했다. 소비자 설정은 isolation.level=read_uncommitted이다. 이 소비자는?",
        "A transactional producer sends 3 records, then aborts the transaction. The consumer uses isolation.level=read_uncommitted. What can this consumer see?"
      ],
      "choices": [
        [
          "중단된 3개 기록을 받을 수 있다",
          "It may receive the 3 aborted records"
        ],
        [
          "중단된 기록은 브로커에서 즉시 지워져 받지 않는다",
          "Aborted records are deleted at once, so it never sees them"
        ],
        [
          "커밋될 때까지 소비가 멈춘다",
          "It blocks until the transaction commits"
        ],
        [
          "트랜잭션 토픽은 읽지 못해 오류가 난다",
          "It errors because it cannot read transactional topics"
        ]
      ],
      "explanation": [
        "read_uncommitted는 트랜잭션 결과와 관계없이 기록을 반환하므로 중단된 기록도 보입니다. 중단된 기록을 거르려면 read_committed를 써야 합니다. abort가 기록을 즉시 지우지는 않습니다.",
        "read_uncommitted returns records regardless of transaction outcome, so aborted ones appear. Filtering them requires read_committed. An abort does not delete records from the log immediately."
      ],
      "concept": "kafka-edge-isolation-level",
      "reference": "https://kafka.apache.org/documentation/#consumerconfigs_isolation.level"
    },
    {
      "prompt": [
        "소비자 A가 오래 멈춰 그룹에서 빠졌고, p0이 B에게 재배정됐다. 이후 A가 깨어나 p0 처리를 끝내고 commitSync를 호출한다. 맞는 것은?",
        "Consumer A stalls and is removed from the group; p0 is reassigned to B. A then wakes, finishes p0 work, and calls commitSync. What is true?"
      ],
      "choices": [
        [
          "A의 커밋은 지난 세대라 거부되지만, A의 처리 결과는 B가 다시 만들 수 있다",
          "A's commit is rejected as a stale generation, but B may redo A's work"
        ],
        [
          "A의 커밋이 B의 진행을 덮어쓴다",
          "A's commit overwrites B's progress"
        ],
        [
          "A와 B가 p0을 계속 공동 소유한다",
          "A and B keep co-owning p0"
        ],
        [
          "B가 p0을 A에게 자동 반환한다",
          "B automatically hands p0 back to A"
        ]
      ],
      "explanation": [
        "그룹 세대가 바뀐 뒤의 커밋은 거부되어 오프셋이 엉키지 않지만, A가 이미 만든 외부 결과는 B의 재처리로 중복될 수 있습니다. 한 파티션은 그룹 안에서 공동 소유되지 않습니다.",
        "Commits from an old generation are rejected, so offsets stay consistent; but side effects A already produced can be duplicated when B reprocesses. A partition is never co-owned within a group."
      ],
      "concept": "kafka-edge-zombie-commit",
      "reference": "https://kafka.apache.org/documentation/#consumerconfigs_max.poll.interval.ms"
    },
    {
      "prompt": [
        "cleanup.policy=compact인 토픽을 처음부터 읽었는데 같은 키의 A=1, A=2, A=3이 모두 보인다. 압축 설정을 의심해야 하는가?",
        "Reading a cleanup.policy=compact topic from the start shows A=1, A=2 and A=3 for one key. Must the compaction setting be broken?"
      ],
      "choices": [
        [
          "아니다. 압축은 최신 값 보존만 보장하고, 옛 값이 언제 지워질지는 보장하지 않는다",
          "No; compaction guarantees the latest value is kept, not when older ones are removed"
        ],
        [
          "그렇다. 압축 토픽에는 키마다 한 기록만 있어야 한다",
          "Yes; a compacted topic must hold exactly one record per key"
        ],
        [
          "그렇다. 압축은 기록을 쓰는 순간 바로 적용된다",
          "Yes; compaction applies immediately on write"
        ],
        [
          "아니다. 압축은 키가 없는 기록에만 적용된다",
          "No; compaction only applies to records without keys"
        ]
      ],
      "explanation": [
        "활성 세그먼트는 정리되지 않고, 클리너도 시간 차를 두고 동작하므로 옛 값이 한동안 남을 수 있습니다. 압축 토픽에는 키가 필요하며, 키 없는 기록에 적용된다는 설명은 반대입니다.",
        "The active segment is not cleaned, and the cleaner runs with a delay, so older values can linger. Compacted topics require keys; the claim about keyless records is backwards."
      ],
      "concept": "kafka-edge-compaction-not-immediate",
      "reference": "https://kafka.apache.org/documentation/#design_compactionbasics"
    },
    {
      "prompt": [
        "압축 토픽에서 delete.retention.ms=86400000(1일)이다. 키 B를 지우는 tombstone이 쓰였고, 한 소비자는 3일간 멈춰 있다가 이전 위치부터 다시 읽는다. 위험은?",
        "A compacted topic has delete.retention.ms=86400000 (1 day). A tombstone deletes key B; one consumer was paused 3 days and resumes from its old position. What is the risk?"
      ],
      "choices": [
        [
          "tombstone이 이미 지워져 B 삭제를 알지 못할 수 있다",
          "The tombstone may already be gone, so it never learns B was deleted"
        ],
        [
          "B의 옛 값과 tombstone을 반드시 둘 다 받는다",
          "It is guaranteed to receive both B's old value and the tombstone"
        ],
        [
          "소비자가 재시작하면 tombstone이 다시 생성된다",
          "Restarting the consumer recreates the tombstone"
        ],
        [
          "tombstone은 보존 기간과 관계없이 영구히 남는다",
          "Tombstones stay forever regardless of retention"
        ]
      ],
      "explanation": [
        "tombstone은 delete.retention.ms 동안만 보장되므로 그보다 오래 멈춘 소비자는 삭제 표시를 놓칠 수 있습니다. 옛 값은 이미 정리됐을 수 있고, tombstone이 다시 생기지도 않습니다.",
        "Tombstones are only guaranteed for delete.retention.ms, so a consumer paused longer can miss the delete marker. The old value may also be gone, and nothing recreates the tombstone."
      ],
      "concept": "kafka-edge-tombstone-retention",
      "reference": "https://kafka.apache.org/documentation/#topicconfigs_delete.retention.ms"
    },
    {
      "prompt": [
        "수동 커밋 코드가 처리한 마지막 기록의 오프셋(14)을 그대로 커밋한다(+1 하지 않음). 다음 기록은 아직 없다. 재시작 뒤 파티션에서 일어나는 일은?",
        "Manual commit code commits the last processed record's offset (14) as-is, without +1. No later record exists yet. What happens on that partition after restart?"
      ],
      "choices": [
        [
          "오프셋 14를 한 번 더 처리한다",
          "Offset 14 is processed once more"
        ],
        [
          "오프셋 15부터 정확히 이어 간다",
          "It continues exactly at offset 15"
        ],
        [
          "오프셋 13부터 다시 처리한다",
          "It reprocesses from offset 13"
        ],
        [
          "커밋이 거부되어 처음부터 읽는다",
          "The commit is rejected, so it reads from the start"
        ]
      ],
      "explanation": [
        "커밋 값은 다음에 읽을 위치로 해석되므로 14를 커밋하면 14부터 다시 읽습니다. 올바른 값은 마지막 처리 오프셋+1입니다. Kafka는 이 값을 거부하지 않습니다.",
        "The committed value means the next position to read, so committing 14 re-reads 14. The correct value is last processed offset + 1, and Kafka does not reject this value."
      ],
      "concept": "kafka-edge-commit-off-by-one",
      "reference": "https://kafka.apache.org/documentation/#design_consumerposition"
    }
  ]
} satisfies AuthoredLesson;
