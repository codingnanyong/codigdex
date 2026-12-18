import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "재생성·오프셋 변경·내부 토픽·오류 범위·재분배·순서의 경계 조건을 검증한다.",
    "Verify boundaries: recreation, offset changes, internal topics, error scope, rebalancing and ordering."
  ],
  "example": "PUT  /connectors/cdc/stop\nGET  /connectors/cdc/offsets\nPATCH /connectors/cdc/offsets   # only while STOPPED (Kafka 3.6+)\nPUT  /connectors/cdc/resume",
  "questions": [
    {
      "prompt": [
        "분산 클러스터에서 소스 커넥터 cdc를 DELETE한 뒤, 오프셋을 재설정하지 않고 같은 이름과 설정으로 다시 만들었다. 어디서부터 읽을까?",
        "In a distributed cluster you DELETE source connector cdc, then recreate it with the same name and config without resetting offsets. Where does it start?"
      ],
      "choices": [
        [
          "오프셋 토픽에 남은 cdc의 오프셋부터 이어 읽는다",
          "From cdc's offsets still stored in the offset topic"
        ],
        [
          "항상 처음부터 다시 읽는다",
          "Always from the very beginning"
        ],
        [
          "이름 충돌로 생성이 거부된다",
          "Creation is rejected due to a name conflict"
        ],
        [
          "설정에 적은 오프셋부터 읽는다",
          "From an offset written in the config"
        ]
      ],
      "explanation": [
        "소스 오프셋은 커넥터 이름을 키로 내부 오프셋 토픽에 저장되며, 커넥터를 삭제해도 지워지지 않습니다. 따라서 같은 이름이면 이어 읽습니다. 처음부터 읽으려면 오프셋을 따로 재설정해야 합니다.",
        "Source offsets are keyed by connector name in the offset topic, and deleting the connector does not remove them. The same name therefore resumes; starting over requires a separate offset reset."
      ],
      "concept": "recreate-same-name-offsets",
      "reference": "https://kafka.apache.org/documentation/#connect_administration"
    },
    {
      "prompt": [
        "Kafka 3.6 이상. 커넥터를 PAUSE만 한 상태에서 PATCH /connectors/x/offsets로 오프셋을 바꾸려 한다. 결과는?",
        "Kafka 3.6+. Connector x is only PAUSED, and you try PATCH /connectors/x/offsets. What happens?"
      ],
      "choices": [
        [
          "거부된다. 오프셋 변경은 STOPPED 상태에서만 허용된다",
          "It is rejected; offsets can be altered only while STOPPED"
        ],
        [
          "즉시 적용되고 resume하면 그 위치부터 읽는다",
          "It applies immediately and resume uses it"
        ],
        [
          "태스크가 자동으로 재시작된 뒤 적용된다",
          "Tasks restart automatically, then it applies"
        ],
        [
          "다음 워커 재시작 때 적용된다",
          "It applies at the next worker restart"
        ]
      ],
      "explanation": [
        "일시정지 중에도 태스크는 할당된 채 남아 있으므로 오프셋 변경이 허용되지 않습니다. 먼저 PUT /stop으로 STOPPED를 만든 뒤 변경해야 합니다.",
        "A paused connector still has tasks assigned, so offset changes are refused. Use PUT /stop to reach STOPPED first, then alter the offsets."
      ],
      "concept": "alter-offsets-requires-stopped",
      "reference": "https://kafka.apache.org/documentation/#connect_rest"
    },
    {
      "prompt": [
        "분산 워커용 config.storage.topic을 파티션 3개로 미리 만들었다. 문서의 요구와 비교하면?",
        "The config.storage.topic for distributed workers was pre-created with 3 partitions. How does that compare with what the docs require?"
      ],
      "choices": [
        [
          "설정 토픽은 순서 보장을 위해 파티션 1개여야 하므로 맞지 않는다",
          "It violates the requirement; the config topic must have one partition to keep ordering"
        ],
        [
          "파티션이 많을수록 설정 처리가 빨라진다",
          "More partitions make config handling faster"
        ],
        [
          "파티션 수는 무관하고 압축(compact)만 중요하다",
          "Partition count is irrelevant; only compaction matters"
        ],
        [
          "워커 수와 같아야 한다",
          "It must equal the number of workers"
        ]
      ],
      "explanation": [
        "설정 토픽은 단일 파티션의 고복제·압축 토픽이어야 합니다. 설정 레코드의 전체 순서가 필요하기 때문이며, 압축 설정만으로는 이 조건을 대신할 수 없습니다.",
        "The config topic must be a single-partition, highly replicated, compacted topic, because config records need a total order. Compaction alone does not satisfy this."
      ],
      "concept": "config-topic-single-partition",
      "reference": "https://kafka.apache.org/documentation/#connect_running"
    },
    {
      "prompt": [
        "싱크에 errors.tolerance=all과 DLQ가 있다. 커넥터는 errant record reporter를 쓰지 않는다. put() 안에서 DB 제약 위반 예외가 던져지면?",
        "A sink has errors.tolerance=all and a DLQ. The connector does not use the errant record reporter. If put() throws a DB constraint-violation exception, what happens?"
      ],
      "choices": [
        [
          "태스크가 실패할 수 있다. tolerance와 DLQ는 변환·SMT 단계 오류를 다룬다",
          "The task can fail; tolerance and the DLQ cover conversion and SMT errors"
        ],
        [
          "그 레코드는 자동으로 DLQ에 간다",
          "The record automatically goes to the DLQ"
        ],
        [
          "예외가 무시되고 레코드가 조용히 버려진다",
          "The exception is ignored and the record silently dropped"
        ],
        [
          "Connect가 put을 무한 재시도한다",
          "Connect retries put forever"
        ]
      ],
      "explanation": [
        "프레임워크 수준의 오류 허용과 DLQ는 컨버터와 변환 단계에 적용됩니다. 커넥터 자신의 쓰기 오류는 커넥터가 errant record reporter로 보고하지 않는 한 DLQ로 가지 않습니다.",
        "Framework error tolerance and the DLQ apply to the converter and transform stages. The connector's own write errors reach the DLQ only if the connector reports them through the errant record reporter."
      ],
      "concept": "error-tolerance-scope",
      "reference": "https://kafka.apache.org/documentation/#connect_errorreporting"
    },
    {
      "prompt": [
        "소스 커넥터 설정에 errors.deadletterqueue.topic.name=src-dlq를 넣었다. 변환 오류가 나면 src-dlq에 레코드가 쌓일까?",
        "A source connector sets errors.deadletterqueue.topic.name=src-dlq. When a conversion error occurs, do records land in src-dlq?"
      ],
      "choices": [
        [
          "아니다. DLQ 설정은 싱크 커넥터에만 적용된다",
          "No; the DLQ settings apply only to sink connectors"
        ],
        [
          "예. 소스와 싱크 모두 같은 방식으로 쓴다",
          "Yes; sources and sinks both write to it"
        ],
        [
          "예. 단, tasks.max=1일 때만",
          "Yes, but only when tasks.max=1"
        ],
        [
          "원본 외부 시스템에 다시 써진다",
          "They are written back to the external system"
        ]
      ],
      "explanation": [
        "dead letter queue 설정은 싱크 커넥터 설정 항목입니다. 소스에서는 tolerance와 로깅으로 오류를 다루며, 외부 시스템에 되돌려 쓰는 기능은 없습니다.",
        "The dead letter queue options are sink connector settings. Sources handle errors through tolerance and logging, and nothing is written back to the external system."
      ],
      "concept": "dlq-sink-only",
      "reference": "https://kafka.apache.org/documentation/#sinkconnectconfigs"
    },
    {
      "prompt": [
        "기본 sessioned 프로토콜, scheduled.rebalance.max.delay.ms=300000. 태스크 4개를 가진 워커가 갑자기 사라졌다. 그 태스크들은 곧바로 어떻게 될까?",
        "Default sessioned protocol, scheduled.rebalance.max.delay.ms=300000. A worker running 4 tasks disappears suddenly. What happens to those tasks right away?"
      ],
      "choices": [
        [
          "최대 5분간 복귀를 기다린 뒤, 복귀하지 않으면 다른 워커로 재배정된다",
          "They wait up to 5 min for it to return, then move to other workers if it doesn't"
        ],
        [
          "즉시 다른 워커로 재배정된다",
          "They move to other workers immediately"
        ],
        [
          "클러스터의 모든 태스크가 멈췄다 재시작된다",
          "Every task in the cluster stops and restarts"
        ],
        [
          "관리자가 재배정할 때까지 영원히 미할당 상태다",
          "They stay unassigned until an admin reassigns them"
        ]
      ],
      "explanation": [
        "점진적 협력 재분배는 사라진 워커의 태스크를 지연 시간 동안 보류해 잦은 이동을 줄입니다. 영향을 받지 않은 태스크는 계속 실행되며, 지연이 끝나면 자동으로 재배정됩니다.",
        "Incremental cooperative rebalancing holds a lost worker's tasks for the delay to avoid churn. Unaffected tasks keep running, and reassignment happens automatically once the delay expires."
      ],
      "concept": "scheduled-rebalance-delay",
      "reference": "https://kafka.apache.org/documentation/#connectconfigs"
    },
    {
      "prompt": [
        "독립(standalone) 워커 하나에서 exactly-once 소스 전달을 켜려 한다. 가능한가?",
        "You want exactly-once source delivery on a single standalone worker. Is it possible?"
      ],
      "choices": [
        [
          "아니다. exactly-once 소스 지원은 분산 모드 워커 설정이다",
          "No; exactly-once source support is a distributed-mode worker setting"
        ],
        [
          "예. 커넥터 설정만 추가하면 된다",
          "Yes, just add a connector setting"
        ],
        [
          "예. offset.flush.interval.ms를 0으로 하면 된다",
          "Yes, set offset.flush.interval.ms to 0"
        ],
        [
          "예. 단, 싱크 커넥터일 때만",
          "Yes, but only for sink connectors"
        ]
      ],
      "explanation": [
        "exactly.once.source.support는 분산 워커 클러스터에서 활성화하는 기능입니다. 오프셋 커밋을 잦게 해도 중복 창이 줄어들 뿐 정확히 한 번 보장이 되지는 않습니다.",
        "exactly.once.source.support is enabled on a distributed worker cluster. Committing offsets more often narrows the duplicate window but does not make delivery exactly-once."
      ],
      "concept": "exactly-once-source-distributed",
      "reference": "https://kafka.apache.org/documentation/#connect_exactlyonce"
    },
    {
      "prompt": [
        "transforms=dropTomb(Filter), predicate=isTomb(RecordIsTombstone), negate 미설정이다. 입력은 값이 null인 레코드와 값이 {id:1}인 레코드다. 출력은?",
        "transforms=dropTomb (Filter) with predicate=isTomb (RecordIsTombstone), negate unset. Inputs: one record with a null value, one with {id:1}. Output?"
      ],
      "choices": [
        [
          "{id:1} 레코드만 통과한다",
          "Only the {id:1} record passes"
        ],
        [
          "null 값 레코드만 통과한다",
          "Only the null-value record passes"
        ],
        [
          "둘 다 버려진다",
          "Both are dropped"
        ],
        [
          "둘 다 통과한다",
          "Both pass"
        ]
      ],
      "explanation": [
        "Filter는 술어가 참인 레코드를 버립니다. RecordIsTombstone은 값이 null일 때 참이므로 톰스톤만 제거됩니다. negate=true였다면 결과가 반대가 됩니다.",
        "Filter drops records for which the predicate is true. RecordIsTombstone is true for a null value, so only the tombstone is removed. negate=true would invert this."
      ],
      "concept": "filter-predicate-tombstone",
      "reference": "https://kafka.apache.org/documentation/#connect_predicates"
    },
    {
      "prompt": [
        "싱크가 태스크 4개로 파티션 3개짜리 토픽을 읽는 중이다. 토픽을 파티션 6개로 늘렸다. 메타데이터가 갱신된 뒤에는?",
        "A sink with 4 tasks reads a 3-partition topic. The topic is grown to 6 partitions. After metadata refresh, what happens?"
      ],
      "choices": [
        [
          "재분배가 일어나 6개 파티션이 4개 태스크에 나뉜다",
          "A rebalance spreads the 6 partitions across the 4 tasks"
        ],
        [
          "tasks.max를 6으로 바꿔야만 새 파티션을 읽는다",
          "New partitions are read only after tasks.max becomes 6"
        ],
        [
          "새 파티션 3개는 영원히 무시된다",
          "The 3 new partitions are ignored forever"
        ],
        [
          "커넥터가 FAILED가 된다",
          "The connector becomes FAILED"
        ]
      ],
      "explanation": [
        "싱크 태스크는 소비자 그룹이라 파티션이 늘면 재분배로 다시 할당받습니다. 태스크가 4개이므로 일부 태스크가 파티션 2개를 맡게 됩니다.",
        "Sink tasks form a consumer group, so added partitions are assigned through a rebalance. With 4 tasks, some tasks end up with 2 partitions."
      ],
      "concept": "partition-growth-rebalance",
      "reference": "https://kafka.apache.org/documentation/#connect_connectorsandtasks"
    },
    {
      "prompt": [
        "키 기본 파티셔너를 쓰는 토픽을 태스크 4개 싱크가 읽는다. 대상 시스템에서 보장되는 순서 범위는?",
        "A topic using the default key partitioner is read by a 4-task sink. What ordering does the destination get?"
      ],
      "choices": [
        [
          "파티션(같은 키) 안의 순서만, 전체 순서는 아님",
          "Order within each partition (same key) only, not a global order"
        ],
        [
          "모든 키에 걸친 전체 순서",
          "A global order across all keys"
        ],
        [
          "순서 보장이 전혀 없음",
          "No ordering at all"
        ],
        [
          "tasks.max=4일 때만 전체 순서",
          "A global order, but only when tasks.max=4"
        ]
      ],
      "explanation": [
        "파티션 하나는 한 태스크가 차례로 처리하므로 그 안의 순서는 유지됩니다. 서로 다른 태스크는 병렬로 쓰기 때문에 파티션 간 전체 순서는 생기지 않습니다.",
        "One task processes each partition in sequence, so order within a partition holds. Different tasks write in parallel, so there is no global order across partitions."
      ],
      "concept": "ordering-boundary",
      "reference": "https://kafka.apache.org/documentation/#connect_connectorsandtasks"
    }
  ]
} satisfies AuthoredLesson;
