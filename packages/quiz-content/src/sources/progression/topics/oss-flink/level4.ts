import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "경계값, 실패 경계, 호환성, 병렬 입력 조건에서 Flink 동작을 검증한다.",
    "Verify Flink behavior at boundaries, failure limits, compatibility rules and concurrent inputs."
  ],
  "example": "Window: [10:00, 10:05)  allowedLateness = 2 min\nlate record ts=10:04 arrives at watermark=10:08\n-> 10:05 + 2 min = 10:07 <= 10:08  -> side output",
  "questions": [
    {
      "prompt": [
        "10초 텀블링 창(정각 정렬). 타임스탬프가 정확히 12:00:10.000인 기록은 어느 창에 들어갈까?",
        "10-second tumbling windows aligned to the minute. A record has timestamp exactly 12:00:10.000. Which window receives it?"
      ],
      "choices": [
        [
          "[12:00:10, 12:00:20)",
          "[12:00:10, 12:00:20)"
        ],
        [
          "[12:00:00, 12:00:10)",
          "[12:00:00, 12:00:10)"
        ],
        [
          "두 창 모두",
          "Both windows"
        ],
        [
          "어느 창에도 안 들어가고 버려진다",
          "Neither; it is dropped"
        ]
      ],
      "explanation": [
        "시간 창은 시작을 포함하고 끝을 제외한다. 따라서 경계 시각은 다음 창의 시작에 속한다. 텀블링 창은 겹치지 않으므로 두 창에 들어갈 수 없다.",
        "Time windows include their start and exclude their end, so a boundary timestamp starts the next window. Tumbling windows do not overlap, so it cannot be in both."
      ],
      "concept": "window-boundary-inclusive-start",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/"
    },
    {
      "prompt": [
        "maxParallelism 128로 만든 세이브포인트를 병렬도 200으로 복원하려 한다. 결과는?",
        "A savepoint was taken with maxParallelism 128. You try to restore it with parallelism 200. What happens?"
      ],
      "choices": [
        [
          "거부된다. 병렬도는 최대 병렬도를 넘을 수 없고, 최대 병렬도 변경은 기존 키 상태와 호환되지 않는다",
          "It is rejected: parallelism cannot exceed max parallelism, and changing max parallelism breaks compatibility with existing keyed state"
        ],
        [
          "허용되며 키 그룹이 200개로 늘어난다",
          "It is accepted and key groups expand to 200"
        ],
        [
          "허용되지만 추가 72개 인스턴스는 놀게 된다",
          "It is accepted, but the extra 72 instances sit idle"
        ],
        [
          "operator 상태에만 허용된다",
          "It is accepted for operator state only"
        ]
      ],
      "explanation": [
        "키 그룹 수는 최대 병렬도로 고정된다. 인스턴스는 최소 하나의 키 그룹이 필요하므로 128을 넘을 수 없다. 최대 병렬도를 바꾸면 키 그룹 배치가 달라져 기존 상태를 복원할 수 없다.",
        "The number of key groups is fixed by max parallelism, and each instance needs at least one, so it cannot exceed 128. Changing max parallelism changes the key-group layout and breaks restoring existing state."
      ],
      "concept": "max-parallelism-limit",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/ops/production_ready/"
    },
    {
      "prompt": [
        "unaligned 체크포인트를 켜려 한다. 공식 문서에 명시된 전제 조건은?",
        "You want to enable unaligned checkpoints. Which precondition is documented?"
      ],
      "choices": [
        [
          "EXACTLY_ONCE 체크포인트 모드이고 동시 체크포인트가 1개여야 한다",
          "Checkpointing mode is EXACTLY_ONCE with at most one concurrent checkpoint"
        ],
        [
          "AT_LEAST_ONCE 모드여야 한다",
          "Checkpointing mode must be AT_LEAST_ONCE"
        ],
        [
          "RocksDB 상태 백엔드여야 한다",
          "The state backend must be RocksDB"
        ],
        [
          "워터마크를 쓰지 않아야 한다",
          "The job must not use watermarks"
        ]
      ],
      "explanation": [
        "unaligned 체크포인트는 정렬된 정확히 한 번 체크포인트의 대안이며 동시 체크포인트 1개 조건이 붙는다. 백엔드나 워터마크 사용 여부와는 무관하다.",
        "Unaligned checkpoints are an alternative to aligned exactly-once checkpoints and require one concurrent checkpoint; they do not depend on the backend or on watermark use."
      ],
      "concept": "unaligned-checkpoint-preconditions",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/ops/state/checkpointing_under_backpressure/"
    },
    {
      "prompt": [
        "백필 작업이 지난 한 달 이벤트를 10분 만에 재처리한다. 키 상태 TTL은 1일이다. 재처리 중 TTL 만료는 어떻게 될까?",
        "A backfill job reprocesses the last month of events in 10 minutes. Keyed state has a 1-day TTL. How does TTL expiry behave during the replay?"
      ],
      "choices": [
        [
          "TTL은 처리 시간 기준이므로 10분 재처리 동안에는 만료되지 않는다",
          "TTL uses processing time, so nothing expires during the 10-minute replay"
        ],
        [
          "이벤트 타임스탬프 기준이라 하루 이상 지난 상태가 계속 만료된다",
          "TTL follows event timestamps, so state older than a day keeps expiring"
        ],
        [
          "워터마크 기준으로 만료된다",
          "TTL follows the watermark"
        ],
        [
          "재처리 작업에서는 TTL이 무시되고 예외가 난다",
          "TTL is ignored and throws in replay jobs"
        ]
      ],
      "explanation": [
        "상태 TTL은 처리 시간만 지원한다. 이벤트 시간이 한 달에 걸쳐 있어도 벽시계로 10분이므로 만료되지 않는다. 이벤트 시간 기준 정리가 필요하면 이벤트 시간 타이머를 쓴다.",
        "State TTL supports processing time only. Events span a month but only 10 wall-clock minutes pass, so nothing expires; use event-time timers for event-time cleanup."
      ],
      "concept": "ttl-processing-time-only",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/state/"
    },
    {
      "prompt": [
        "연산자에 입력 채널이 두 개 있다. 채널 A의 워터마크는 10:05, 채널 B는 10:02다. 10:04 이벤트 시간 타이머는 실행되었을까?",
        "An operator has two input channels. Channel A's watermark is 10:05, channel B's is 10:02. Has an event-time timer for 10:04 fired?"
      ],
      "choices": [
        [
          "아니다. 연산자 워터마크는 입력의 최솟값인 10:02다",
          "No; the operator's watermark is the minimum of its inputs, 10:02"
        ],
        [
          "그렇다. 최댓값 10:05를 따른다",
          "Yes; it follows the maximum, 10:05"
        ],
        [
          "그렇다. 평균 약 10:03을 넘으면 실행된다",
          "Yes; it fires once the average, about 10:03, passes"
        ],
        [
          "채널마다 따로 한 번씩 실행된다",
          "It fires once per channel"
        ]
      ],
      "explanation": [
        "여러 입력을 받는 연산자는 가장 느린 입력에 맞춰 워터마크를 진행한다. 그래야 늦은 채널의 정상 기록을 지연으로 만들지 않는다.",
        "An operator with several inputs advances its watermark by the slowest input, so it does not treat that channel's normal records as late."
      ],
      "concept": "multi-input-watermark-minimum",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/"
    },
    {
      "prompt": [
        "창 [10:00, 10:05), allowedLateness 2분, sideOutputLateData 설정. 워터마크 10:08일 때 10:04 기록이 도착한다. 결과는?",
        "Window [10:00, 10:05), allowedLateness 2 min, sideOutputLateData configured. The watermark is 10:08 when a 10:04 record arrives. What happens?"
      ],
      "choices": [
        [
          "창에는 들어가지 않고 지연 사이드 출력으로 간다",
          "It goes to the late side output, not the window"
        ],
        [
          "창에 추가되고 다시 실행된다",
          "It is added and the window fires again"
        ],
        [
          "창과 사이드 출력 모두에 간다",
          "It goes to both the window and the side output"
        ],
        [
          "작업이 실패한다",
          "The job fails"
        ]
      ],
      "explanation": [
        "창 끝 + 허용 지연 = 10:07이 워터마크 10:08보다 이르므로 창 상태는 이미 정리 대상이다. 사이드 출력이 설정되어 있으면 버리는 대신 그쪽으로 보낸다.",
        "Window end plus lateness, 10:07, is before the 10:08 watermark, so the window is past cleanup. With a side output configured, the record goes there instead of being dropped."
      ],
      "concept": "allowed-lateness-boundary-side-output",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/"
    },
    {
      "prompt": [
        "정확히 한 번 체크포인트를 켰지만 싱크는 멱등성 없는 HTTP POST다. 장애 후 복구되면 엔드포인트에서 볼 수 있는 것은?",
        "Exactly-once checkpointing is on, but the sink is a non-idempotent HTTP POST. After a failure and recovery, what can the endpoint observe?"
      ],
      "choices": [
        [
          "마지막 체크포인트 이후 보냈던 기록의 중복",
          "Duplicates of records sent after the last checkpoint"
        ],
        [
          "중복이 전혀 없다",
          "No duplicates at all"
        ],
        [
          "마지막 체크포인트 이전 기록의 유실",
          "Loss of records from before the last checkpoint"
        ],
        [
          "모든 기록이 순서를 바꿔 한 번만",
          "Every record exactly once but reordered"
        ]
      ],
      "explanation": [
        "체크포인트의 정확히 한 번은 Flink 내부 상태에 대한 보장이다. 복구 시 재처리된 기록은 다시 전송되므로, 종단 간 보장에는 트랜잭션·멱등 싱크가 필요하다.",
        "Checkpoint exactly-once covers Flink's internal state. Reprocessed records are sent again after recovery, so end-to-end guarantees need a transactional or idempotent sink."
      ],
      "concept": "end-to-end-exactly-once-sink",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/connectors/datastream/guarantees/"
    },
    {
      "prompt": [
        "EXACTLY_ONCE Kafka 싱크에서 transaction.timeout.ms는 15분인데, 최악의 경우 체크포인트 간격+재시작에 20분이 걸린다. 위험은?",
        "An EXACTLY_ONCE Kafka sink has transaction.timeout.ms of 15 min, but checkpoint interval plus restart can take 20 min in the worst case. What is the risk?"
      ],
      "choices": [
        [
          "Flink가 커밋하기 전에 브로커가 트랜잭션을 중단해 그 데이터가 유실될 수 있다",
          "The broker may abort the transaction before Flink commits it, losing that data"
        ],
        [
          "중복 기록이 생긴다",
          "Duplicate records appear"
        ],
        [
          "작업 시작 자체가 항상 거부된다",
          "The job is always refused at startup"
        ],
        [
          "워터마크가 멈춘다",
          "Watermarks stall"
        ]
      ],
      "explanation": [
        "커밋 전 트랜잭션은 타임아웃이 지나면 브로커가 버린다. 복구 후 커밋할 것이 사라지므로 유실 위험이며, 문서는 최대 체크포인트·복구 시간보다 큰 타임아웃을 권한다.",
        "Uncommitted transactions are discarded by the broker after the timeout, leaving nothing to commit after recovery; the docs advise a timeout larger than the maximum checkpoint plus recovery time."
      ],
      "concept": "kafka-transaction-timeout",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/connectors/datastream/kafka/"
    },
    {
      "prompt": [
        "세이브포인트에서 복원할 상태 타입 변경 중 Flink가 지원하는 것은? (상태 타입은 Flink POJO 규칙을 따른다고 가정)",
        "Which state type change restores from a savepoint with Flink's support? (Assume the state type follows Flink's POJO rules.)"
      ],
      "choices": [
        [
          "POJO 상태 타입에 필드를 새로 추가한다",
          "Add a new field to the POJO state type"
        ],
        [
          "키 상태의 키 타입을 String에서 Long으로 바꾼다",
          "Change the keyed state's key type from String to Long"
        ],
        [
          "POJO 필드 타입을 int에서 String으로 바꾼다",
          "Change a POJO field from int to String"
        ],
        [
          "POJO 클래스 이름을 바꾼다",
          "Rename the POJO class"
        ]
      ],
      "explanation": [
        "POJO 스키마 진화는 필드 추가·삭제를 지원하지만 필드 타입 변경과 클래스 이름 변경은 지원하지 않는다. 키 타입 변경도 지원되지 않는다.",
        "POJO schema evolution supports adding and removing fields, but not changing field types or the class name; key types cannot change either."
      ],
      "concept": "pojo-schema-evolution",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/serialization/schema_evolution/"
    },
    {
      "prompt": [
        "처리 시간 텀블링 창 작업이 장애 후 체크포인트 오프셋부터 재처리했다. 재처리된 창 결과가 장애 전과 같다고 보장할 수 있을까?",
        "A job with processing-time tumbling windows recovers and reprocesses from checkpointed offsets. Are the reprocessed window results guaranteed to match the pre-failure ones?"
      ],
      "choices": [
        [
          "아니다. 창 배정이 처리 시점의 벽시계에 달려 있어 결정적이지 않다",
          "No; window assignment depends on wall-clock time at processing, so it is not deterministic"
        ],
        [
          "그렇다. 체크포인트가 창 배정을 저장한다",
          "Yes; checkpoints store window assignment"
        ],
        [
          "그렇다. 오프셋이 같으면 결과도 같다",
          "Yes; equal offsets mean equal results"
        ],
        [
          "처리 시간 창은 재처리되지 않는다",
          "Processing-time windows are never reprocessed"
        ]
      ],
      "explanation": [
        "처리 시간은 실행 시점의 기계 시각이라 재실행하면 다른 창에 배정될 수 있다. 재현 가능한 결과가 필요하면 이벤트 시간을 써야 한다.",
        "Processing time is the machine clock at execution, so a rerun can assign records to different windows. Reproducible results need event time."
      ],
      "concept": "processing-time-nondeterminism",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/"
    }
  ]
} satisfies AuthoredLesson;
