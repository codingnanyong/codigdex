import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "요청 상태와 중복 방지: 관측 증거로 가능한 원인을 좁힌다.",
    "Request state and deduplication: Narrow explanations using observed evidence."
  ],
  "example": "idle → pending → success | error | unknown\nretry one operation: same key + same payload\nnew operation: new key",
  "questions": [
    {
      "prompt": [
        "로그: request sent, 응답 미수신, 화면은 성공 표시. 무엇이 확인되는가?",
        "Log: request sent, no response received, UI shows success. What is established?"
      ],
      "choices": [
        [
          "화면이 확인되지 않은 결과를 확정했다",
          "The UI finalized an unconfirmed outcome"
        ],
        [
          "응답 없는 성공 확정은 검증됐다",
          "Finalizing without a response is verified"
        ],
        [
          "전송은 업무 완료와 같다",
          "Sending equals business completion"
        ],
        [
          "클라이언트가 서버 커밋을 확인했다",
          "The client confirmed server commit"
        ]
      ],
      "explanation": [
        "화면이 확인되지 않은 결과를 확정했다. 전송 완료와 업무 성공은 다른 사건이다",
        "The UI finalized an unconfirmed outcome. Finishing transmission and achieving business success are different events"
      ],
      "concept": "fullstack-session-otter/pending-request-state",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
    },
    {
      "prompt": [
        "두 결제 기록은 같지만 키가 각각 A와 B다. 어떤 가능성을 조사할까?",
        "Two payment records match but have keys A and B. Which possibility should be investigated?"
      ],
      "choices": [
        [
          "같은 작업 재시도가 다른 작업으로 식별됐을 수 있다",
          "A retry may have been identified as a different operation"
        ],
        [
          "같은 본문은 키와 무관하게 자동 중복 제거된다",
          "Matching bodies are automatically deduplicated regardless of keys"
        ],
        [
          "다른 키가 같은 작업임을 증명한다",
          "Different keys prove the same operation"
        ],
        [
          "키 차이는 중복 조사와 무관하다",
          "Key differences are irrelevant to duplication"
        ]
      ],
      "explanation": [
        "같은 작업 재시도가 다른 작업으로 식별됐을 수 있다. 화면 버튼 잠금만으로 네트워크 재전송을 막을 수 없다",
        "A retry may have been identified as a different operation. Disabling a UI button cannot prevent network retransmission"
      ],
      "concept": "fullstack-session-otter/idempotency-key",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "로그: key=K, 첫 본문 hash=a, 재시도 hash=b. 무엇이 확인되는가?",
        "Log: key=K, original payload hash=a, retry hash=b. What is established?"
      ],
      "choices": [
        [
          "동일 키에 서로 다른 요청 내용이 사용됐다",
          "Different request payloads used the same key"
        ],
        [
          "같은 키의 본문이 동일하다",
          "The payloads under the key are identical"
        ],
        [
          "해시 차이는 작업 동일성을 증명한다",
          "Different hashes prove identical operations"
        ],
        [
          "새 금액은 같은 키 결과를 바꾸지 않는다",
          "The new amount does not affect same-key semantics"
        ]
      ],
      "explanation": [
        "동일 키에 서로 다른 요청 내용이 사용됐다. 키는 단순 중복 문자열이 아니라 특정 논리 작업에 묶여야 한다",
        "Different request payloads used the same key. A key should bind to a particular logical operation rather than being an arbitrary repeated string"
      ],
      "concept": "fullstack-session-otter/binding-a-key-to-its-payload",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "클라이언트 timeout과 서버 committed가 같은 요청에 있다. 진단은?",
        "Client timeout and server committed appear for the same request. What is the diagnosis?"
      ],
      "choices": [
        [
          "시간 초과가 서버 작업 취소를 뜻하지 않는다",
          "A timeout did not mean the server operation was cancelled"
        ],
        [
          "시간 초과가 롤백을 증명한다",
          "Timeout proves rollback"
        ],
        [
          "서버 committed는 클라이언트 성공 표시를 보장한다",
          "Server commit guarantees UI confirmation"
        ],
        [
          "두 로그는 같은 요청일 수 없다",
          "The logs cannot belong to one request"
        ]
      ],
      "explanation": [
        "시간 초과가 서버 작업 취소를 뜻하지 않는다. 응답 손실과 업무 실패는 구분해야 한다",
        "A timeout did not mean the server operation was cancelled. Response loss and business failure must be distinguished"
      ],
      "concept": "fullstack-session-otter/unknown-request-outcome",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
    },
    {
      "prompt": [
        "화면은 최신 검색어 B인데 결과는 A다. 로그는 B→A 순 응답이다. 진단은?",
        "The UI shows query B with results A; responses arrived B then A. What is supported?"
      ],
      "choices": [
        [
          "늦은 과거 응답이 최신 결과를 덮었을 수 있다",
          "A late stale response may have overwritten newer results"
        ],
        [
          "최신 요청의 결과만 남았다",
          "Only the latest request's result remains"
        ],
        [
          "응답 순서가 요청 순서를 보장한다",
          "Response order guarantees request order"
        ],
        [
          "검색 B가 실제 전송되지 않았음이 확정됐다",
          "It is proven that query B was never sent"
        ]
      ],
      "explanation": [
        "늦은 과거 응답이 최신 결과를 덮었을 수 있다. 취소 요청만으로 이미 도착 중인 응답의 무시가 보장되지는 않는다",
        "A late stale response may have overwritten newer results. Requesting cancellation alone does not guarantee that an arriving response will be ignored"
      ],
      "concept": "fullstack-session-otter/stale-response-protection",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/AbortController"
    },
    {
      "prompt": [
        "로그에 100개 클라이언트가 매초 같은 순간 재시도한다. 드러난 위험은?",
        "Logs show 100 clients retrying at the same instant each second. What risk is evident?"
      ],
      "choices": [
        [
          "동기화된 재시도가 부하 파동을 키울 수 있다",
          "Synchronized retries can amplify load waves"
        ],
        [
          "동시 재시도는 부하를 항상 줄인다",
          "Synchronized retries always lower load"
        ],
        [
          "재시도 정렬은 무한 용량을 만든다",
          "Aligned retries create unlimited capacity"
        ],
        [
          "고정 간격은 지터와 동일하다",
          "A fixed interval is equivalent to jitter"
        ]
      ],
      "explanation": [
        "동기화된 재시도가 부하 파동을 키울 수 있다. 재시도는 복구 기회를 주지만 무제한이면 장애를 증폭할 수 있다",
        "Synchronized retries can amplify load waves. Retries offer recovery opportunities but unbounded retries can amplify an outage"
      ],
      "concept": "fullstack-session-otter/bounded-retry",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "로그: 서버 403, 화면 좋아요 수는 증가 상태다. 어떤 불일치인가?",
        "Log: server 403, UI like count remains incremented. What mismatch is evident?"
      ],
      "choices": [
        [
          "거부된 임시 화면 상태가 확정 상태처럼 남았다",
          "Rejected provisional UI state remains as if confirmed"
        ],
        [
          "서버가 좋아요를 승인했다",
          "The server approved the like"
        ],
        [
          "낙관적 표시가 저장 결과를 증명한다",
          "Optimistic display proves persistence"
        ],
        [
          "403은 화면 성공 확정이다",
          "403 confirms UI success"
        ]
      ],
      "explanation": [
        "거부된 임시 화면 상태가 확정 상태처럼 남았다. 복원도 최신 상태를 고려해야 다른 작업의 성공을 지울 수 없다",
        "Rejected provisional UI state remains as if confirmed. Rollback must respect newer state to avoid erasing another operation's success"
      ],
      "concept": "fullstack-session-otter/optimistic-ui-update",
      "reference": "https://react.dev/reference/react/useOptimistic"
    },
    {
      "prompt": [
        "앱 재시작 때 메모리 키가 사라지고 중복 주문이 생겼다. 진단은?",
        "In-memory keys vanish on restart and duplicate orders appear. What is supported?"
      ],
      "choices": [
        [
          "중복 기록의 수명이 필요한 재시도 기간보다 짧다",
          "Deduplication-record lifetime is shorter than the required retry window"
        ],
        [
          "재시작은 중복 방지와 무관하다",
          "Restarts are irrelevant to deduplication"
        ],
        [
          "메모리 키는 재시작 뒤도 지속된다",
          "Memory keys survive restarts"
        ],
        [
          "새 주문이 반드시 별도 의도였다",
          "The new order was necessarily a separate intent"
        ]
      ],
      "explanation": [
        "중복 기록의 수명이 필요한 재시도 기간보다 짧다. 프로세스 메모리만의 기록은 다른 서버나 재시작을 포괄하지 못한다",
        "Deduplication-record lifetime is shorter than the required retry window. Process-local memory cannot cover other servers or restarts"
      ],
      "concept": "fullstack-session-otter/server-deduplication-record",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "사용자 B가 A의 동일 키 결과를 받았다. 어떤 문제가 확인되는가?",
        "User B receives user A's result for the same key string. What is established?"
      ],
      "choices": [
        [
          "중복 조회의 사용자 격리가 깨졌다",
          "User isolation in deduplication lookup is broken"
        ],
        [
          "같은 문자열은 같은 사용자를 증명한다",
          "The same string proves the same user"
        ],
        [
          "중복 결과 공유가 권한 격리를 보장한다",
          "Sharing results guarantees authorization isolation"
        ],
        [
          "사용자 B는 항상 A 결과를 받아도 된다",
          "B may always receive A's result"
        ]
      ],
      "explanation": [
        "중복 조회의 사용자 격리가 깨졌다. 키 문자열 일치가 같은 권한의 동일 작업을 뜻하지는 않는다",
        "User isolation in deduplication lookup is broken. Matching key strings do not establish the same authorized operation"
      ],
      "concept": "fullstack-session-otter/operation-key-scope",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "기록 삭제 직후 같은 키로 새 주문이 생겼다. 무엇이 드러나는가?",
        "A same-key request creates a new order just after record deletion. What is evident?"
      ],
      "choices": [
        [
          "중복 방지가 기록 보존 경계에 의존한다",
          "Deduplication depends on the record-retention boundary"
        ],
        [
          "보존 기간과 무관한 영구 멱등이다",
          "Idempotency is permanent regardless of retention"
        ],
        [
          "기록 삭제가 재전송을 자동 차단한다",
          "Deleting a record automatically blocks resends"
        ],
        [
          "같은 키의 새 효과는 불가능하다",
          "A same-key new effect is impossible"
        ]
      ],
      "explanation": [
        "중복 방지가 기록 보존 경계에 의존한다. 보존 기간을 넘는 요청까지 같은 보호를 약속해서는 안 된다",
        "Deduplication depends on the record-retention boundary. The same protection should not be promised beyond the retention window without additional design"
      ],
      "concept": "fullstack-session-otter/idempotency-retention-window",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    }
  ]
} satisfies AuthoredLesson;
