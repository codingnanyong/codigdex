import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "배치·스트림의 시간·재처리·상태 경계를 검증합니다.",
    "Verify time, replay and state boundaries in batch and streaming."
  ],
  "example": "event time window [10:00,10:05); late events follow explicit allowed-lateness policy",
  "questions": [
    {
      "prompt": [
        "10:04 이벤트가 10:07에 도착했다. 이벤트 시간 창 [10:00,10:05) 처리에서 검증할 것은?",
        "An event at 10:04 arrives at 10:07. For event-time window [10:00,10:05), what needs checking?"
      ],
      "choices": [
        [
          "지연 허용·트리거 정책에 따른 반영",
          "Inclusion under allowed-lateness and trigger policies"
        ],
        [
          "항상 10:05 이후 창으로 강제 이동",
          "Always force it into a later event-time window"
        ],
        [
          "도착이 늦으면 원래 시각 삭제",
          "Erase event time when arrival is late"
        ],
        [
          "모든 늦은 행이 자동 정답",
          "Assume every late row is handled correctly"
        ]
      ],
      "explanation": [
        "이벤트 시각과 도착 시각은 달라 명시적 지연 정책이 필요합니다.",
        "Event and arrival times differ, requiring an explicit late-data policy."
      ],
      "concept": "stream-late-policy",
      "reference": "https://beam.apache.org/documentation/programming-guide/#windowing"
    },
    {
      "prompt": [
        "워터마크가 창 끝을 지났다. 데이터가 절대 더 오지 않는다는 뜻인가?",
        "A watermark passes the window end. Does that prove no more data can arrive?"
      ],
      "choices": [
        [
          "아니다. 지연 데이터 가능성을 다뤄야 한다",
          "No; late-data possibilities still need handling"
        ],
        [
          "그렇다. 모든 원천이 정지했다",
          "Yes; every source has stopped"
        ],
        [
          "그렇다. 누락은 불가능",
          "Yes; omissions are impossible"
        ],
        [
          "그렇다. 모든 이벤트가 정렬됐다",
          "Yes; all events are sorted"
        ]
      ],
      "explanation": [
        "워터마크는 진행 추정이지 미래 사건 부재의 절대 보증이 아닙니다.",
        "A watermark estimates progress rather than guaranteeing no future late event."
      ],
      "concept": "stream-watermark-limit",
      "reference": "https://beam.apache.org/documentation/programming-guide/#windowing"
    },
    {
      "prompt": [
        "스트림 결과와 야간 배치를 비교한다. 검증 전 맞춰야 할 것은?",
        "Streaming results are compared with a nightly batch. What must align first?"
      ],
      "choices": [
        [
          "구간·시간대·중복·지연 데이터 규칙",
          "Intervals, time zones, deduplication and late-data rules"
        ],
        [
          "프로세스 ID만",
          "Only process IDs"
        ],
        [
          "메모리 사용량만",
          "Only memory use"
        ],
        [
          "로그 파일 크기만",
          "Only log-file sizes"
        ]
      ],
      "explanation": [
        "같은 의미의 자료를 비교해야 차이가 유효합니다.",
        "Comparisons require equivalent data semantics."
      ],
      "concept": "stream-batch-reconcile",
      "reference": "https://beam.apache.org/documentation/programming-guide/#windowing"
    },
    {
      "prompt": [
        "at-least-once 입력을 외부 DB로 쓴다. 중복 없는 결과 검증은?",
        "At-least-once input writes to an external DB. How should duplicate-free results be verified?"
      ],
      "choices": [
        [
          "장애·재전달을 유발하고 키 기반 최종 효과 검사",
          "Inject failures and redelivery, then check key-based final effects"
        ],
        [
          "메시지 첫 전달만 검사",
          "Test only first delivery"
        ],
        [
          "러너 이름만 확인",
          "Check only the runner name"
        ],
        [
          "재시도 설정을 무시",
          "Ignore retry configuration"
        ]
      ],
      "explanation": [
        "전달 보장과 외부 쓰기의 멱등성은 별도입니다.",
        "Delivery guarantees differ from idempotency of external writes."
      ],
      "concept": "stream-external-effect",
      "reference": "https://beam.apache.org/documentation/programming-guide/#windowing"
    },
    {
      "prompt": [
        "상태 저장 집계가 재시작된다. 복구 검증은?",
        "A stateful aggregation restarts. What recovery check is needed?"
      ],
      "choices": [
        [
          "체크포인트·입력 재생과 집계 일관성",
          "Checkpoint recovery, input replay and aggregate consistency"
        ],
        [
          "프로세스 시작만",
          "Only process startup"
        ],
        [
          "출력 파일 존재만",
          "Only output-file existence"
        ],
        [
          "메모리 해제만",
          "Only memory release"
        ]
      ],
      "explanation": [
        "저장 상태와 다시 읽은 입력이 함께 맞아야 합니다.",
        "Recovered state must agree with replayed input."
      ],
      "concept": "stream-state-recovery",
      "reference": "https://beam.apache.org/documentation/programming-guide/#windowing"
    },
    {
      "prompt": [
        "키 하나에 데이터가 몰려 전체가 늦어진다. 검증할 것은?",
        "One key dominates data and slows processing. What should be examined?"
      ],
      "choices": [
        [
          "키 편향과 재분할·집계 정확성",
          "Key skew and correctness under repartitioning or reaggregation"
        ],
        [
          "배치 이름 길이",
          "Batch-name length"
        ],
        [
          "모든 키를 삭제",
          "Deleting every key"
        ],
        [
          "타임스탬프 문자열만",
          "Only timestamp strings"
        ]
      ],
      "explanation": [
        "분산 처리에서도 한 키의 병목과 의미 보존을 함께 확인합니다.",
        "Check hot-key bottlenecks and semantic preservation together."
      ],
      "concept": "stream-hot-key",
      "reference": "https://beam.apache.org/documentation/programming-guide/#windowing"
    },
    {
      "prompt": [
        "스트림 업데이트 출력을 append로 합산하자 같은 창 값이 누적됐다. 검증할 계약은?",
        "Appending streaming updates causes the same window's totals to accumulate. What contract needs checking?"
      ],
      "choices": [
        [
          "출력이 증분인지 대체값인지와 목적지 갱신 방식",
          "Whether outputs are deltas or replacements, and sink update semantics"
        ],
        [
          "메시지 압축만",
          "Only message compression"
        ],
        [
          "큐 보관 기간만",
          "Only queue retention"
        ],
        [
          "로그 심각도만",
          "Only log severity"
        ]
      ],
      "explanation": [
        "창 결과 갱신을 새 독립 사실로 오해하면 중복 합산됩니다.",
        "Treating window revisions as new independent facts double-counts them."
      ],
      "concept": "stream-update-semantics",
      "reference": "https://beam.apache.org/documentation/programming-guide/#windowing"
    },
    {
      "prompt": [
        "지난달 데이터를 backfill하는 동안 실시간도 돈다. 경계 검증은?",
        "A last-month backfill runs alongside live processing. What should be verified?"
      ],
      "choices": [
        [
          "겹침 구간·키 충돌·일관된 공개 상태",
          "Overlapping intervals, key conflicts and consistent publication"
        ],
        [
          "두 작업 이름만 다르게",
          "Only make job names different"
        ],
        [
          "둘 다 모든 파티션 삭제",
          "Let both delete every partition"
        ],
        [
          "실시간 결과를 무조건 무시",
          "Always ignore live results"
        ]
      ],
      "explanation": [
        "재처리와 현재 처리의 쓰기 범위를 조정해야 합니다.",
        "Coordinate write scopes between replay and live processing."
      ],
      "concept": "stream-backfill-overlap",
      "reference": "https://beam.apache.org/documentation/programming-guide/#windowing"
    },
    {
      "prompt": [
        "늦은 수정은 7일까지 반영해야 한다. 상태 보관 검증은?",
        "Late corrections must be accepted for seven days. What retention needs verification?"
      ],
      "choices": [
        [
          "지연 허용·상태 만료·원천 재생 가능 기간",
          "Allowed lateness, state expiry and source replay retention"
        ],
        [
          "CPU 코어 수만",
          "Only CPU core count"
        ],
        [
          "로그 줄 수만",
          "Only log-line count"
        ],
        [
          "앱 버전 이름만",
          "Only app version names"
        ]
      ],
      "explanation": [
        "요구된 수정 기간 전체를 처리할 상태와 입력이 필요합니다.",
        "State and inputs must support the entire correction window."
      ],
      "concept": "stream-retention",
      "reference": "https://beam.apache.org/documentation/programming-guide/#windowing"
    },
    {
      "prompt": [
        "스트림 입력이 처리보다 빨라진다. 검증할 운영 지표는?",
        "Stream input becomes faster than processing. Which operational signals matter?"
      ],
      "choices": [
        [
          "적체·이벤트 시간 지연·처리량과 자원",
          "Backlog, event-time lag, throughput and resources"
        ],
        [
          "프로세스 생존만",
          "Only process liveness"
        ],
        [
          "최근 로그 한 줄만",
          "Only the latest log line"
        ],
        [
          "원천 데이터 종류만",
          "Only source data type"
        ]
      ],
      "explanation": [
        "살아 있는 프로세스도 계속 뒤처질 수 있습니다.",
        "A live process can still fall progressively behind."
      ],
      "concept": "stream-backpressure",
      "reference": "https://beam.apache.org/documentation/programming-guide/#windowing"
    }
  ]
} satisfies AuthoredLesson;
