import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "OpenTelemetry 경계 조건과 실패 의미를 판단한다.",
    "Reason about OpenTelemetry limits and failure semantics."
  ],
  "example": "sampling != durability",
  "questions": [
    {
      "prompt": [
        "head sampling 뒤 tail sampler가 받은 자료는 아래와 같다. tail 단계가 보존할 수 있는 오류 trace의 최대 개수는?\n\nOriginal requests: 100 error traces\nHead stage retained: 7 of these errors\nThe other 93 were not exported; no alternate source exists.",
        "The tail sampler receives the data below after head sampling. What is the maximum number of error traces the tail stage can retain?\n\nOriginal requests: 100 error traces\nHead stage retained: 7 of these errors\nThe other 93 were not exported; no alternate source exists."
      ],
      "choices": [
        [
          "7",
          "7"
        ],
        [
          "100",
          "100"
        ],
        [
          "93",
          "93"
        ],
        [
          "0",
          "0"
        ]
      ],
      "explanation": [
        "tail 단계는 도달하지 않은 trace를 복원하지 못하므로 최대 7개입니다.",
        "Tail sampling cannot reconstruct traces it never receives, so at most seven remain."
      ],
      "concept": "opentelemetry-l4-q1",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "Collector에 메모리 큐만 있고 미전송 항목 200개가 남은 채 프로세스가 강제 종료됐다. 재시작 뒤 필요한 확인은?\n\nNo persistent queue or upstream replay exists.",
        "A Collector has only an in-memory queue and is terminated with 200 unsent items. What must be checked after restart?\n\nNo persistent queue or upstream replay exists."
      ],
      "choices": [
        [
          "미전송 자료 유실과 전체 경로 손실 범위",
          "Loss of unsent data and end-to-end loss scope"
        ],
        [
          "200개가 반드시 자동 복원",
          "All 200 are guaranteed to return"
        ],
        [
          "큐가 있었다는 이유로 유실 0 선언",
          "Declare zero loss because a queue existed"
        ],
        [
          "backend의 과거 데이터를 삭제",
          "Delete backend history"
        ]
      ],
      "explanation": [
        "메모리 버퍼는 프로세스 종료 후 보존을 보장하지 않습니다.",
        "An in-memory buffer does not guarantee survival after process termination."
      ],
      "concept": "opentelemetry-l4-q2",
      "reference": "https://opentelemetry.io/docs/collector/configuration/"
    },
    {
      "prompt": [
        "backend가 저장한 응답을 Collector가 받지 못해 같은 batch를 재전송했다. 가능한 결과는?\n\nThis path does not promise deduplication or exactly-once storage.",
        "The backend stores a batch but its response is lost, so the Collector retries it. What outcome is possible?\n\nThis path does not promise deduplication or exactly-once storage."
      ],
      "choices": [
        [
          "동일 관측의 중복 저장",
          "Duplicate storage of the same observations"
        ],
        [
          "첫 저장이 반드시 자동 취소",
          "The first storage must automatically roll back"
        ],
        [
          "원본 요청이 자동 두 번 실행",
          "The original business request automatically runs twice"
        ],
        [
          "backend가 언제나 중복을 완벽 제거",
          "The backend always perfectly deduplicates"
        ]
      ],
      "explanation": [
        "전송 재시도와 최종 저장의 중복 제거는 다른 보장입니다.",
        "Transport retries and final-storage deduplication are different guarantees."
      ],
      "concept": "opentelemetry-l4-q3",
      "reference": "https://opentelemetry.io/docs/collector/configuration/"
    },
    {
      "prompt": [
        "결제 토큰을 baggage에 넣고 외부 서비스로 요청한다. 전파 전에 필요한 경계는?\n\nThe downstream recipient is outside the token's authorized scope.",
        "A payment token is placed in baggage before calling an external service. Which boundary is needed before propagation?\n\nThe downstream recipient is outside the token's authorized scope."
      ],
      "choices": [
        [
          "허용 목록·민감값 제거와 외부 전파 거부 시험",
          "Allowlisting, sensitive-value removal, and denied-external-propagation tests"
        ],
        [
          "baggage 이름만 길게 변경",
          "Only make the baggage name longer"
        ],
        [
          "trace ID와 토큰을 같은 값으로 변경",
          "Make the token equal the trace ID"
        ],
        [
          "모든 baggage를 로그에 기록",
          "Log all baggage"
        ]
      ],
      "explanation": [
        "전파되는 컨텍스트는 권한 없는 외부로도 갈 수 있으므로 내용과 경계를 제한해야 합니다.",
        "Propagated context can reach unauthorized destinations; constrain its contents and boundary."
      ],
      "concept": "opentelemetry-l4-q4",
      "reference": "https://opentelemetry.io/docs/concepts/context-propagation/"
    },
    {
      "prompt": [
        "trace에는 성공 요청이 없지만 별도 요청 counter는 성공 900건을 기록한다. 가능한 설명은?\n\nThe trace path retains only errors under its configured sampling policy.",
        "No successful traces appear, while an independent request counter records 900 successes. Which explanation is consistent?\n\nThe trace path retains only errors under its configured sampling policy."
      ],
      "choices": [
        [
          "오류 중심 sampling으로 성공 trace가 제외됨",
          "Error-focused sampling excluded successful traces"
        ],
        [
          "성공 900건은 반드시 허위",
          "All 900 successes must be false"
        ],
        [
          "counter가 trace를 자동 생성",
          "The counter automatically creates traces"
        ],
        [
          "성공 요청은 항상 trace가 필수",
          "Every successful request must always have a stored trace"
        ]
      ],
      "explanation": [
        "선별된 trace 집합을 전체 요청의 완전한 기록으로 간주하면 안 됩니다.",
        "Do not treat selected traces as a complete record of all requests."
      ],
      "concept": "opentelemetry-l4-q5",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "span 상태는 OK지만 주문 저장은 실패했다. 계측에서 검증할 것은?\n\nHTTP handler caught the database error and returned a fallback response.",
        "A span is marked OK but order persistence failed. What should instrumentation verification cover?\n\nHTTP handler caught the database error and returned a fallback response."
      ],
      "choices": [
        [
          "업무 실패를 기록하는 상태·속성과 실제 저장 결과의 대응",
          "The correspondence between business failure attributes/status and persisted outcomes"
        ],
        [
          "span 이름의 대문자 여부",
          "Whether the span name is uppercase"
        ],
        [
          "trace ID 길이만",
          "Only trace-ID length"
        ],
        [
          "OK면 주문 저장 성공으로 덮기",
          "Override persistence as successful because status is OK"
        ]
      ],
      "explanation": [
        "계측 상태의 의미가 업무 결과와 맞는지 검증해야 합니다.",
        "Verify that instrumentation semantics correspond to actual business outcomes."
      ],
      "concept": "opentelemetry-l4-q6",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "같은 processor ID를 두 pipeline에 적었지만 상태 카운터는 서로 다르다. 이 관측에서 합리적인 검증은?\n\nComponent lifecycle and sharing guarantees were not checked for the installed Collector version.",
        "Two pipelines reference the same processor ID, yet state counters differ. Which verification follows from this observation?\n\nComponent lifecycle and sharing guarantees were not checked for the installed Collector version."
      ],
      "choices": [
        [
          "실제 인스턴스·생명주기·신호별 상태를 문서·고정 입력으로 확인",
          "Check actual instances/lifecycle/per-signal state using versioned documentation and fixed input"
        ],
        [
          "이름이 같으므로 상태가 같다고 강제 가정",
          "Force the assumption of shared state because names match"
        ],
        [
          "두 pipeline 출력을 무조건 합산",
          "Always combine both outputs"
        ],
        [
          "카운터 차이를 자동 데이터 손실로 판정",
          "Automatically classify the difference as data loss"
        ]
      ],
      "explanation": [
        "설정 이름만으로 런타임 상태 공유를 단정하지 않아야 합니다.",
        "A configuration name alone does not establish runtime state sharing."
      ],
      "concept": "opentelemetry-l4-q7",
      "reference": "https://opentelemetry.io/docs/collector/configuration/"
    },
    {
      "prompt": [
        "Collector 수신 ACK는 왔지만 exporter 실패가 이어진다. 이 ACK가 입증하는 범위는?\n\nThe backend has not confirmed storage; the sender has no separate final-delivery receipt.",
        "A Collector receiver acknowledges data while exporter failures continue. What does this ACK establish?\n\nThe backend has not confirmed storage; the sender has no separate final-delivery receipt."
      ],
      "choices": [
        [
          "수신 단계의 수락이며 최종 저장은 별도 검증",
          "Acceptance at the receiving stage; final storage needs separate verification"
        ],
        [
          "최종 backend 저장 완료",
          "Final backend storage completion"
        ],
        [
          "업무 트랜잭션 완료",
          "Business transaction completion"
        ],
        [
          "모든 후속 실패의 자동 취소",
          "Automatic cancellation of all downstream failures"
        ]
      ],
      "explanation": [
        "단계별 ACK와 끝까지의 내구성 보장은 구분해야 합니다.",
        "Distinguish a stage acknowledgement from end-to-end durability."
      ],
      "concept": "opentelemetry-l4-q8",
      "reference": "https://opentelemetry.io/docs/collector/configuration/"
    },
    {
      "prompt": [
        "trace 표본은 오류 80개·성공 20개이고 전체 요청 counter는 오류 100·성공 9900이다. 전체 오류율의 근거는?\n\nTrace sampling is intentionally error-biased; counters cover the same full window.",
        "Trace samples contain 80 errors and 20 successes; whole-request counters contain 100 errors and 9,900 successes. Which basis gives overall error rate?\n\nTrace sampling is intentionally error-biased; counters cover the same full window."
      ],
      "choices": [
        [
          "1%",
          "1%"
        ],
        [
          "80%",
          "80%"
        ],
        [
          "20%",
          "20%"
        ],
        [
          "99%",
          "99%"
        ]
      ],
      "explanation": [
        "오류 편향 표본의 80%를 전체 비율로 쓰면 안 됩니다. 전체 counter의 100/10000=1%입니다.",
        "An error-biased sample's 80% is not the population rate. Full counters give 100/10,000=1%."
      ],
      "concept": "opentelemetry-l4-q9",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "batch 전송이 성공했는데 일부 요청의 trace 연결만 끊긴다. 경계를 좁힐 재현은?\n\nThe break appears across an async queue; producer and consumer can log context IDs safely.",
        "Batch export succeeds, but trace continuity breaks only for some requests. Which reproduction narrows the boundary?\n\nThe break appears across an async queue; producer and consumer can log context IDs safely."
      ],
      "choices": [
        [
          "고정 요청의 enqueue·dequeue에서 부모·trace 식별 전파를 대조",
          "Compare parent/trace context at enqueue and dequeue for fixed requests"
        ],
        [
          "전송 batch 크기만 늘림",
          "Only increase batch size"
        ],
        [
          "backend 전체 데이터를 삭제",
          "Delete all backend data"
        ],
        [
          "모든 요청에 새 trace ID만 발급",
          "Only issue a new trace ID for every request"
        ]
      ],
      "explanation": [
        "수출 성공과 컨텍스트 연결은 별도 경로입니다. 끊기는 경계의 전파를 직접 비교합니다.",
        "Export success and context continuity are separate paths. Compare propagation at the break."
      ],
      "concept": "opentelemetry-l4-q10",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    }
  ]
} satisfies AuthoredLesson;
