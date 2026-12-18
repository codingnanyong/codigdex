import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "지연·정확성·상태 크기·운영 제약을 함께 따져 실행 가능한 Flink 설계와 검증 방법을 고른다.",
    "Weigh latency, correctness, state size and operational constraints together to choose an actionable Flink plan and its verification."
  ],
  "example": "Constraint            Value\nout-of-order (p99)    30 s\nrare stragglers       up to 10 min\nalert deadline        1 min\ndownstream updates    not supported",
  "questions": [
    {
      "prompt": [
        "카드별 5분 집계로 사기 경보를 낸다. 대부분 30초 이내 순서 뒤섞임, 드물게 10분 지연. 경보는 1분 안에 나가야 하고 하류는 결과 수정을 처리하지 못한다. 계획은?",
        "Fraud alerts use per-card 5-minute counts. Most disorder is within 30 s; rare records lag 10 min. Alerts must leave within 1 min, and downstream cannot handle revised results. Plan?"
      ],
      "choices": [
        [
          "out-of-orderness 약 30초, 허용 지연 0, 지연 기록은 사이드 출력으로 대사 처리하고 사이드 출력 수를 감시한다",
          "Out-of-orderness about 30 s, no allowed lateness, late records to a side output for reconciliation, and monitor the side-output count"
        ],
        [
          "out-of-orderness 10분으로 모든 지연을 기다린다",
          "Set out-of-orderness to 10 min to wait for all stragglers"
        ],
        [
          "허용 지연 10분으로 늦은 기록마다 창을 다시 실행한다",
          "Set allowed lateness to 10 min and refire the window for each late record"
        ],
        [
          "처리 시간 창으로 바꿔 지연을 없앤다",
          "Switch to processing-time windows to remove lateness"
        ]
      ],
      "explanation": [
        "10분 대기는 1분 기한을 어기고, 다시 실행하면 하류가 처리 못 하는 수정 결과가 생긴다. 처리 시간 창은 결과를 재현할 수 없다. 사이드 출력은 기한과 정확성 손실을 모두 드러낸다.",
        "Waiting 10 min breaks the 1-minute deadline, and refiring emits revisions downstream cannot take. Processing time loses reproducibility. A side output meets the deadline and exposes what was missed."
      ],
      "concept": "latency-vs-completeness-tradeoff",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/side_output/"
    },
    {
      "prompt": [
        "키 상태가 약 200GB로 늘고 TaskManager 힙은 각 16GB다. 체크포인트도 오래 걸린다. 계획과 검증은?",
        "Keyed state is growing to about 200 GB while each TaskManager heap is 16 GB, and checkpoints take long. Plan and verification?"
      ],
      "choices": [
        [
          "RocksDB 상태 백엔드와 증분 체크포인트를 쓰고 체크포인트 소요 시간과 크기 지표로 확인한다",
          "Use the RocksDB state backend with incremental checkpoints, and verify with checkpoint duration and size metrics"
        ],
        [
          "힙 백엔드를 유지하고 체크포인트 간격만 늘린다",
          "Keep the heap backend and only lengthen the checkpoint interval"
        ],
        [
          "체크포인트를 끄고 장애 시 처음부터 재처리한다",
          "Disable checkpoints and reprocess from the start after failures"
        ],
        [
          "out-of-orderness를 늘려 상태를 줄인다",
          "Increase out-of-orderness to shrink state"
        ]
      ],
      "explanation": [
        "RocksDB는 상태를 로컬 디스크에 두어 메모리보다 큰 상태를 다루고, 증분 체크포인트는 변경분만 올린다. 간격을 늘려도 힙 부족은 해결되지 않는다. 다만 접근마다 직렬화 비용이 생긴다.",
        "RocksDB keeps state on local disk so it can exceed memory, and incremental checkpoints upload only changes. A longer interval does not fix heap exhaustion. The cost is serialization on each access."
      ],
      "concept": "large-state-backend-choice",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/ops/state/large_state_tuning/"
    },
    {
      "prompt": [
        "새 코드로 업그레이드하면서 상태를 유지하고 병렬도를 8에서 12로 올린다(maxParallelism 128). 안전한 절차는?",
        "Upgrade to new code, keep state, and raise parallelism from 8 to 12 (maxParallelism 128). What is the safe procedure?"
      ],
      "choices": [
        [
          "uid가 바뀌지 않았는지 확인하고 stop-with-savepoint 후 새 버전을 병렬도 12로 그 세이브포인트에서 시작하며, 복원된 상태가 이어지는지 확인한다",
          "Confirm uids are unchanged, stop with a savepoint, start the new version from it at parallelism 12, and check that restored state continues"
        ],
        [
          "작업을 취소하고 빈 상태로 새로 시작한다",
          "Cancel the job and start fresh with empty state"
        ],
        [
          "매번 allowNonRestoredState를 켜고 복원한다",
          "Always restore with allowNonRestoredState enabled"
        ],
        [
          "같은 배포에서 maxParallelism도 256으로 올린다",
          "Also raise maxParallelism to 256 in the same deployment"
        ]
      ],
      "explanation": [
        "안정된 uid가 있어야 상태가 새 연산자에 매핑되고, 12는 128 이하라 재분배된다. allowNonRestoredState를 상시 켜면 매핑 실패를 숨기고, 최대 병렬도 변경은 키 상태 호환을 깬다.",
        "Stable uids map state to the new operators, and 12 is within 128 so key groups redistribute. Always enabling allowNonRestoredState hides mapping failures, and changing max parallelism breaks keyed-state compatibility."
      ],
      "concept": "upgrade-and-rescale-plan",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/ops/state/savepoints/"
    },
    {
      "prompt": [
        "싱크가 가끔 느려져 배압이 생기고 그때마다 체크포인트가 만료된다. 정확히 한 번 보장은 유지해야 한다. 계획은?",
        "The sink slows occasionally, causing backpressure and expired checkpoints. Exactly-once must be kept. Plan?"
      ],
      "choices": [
        [
          "busy·배압 지표로 병목을 확인하고, 정확히 한 번과 호환되는 unaligned 체크포인트나 버퍼 디블로팅을 켜며, 체크포인트 소요·정렬 시간으로 확인한다",
          "Confirm the bottleneck via busy and backpressure metrics, enable unaligned checkpoints or buffer debloating (exactly-once compatible), and verify with checkpoint and alignment durations"
        ],
        [
          "AT_LEAST_ONCE 모드로 바꾼다",
          "Switch to AT_LEAST_ONCE mode"
        ],
        [
          "체크포인트를 끈다",
          "Disable checkpoints"
        ],
        [
          "워터마크 간격을 늘린다",
          "Lengthen the watermark interval"
        ]
      ],
      "explanation": [
        "모드를 낮추거나 체크포인트를 끄면 요구한 보장을 잃는다. unaligned 체크포인트는 배리어가 대기 데이터를 앞질러 가게 하고, 디블로팅은 대기 데이터 양을 줄인다. 워터마크는 배리어와 무관하다.",
        "Lowering the mode or disabling checkpoints drops the required guarantee. Unaligned checkpoints let barriers overtake buffered data, and debloating shrinks it; watermarks do not move barriers."
      ],
      "concept": "checkpointing-under-backpressure-plan",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/ops/state/checkpointing_under_backpressure/"
    },
    {
      "prompt": [
        "대용량 1분 창마다 평균값과 창 시작 시각을 함께 내야 하며 창 상태는 작게 유지해야 한다. 어떤 창 함수 구성이 맞을까?",
        "For high-volume 1-minute windows, emit the average plus the window start while keeping window state small. Which function setup fits?"
      ],
      "choices": [
        [
          "증분 AggregateFunction에 창 메타데이터용 ProcessWindowFunction을 결합한다",
          "An incremental AggregateFunction combined with a ProcessWindowFunction for window metadata"
        ],
        [
          "ProcessWindowFunction만 써서 모든 원소를 순회한다",
          "A ProcessWindowFunction alone that iterates over all elements"
        ],
        [
          "ReduceFunction만 쓰고 창 시작은 벽시계로 계산한다",
          "A ReduceFunction alone, computing window start from the wall clock"
        ],
        [
          "원소를 ListState에 직접 쌓아 두었다가 계산한다",
          "Buffer elements in ListState manually and compute later"
        ]
      ],
      "explanation": [
        "결합형은 창마다 누산값 하나만 유지하고 마지막에 창 정보를 붙인다. 단독 ProcessWindowFunction이나 ListState는 모든 원소를 보관하고, 벽시계는 이벤트 시간 창 시작과 다르다.",
        "The combined form keeps one accumulator per window and attaches window info at the end. A lone ProcessWindowFunction or ListState buffers every element, and the wall clock differs from the event-time window start."
      ],
      "concept": "incremental-window-aggregation",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/"
    },
    {
      "prompt": [
        "사용자별로 키를 나눈 이벤트에 가끔 바뀌는 작은 규칙 집합을 적용해야 한다. 모든 병렬 인스턴스가 최신 규칙 전체를 알아야 한다. 계획은?",
        "Events keyed by user must apply a small rule set that changes occasionally. Every parallel instance needs all current rules. Plan?"
      ],
      "choices": [
        [
          "규칙 스트림을 broadcast하고 키 스트림과 연결해 broadcast 상태에 저장하며, 규칙 변경 후 모든 인스턴스의 적용 결과를 확인한다",
          "Broadcast the rule stream, connect it to the keyed stream, store rules in broadcast state, and verify all instances apply an updated rule"
        ],
        [
          "규칙 ID로 keyBy해 규칙을 나눠 보낸다",
          "keyBy the rule ID to distribute rules"
        ],
        [
          "시작 시 파일에서 한 번 읽는다",
          "Read the rules once from a file at startup"
        ],
        [
          "이벤트마다 외부 DB를 조회한다",
          "Query an external database per event"
        ]
      ],
      "explanation": [
        "broadcast 상태는 모든 인스턴스에 같은 규칙을 복제하고 체크포인트에도 포함된다. 규칙 ID로 나누면 각 규칙이 한 인스턴스에만 가고, 시작 시 읽기는 변경을 반영하지 못한다.",
        "Broadcast state replicates the same rules to every instance and is checkpointed. Keying by rule ID sends each rule to one instance; reading at startup misses updates."
      ],
      "concept": "broadcast-state-pattern",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/broadcast_state/"
    },
    {
      "prompt": [
        "eventId 기준 24시간 중복 제거 결과를 Kafka에 정확히 한 번 써야 하고, 장애 후에도 중복 판정이 유지되어야 한다. 계획은?",
        "Deduplicate by eventId over 24 hours and write to Kafka exactly once; dedup decisions must survive failures. Plan?"
      ],
      "choices": [
        [
          "eventId로 keyBy하고 24시간 TTL ValueState로 본 적 있음을 기록하며, EXACTLY_ONCE 싱크의 트랜잭션 타임아웃을 복구 시간보다 길게 두고 read_committed 소비자로 중복을 점검한다",
          "keyBy eventId with a 24-hour-TTL ValueState marking seen IDs, use an EXACTLY_ONCE sink with a transaction timeout above recovery time, and check for duplicates with a read_committed consumer"
        ],
        [
          "연산자 안의 일반 HashMap에 본 ID를 저장한다",
          "Store seen IDs in a plain HashMap field in the operator"
        ],
        [
          "TTL 없이 영원히 보관한다",
          "Keep seen IDs forever with no TTL"
        ],
        [
          "AT_LEAST_ONCE 싱크를 쓴다",
          "Use an AT_LEAST_ONCE sink"
        ]
      ],
      "explanation": [
        "일반 필드는 체크포인트에 포함되지 않아 복구 후 판정이 사라진다. TTL이 없으면 상태가 무한히 커지고, at-least-once 싱크는 재처리 중복을 남긴다. TTL은 처리 시간 기준임을 감안한다.",
        "A plain field is not checkpointed, so decisions vanish after recovery. No TTL grows state without bound, and an at-least-once sink leaves replay duplicates. Note that TTL counts processing time."
      ],
      "concept": "stateful-dedup-exactly-once",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/state/"
    },
    {
      "prompt": [
        "일부 IoT 테넌트 파티션은 몇 시간씩 조용하다. 창은 2분 안에 닫혀야 하고 재처리 시 결과가 재현되어야 한다. 계획과 위험은?",
        "Some IoT tenant partitions are silent for hours. Windows must close within 2 minutes, and replayed results must be reproducible. Plan and risk?"
      ],
      "choices": [
        [
          "이벤트 시간을 유지하고 withIdleness(약 1분)를 설정해 서브태스크별 워터마크 지연을 감시한다. 유휴였던 파티션이 다시 보내면 그 기록이 지연될 수 있다",
          "Keep event time, set withIdleness (about 1 min), and monitor per-subtask watermark lag; records from a resuming partition may arrive late"
        ],
        [
          "처리 시간 창으로 바꾼다",
          "Switch to processing-time windows"
        ],
        [
          "out-of-orderness를 몇 시간으로 늘린다",
          "Raise out-of-orderness to several hours"
        ],
        [
          "모든 테넌트를 파티션 하나로 합친다",
          "Merge all tenants into one partition"
        ]
      ],
      "explanation": [
        "처리 시간은 재현성을 잃고, 몇 시간 대기는 2분 기한을 어긴다. 유휴 표시는 조용한 입력을 최솟값 계산에서 빼지만, 다시 활동할 때 그 기록이 이미 진행된 워터마크보다 늦을 수 있다.",
        "Processing time loses reproducibility, and waiting hours breaks the 2-minute deadline. Idleness excludes silent inputs from the minimum, but resumed records may fall behind the advanced watermark."
      ],
      "concept": "idleness-tradeoff",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/event-time/generating_watermarks/"
    },
    {
      "prompt": [
        "가맹점별 1분 합계에서 한 가맹점이 트래픽의 60%를 차지해 한 인스턴스가 병목이다. 결과는 가맹점별 정확한 합계여야 한다. 계획은?",
        "Per-merchant 1-minute sums: one merchant is 60% of traffic, bottlenecking one instance. Results must be exact per-merchant sums. Plan?"
      ],
      "choices": [
        [
          "(가맹점, 솔트)로 keyBy해 1차 창 집계를 하고 가맹점으로 다시 keyBy해 합치며, 인스턴스별 busy 균형을 확인한다",
          "keyBy (merchant, salt) for a first windowed aggregate, then keyBy merchant to combine, and verify busy time is balanced across instances"
        ],
        [
          "병렬도만 크게 늘린다",
          "Only raise parallelism a lot"
        ],
        [
          "keyBy 대신 rebalance()로 고르게 나눈 뒤 각 인스턴스 결과를 그대로 낸다",
          "Use rebalance() instead of keyBy and emit each instance's result as is"
        ],
        [
          "연산자 체이닝을 끈다",
          "Disable operator chaining"
        ]
      ],
      "explanation": [
        "한 키는 한 인스턴스로 가므로 병렬도만으로는 나뉘지 않는다. rebalance만 쓰면 한 가맹점 합계가 여러 부분 결과로 흩어진다. 2단계 집계는 부하를 나누면서 정확한 합을 만든다.",
        "One key maps to one instance, so parallelism alone cannot split it. rebalance alone scatters a merchant's sum into partial results. Two-stage aggregation splits the load and still yields exact sums."
      ],
      "concept": "two-stage-aggregation-skew",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/"
    },
    {
      "prompt": [
        "EXACTLY_ONCE Kafka 싱크. read_committed 하류는 30초 이내 가시성이 필요하고 체크포인트 하나는 약 8초 걸린다. 체크포인트 설정과 검증은?",
        "EXACTLY_ONCE Kafka sink. read_committed consumers need visibility within 30 s, and a checkpoint takes about 8 s. Checkpoint settings and verification?"
      ],
      "choices": [
        [
          "간격 약 20초에 최소 휴지 시간을 두어 겹치지 않게 하고, 실제 완료 간격과 종단 간 가시 시간을 측정한다",
          "An interval of about 20 s with a minimum pause so checkpoints do not overlap, then measure actual completion spacing and end-to-end visibility"
        ],
        [
          "간격 5분으로 오버헤드를 줄인다",
          "A 5-minute interval to reduce overhead"
        ],
        [
          "간격 1초로 최대한 자주 체크포인트한다",
          "A 1-second interval to checkpoint as often as possible"
        ],
        [
          "체크포인트를 끄고 Kafka 자동 커밋에 맡긴다",
          "Disable checkpoints and rely on Kafka auto-commit"
        ]
      ],
      "explanation": [
        "가시성은 체크포인트 완료 주기를 따르므로 5분은 기한을 어긴다. 8초 걸리는 작업을 1초마다 시작하면 체크포인트가 쉬지 않고 이어져 처리량을 잡아먹는다. 체크포인트가 없으면 트랜잭션 커밋도 없다.",
        "Visibility follows checkpoint completion, so 5 minutes breaks the deadline. Starting an 8-second checkpoint every second keeps them running back to back and costs throughput. Without checkpoints there are no transaction commits."
      ],
      "concept": "checkpoint-interval-tradeoff",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/checkpointing/"
    }
  ]
} satisfies AuthoredLesson;
