import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 설정·타임라인·입력 예시에서 워터마크, 창, 상태, 복구 결과를 예측한다.",
    "Predict watermark, window, state and recovery outcomes from small configurations, timelines and inputs."
  ],
  "example": "WatermarkStrategy\n  .<Event>forBoundedOutOfOrderness(Duration.ofSeconds(3))\n  .withTimestampAssigner((e, t) -> e.ts);\n// max ts seen 12:00:14  ->  watermark ~ 12:00:11",
  "questions": [
    {
      "prompt": [
        "워터마크 전략은 5초 bounded out-of-orderness다. 지금까지 본 최대 타임스탬프가 12:00:20이면 워터마크는 대략? (구현상 1ms 차이는 무시)",
        "The strategy is bounded out-of-orderness of 5 s. If the maximum timestamp seen so far is 12:00:20, what is the watermark roughly? (Ignore the implementation's 1 ms offset.)"
      ],
      "choices": [
        [
          "약 12:00:15",
          "About 12:00:15"
        ],
        [
          "약 12:00:25",
          "About 12:00:25"
        ],
        [
          "12:00:20",
          "12:00:20"
        ],
        [
          "지금까지 본 가장 이른 타임스탬프",
          "The earliest timestamp seen so far"
        ]
      ],
      "explanation": [
        "이 전략은 최대 타임스탬프에서 허용 지연만큼 뺀다. 더하면 미래로 앞서 나가 정상 기록까지 지연으로 만들고, 가장 이른 값을 쓰면 시간이 거의 진행하지 않는다.",
        "This strategy subtracts the allowed delay from the maximum timestamp. Adding it would run ahead and mark normal records late; using the earliest value would barely advance time."
      ],
      "concept": "bounded-out-of-orderness-arithmetic",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/event-time/built_in/"
    },
    {
      "prompt": [
        "창 [12:00:00, 12:00:10), out-of-orderness 3초, 기본 이벤트 시간 트리거. 기록이 12:00:09, 12:00:11, 12:00:14 순으로 오고 각 기록 뒤 워터마크가 나간다고 하자. 창을 처음 실행시키는 기록은?",
        "Window [12:00:00, 12:00:10), out-of-orderness 3 s, default event-time trigger. Records arrive as 12:00:09, 12:00:11, 12:00:14, with a watermark emitted after each. Which record first makes the window fire?"
      ],
      "choices": [
        [
          "12:00:14 기록",
          "The 12:00:14 record"
        ],
        [
          "12:00:11 기록",
          "The 12:00:11 record"
        ],
        [
          "12:00:09 기록",
          "The 12:00:09 record"
        ],
        [
          "어떤 기록도 아님. 벽시계로 10초가 지나야 한다",
          "None; 10 wall-clock seconds must pass"
        ]
      ],
      "explanation": [
        "12:00:11 뒤 워터마크는 약 12:00:08로 창 끝에 못 미친다. 12:00:14 뒤 약 12:00:11이 되어 창 끝을 넘는다. 이벤트 시간 창은 벽시계가 아니라 워터마크로 실행된다.",
        "After 12:00:11 the watermark is about 12:00:08, short of the window end. After 12:00:14 it is about 12:00:11, past the end. Event-time windows fire on watermarks, not wall-clock time."
      ],
      "concept": "window-firing-by-watermark",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/"
    },
    {
      "prompt": [
        "크기 10분, 5분마다 미끄러지는 슬라이딩 창(정각 기준 정렬)에서 09:07 기록은 어느 창에 들어갈까?",
        "With sliding windows of size 10 min and slide 5 min, aligned to the hour, which windows receive a record at 09:07?"
      ],
      "choices": [
        [
          "[09:00, 09:10)과 [09:05, 09:15)",
          "[09:00, 09:10) and [09:05, 09:15)"
        ],
        [
          "[09:05, 09:15)만",
          "Only [09:05, 09:15)"
        ],
        [
          "[09:00, 09:10)만",
          "Only [09:00, 09:10)"
        ],
        [
          "[09:07, 09:17)",
          "[09:07, 09:17)"
        ]
      ],
      "explanation": [
        "크기가 간격의 두 배라 각 기록은 두 창에 속한다. 창 시작은 기록 시각이 아니라 간격 경계에 정렬된다.",
        "Size is twice the slide, so each record belongs to two windows. Window starts align to slide boundaries, not to the record's own timestamp."
      ],
      "concept": "sliding-window-assignment",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/"
    },
    {
      "prompt": [
        "간격 30분 세션 창. 한 사용자의 기록이 10:00, 10:20, 11:00에 있다. 결과 세션은?",
        "Session windows with a 30-minute gap. One user has records at 10:00, 10:20 and 11:00. What sessions result?"
      ],
      "choices": [
        [
          "{10:00, 10:20}과 {11:00} 두 세션",
          "Two sessions: {10:00, 10:20} and {11:00}"
        ],
        [
          "세 기록 모두 한 세션",
          "One session with all three records"
        ],
        [
          "기록마다 하나씩 세 세션",
          "Three sessions, one per record"
        ],
        [
          "{10:00}과 {10:20, 11:00} 두 세션",
          "Two sessions: {10:00} and {10:20, 11:00}"
        ]
      ],
      "explanation": [
        "10:00과 10:20 사이 20분은 간격보다 짧아 합쳐진다. 10:20과 11:00 사이 40분은 간격을 넘으므로 새 세션이 시작된다.",
        "The 20 minutes between 10:00 and 10:20 is under the gap, so they merge. The 40 minutes between 10:20 and 11:00 exceeds it, so a new session starts."
      ],
      "concept": "session-window-gap",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/"
    },
    {
      "prompt": [
        "창 [10:00, 10:05), allowedLateness 2분, 기본 이벤트 시간 트리거. 워터마크가 10:06일 때 10:04 기록이 도착한다. 결과는?",
        "Window [10:00, 10:05), allowedLateness 2 min, default event-time trigger. With the watermark at 10:06, a 10:04 record arrives. What happens?"
      ],
      "choices": [
        [
          "창에 추가되고 갱신된 결과로 창이 다시 실행된다",
          "It is added and the window fires again with an updated result"
        ],
        [
          "조용히 버려진다",
          "It is dropped silently"
        ],
        [
          "창에 넣지 않고 사이드 출력으로만 보낸다",
          "It goes only to a side output, not the window"
        ],
        [
          "10:07까지 보관했다가 한 번만 내보낸다",
          "It is held until 10:07 and emitted once"
        ]
      ],
      "explanation": [
        "워터마크 10:06은 창 끝 + 허용 지연(10:07)보다 이르므로 창 상태가 아직 남아 있다. 기본 트리거는 늦은 기록마다 다시 실행한다. 버림이나 사이드 출력은 10:07 이후 경우다.",
        "Watermark 10:06 is before window end plus lateness (10:07), so the window state still exists, and the default trigger fires again for each late record. Dropping or side output applies only after 10:07."
      ],
      "concept": "allowed-lateness-late-firing",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/"
    },
    {
      "prompt": [
        "keyBy(key) 뒤 ValueState로 키별 합계를 내보낸다. 입력이 (a,3), (b,5), (a,4) 순일 때 출력 값은 차례로?",
        "After keyBy(key), a function emits a per-key running sum from ValueState. Inputs are (a,3), (b,5), (a,4). What values are emitted, in order?"
      ],
      "choices": [
        [
          "3, 5, 7",
          "3, 5, 7"
        ],
        [
          "3, 8, 12",
          "3, 8, 12"
        ],
        [
          "3, 5, 4",
          "3, 5, 4"
        ],
        [
          "3, 5, 12",
          "3, 5, 12"
        ]
      ],
      "explanation": [
        "a와 b는 각자 값을 갖는다. 세 번째 기록은 a의 기존 3에 4를 더해 7이다. 3, 8, 12는 키 구분 없는 전역 합계, 3, 5, 4는 상태를 쓰지 않은 결과다.",
        "a and b each have their own value; the third record adds 4 to a's 3, giving 7. 3, 8, 12 is a global sum ignoring keys; 3, 5, 4 ignores state."
      ],
      "concept": "keyed-running-sum",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/state/"
    },
    {
      "prompt": [
        "체크포인트 간격 60초, 10:00과 10:01에 완료. 10:01:40에 장애가 났고 소스는 재생 가능하다. 복구 동작은?",
        "Checkpoints every 60 s completed at 10:00 and 10:01. A failure occurs at 10:01:40; the source is replayable. What does recovery do?"
      ],
      "choices": [
        [
          "10:01 체크포인트 상태를 복원하고 그때 기록된 소스 위치부터 약 40초 분량을 다시 처리한다",
          "Restore state from the 10:01 checkpoint and rewind the source to its recorded positions, reprocessing about 40 s of input"
        ],
        [
          "10:01:40 지점부터 재처리 없이 이어 간다",
          "Continue exactly from 10:01:40 with no reprocessing"
        ],
        [
          "10:00 체크포인트에서 복원한다",
          "Restore from the 10:00 checkpoint"
        ],
        [
          "빈 상태로 소스 처음부터 시작한다",
          "Start from empty state at the source's beginning"
        ]
      ],
      "explanation": [
        "가장 최근 완료 체크포인트가 기준이다. 그 이후 진행은 저장되지 않았으므로 소스를 되감아 다시 처리한다. 장애 순간부터 바로 잇는 것은 불가능하다.",
        "Recovery uses the latest completed checkpoint. Progress after it was not saved, so the source rewinds and the gap is reprocessed; resuming at the failure instant is not possible."
      ],
      "concept": "checkpoint-recovery-replay",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/stateful-stream-processing/"
    },
    {
      "prompt": [
        "maxParallelism 128인 작업의 세이브포인트를 병렬도 4에서 8로 바꿔 복원한다. 키 상태는?",
        "A job with maxParallelism 128 is restored from a savepoint with parallelism changed from 4 to 8. What happens to keyed state?"
      ],
      "choices": [
        [
          "키 그룹이 8개 인스턴스에 재분배되어 정상 복원된다",
          "Key groups are redistributed across 8 instances and state restores normally"
        ],
        [
          "병렬도는 바꿀 수 없어 복원이 거부된다",
          "Restore is rejected because parallelism cannot change"
        ],
        [
          "키를 직접 다시 해시해야만 복원된다",
          "It restores only after you rehash keys manually"
        ],
        [
          "병렬도를 128로 올려야만 복원된다",
          "It restores only if parallelism is set to 128"
        ]
      ],
      "explanation": [
        "키 상태는 최대 병렬도만큼의 키 그룹으로 나뉘어 저장된다. 최대 병렬도 이하라면 병렬도를 바꿔도 키 그룹이 자동 재분배된다.",
        "Keyed state is stored in key groups, one per unit of max parallelism. Any parallelism up to that maximum redistributes key groups automatically."
      ],
      "concept": "rescaling-key-groups",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/execution/parallel/"
    },
    {
      "prompt": [
        "상태 TTL 1시간, 갱신 유형 OnCreateAndWrite(기본), 만료 값은 반환 안 함(NeverReturnExpired). 08:00에 쓰고 08:50에 읽은 뒤 09:10에 다시 읽으면?",
        "State TTL 1 hour, update type OnCreateAndWrite (default), NeverReturnExpired. A value is written at 08:00, read at 08:50, then read again at 09:10. What does the 09:10 read return?"
      ],
      "choices": [
        [
          "만료되어 값이 없다",
          "Nothing; the value has expired"
        ],
        [
          "08:50 읽기가 수명을 연장해 값을 반환한다",
          "The value, because the 08:50 read extended its lifetime"
        ],
        [
          "다음 전체 체크포인트 전까지는 값을 반환한다",
          "The value, until the next full checkpoint cleans it up"
        ],
        [
          "예외를 던진다",
          "An exception"
        ]
      ],
      "explanation": [
        "OnCreateAndWrite에서는 읽기가 TTL을 갱신하지 않으므로 08:00+1시간=09:00에 만료된다. NeverReturnExpired는 정리 전이라도 만료 값을 돌려주지 않는다.",
        "With OnCreateAndWrite, reads do not refresh TTL, so it expires at 08:00 + 1 h = 09:00. NeverReturnExpired hides expired values even before physical cleanup."
      ],
      "concept": "state-ttl-update-type",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/state/"
    },
    {
      "prompt": [
        "KeyedProcessFunction에서 키 k의 기록 세 개가 각각 12:00:00 이벤트 시간 타이머를 등록했다. 워터마크가 12:00:00을 넘으면 k의 onTimer는 몇 번 호출될까?",
        "In a KeyedProcessFunction, three records of key k each register an event-time timer for 12:00:00. When the watermark passes 12:00:00, how many times is onTimer called for k?"
      ],
      "choices": [
        [
          "한 번",
          "Once"
        ],
        [
          "세 번",
          "Three times"
        ],
        [
          "직접 삭제하지 않으면 0번",
          "Zero, unless the timers are deleted first"
        ],
        [
          "병렬 인스턴스 전체 키에 대해 한 번",
          "Once per parallel instance for all keys"
        ]
      ],
      "explanation": [
        "타이머는 키와 타임스탬프 조합당 하나로 중복 제거된다. 같은 키·시각을 여러 번 등록해도 한 번만 호출되며, 다른 키의 타이머와는 별개다.",
        "Timers are deduplicated per key and timestamp, so repeated registrations for the same key and time fire once; other keys' timers are separate."
      ],
      "concept": "timer-deduplication",
      "reference": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/process_function/"
    }
  ]
} satisfies AuthoredLesson;
