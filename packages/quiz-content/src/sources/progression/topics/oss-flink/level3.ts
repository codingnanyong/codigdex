import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·웹 UI·지표 같은 구체적 증거로 Flink 작업 문제를 진단하고, 증거가 뒷받침하는 범위에서 다음 조치를 고른다.",
    "Diagnose Flink job problems from concrete evidence such as logs, web UI and metrics, choosing next steps the evidence supports."
  ],
  "example": "Operator        Backpressured  Busy\nSource          95%            3%\nMap             90%            8%\nSink            0%             98%",
  "questions": [
    {
      "prompt": [
        "시작 직후 로그: \"Keyed state can only be used on a 'keyed stream', i.e., after a 'keyBy()' operation.\" 가장 직접적인 원인은?",
        "On startup the log says: \"Keyed state can only be used on a 'keyed stream', i.e., after a 'keyBy()' operation.\" What is the most direct cause?"
      ],
      "choices": [
        [
          "키 상태를 쓰는 함수가 keyBy 없는 스트림에 적용되었다",
          "A function that uses keyed state is applied to a stream without keyBy"
        ],
        [
          "상태 백엔드가 힙으로 설정되었다",
          "The state backend is set to heap"
        ],
        [
          "체크포인트 저장소에 접근할 수 없다",
          "The checkpoint storage is unreachable"
        ],
        [
          "상태 TTL이 만료되었다",
          "The state TTL expired"
        ]
      ],
      "explanation": [
        "메시지가 키 스트림이 아님을 직접 말한다. 키 상태가 필요하면 앞에 keyBy를 두고, 키 없이 필요하면 operator 상태를 쓴다. 백엔드·저장소·TTL 문제는 다른 메시지를 낸다.",
        "The message states the stream is not keyed. Add keyBy before it, or use operator state if no key applies. Backend, storage and TTL problems produce different errors."
      ],
      "concept": "keyed-state-requires-keyby",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/state/"
    },
    {
      "prompt": [
        "이벤트 시간 텀블링 창이 결과를 전혀 내지 않는다. 기록은 흐르고, 웹 UI의 창 연산자 워터마크는 'No Watermark'다. 소스 코드에 WatermarkStrategy.noWatermarks()가 있다. 진단은?",
        "Event-time tumbling windows never emit. Records flow, the web UI shows 'No Watermark' on the window operator, and the source uses WatermarkStrategy.noWatermarks(). What is the diagnosis?"
      ],
      "choices": [
        [
          "워터마크가 생성되지 않아 이벤트 시간이 진행하지 않으므로 창이 실행되지 않는다",
          "No watermarks are generated, so event time never advances and windows never fire"
        ],
        [
          "병렬도가 너무 높다",
          "The parallelism is too high"
        ],
        [
          "체크포인트 간격이 너무 길다",
          "The checkpoint interval is too long"
        ],
        [
          "allowedLateness 0 때문에 모든 기록이 버려진다",
          "allowedLateness of 0 drops every record"
        ]
      ],
      "explanation": [
        "UI와 코드가 모두 워터마크 부재를 보여 준다. 이벤트 시간 창은 워터마크가 창 끝을 넘어야 실행된다. allowedLateness 0은 워터마크가 있을 때 지연 기록만 버린다.",
        "Both UI and code show no watermark, and event-time windows fire only when a watermark passes the window end. allowedLateness 0 only drops late records once watermarks exist."
      ],
      "concept": "missing-watermark-strategy",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/event-time/generating_watermarks/"
    },
    {
      "prompt": [
        "Kafka 파티션 0–3 중 파티션 3에 2시간째 데이터가 없다. 창 연산자 워터마크가 2시간 전에 멈춰 있고 다른 파티션은 계속 받는다. 적절한 조치는?",
        "Of Kafka partitions 0–3, partition 3 has had no data for 2 hours. The window operator's watermark is stuck at 2 hours ago while other partitions keep receiving. What fits?"
      ],
      "choices": [
        [
          "유휴 입력이 최솟값 워터마크를 붙잡고 있으므로 WatermarkStrategy에 withIdleness를 설정한다",
          "The idle input holds back the minimum watermark; configure withIdleness on the WatermarkStrategy"
        ],
        [
          "out-of-orderness를 더 크게 늘린다",
          "Increase the out-of-orderness bound"
        ],
        [
          "체크포인트를 끈다",
          "Disable checkpointing"
        ],
        [
          "창 연산자 병렬도를 늘린다",
          "Increase the window operator's parallelism"
        ]
      ],
      "explanation": [
        "워터마크는 입력 중 최솟값으로 진행되므로 데이터 없는 파티션이 전체를 멈춘다. withIdleness로 유휴 입력을 계산에서 빼야 한다. out-of-orderness를 늘리면 오히려 더 늦어진다.",
        "Watermarks advance by the minimum across inputs, so a silent partition stalls everything. withIdleness excludes idle inputs; a larger out-of-orderness bound only delays it more."
      ],
      "concept": "idle-source-watermark",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/event-time/generating_watermarks/"
    },
    {
      "prompt": [
        "체크포인트가 \"Checkpoint expired before completing\"로 반복 실패한다. 같은 시간대 UI는 backpressure HIGH와 긴 정렬(alignment) 시간을 보여 준다. 증거가 뒷받침하는 다음 단계는?",
        "Checkpoints keep failing with \"Checkpoint expired before completing\". At the same time the UI shows HIGH backpressure and long alignment durations. What next step does the evidence support?"
      ],
      "choices": [
        [
          "배압으로 배리어가 늦어지는 것으로 보이므로 병목 연산자를 찾고 unaligned 체크포인트나 버퍼 디블로팅을 검토한다",
          "Barriers appear delayed by backpressure; locate the bottleneck and consider unaligned checkpoints or buffer debloating"
        ],
        [
          "상태 백엔드가 손상되었으니 모든 체크포인트를 삭제한다",
          "The state backend is corrupt; delete all checkpoints"
        ],
        [
          "워터마크 지연을 늘린다",
          "Increase the watermark delay"
        ],
        [
          "최대 병렬도를 줄인다",
          "Reduce the max parallelism"
        ]
      ],
      "explanation": [
        "정렬된 체크포인트의 배리어는 데이터와 함께 흐르므로 배압 아래에서 늦어진다. 손상을 가리키는 증거는 없으며, 워터마크와 최대 병렬도는 배리어 진행과 무관하다.",
        "Aligned checkpoint barriers travel with the data and slow under backpressure. Nothing indicates corruption, and watermarks and max parallelism do not move barriers."
      ],
      "concept": "checkpoint-timeout-backpressure",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/ops/state/checkpointing_under_backpressure/"
    },
    {
      "prompt": [
        "UI 표: Source backpressured 95%·busy 3%, Map backpressured 90%·busy 8%, Sink backpressured 0%·busy 98%. 먼저 조사할 연산자는?",
        "UI: Source backpressured 95%, busy 3%; Map backpressured 90%, busy 8%; Sink backpressured 0%, busy 98%. Which operator should you investigate first?"
      ],
      "choices": [
        [
          "Sink",
          "The Sink"
        ],
        [
          "배압 비율이 가장 높은 Source",
          "The Source, with the highest backpressure"
        ],
        [
          "Map",
          "The Map"
        ],
        [
          "JobManager",
          "The JobManager"
        ]
      ],
      "explanation": [
        "배압이 높은 연산자는 하류를 기다리는 쪽이다. 배압 없이 바쁜 첫 하류 연산자, 즉 Sink가 병목일 가능성이 크다.",
        "A highly backpressured operator is waiting on downstream. The first downstream operator that is busy but not backpressured, the Sink, is the likely bottleneck."
      ],
      "concept": "backpressure-bottleneck",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/ops/monitoring/back_pressure/"
    },
    {
      "prompt": [
        "키 집계 연산자 16개 인스턴스 중 하나만 busy 100%이고 전체 기록의 70%를 받는다. 병렬도를 32로 올려도 그대로다. 가장 그럴듯한 해석은?",
        "One of 16 keyed-aggregation instances is 100% busy and receives 70% of records. Raising parallelism to 32 changes nothing. What is the most plausible reading?"
      ],
      "choices": [
        [
          "한 키가 트래픽을 지배하고, 한 키의 기록은 모두 한 인스턴스로 가므로 병렬도로 나눌 수 없다",
          "One key dominates; all records of a key go to one instance, so parallelism cannot split it"
        ],
        [
          "네트워크 버퍼가 부족하다",
          "Network buffers are too small"
        ],
        [
          "체크포인트가 너무 잦다",
          "Checkpoints are too frequent"
        ],
        [
          "워터마크가 늦다",
          "Watermarks are lagging"
        ]
      ],
      "explanation": [
        "병렬도를 올려도 한 인스턴스 편중이 그대로라면 키 쏠림을 의심해야 한다. 같은 키는 항상 한 인스턴스로 가므로 키 분할(솔팅)이나 사전 집계가 필요하다.",
        "If doubling parallelism leaves one instance overloaded, suspect key skew: a key always maps to one instance, so salting or pre-aggregation is needed."
      ],
      "concept": "hot-key-skew",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/execution/parallel/"
    },
    {
      "prompt": [
        "창 연산자의 numLateRecordsDropped 지표가 계속 오른다. 이 지표가 말하는 사실은?",
        "A window operator's numLateRecordsDropped metric keeps rising. What fact does it report?"
      ],
      "choices": [
        [
          "창 끝과 허용 지연이 지난 뒤 도착한 기록이 버려지고 있다",
          "Records arriving after window end plus allowed lateness are being dropped"
        ],
        [
          "체크포인트 중 기록이 유실되었다",
          "Records were lost during checkpoints"
        ],
        [
          "싱크가 쓰기를 거부했다",
          "The sink rejected writes"
        ],
        [
          "중복 기록이 제거되었다",
          "Duplicate records were removed"
        ]
      ],
      "explanation": [
        "이 지표는 창이 받아들일 수 없게 된 지연 기록을 센다. 지연 분포를 확인한 뒤 out-of-orderness·허용 지연을 조정하거나 사이드 출력으로 보존할지 정한다.",
        "The metric counts late records the window could no longer accept. Check the lateness distribution, then tune out-of-orderness or allowed lateness, or keep them with a side output."
      ],
      "concept": "late-records-dropped-metric",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/ops/metrics/"
    },
    {
      "prompt": [
        "리팩터링 후 세이브포인트 복원 실패: \"Cannot map checkpoint/savepoint state for operator ... to the new program\". 코드에 uid() 호출이 없다. 해석은?",
        "After a refactor, savepoint restore fails: \"Cannot map checkpoint/savepoint state for operator ... to the new program\". The code sets no uid(). What is the reading?"
      ],
      "choices": [
        [
          "자동 생성 연산자 ID가 바뀌어 상태를 매핑하지 못했다. 안정된 uid를 지정하고, 상태를 버릴 의도일 때만 allowNonRestoredState를 쓴다",
          "Auto-generated operator IDs changed so state could not be mapped; set stable uids, and use allowNonRestoredState only if dropping that state is intended"
        ],
        [
          "세이브포인트 경로가 틀렸다",
          "The savepoint path is wrong"
        ],
        [
          "병렬도를 늘려야 한다",
          "The parallelism must be increased"
        ],
        [
          "RocksDB 버전이 호환되지 않는다",
          "The RocksDB version is incompatible"
        ]
      ],
      "explanation": [
        "메시지는 파일을 읽은 뒤 연산자를 찾지 못한 상황이다. uid가 없으면 위상이 바뀔 때 ID도 바뀐다. allowNonRestoredState는 그 상태를 버리므로 수정 방법이 아니다.",
        "The message means the file was read but its operator was not found. Without uids, IDs change with the topology. allowNonRestoredState discards that state, so it is not a fix by itself."
      ],
      "concept": "operator-uid-savepoint-mapping",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/ops/state/savepoints/"
    },
    {
      "prompt": [
        "체크포인트 크기가 며칠째 선형으로 증가한다. 키는 다시 오지 않는 세션 ID이고, 상태 정리 코드나 TTL이 없다. 가장 타당한 진단은?",
        "Checkpoint size has grown linearly for days. Keys are session IDs that never recur, and there is no cleanup code or TTL. What is the most reasonable diagnosis?"
      ],
      "choices": [
        [
          "끝난 세션의 키 상태가 지워지지 않아 쌓인다. TTL을 두거나 타이머로 clear()한다",
          "Keyed state of finished sessions is never cleared; add TTL or clear() it from a timer"
        ],
        [
          "워터마크가 너무 빠르다",
          "Watermarks advance too fast"
        ],
        [
          "체크포인트 간격이 짧다",
          "The checkpoint interval is too short"
        ],
        [
          "병렬도가 낮다",
          "The parallelism is too low"
        ]
      ],
      "explanation": [
        "키가 계속 새로 생기고 정리가 없다면 상태는 무한히 늘어난다. 간격이나 병렬도를 바꿔도 보관할 키 수는 줄지 않는다.",
        "With ever-new keys and no cleanup, state grows without bound. Changing the interval or parallelism does not reduce the number of keys stored."
      ],
      "concept": "unbounded-keyed-state",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/state/"
    },
    {
      "prompt": [
        "EXACTLY_ONCE Kafka 싱크, 체크포인트 간격 60초. read_committed 소비자는 결과를 약 60초마다 몰아서 본다. 판단은?",
        "EXACTLY_ONCE Kafka sink, checkpoint interval 60 s. A read_committed consumer sees results in bursts about every 60 s. What is the judgment?"
      ],
      "choices": [
        [
          "예상된 동작이다. 트랜잭션은 체크포인트 완료 시 커밋된다",
          "Expected: transactions commit when a checkpoint completes"
        ],
        [
          "네트워크가 제한되고 있다",
          "The network is being throttled"
        ],
        [
          "싱크가 데이터를 잃고 있다",
          "The sink is losing data"
        ],
        [
          "워터마크가 60초 늦다",
          "Watermarks are 60 s late"
        ]
      ],
      "explanation": [
        "정확히 한 번 Kafka 싱크는 체크포인트 완료 시 트랜잭션을 커밋하므로 read_committed 쪽 가시성은 체크포인트 간격을 따른다. 유실이 아니라 지연이다.",
        "The exactly-once Kafka sink commits transactions on checkpoint completion, so read_committed visibility follows the checkpoint interval. It is latency, not loss."
      ],
      "concept": "kafka-sink-commit-latency",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/connectors/datastream/kafka/"
    }
  ]
} satisfies AuthoredLesson;
