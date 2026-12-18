import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "요청 상태와 중복 방지: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Request state and deduplication: Combine constraints into an action and verification plan."
  ],
  "example": "idle → pending → success | error | unknown\nretry one operation: same key + same payload\nnew operation: new key",
  "questions": [
    {
      "prompt": [
        "느린 망에서 사용자가 결과를 알아야 한다. 계획은?",
        "A user needs status over a slow network. Which plan fits?"
      ],
      "choices": [
        [
          "대기와 상태 조회 경로를 제공하고 지연 응답의 최종 전이를 시험한다",
          "Provide pending and status-query paths, then test final transitions after delayed responses"
        ],
        [
          "작업 키를 지속 저장하고 서버 중복 처리를 적용한 뒤 재연결 중복 전송을 시험한다",
          "Persist the operation key, apply server deduplication and test duplicate sends during reconnection"
        ],
        [
          "실패로 단정하지 말고 작업 식별자로 조회하거나 동일 키로 재시도해 최종 결과를 대조한다",
          "Avoid assuming failure; query the operation or retry with the same key and reconcile the final outcome"
        ],
        [
          "수정별 식별자와 복원 규칙을 두고 한 실패가 이후 성공을 덮지 않는지 시험한다",
          "Track each edit and rollback rule, then test that one failure cannot overwrite a later success"
        ]
      ],
      "explanation": [
        "대기와 상태 조회 경로를 제공하고 지연 응답의 최종 전이를 시험한다. 전송 완료와 업무 성공은 다른 사건이다",
        "Provide pending and status-query paths, then test final transitions after delayed responses. Finishing transmission and achieving business success are different events"
      ],
      "concept": "fullstack-session-otter/pending-request-state",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
    },
    {
      "prompt": [
        "모바일 재연결이 같은 작업을 여러 번 보낸다. 계획은?",
        "Mobile reconnection sends one operation multiple times. Which plan fits?"
      ],
      "choices": [
        [
          "작업 키를 지속 저장하고 서버 중복 처리를 적용한 뒤 재연결 중복 전송을 시험한다",
          "Persist the operation key, apply server deduplication and test duplicate sends during reconnection"
        ],
        [
          "기존 작업 결과를 확인하고 수정 작업은 새 키로 보내며 본문 충돌을 시험한다",
          "Check the original outcome, use a new key for the edited operation and test payload conflicts"
        ],
        [
          "요청 세대 확인과 필요 시 취소를 적용하고 역순 응답·취소 후 응답을 시험한다",
          "Apply generation checks and optional cancellation, then test reversed arrivals and responses after cancellation"
        ],
        [
          "공유 지속 저장소와 원자적 키 선점을 쓰고 다중 서버·재시작 중복을 시험한다",
          "Use shared durable storage and atomic key claiming, then test duplicates across servers and restarts"
        ]
      ],
      "explanation": [
        "작업 키를 지속 저장하고 서버 중복 처리를 적용한 뒤 재연결 중복 전송을 시험한다. 화면 버튼 잠금만으로 네트워크 재전송을 막을 수 없다",
        "Persist the operation key, apply server deduplication and test duplicate sends during reconnection. Disabling a UI button cannot prevent network retransmission"
      ],
      "concept": "fullstack-session-otter/idempotency-key",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "사용자가 실패 화면에서 금액을 수정했다. 계획은?",
        "A user edits the amount after a failure screen. Which plan fits?"
      ],
      "choices": [
        [
          "기존 작업 결과를 확인하고 수정 작업은 새 키로 보내며 본문 충돌을 시험한다",
          "Check the original outcome, use a new key for the edited operation and test payload conflicts"
        ],
        [
          "실패로 단정하지 말고 작업 식별자로 조회하거나 동일 키로 재시도해 최종 결과를 대조한다",
          "Avoid assuming failure; query the operation or retry with the same key and reconcile the final outcome"
        ],
        [
          "안전한 요청만 제한된 지터 백오프로 재시도하고 총 부하와 종료 시간을 시험한다",
          "Retry only safe operations with bounded jittered backoff and test total load and termination time"
        ],
        [
          "인증 주체·작업 범위로 저장을 분리하고 교차 사용자·교차 작업 누출을 시험한다",
          "Partition storage by authenticated principal and operation, then test cross-user and cross-operation leakage"
        ]
      ],
      "explanation": [
        "기존 작업 결과를 확인하고 수정 작업은 새 키로 보내며 본문 충돌을 시험한다. 키는 단순 중복 문자열이 아니라 특정 논리 작업에 묶여야 한다",
        "Check the original outcome, use a new key for the edited operation and test payload conflicts. A key should bind to a particular logical operation rather than being an arbitrary repeated string"
      ],
      "concept": "fullstack-session-otter/binding-a-key-to-its-payload",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "결제 결과가 불명확하고 중복 결제 위험이 있다. 계획은?",
        "Payment outcome is unknown and duplicate charging is dangerous. Which plan fits?"
      ],
      "choices": [
        [
          "실패로 단정하지 말고 작업 식별자로 조회하거나 동일 키로 재시도해 최종 결과를 대조한다",
          "Avoid assuming failure; query the operation or retry with the same key and reconcile the final outcome"
        ],
        [
          "요청 세대 확인과 필요 시 취소를 적용하고 역순 응답·취소 후 응답을 시험한다",
          "Apply generation checks and optional cancellation, then test reversed arrivals and responses after cancellation"
        ],
        [
          "수정별 식별자와 복원 규칙을 두고 한 실패가 이후 성공을 덮지 않는지 시험한다",
          "Track each edit and rollback rule, then test that one failure cannot overwrite a later success"
        ],
        [
          "업무 식별자 조회와 보존 정책을 맞추고 오래된 재전송의 중복 효과를 시험한다",
          "Align business-identity lookup and retention policy, then test duplicate effects of old resends"
        ]
      ],
      "explanation": [
        "실패로 단정하지 말고 작업 식별자로 조회하거나 동일 키로 재시도해 최종 결과를 대조한다. 응답 손실과 업무 실패는 구분해야 한다",
        "Avoid assuming failure; query the operation or retry with the same key and reconcile the final outcome. Response loss and business failure must be distinguished"
      ],
      "concept": "fullstack-session-otter/unknown-request-outcome",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
    },
    {
      "prompt": [
        "자동완성과 느린 망이 함께 있다. 어떤 계획이 적절한가?",
        "Autocomplete runs over a slow network. Which plan fits?"
      ],
      "choices": [
        [
          "요청 세대 확인과 필요 시 취소를 적용하고 역순 응답·취소 후 응답을 시험한다",
          "Apply generation checks and optional cancellation, then test reversed arrivals and responses after cancellation"
        ],
        [
          "안전한 요청만 제한된 지터 백오프로 재시도하고 총 부하와 종료 시간을 시험한다",
          "Retry only safe operations with bounded jittered backoff and test total load and termination time"
        ],
        [
          "공유 지속 저장소와 원자적 키 선점을 쓰고 다중 서버·재시작 중복을 시험한다",
          "Use shared durable storage and atomic key claiming, then test duplicates across servers and restarts"
        ],
        [
          "대기와 상태 조회 경로를 제공하고 지연 응답의 최종 전이를 시험한다",
          "Provide pending and status-query paths, then test final transitions after delayed responses"
        ]
      ],
      "explanation": [
        "요청 세대 확인과 필요 시 취소를 적용하고 역순 응답·취소 후 응답을 시험한다. 취소 요청만으로 이미 도착 중인 응답의 무시가 보장되지는 않는다",
        "Apply generation checks and optional cancellation, then test reversed arrivals and responses after cancellation. Requesting cancellation alone does not guarantee that an arriving response will be ignored"
      ],
      "concept": "fullstack-session-otter/stale-response-protection",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/AbortController"
    },
    {
      "prompt": [
        "부하가 높고 일시 오류가 반복된다. 계획은?",
        "Load is high and transient errors recur. Which plan fits?"
      ],
      "choices": [
        [
          "안전한 요청만 제한된 지터 백오프로 재시도하고 총 부하와 종료 시간을 시험한다",
          "Retry only safe operations with bounded jittered backoff and test total load and termination time"
        ],
        [
          "수정별 식별자와 복원 규칙을 두고 한 실패가 이후 성공을 덮지 않는지 시험한다",
          "Track each edit and rollback rule, then test that one failure cannot overwrite a later success"
        ],
        [
          "인증 주체·작업 범위로 저장을 분리하고 교차 사용자·교차 작업 누출을 시험한다",
          "Partition storage by authenticated principal and operation, then test cross-user and cross-operation leakage"
        ],
        [
          "작업 키를 지속 저장하고 서버 중복 처리를 적용한 뒤 재연결 중복 전송을 시험한다",
          "Persist the operation key, apply server deduplication and test duplicate sends during reconnection"
        ]
      ],
      "explanation": [
        "안전한 요청만 제한된 지터 백오프로 재시도하고 총 부하와 종료 시간을 시험한다. 재시도는 복구 기회를 주지만 무제한이면 장애를 증폭할 수 있다",
        "Retry only safe operations with bounded jittered backoff and test total load and termination time. Retries offer recovery opportunities but unbounded retries can amplify an outage"
      ],
      "concept": "fullstack-session-otter/bounded-retry",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "동일 항목에 두 임시 수정이 겹친다. 계획은?",
        "Two provisional edits overlap on one item. Which plan fits?"
      ],
      "choices": [
        [
          "수정별 식별자와 복원 규칙을 두고 한 실패가 이후 성공을 덮지 않는지 시험한다",
          "Track each edit and rollback rule, then test that one failure cannot overwrite a later success"
        ],
        [
          "공유 지속 저장소와 원자적 키 선점을 쓰고 다중 서버·재시작 중복을 시험한다",
          "Use shared durable storage and atomic key claiming, then test duplicates across servers and restarts"
        ],
        [
          "업무 식별자 조회와 보존 정책을 맞추고 오래된 재전송의 중복 효과를 시험한다",
          "Align business-identity lookup and retention policy, then test duplicate effects of old resends"
        ],
        [
          "기존 작업 결과를 확인하고 수정 작업은 새 키로 보내며 본문 충돌을 시험한다",
          "Check the original outcome, use a new key for the edited operation and test payload conflicts"
        ]
      ],
      "explanation": [
        "수정별 식별자와 복원 규칙을 두고 한 실패가 이후 성공을 덮지 않는지 시험한다. 복원도 최신 상태를 고려해야 다른 작업의 성공을 지울 수 없다",
        "Track each edit and rollback rule, then test that one failure cannot overwrite a later success. Rollback must respect newer state to avoid erasing another operation's success"
      ],
      "concept": "fullstack-session-otter/optimistic-ui-update",
      "reference": "https://react.dev/reference/react/useOptimistic"
    },
    {
      "prompt": [
        "서버가 여러 대이며 장애 재시작도 발생한다. 계획은?",
        "Several servers handle traffic and restarts occur. Which plan fits?"
      ],
      "choices": [
        [
          "공유 지속 저장소와 원자적 키 선점을 쓰고 다중 서버·재시작 중복을 시험한다",
          "Use shared durable storage and atomic key claiming, then test duplicates across servers and restarts"
        ],
        [
          "인증 주체·작업 범위로 저장을 분리하고 교차 사용자·교차 작업 누출을 시험한다",
          "Partition storage by authenticated principal and operation, then test cross-user and cross-operation leakage"
        ],
        [
          "대기와 상태 조회 경로를 제공하고 지연 응답의 최종 전이를 시험한다",
          "Provide pending and status-query paths, then test final transitions after delayed responses"
        ],
        [
          "실패로 단정하지 말고 작업 식별자로 조회하거나 동일 키로 재시도해 최종 결과를 대조한다",
          "Avoid assuming failure; query the operation or retry with the same key and reconcile the final outcome"
        ]
      ],
      "explanation": [
        "공유 지속 저장소와 원자적 키 선점을 쓰고 다중 서버·재시작 중복을 시험한다. 프로세스 메모리만의 기록은 다른 서버나 재시작을 포괄하지 못한다",
        "Use shared durable storage and atomic key claiming, then test duplicates across servers and restarts. Process-local memory cannot cover other servers or restarts"
      ],
      "concept": "fullstack-session-otter/server-deduplication-record",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "외부 입력 키를 여러 API에서 공유한다. 계획은?",
        "Externally supplied keys are used across several APIs. Which plan fits?"
      ],
      "choices": [
        [
          "인증 주체·작업 범위로 저장을 분리하고 교차 사용자·교차 작업 누출을 시험한다",
          "Partition storage by authenticated principal and operation, then test cross-user and cross-operation leakage"
        ],
        [
          "업무 식별자 조회와 보존 정책을 맞추고 오래된 재전송의 중복 효과를 시험한다",
          "Align business-identity lookup and retention policy, then test duplicate effects of old resends"
        ],
        [
          "작업 키를 지속 저장하고 서버 중복 처리를 적용한 뒤 재연결 중복 전송을 시험한다",
          "Persist the operation key, apply server deduplication and test duplicate sends during reconnection"
        ],
        [
          "요청 세대 확인과 필요 시 취소를 적용하고 역순 응답·취소 후 응답을 시험한다",
          "Apply generation checks and optional cancellation, then test reversed arrivals and responses after cancellation"
        ]
      ],
      "explanation": [
        "인증 주체·작업 범위로 저장을 분리하고 교차 사용자·교차 작업 누출을 시험한다. 키 문자열 일치가 같은 권한의 동일 작업을 뜻하지는 않는다",
        "Partition storage by authenticated principal and operation, then test cross-user and cross-operation leakage. Matching key strings do not establish the same authorized operation"
      ],
      "concept": "fullstack-session-otter/operation-key-scope",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "오프라인 앱은 일주일 뒤 재전송할 수 있다. 계획은?",
        "An offline app may resend after a week. Which plan fits?"
      ],
      "choices": [
        [
          "업무 식별자 조회와 보존 정책을 맞추고 오래된 재전송의 중복 효과를 시험한다",
          "Align business-identity lookup and retention policy, then test duplicate effects of old resends"
        ],
        [
          "대기와 상태 조회 경로를 제공하고 지연 응답의 최종 전이를 시험한다",
          "Provide pending and status-query paths, then test final transitions after delayed responses"
        ],
        [
          "기존 작업 결과를 확인하고 수정 작업은 새 키로 보내며 본문 충돌을 시험한다",
          "Check the original outcome, use a new key for the edited operation and test payload conflicts"
        ],
        [
          "안전한 요청만 제한된 지터 백오프로 재시도하고 총 부하와 종료 시간을 시험한다",
          "Retry only safe operations with bounded jittered backoff and test total load and termination time"
        ]
      ],
      "explanation": [
        "업무 식별자 조회와 보존 정책을 맞추고 오래된 재전송의 중복 효과를 시험한다. 보존 기간을 넘는 요청까지 같은 보호를 약속해서는 안 된다",
        "Align business-identity lookup and retention policy, then test duplicate effects of old resends. The same protection should not be promised beyond the retention window without additional design"
      ],
      "concept": "fullstack-session-otter/idempotency-retention-window",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    }
  ]
} satisfies AuthoredLesson;
