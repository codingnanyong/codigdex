import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Flink의 시간 개념, 상태, 스냅샷, 구성 요소의 역할을 구체적으로 구분한다.",
    "Distinguish Flink's notions of time, state, snapshots and components by their concrete roles."
  ],
  "example": "events.keyBy(e -> e.userId)\n      .window(TumblingEventTimeWindows.of(Duration.ofMinutes(1)))\n      .sum(\"amount\");  // event time, keyed, 1-minute non-overlapping",
  "questions": [
    {
      "prompt": [
        "센서 기록의 타임스탬프는 09:00:05이고 Flink에는 09:00:40에 도착했다. 이벤트 시간 창은 어느 시각을 기준으로 이 기록을 배정할까?",
        "A sensor record carries timestamp 09:00:05 but reaches Flink at 09:00:40. Which time does an event-time window use to assign it?"
      ],
      "choices": [
        [
          "기록에 담긴 09:00:05",
          "The record's own 09:00:05 timestamp"
        ],
        [
          "연산자가 처리한 09:00:40",
          "09:00:40, when the operator processes it"
        ],
        [
          "창 결과가 내보내지는 시각",
          "The time the window result is emitted"
        ],
        [
          "가장 최근 체크포인트가 끝난 시각",
          "The time the latest checkpoint completed"
        ]
      ],
      "explanation": [
        "이벤트 시간은 기록이 실제로 발생한 시각이다. 도착·처리 시각(09:00:40)은 처리 시간이며, 이것을 쓰면 지연된 기록이 엉뚱한 창에 들어간다.",
        "Event time is when the record actually happened. The arrival/processing moment (09:00:40) is processing time; using it would place delayed records in the wrong window."
      ],
      "concept": "event-time-vs-processing-time",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/"
    },
    {
      "prompt": [
        "스트림에 시각 10:00인 워터마크가 흘렀다. 이 워터마크가 연산자에게 알리는 내용은?",
        "A watermark with time 10:00 flows through a stream. What does it tell downstream operators?"
      ],
      "choices": [
        [
          "이벤트 시간이 10:00에 도달했으며 그 이하 타임스탬프의 기록은 더 오지 않을 것으로 본다",
          "Event time has reached 10:00; no more records with timestamps at or before 10:00 are expected"
        ],
        [
          "10:00까지의 모든 결과가 싱크에 기록되었다",
          "All results up to 10:00 have been written to the sink"
        ],
        [
          "작업자 기계의 벽시계가 10:00이다",
          "The worker machine's wall clock reads 10:00"
        ],
        [
          "10:00에 체크포인트가 완료되었다",
          "A checkpoint completed at 10:00"
        ]
      ],
      "explanation": [
        "워터마크는 이벤트 시간의 진행을 선언하는 표식이다. 출력 완료, 벽시계, 체크포인트 완료를 뜻하지 않는다. 체크포인트 배리어는 별도 표식이다.",
        "A watermark declares progress in event time. It does not mean output was written, the wall-clock time, or a completed checkpoint; checkpoint barriers are a separate marker."
      ],
      "concept": "watermark-meaning",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/"
    },
    {
      "prompt": [
        "keyBy(userId) 다음 함수에서 ValueState<Long> total을 쓴다. total 값은 어떻게 나뉘어 저장될까?",
        "A function after keyBy(userId) uses ValueState<Long> total. How is that value scoped?"
      ],
      "choices": [
        [
          "현재 기록의 userId마다 별도의 값",
          "A separate value for each userId, the key of the current record"
        ],
        [
          "한 병렬 인스턴스 안의 모든 사용자가 공유하는 값 하나",
          "One value shared by every user in that parallel instance"
        ],
        [
          "모든 병렬 인스턴스가 공유하는 전역 값 하나",
          "One global value shared by all parallel instances"
        ],
        [
          "기록마다 새로 시작하고 바로 버려지는 값",
          "A value created per record and discarded right after"
        ]
      ],
      "explanation": [
        "키 상태는 현재 키에 묶인다. 같은 인스턴스가 여러 키를 처리해도 키마다 값이 따로 있다. 인스턴스 공유 값이라고 생각하기 쉽지만 그것은 키 상태가 아니다.",
        "Keyed state is scoped to the current key. Even when one instance processes many keys, each key has its own value; an instance-wide shared value is not keyed state."
      ],
      "concept": "keyed-state-scope",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/state/"
    },
    {
      "prompt": [
        "Flink 체크포인트의 주된 역할은?",
        "What is the main purpose of a Flink checkpoint?"
      ],
      "choices": [
        [
          "상태와 소스 읽기 위치의 일관된 스냅샷을 주기적으로 남겨 장애 시 자동 복구에 쓴다",
          "Periodically capture a consistent snapshot of state and source positions for automatic failure recovery"
        ],
        [
          "사용자에게 다시 보여 줄 출력 기록의 사본을 보관한다",
          "Keep a copy of output records to show users again"
        ],
        [
          "모든 입력 이벤트를 영구 로그로 기록한다",
          "Record every input event in a permanent log"
        ],
        [
          "작업 설정 파일을 백업한다",
          "Back up the job's configuration file"
        ]
      ],
      "explanation": [
        "체크포인트는 연산자 상태와 소스 위치를 함께 저장한다. 입력 자체를 보관하지 않으므로 재생 가능한 소스가 장애 이후 입력을 다시 제공해야 한다.",
        "A checkpoint stores operator state together with source positions. It does not store the input itself; a replayable source must supply input after the restored position."
      ],
      "concept": "checkpoint-purpose",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/stateful-stream-processing/"
    },
    {
      "prompt": [
        "코드 업그레이드를 위해 작업을 계획적으로 멈췄다가 상태를 유지한 채 다시 시작하려 한다. 이런 운영을 위해 설계된 스냅샷은?",
        "You plan to stop a job for a code upgrade and restart it with its state. Which snapshot is designed for this planned operation?"
      ],
      "choices": [
        [
          "사용자가 트리거하고 소유하는 세이브포인트",
          "A savepoint, triggered and owned by the user"
        ],
        [
          "Flink가 필요 없어지면 삭제하는 자동 체크포인트",
          "An automatic checkpoint that Flink deletes once no longer needed"
        ],
        [
          "JobManager 로그 파일",
          "The JobManager log file"
        ],
        [
          "소스를 처음부터 다시 읽기",
          "Rereading the source from the beginning"
        ]
      ],
      "explanation": [
        "세이브포인트는 업그레이드·재배포·병렬도 변경 같은 계획된 운영용으로 사용자가 만들고 관리한다. 자동 체크포인트는 장애 복구용이고 기본적으로 Flink가 수명을 관리한다.",
        "Savepoints are user-created and user-managed for planned upgrades, redeployments and rescaling. Automatic checkpoints serve failure recovery, and Flink manages their lifecycle by default."
      ],
      "concept": "savepoint-vs-checkpoint",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/ops/state/checkpoints_vs_savepoints/"
    },
    {
      "prompt": [
        "Flink 클러스터에서 작업 스케줄링과 체크포인트 조율을 맡는 구성 요소는?",
        "Which Flink component schedules tasks and coordinates checkpoints?"
      ],
      "choices": [
        [
          "JobManager",
          "The JobManager"
        ],
        [
          "TaskManager",
          "A TaskManager"
        ],
        [
          "태스크 슬롯",
          "A task slot"
        ],
        [
          "상태 백엔드",
          "The state backend"
        ]
      ],
      "explanation": [
        "JobManager가 스케줄링, 장애 대응, 체크포인트 조율을 맡는다. TaskManager는 슬롯에서 실제 태스크를 실행하고, 상태 백엔드는 상태를 보관하는 방식이다.",
        "The JobManager handles scheduling, failure reaction and checkpoint coordination. TaskManagers execute tasks in slots; a state backend defines how state is held."
      ],
      "concept": "jobmanager-taskmanager-roles",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/flink-architecture/"
    },
    {
      "prompt": [
        "09:00–09:01, 09:01–09:02처럼 겹치지 않는 1분 단위 이벤트 수가 필요하다. 어떤 창을 쓸까?",
        "You need event counts for 09:00–09:01, 09:01–09:02 and so on, with no overlap. Which window assigner fits?"
      ],
      "choices": [
        [
          "1분 텀블링 이벤트 시간 창",
          "1-minute tumbling event-time windows"
        ],
        [
          "크기 1분, 30초마다 미끄러지는 슬라이딩 창",
          "Sliding windows of 1 minute advancing every 30 seconds"
        ],
        [
          "간격 1분의 세션 창",
          "Session windows with a 1-minute gap"
        ],
        [
          "트리거 없는 글로벌 창",
          "A global window without a trigger"
        ]
      ],
      "explanation": [
        "텀블링 창은 고정 크기로 겹치지 않아 각 기록이 정확히 한 창에 들어간다. 슬라이딩 창은 겹치므로 같은 기록이 두 번 집계되고, 세션 창은 활동 간격에 따라 길이가 달라진다.",
        "Tumbling windows have a fixed size and do not overlap, so each record lands in exactly one window. Sliding windows overlap and count records twice; session windows vary with activity gaps."
      ],
      "concept": "tumbling-window",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/"
    },
    {
      "prompt": [
        "연산자의 현재 워터마크는 10:05이다. 타임스탬프 10:03인 기록이 지금 도착했다. Flink 관점에서 이 기록은?",
        "An operator's current watermark is 10:05. A record with timestamp 10:03 arrives now. How does Flink regard it?"
      ],
      "choices": [
        [
          "워터마크보다 이른 타임스탬프를 가진 지연(late) 기록",
          "A late record, because its timestamp is behind the watermark"
        ],
        [
          "방금 도착했으므로 정시 기록",
          "An on-time record, because it just arrived"
        ],
        [
          "작업을 실패시키는 잘못된 기록",
          "An invalid record that fails the job"
        ],
        [
          "자동으로 제거되는 중복 기록",
          "A duplicate that is removed automatically"
        ]
      ],
      "explanation": [
        "지연 여부는 도착 시각이 아니라 타임스탬프와 현재 워터마크를 비교해 정한다. 지연 기록은 작업 실패나 중복 처리 대상이 아니며, 허용 지연·사이드 출력 정책에 따라 처리된다.",
        "Lateness compares the timestamp with the current watermark, not the arrival moment. Late records do not fail the job and are not duplicates; allowed lateness and side outputs decide what happens."
      ],
      "concept": "late-record-definition",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/"
    },
    {
      "prompt": [
        "실행 중 키 상태를 JVM 힙에 둘지, 내장 RocksDB 저장소에 둘지 결정하는 설정은?",
        "Which setting decides whether a job's working keyed state lives on the JVM heap or in an embedded RocksDB store?"
      ],
      "choices": [
        [
          "상태 백엔드",
          "The state backend"
        ],
        [
          "체크포인트 저장소",
          "The checkpoint storage"
        ],
        [
          "재시작 전략",
          "The restart strategy"
        ],
        [
          "워터마크 전략",
          "The watermark strategy"
        ]
      ],
      "explanation": [
        "상태 백엔드는 실행 중 상태의 보관 위치와 방식을 정한다. 체크포인트 저장소는 스냅샷을 영구 저장할 위치를 정할 뿐 실행 중 상태 위치를 정하지 않는다.",
        "The state backend defines where and how working state is held. Checkpoint storage only defines where snapshots are persisted, not where live state lives."
      ],
      "concept": "state-backend-role",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/ops/state/state_backends/"
    },
    {
      "prompt": [
        "사용자별 누적 합계 함수 앞에 keyBy(userId)가 필요한 이유는?",
        "Why must a per-user running-total function come after keyBy(userId)?"
      ],
      "choices": [
        [
          "한 사용자의 모든 기록을 그 사용자의 상태를 가진 같은 병렬 인스턴스로 보내기 위해",
          "To route all of a user's records to the same parallel instance that holds that user's state"
        ],
        [
          "기록을 이벤트 시간 순서로 정렬하기 위해",
          "To sort records into event-time order"
        ],
        [
          "중복 기록을 자동으로 제거하기 위해",
          "To remove duplicate records automatically"
        ],
        [
          "병렬도를 1로 줄이기 위해",
          "To reduce the parallelism to 1"
        ]
      ],
      "explanation": [
        "keyBy는 키로 분할해 같은 키를 같은 인스턴스로 보낸다. 정렬·중복 제거를 하지 않고, 병렬도도 유지된다.",
        "keyBy partitions by key so equal keys reach the same instance. It does not sort or deduplicate, and parallelism is preserved."
      ],
      "concept": "keyby-partitioning",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/overview/"
    }
  ]
} satisfies AuthoredLesson;
