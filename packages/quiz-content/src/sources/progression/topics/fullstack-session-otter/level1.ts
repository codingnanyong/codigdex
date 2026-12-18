import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "요청 상태와 중복 방지: 기본 역할을 구분한다.",
    "Request state and deduplication: Distinguish basic roles."
  ],
  "example": "idle → pending → success | error | unknown\nretry one operation: same key + same payload\nnew operation: new key",
  "questions": [
    {
      "prompt": [
        "대기 상태의 역할은?",
        "What is the role of a pending request state?"
      ],
      "choices": [
        [
          "결과가 확정되지 않은 진행 중 요청을 나타낸다",
          "Represent an in-flight request with no confirmed outcome"
        ],
        [
          "한 논리 작업의 재시도를 식별한다",
          "Identify retries of one logical operation"
        ],
        [
          "시간 초과로 서버 처리 결과를 아직 모르는 상태다",
          "Represent a timeout where server completion remains unknown"
        ],
        [
          "서버 확인 전에 임시 결과를 보여 준다",
          "Show a provisional result before server confirmation"
        ]
      ],
      "explanation": [
        "결과가 확정되지 않은 진행 중 요청을 나타낸다. 전송 완료와 업무 성공은 다른 사건이다",
        "Represent an in-flight request with no confirmed outcome. Finishing transmission and achieving business success are different events"
      ],
      "concept": "fullstack-session-otter/pending-request-state",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
    },
    {
      "prompt": [
        "멱등 키의 역할은?",
        "What is the role of an idempotency key?"
      ],
      "choices": [
        [
          "한 논리 작업의 재시도를 식별한다",
          "Identify retries of one logical operation"
        ],
        [
          "같은 키의 서로 다른 작업 혼동을 막는다",
          "Prevent different operations from sharing one key"
        ],
        [
          "늦은 과거 응답이 최신 상태를 덮지 않게 한다",
          "Prevent a late old response from overwriting newer state"
        ],
        [
          "작업 식별자와 처리 결과를 저장한다",
          "Store an operation identity and its result"
        ]
      ],
      "explanation": [
        "한 논리 작업의 재시도를 식별한다. 화면 버튼 잠금만으로 네트워크 재전송을 막을 수 없다",
        "Identify retries of one logical operation. Disabling a UI button cannot prevent network retransmission"
      ],
      "concept": "fullstack-session-otter/idempotency-key",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "키와 요청 본문 결합의 역할은?",
        "What is the role of binding a key to its payload?"
      ],
      "choices": [
        [
          "같은 키의 서로 다른 작업 혼동을 막는다",
          "Prevent different operations from sharing one key"
        ],
        [
          "시간 초과로 서버 처리 결과를 아직 모르는 상태다",
          "Represent a timeout where server completion remains unknown"
        ],
        [
          "일시 실패에 정해진 횟수·시간 안에서 재시도한다",
          "Retry transient failures within defined count and time limits"
        ],
        [
          "사용자와 작업 종류 사이의 키 충돌을 막는다",
          "Prevent key collisions across users and operation types"
        ]
      ],
      "explanation": [
        "같은 키의 서로 다른 작업 혼동을 막는다. 키는 단순 중복 문자열이 아니라 특정 논리 작업에 묶여야 한다",
        "Prevent different operations from sharing one key. A key should bind to a particular logical operation rather than being an arbitrary repeated string"
      ],
      "concept": "fullstack-session-otter/binding-a-key-to-its-payload",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "불명확한 결과의 역할은?",
        "What is the role of an unknown request outcome?"
      ],
      "choices": [
        [
          "시간 초과로 서버 처리 결과를 아직 모르는 상태다",
          "Represent a timeout where server completion remains unknown"
        ],
        [
          "늦은 과거 응답이 최신 상태를 덮지 않게 한다",
          "Prevent a late old response from overwriting newer state"
        ],
        [
          "서버 확인 전에 임시 결과를 보여 준다",
          "Show a provisional result before server confirmation"
        ],
        [
          "동일 작업을 기억하는 기간을 정한다",
          "Define how long one operation is remembered"
        ]
      ],
      "explanation": [
        "시간 초과로 서버 처리 결과를 아직 모르는 상태다. 응답 손실과 업무 실패는 구분해야 한다",
        "Represent a timeout where server completion remains unknown. Response loss and business failure must be distinguished"
      ],
      "concept": "fullstack-session-otter/unknown-request-outcome",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
    },
    {
      "prompt": [
        "오래된 응답 방어의 역할은?",
        "What is the role of stale-response protection?"
      ],
      "choices": [
        [
          "늦은 과거 응답이 최신 상태를 덮지 않게 한다",
          "Prevent a late old response from overwriting newer state"
        ],
        [
          "일시 실패에 정해진 횟수·시간 안에서 재시도한다",
          "Retry transient failures within defined count and time limits"
        ],
        [
          "작업 식별자와 처리 결과를 저장한다",
          "Store an operation identity and its result"
        ],
        [
          "결과가 확정되지 않은 진행 중 요청을 나타낸다",
          "Represent an in-flight request with no confirmed outcome"
        ]
      ],
      "explanation": [
        "늦은 과거 응답이 최신 상태를 덮지 않게 한다. 취소 요청만으로 이미 도착 중인 응답의 무시가 보장되지는 않는다",
        "Prevent a late old response from overwriting newer state. Requesting cancellation alone does not guarantee that an arriving response will be ignored"
      ],
      "concept": "fullstack-session-otter/stale-response-protection",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/AbortController"
    },
    {
      "prompt": [
        "제한된 재시도의 역할은?",
        "What is the role of bounded retry?"
      ],
      "choices": [
        [
          "일시 실패에 정해진 횟수·시간 안에서 재시도한다",
          "Retry transient failures within defined count and time limits"
        ],
        [
          "서버 확인 전에 임시 결과를 보여 준다",
          "Show a provisional result before server confirmation"
        ],
        [
          "사용자와 작업 종류 사이의 키 충돌을 막는다",
          "Prevent key collisions across users and operation types"
        ],
        [
          "한 논리 작업의 재시도를 식별한다",
          "Identify retries of one logical operation"
        ]
      ],
      "explanation": [
        "일시 실패에 정해진 횟수·시간 안에서 재시도한다. 재시도는 복구 기회를 주지만 무제한이면 장애를 증폭할 수 있다",
        "Retry transient failures within defined count and time limits. Retries offer recovery opportunities but unbounded retries can amplify an outage"
      ],
      "concept": "fullstack-session-otter/bounded-retry",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "낙관적 화면 갱신의 역할은?",
        "What is the role of an optimistic UI update?"
      ],
      "choices": [
        [
          "서버 확인 전에 임시 결과를 보여 준다",
          "Show a provisional result before server confirmation"
        ],
        [
          "작업 식별자와 처리 결과를 저장한다",
          "Store an operation identity and its result"
        ],
        [
          "동일 작업을 기억하는 기간을 정한다",
          "Define how long one operation is remembered"
        ],
        [
          "같은 키의 서로 다른 작업 혼동을 막는다",
          "Prevent different operations from sharing one key"
        ]
      ],
      "explanation": [
        "서버 확인 전에 임시 결과를 보여 준다. 복원도 최신 상태를 고려해야 다른 작업의 성공을 지울 수 없다",
        "Show a provisional result before server confirmation. Rollback must respect newer state to avoid erasing another operation's success"
      ],
      "concept": "fullstack-session-otter/optimistic-ui-update",
      "reference": "https://react.dev/reference/react/useOptimistic"
    },
    {
      "prompt": [
        "서버 중복 기록의 역할은?",
        "What is the role of a server deduplication record?"
      ],
      "choices": [
        [
          "작업 식별자와 처리 결과를 저장한다",
          "Store an operation identity and its result"
        ],
        [
          "사용자와 작업 종류 사이의 키 충돌을 막는다",
          "Prevent key collisions across users and operation types"
        ],
        [
          "결과가 확정되지 않은 진행 중 요청을 나타낸다",
          "Represent an in-flight request with no confirmed outcome"
        ],
        [
          "시간 초과로 서버 처리 결과를 아직 모르는 상태다",
          "Represent a timeout where server completion remains unknown"
        ]
      ],
      "explanation": [
        "작업 식별자와 처리 결과를 저장한다. 프로세스 메모리만의 기록은 다른 서버나 재시작을 포괄하지 못한다",
        "Store an operation identity and its result. Process-local memory cannot cover other servers or restarts"
      ],
      "concept": "fullstack-session-otter/server-deduplication-record",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "작업 범위의 역할은?",
        "What is the role of an operation-key scope?"
      ],
      "choices": [
        [
          "사용자와 작업 종류 사이의 키 충돌을 막는다",
          "Prevent key collisions across users and operation types"
        ],
        [
          "동일 작업을 기억하는 기간을 정한다",
          "Define how long one operation is remembered"
        ],
        [
          "한 논리 작업의 재시도를 식별한다",
          "Identify retries of one logical operation"
        ],
        [
          "늦은 과거 응답이 최신 상태를 덮지 않게 한다",
          "Prevent a late old response from overwriting newer state"
        ]
      ],
      "explanation": [
        "사용자와 작업 종류 사이의 키 충돌을 막는다. 키 문자열 일치가 같은 권한의 동일 작업을 뜻하지는 않는다",
        "Prevent key collisions across users and operation types. Matching key strings do not establish the same authorized operation"
      ],
      "concept": "fullstack-session-otter/operation-key-scope",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "키 보존 기간의 역할은?",
        "What is the role of an idempotency retention window?"
      ],
      "choices": [
        [
          "동일 작업을 기억하는 기간을 정한다",
          "Define how long one operation is remembered"
        ],
        [
          "결과가 확정되지 않은 진행 중 요청을 나타낸다",
          "Represent an in-flight request with no confirmed outcome"
        ],
        [
          "같은 키의 서로 다른 작업 혼동을 막는다",
          "Prevent different operations from sharing one key"
        ],
        [
          "일시 실패에 정해진 횟수·시간 안에서 재시도한다",
          "Retry transient failures within defined count and time limits"
        ]
      ],
      "explanation": [
        "동일 작업을 기억하는 기간을 정한다. 보존 기간을 넘는 요청까지 같은 보호를 약속해서는 안 된다",
        "Define how long one operation is remembered. The same protection should not be promised beyond the retention window without additional design"
      ],
      "concept": "fullstack-session-otter/idempotency-retention-window",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    }
  ]
} satisfies AuthoredLesson;
