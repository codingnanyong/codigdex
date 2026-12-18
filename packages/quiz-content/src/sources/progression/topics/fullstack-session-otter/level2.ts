import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "요청 상태와 중복 방지: 구체적인 입력으로 결과를 예측한다.",
    "Request state and deduplication: Predict results from concrete inputs."
  ],
  "example": "idle → pending → success | error | unknown\nretry one operation: same key + same payload\nnew operation: new key",
  "questions": [
    {
      "prompt": [
        "제출 후 응답을 아직 못 받았다. 화면이 표시할 상태는?",
        "Submission has started but no response has arrived. Which UI state fits?"
      ],
      "choices": [
        [
          "진행 중으로 표시하고 확정 성공은 표시하지 않는다",
          "Show pending without claiming confirmed success"
        ],
        [
          "응답 없이 성공을 확정한다",
          "Confirm success without a response"
        ],
        [
          "응답이 늦으면 실패를 확정한다",
          "Confirm failure because the response is late"
        ],
        [
          "진행 중 상태 없이 초기 화면으로 숨긴다",
          "Hide the operation by returning to idle"
        ]
      ],
      "explanation": [
        "진행 중으로 표시하고 확정 성공은 표시하지 않는다. 전송 완료와 업무 성공은 다른 사건이다",
        "Show pending without claiming confirmed success. Finishing transmission and achieving business success are different events"
      ],
      "concept": "fullstack-session-otter/pending-request-state",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
    },
    {
      "prompt": [
        "응답이 사라진 같은 주문을 재시도한다. 어떤 키를 쓸까?",
        "The response to an order is lost and the same order is retried. Which key should be used?"
      ],
      "choices": [
        [
          "처음 주문과 같은 키를 재사용한다",
          "Reuse the original order's key"
        ],
        [
          "재시도마다 새 키를 만든다",
          "Generate a new key for each retry"
        ],
        [
          "다른 사용자의 키를 재사용한다",
          "Reuse another user's key"
        ],
        [
          "본문이 같으니 키를 생략한다",
          "Omit the key because the body matches"
        ]
      ],
      "explanation": [
        "처음 주문과 같은 키를 재사용한다. 화면 버튼 잠금만으로 네트워크 재전송을 막을 수 없다",
        "Reuse the original order's key. Disabling a UI button cannot prevent network retransmission"
      ],
      "concept": "fullstack-session-otter/idempotency-key",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "키 K로 10원을 보낸 뒤 같은 키로 20원을 보낸다. 적절한 처리는?",
        "Key K is used for amount 10, then reused for amount 20. Which behavior fits?"
      ],
      "choices": [
        [
          "본문 불일치를 거부하고 새 작업에는 새 키를 요구한다",
          "Reject the payload mismatch and require a new key for a new operation"
        ],
        [
          "기존 결과를 새 금액 성공으로 돌려준다",
          "Return the old result as success for the new amount"
        ],
        [
          "같은 키로 새 금액을 별도 실행한다",
          "Run the new amount separately under the same key"
        ],
        [
          "이전 작업 내용도 덮어쓴다",
          "Overwrite the original operation payload"
        ]
      ],
      "explanation": [
        "본문 불일치를 거부하고 새 작업에는 새 키를 요구한다. 키는 단순 중복 문자열이 아니라 특정 논리 작업에 묶여야 한다",
        "Reject the payload mismatch and require a new key for a new operation. A key should bind to a particular logical operation rather than being an arbitrary repeated string"
      ],
      "concept": "fullstack-session-otter/binding-a-key-to-its-payload",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "서버가 저장한 직후 연결이 끊겼다. 클라이언트 시간 초과가 뜻하는 것은?",
        "The connection breaks just after server persistence. What does the client timeout mean?"
      ],
      "choices": [
        [
          "클라이언트는 저장 성공 여부를 응답으로 확인하지 못했다",
          "The client did not confirm persistence from a response"
        ],
        [
          "서버 작업이 반드시 취소됐다",
          "The server operation was definitely cancelled"
        ],
        [
          "저장 실패가 확정됐다",
          "Persistence failure is confirmed"
        ],
        [
          "주문이 존재할 수 없다",
          "The order cannot exist"
        ]
      ],
      "explanation": [
        "클라이언트는 저장 성공 여부를 응답으로 확인하지 못했다. 응답 손실과 업무 실패는 구분해야 한다",
        "The client did not confirm persistence from a response. Response loss and business failure must be distinguished"
      ],
      "concept": "fullstack-session-otter/unknown-request-outcome",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
    },
    {
      "prompt": [
        "검색 A 뒤 검색 B를 보냈고 B 응답이 먼저 왔다. 늦게 온 A 응답은?",
        "Search A precedes search B, but B returns first. What should happen to the late A response?"
      ],
      "choices": [
        [
          "현재 검색 세대와 다르면 화면 갱신에 쓰지 않는다",
          "Do not use it to update the UI if its generation is stale"
        ],
        [
          "늦게 왔으니 항상 우선 표시한다",
          "Always prefer it because it arrived later"
        ],
        [
          "현재 검색어를 과거 검색어로 바꾼다",
          "Change the current query back to the old one"
        ],
        [
          "두 결과를 구분 없이 합친다",
          "Merge both results without distinction"
        ]
      ],
      "explanation": [
        "현재 검색 세대와 다르면 화면 갱신에 쓰지 않는다. 취소 요청만으로 이미 도착 중인 응답의 무시가 보장되지는 않는다",
        "Do not use it to update the UI if its generation is stale. Requesting cancellation alone does not guarantee that an arriving response will be ignored"
      ],
      "concept": "fullstack-session-otter/stale-response-protection",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/AbortController"
    },
    {
      "prompt": [
        "서버가 일시 과부하이고 요청은 안전하게 재시도 가능하다. 적절한 간격은?",
        "A server is temporarily overloaded and retry is safe. Which timing policy fits?"
      ],
      "choices": [
        [
          "한도와 지터가 있는 백오프를 적용한다",
          "Use bounded backoff with jitter"
        ],
        [
          "고정 0ms 간격으로 무한 재시도한다",
          "Retry forever at a fixed zero interval"
        ],
        [
          "모든 클라이언트가 같은 고정 순간에 재시도한다",
          "Retry all clients at the same fixed moment"
        ],
        [
          "실패 수가 늘수록 간격을 줄인다",
          "Shorten intervals as failures increase"
        ]
      ],
      "explanation": [
        "한도와 지터가 있는 백오프를 적용한다. 재시도는 복구 기회를 주지만 무제한이면 장애를 증폭할 수 있다",
        "Use bounded backoff with jitter. Retries offer recovery opportunities but unbounded retries can amplify an outage"
      ],
      "concept": "fullstack-session-otter/bounded-retry",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "좋아요 수를 즉시 늘렸지만 서버가 거부했다. 다음 처리는?",
        "The like count increased immediately but the server rejected the action. What follows?"
      ],
      "choices": [
        [
          "임시 변경을 되돌리고 실패 상태를 알린다",
          "Undo the provisional change and show the failure"
        ],
        [
          "거부됐어도 증가 수를 확정한다",
          "Confirm the increased count despite rejection"
        ],
        [
          "실패를 숨기고 서버와 다르게 유지한다",
          "Hide failure and keep divergent state"
        ],
        [
          "다른 성공 변경까지 모두 지운다",
          "Erase all other successful changes too"
        ]
      ],
      "explanation": [
        "임시 변경을 되돌리고 실패 상태를 알린다. 복원도 최신 상태를 고려해야 다른 작업의 성공을 지울 수 없다",
        "Undo the provisional change and show the failure. Rollback must respect newer state to avoid erasing another operation's success"
      ],
      "concept": "fullstack-session-otter/optimistic-ui-update",
      "reference": "https://react.dev/reference/react/useOptimistic"
    },
    {
      "prompt": [
        "새로고침 뒤에도 중복 방지가 필요하다. 기록은 어디에 둘까?",
        "Deduplication must survive a page refresh. Where should the record live?"
      ],
      "choices": [
        [
          "서버의 지속 가능한 작업 저장소에 둔다",
          "Keep it in a durable server-side operation store"
        ],
        [
          "페이지 컴포넌트 메모리에만 둔다",
          "Keep it only in page-component memory"
        ],
        [
          "새로고침 때마다 결과를 잊는다",
          "Forget outcomes on every refresh"
        ],
        [
          "각 서버의 독립 임시 변수에만 둔다",
          "Keep it only in each server's independent temporary variable"
        ]
      ],
      "explanation": [
        "서버의 지속 가능한 작업 저장소에 둔다. 프로세스 메모리만의 기록은 다른 서버나 재시작을 포괄하지 못한다",
        "Keep it in a durable server-side operation store. Process-local memory cannot cover other servers or restarts"
      ],
      "concept": "fullstack-session-otter/server-deduplication-record",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "두 사용자가 같은 문자열 키를 쓸 수 있다. 서버 저장 키 설계는?",
        "Two users may use the same string key. How should the server key be designed?"
      ],
      "choices": [
        [
          "인증된 사용자와 작업 범위를 함께 포함한다",
          "Include authenticated-user and operation scope"
        ],
        [
          "사용자와 무관한 키 문자열만 쓴다",
          "Use only the key string regardless of user"
        ],
        [
          "다른 API도 항상 같은 작업으로 본다",
          "Treat different APIs as the same operation"
        ],
        [
          "키가 같으면 다른 사용자 결과도 공유한다",
          "Share results across users whenever keys match"
        ]
      ],
      "explanation": [
        "인증된 사용자와 작업 범위를 함께 포함한다. 키 문자열 일치가 같은 권한의 동일 작업을 뜻하지는 않는다",
        "Include authenticated-user and operation scope. Matching key strings do not establish the same authorized operation"
      ],
      "concept": "fullstack-session-otter/operation-key-scope",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "중복 기록이 24시간 보존된다. 48시간 뒤 재시도가 자동 보호된다고 가정해도 되는가?",
        "Records last 24 hours. Can a retry after 48 hours be assumed automatically protected?"
      ],
      "choices": [
        [
          "아니다. 만료 후 동작을 별도로 확인해야 한다",
          "No; post-expiry behavior must be checked separately"
        ],
        [
          "그렇다. 같은 문자열은 영구 보호된다",
          "Yes; a key string gives permanent protection"
        ],
        [
          "보존 기간은 중복 방지와 무관하다",
          "Retention is irrelevant to deduplication"
        ],
        [
          "만료 뒤 모든 요청이 자동 거부된다",
          "All requests are automatically rejected after expiry"
        ]
      ],
      "explanation": [
        "아니다. 만료 후 동작을 별도로 확인해야 한다. 보존 기간을 넘는 요청까지 같은 보호를 약속해서는 안 된다",
        "No; post-expiry behavior must be checked separately. The same protection should not be promised beyond the retention window without additional design"
      ],
      "concept": "fullstack-session-otter/idempotency-retention-window",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    }
  ]
} satisfies AuthoredLesson;
