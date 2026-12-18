import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "요청 상태와 중복 방지: 경계와 실패 조건을 검증한다.",
    "Request state and deduplication: Verify boundaries and failure conditions."
  ],
  "example": "idle → pending → success | error | unknown\nretry one operation: same key + same payload\nnew operation: new key",
  "questions": [
    {
      "prompt": [
        "즉시 성공만 시험했다. 5초 지연 중 성공을 미리 표시하지 않는지 검증하려면?",
        "Only immediate success was tested. What checks that success is not shown during a five-second delay?"
      ],
      "choices": [
        [
          "응답을 지연시켜 대기에서 확정 결과 전까지 표시를 확인한다",
          "Delay the response and check the UI remains pending until a confirmed result"
        ],
        [
          "같은 키·본문을 동시에 보내 업무 효과가 한 번인지 확인한다",
          "Send the same key and body concurrently and verify one business effect"
        ],
        [
          "커밋 뒤 응답만 끊고 상태 조회나 동일 키 재시도로 결과를 확인한다",
          "Drop only the post-commit response and recover the outcome by status query or same-key retry"
        ],
        [
          "거부·시간 초과·성공 각각에서 임시 상태의 확정·복원을 확인한다",
          "Check confirmation and rollback of provisional state for rejection, timeout and success"
        ]
      ],
      "explanation": [
        "응답을 지연시켜 대기에서 확정 결과 전까지 표시를 확인한다. 전송 완료와 업무 성공은 다른 사건이다",
        "Delay the response and check the UI remains pending until a confirmed result. Finishing transmission and achieving business success are different events"
      ],
      "concept": "fullstack-session-otter/pending-request-state",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
    },
    {
      "prompt": [
        "같은 키를 순서대로만 재요청했다. 서버 두 대 동시 요청의 빠진 검증은?",
        "Same-key retries were only sequential. What verification is missing for concurrent requests to two servers?"
      ],
      "choices": [
        [
          "같은 키·본문을 동시에 보내 업무 효과가 한 번인지 확인한다",
          "Send the same key and body concurrently and verify one business effect"
        ],
        [
          "같은 키의 동일 본문은 재사용하고 변경 본문은 충돌 처리하는지 본다",
          "Check reuse for identical payloads and conflict handling for changed payloads under one key"
        ],
        [
          "두 요청의 응답 순서를 뒤집어 최신 요청 결과만 남는지 확인한다",
          "Reverse two response arrivals and check that only the latest request's result remains"
        ],
        [
          "완료 직후 서버를 재시작하고 같은 키 재요청의 효과를 확인한다",
          "Restart the server immediately after completion and check the effect of a same-key request"
        ]
      ],
      "explanation": [
        "같은 키·본문을 동시에 보내 업무 효과가 한 번인지 확인한다. 화면 버튼 잠금만으로 네트워크 재전송을 막을 수 없다",
        "Send the same key and body concurrently and verify one business effect. Disabling a UI button cannot prevent network retransmission"
      ],
      "concept": "fullstack-session-otter/idempotency-key",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "같은 키·본문만 시험했다. 금액이 바뀐 재전송의 빠진 경계는?",
        "Only same-key, same-payload requests were tested. Which boundary is missing for a resend with changed amount?"
      ],
      "choices": [
        [
          "같은 키의 동일 본문은 재사용하고 변경 본문은 충돌 처리하는지 본다",
          "Check reuse for identical payloads and conflict handling for changed payloads under one key"
        ],
        [
          "커밋 뒤 응답만 끊고 상태 조회나 동일 키 재시도로 결과를 확인한다",
          "Drop only the post-commit response and recover the outcome by status query or same-key retry"
        ],
        [
          "지속 실패를 주고 최대 횟수와 총 시간 뒤 종료되는지 확인한다",
          "Inject persistent failure and verify stopping after count and total-time limits"
        ],
        [
          "서로 다른 사용자·작업에 같은 문자열 키를 보내 결과 분리를 확인한다",
          "Send one key string across different users and operations and verify result separation"
        ]
      ],
      "explanation": [
        "같은 키의 동일 본문은 재사용하고 변경 본문은 충돌 처리하는지 본다. 키는 단순 중복 문자열이 아니라 특정 논리 작업에 묶여야 한다",
        "Check reuse for identical payloads and conflict handling for changed payloads under one key. A key should bind to a particular logical operation rather than being an arbitrary repeated string"
      ],
      "concept": "fullstack-session-otter/binding-a-key-to-its-payload",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "커밋 전 단절만 시험했다. 커밋 직후 응답 손실의 빠진 검증은?",
        "Only pre-commit disconnection was tested. What verification is missing for a lost response just after commit?"
      ],
      "choices": [
        [
          "커밋 뒤 응답만 끊고 상태 조회나 동일 키 재시도로 결과를 확인한다",
          "Drop only the post-commit response and recover the outcome by status query or same-key retry"
        ],
        [
          "두 요청의 응답 순서를 뒤집어 최신 요청 결과만 남는지 확인한다",
          "Reverse two response arrivals and check that only the latest request's result remains"
        ],
        [
          "거부·시간 초과·성공 각각에서 임시 상태의 확정·복원을 확인한다",
          "Check confirmation and rollback of provisional state for rejection, timeout and success"
        ],
        [
          "만료 직전·직후 재전송과 진행 중 작업의 만료 처리를 확인한다",
          "Check resends just before and after expiry and expiry handling for in-flight work"
        ]
      ],
      "explanation": [
        "커밋 뒤 응답만 끊고 상태 조회나 동일 키 재시도로 결과를 확인한다. 응답 손실과 업무 실패는 구분해야 한다",
        "Drop only the post-commit response and recover the outcome by status query or same-key retry. Response loss and business failure must be distinguished"
      ],
      "concept": "fullstack-session-otter/unknown-request-outcome",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
    },
    {
      "prompt": [
        "요청 A·B가 보낸 순서대로만 응답했다. 최신 검색 보호의 빠진 검증은?",
        "Requests A and B returned only in sending order. What verification is missing for latest-search protection?"
      ],
      "choices": [
        [
          "두 요청의 응답 순서를 뒤집어 최신 요청 결과만 남는지 확인한다",
          "Reverse two response arrivals and check that only the latest request's result remains"
        ],
        [
          "지속 실패를 주고 최대 횟수와 총 시간 뒤 종료되는지 확인한다",
          "Inject persistent failure and verify stopping after count and total-time limits"
        ],
        [
          "완료 직후 서버를 재시작하고 같은 키 재요청의 효과를 확인한다",
          "Restart the server immediately after completion and check the effect of a same-key request"
        ],
        [
          "응답을 지연시켜 대기에서 확정 결과 전까지 표시를 확인한다",
          "Delay the response and check the UI remains pending until a confirmed result"
        ]
      ],
      "explanation": [
        "두 요청의 응답 순서를 뒤집어 최신 요청 결과만 남는지 확인한다. 취소 요청만으로 이미 도착 중인 응답의 무시가 보장되지는 않는다",
        "Reverse two response arrivals and check that only the latest request's result remains. Requesting cancellation alone does not guarantee that an arriving response will be ignored"
      ],
      "concept": "fullstack-session-otter/stale-response-protection",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/AbortController"
    },
    {
      "prompt": [
        "첫 재시도 성공만 시험했다. 지속 과부하에서 종료를 확인할 경계는?",
        "Only a successful first retry was tested. Which boundary verifies termination during persistent overload?"
      ],
      "choices": [
        [
          "지속 실패를 주고 최대 횟수와 총 시간 뒤 종료되는지 확인한다",
          "Inject persistent failure and verify stopping after count and total-time limits"
        ],
        [
          "거부·시간 초과·성공 각각에서 임시 상태의 확정·복원을 확인한다",
          "Check confirmation and rollback of provisional state for rejection, timeout and success"
        ],
        [
          "서로 다른 사용자·작업에 같은 문자열 키를 보내 결과 분리를 확인한다",
          "Send one key string across different users and operations and verify result separation"
        ],
        [
          "같은 키·본문을 동시에 보내 업무 효과가 한 번인지 확인한다",
          "Send the same key and body concurrently and verify one business effect"
        ]
      ],
      "explanation": [
        "지속 실패를 주고 최대 횟수와 총 시간 뒤 종료되는지 확인한다. 재시도는 복구 기회를 주지만 무제한이면 장애를 증폭할 수 있다",
        "Inject persistent failure and verify stopping after count and total-time limits. Retries offer recovery opportunities but unbounded retries can amplify an outage"
      ],
      "concept": "fullstack-session-otter/bounded-retry",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "낙관적 좋아요 성공만 시험했다. 거부·시간 초과의 빠진 상태 검증은?",
        "Only successful optimistic likes were tested. What state verification is missing for rejection and timeout?"
      ],
      "choices": [
        [
          "거부·시간 초과·성공 각각에서 임시 상태의 확정·복원을 확인한다",
          "Check confirmation and rollback of provisional state for rejection, timeout and success"
        ],
        [
          "완료 직후 서버를 재시작하고 같은 키 재요청의 효과를 확인한다",
          "Restart the server immediately after completion and check the effect of a same-key request"
        ],
        [
          "만료 직전·직후 재전송과 진행 중 작업의 만료 처리를 확인한다",
          "Check resends just before and after expiry and expiry handling for in-flight work"
        ],
        [
          "같은 키의 동일 본문은 재사용하고 변경 본문은 충돌 처리하는지 본다",
          "Check reuse for identical payloads and conflict handling for changed payloads under one key"
        ]
      ],
      "explanation": [
        "거부·시간 초과·성공 각각에서 임시 상태의 확정·복원을 확인한다. 복원도 최신 상태를 고려해야 다른 작업의 성공을 지울 수 없다",
        "Check confirmation and rollback of provisional state for rejection, timeout and success. Rollback must respect newer state to avoid erasing another operation's success"
      ],
      "concept": "fullstack-session-otter/optimistic-ui-update",
      "reference": "https://react.dev/reference/react/useOptimistic"
    },
    {
      "prompt": [
        "한 프로세스에서만 같은 키를 시험했다. 재시작 뒤 중복 방지의 빠진 검증은?",
        "One key was tested only within one process. What verification is missing for deduplication after restart?"
      ],
      "choices": [
        [
          "완료 직후 서버를 재시작하고 같은 키 재요청의 효과를 확인한다",
          "Restart the server immediately after completion and check the effect of a same-key request"
        ],
        [
          "서로 다른 사용자·작업에 같은 문자열 키를 보내 결과 분리를 확인한다",
          "Send one key string across different users and operations and verify result separation"
        ],
        [
          "응답을 지연시켜 대기에서 확정 결과 전까지 표시를 확인한다",
          "Delay the response and check the UI remains pending until a confirmed result"
        ],
        [
          "커밋 뒤 응답만 끊고 상태 조회나 동일 키 재시도로 결과를 확인한다",
          "Drop only the post-commit response and recover the outcome by status query or same-key retry"
        ]
      ],
      "explanation": [
        "완료 직후 서버를 재시작하고 같은 키 재요청의 효과를 확인한다. 프로세스 메모리만의 기록은 다른 서버나 재시작을 포괄하지 못한다",
        "Restart the server immediately after completion and check the effect of a same-key request. Process-local memory cannot cover other servers or restarts"
      ],
      "concept": "fullstack-session-otter/server-deduplication-record",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "한 사용자만 키 K를 시험했다. 다른 사용자와 API의 빠진 격리 검증은?",
        "Only one user tested key K. What isolation verification is missing for other users and APIs?"
      ],
      "choices": [
        [
          "서로 다른 사용자·작업에 같은 문자열 키를 보내 결과 분리를 확인한다",
          "Send one key string across different users and operations and verify result separation"
        ],
        [
          "만료 직전·직후 재전송과 진행 중 작업의 만료 처리를 확인한다",
          "Check resends just before and after expiry and expiry handling for in-flight work"
        ],
        [
          "같은 키·본문을 동시에 보내 업무 효과가 한 번인지 확인한다",
          "Send the same key and body concurrently and verify one business effect"
        ],
        [
          "두 요청의 응답 순서를 뒤집어 최신 요청 결과만 남는지 확인한다",
          "Reverse two response arrivals and check that only the latest request's result remains"
        ]
      ],
      "explanation": [
        "서로 다른 사용자·작업에 같은 문자열 키를 보내 결과 분리를 확인한다. 키 문자열 일치가 같은 권한의 동일 작업을 뜻하지는 않는다",
        "Send one key string across different users and operations and verify result separation. Matching key strings do not establish the same authorized operation"
      ],
      "concept": "fullstack-session-otter/operation-key-scope",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    },
    {
      "prompt": [
        "키 생성 직후만 재시도했다. 보존 만료와 진행 중 작업의 빠진 경계는?",
        "Retries occurred only just after key creation. What boundaries are missing for expiry and in-flight work?"
      ],
      "choices": [
        [
          "만료 직전·직후 재전송과 진행 중 작업의 만료 처리를 확인한다",
          "Check resends just before and after expiry and expiry handling for in-flight work"
        ],
        [
          "응답을 지연시켜 대기에서 확정 결과 전까지 표시를 확인한다",
          "Delay the response and check the UI remains pending until a confirmed result"
        ],
        [
          "같은 키의 동일 본문은 재사용하고 변경 본문은 충돌 처리하는지 본다",
          "Check reuse for identical payloads and conflict handling for changed payloads under one key"
        ],
        [
          "지속 실패를 주고 최대 횟수와 총 시간 뒤 종료되는지 확인한다",
          "Inject persistent failure and verify stopping after count and total-time limits"
        ]
      ],
      "explanation": [
        "만료 직전·직후 재전송과 진행 중 작업의 만료 처리를 확인한다. 보존 기간을 넘는 요청까지 같은 보호를 약속해서는 안 된다",
        "Check resends just before and after expiry and expiry handling for in-flight work. The same protection should not be promised beyond the retention window without additional design"
      ],
      "concept": "fullstack-session-otter/idempotency-retention-window",
      "reference": "https://docs.stripe.com/api/idempotent_requests"
    }
  ]
} satisfies AuthoredLesson;
