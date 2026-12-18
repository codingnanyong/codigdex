import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "일관된 변경과 충돌: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Consistent updates and conflicts: Combine constraints into an action and verification plan."
  ],
  "example": "BEGIN\nUPDATE stock SET qty=qty-1 WHERE qty>0;\nINSERT INTO orders ...;\nCOMMIT -- rollback the whole unit on failure",
  "questions": [
    {
      "prompt": [
        "재고·주문은 같은 DB이며 어느 하나만 반영되면 안 된다. 계획은?",
        "Stock and orders share a database and neither may update alone. Which plan fits?"
      ],
      "choices": [
        [
          "두 변경을 한 트랜잭션에 묶고 각 중간 실패에서 원복을 검증한다",
          "Group both changes in one transaction and verify rollback at every intermediate failure"
        ],
        [
          "업무 식별자로 결과를 확인하고 멱등 재시도로 중복을 막는지 시험한다",
          "Resolve the outcome by business identity and test that idempotent retries prevent duplicates"
        ],
        [
          "원자적 조건부 차감과 영향 행 수 검사를 적용하고 마지막 한 개 경쟁을 시험한다",
          "Use atomic conditional decrement and affected-row checks, then test contention for the last item"
        ],
        [
          "가능하면 잠금 순서를 통일하고 전체 재시도·중복 효과를 경쟁 시험한다",
          "Standardize lock order where possible and contention-test whole-transaction retries and duplicate effects"
        ]
      ],
      "explanation": [
        "두 변경을 한 트랜잭션에 묶고 각 중간 실패에서 원복을 검증한다. 작업 순서만 맞추는 것으로 원자성이 생기지는 않는다",
        "Group both changes in one transaction and verify rollback at every intermediate failure. Ordering operations alone does not provide atomicity"
      ],
      "concept": "fullstack-transaction-pangolin/transaction-atomicity",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "커밋 응답이 사라졌고 클라이언트는 재시도한다. 계획은?",
        "The commit response is lost and the client retries. Which plan fits?"
      ],
      "choices": [
        [
          "업무 식별자로 결과를 확인하고 멱등 재시도로 중복을 막는지 시험한다",
          "Resolve the outcome by business identity and test that idempotent retries prevent duplicates"
        ],
        [
          "커밋 후 전달 가능한 이벤트를 원자적으로 남기고 롤백·재시도 시 발송 중복을 검증한다",
          "Atomically record an event for post-commit delivery and verify email behavior on rollback and retry"
        ],
        [
          "버전 조건 갱신과 충돌 UI를 두고 동시 편집에서 데이터 보존을 검증한다",
          "Use version-conditional updates and conflict UI, then verify preservation during simultaneous edits"
        ],
        [
          "유일성 제약과 충돌 결과 처리를 적용하고 동시 삽입·재시도 응답을 검증한다",
          "Use uniqueness constraints and conflict-result handling, then verify concurrent inserts and retry responses"
        ]
      ],
      "explanation": [
        "업무 식별자로 결과를 확인하고 멱등 재시도로 중복을 막는지 시험한다. 커밋 여부를 모르는 상황은 무조건 실패로 처리하면 중복 효과를 만들 수 있다",
        "Resolve the outcome by business identity and test that idempotent retries prevent duplicates. Treating uncertain commit as definite failure can create duplicate effects"
      ],
      "concept": "fullstack-transaction-pangolin/commit",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "주문 확정 전 이메일 발송을 피해야 한다. 계획은?",
        "Email must not be sent before order confirmation. Which plan fits?"
      ],
      "choices": [
        [
          "커밋 후 전달 가능한 이벤트를 원자적으로 남기고 롤백·재시도 시 발송 중복을 검증한다",
          "Atomically record an event for post-commit delivery and verify email behavior on rollback and retry"
        ],
        [
          "원자적 조건부 차감과 영향 행 수 검사를 적용하고 마지막 한 개 경쟁을 시험한다",
          "Use atomic conditional decrement and affected-row checks, then test contention for the last item"
        ],
        [
          "잠금 구간에서 외부 대기를 줄이고 경쟁 부하에서 대기·일관성을 검증한다",
          "Reduce external waiting inside the lock scope and verify waits and consistency under contention"
        ],
        [
          "필요한 격리나 잠금을 정하고 경쟁 일정·중단 재시도로 불변식을 검증한다",
          "Choose appropriate isolation or locking and verify the invariant with competing schedules and abort retries"
        ]
      ],
      "explanation": [
        "커밋 후 전달 가능한 이벤트를 원자적으로 남기고 롤백·재시도 시 발송 중복을 검증한다. DB 내부 원복과 외부 보상은 별도로 설계해야 한다",
        "Atomically record an event for post-commit delivery and verify email behavior on rollback and retry. Database rollback and external compensation require separate design"
      ],
      "concept": "fullstack-transaction-pangolin/rollback",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "인기 상품에 동시 구매가 몰린다. 계획은?",
        "Concurrent purchases surge for a popular item. Which plan fits?"
      ],
      "choices": [
        [
          "원자적 조건부 차감과 영향 행 수 검사를 적용하고 마지막 한 개 경쟁을 시험한다",
          "Use atomic conditional decrement and affected-row checks, then test contention for the last item"
        ],
        [
          "버전 조건 갱신과 충돌 UI를 두고 동시 편집에서 데이터 보존을 검증한다",
          "Use version-conditional updates and conflict UI, then verify preservation during simultaneous edits"
        ],
        [
          "가능하면 잠금 순서를 통일하고 전체 재시도·중복 효과를 경쟁 시험한다",
          "Standardize lock order where possible and contention-test whole-transaction retries and duplicate effects"
        ],
        [
          "원자적 아웃박스와 멱등 소비자를 결합하고 재시작 시 최종 업무 효과를 검증한다",
          "Combine an atomic outbox with an idempotent consumer and verify final effects after restarts"
        ]
      ],
      "explanation": [
        "원자적 조건부 차감과 영향 행 수 검사를 적용하고 마지막 한 개 경쟁을 시험한다. 사전 조회만으로는 조회와 쓰기 사이의 경쟁을 막지 못한다",
        "Use atomic conditional decrement and affected-row checks, then test contention for the last item. A prior read cannot prevent races between the read and write"
      ],
      "concept": "fullstack-transaction-pangolin/conditional-update",
      "reference": "https://www.postgresql.org/docs/current/sql-update.html"
    },
    {
      "prompt": [
        "고객 편집을 조용히 잃으면 안 되고 충돌은 드물다. 계획은?",
        "Customer edits must not disappear silently and conflicts are rare. Which plan fits?"
      ],
      "choices": [
        [
          "버전 조건 갱신과 충돌 UI를 두고 동시 편집에서 데이터 보존을 검증한다",
          "Use version-conditional updates and conflict UI, then verify preservation during simultaneous edits"
        ],
        [
          "잠금 구간에서 외부 대기를 줄이고 경쟁 부하에서 대기·일관성을 검증한다",
          "Reduce external waiting inside the lock scope and verify waits and consistency under contention"
        ],
        [
          "유일성 제약과 충돌 결과 처리를 적용하고 동시 삽입·재시도 응답을 검증한다",
          "Use uniqueness constraints and conflict-result handling, then verify concurrent inserts and retry responses"
        ],
        [
          "두 변경을 한 트랜잭션에 묶고 각 중간 실패에서 원복을 검증한다",
          "Group both changes in one transaction and verify rollback at every intermediate failure"
        ]
      ],
      "explanation": [
        "버전 조건 갱신과 충돌 UI를 두고 동시 편집에서 데이터 보존을 검증한다. 충돌 거부 뒤 재시도도 최신 업무 조건을 다시 확인해야 한다",
        "Use version-conditional updates and conflict UI, then verify preservation during simultaneous edits. Retries after a conflict must recheck business conditions against current data"
      ],
      "concept": "fullstack-transaction-pangolin/optimistic-version-checking",
      "reference": "https://www.postgresql.org/docs/current/sql-update.html"
    },
    {
      "prompt": [
        "같은 행 경쟁과 느린 외부 호출이 있다. 계획은?",
        "A hot row and slow external calls coexist. Which plan fits?"
      ],
      "choices": [
        [
          "잠금 구간에서 외부 대기를 줄이고 경쟁 부하에서 대기·일관성을 검증한다",
          "Reduce external waiting inside the lock scope and verify waits and consistency under contention"
        ],
        [
          "가능하면 잠금 순서를 통일하고 전체 재시도·중복 효과를 경쟁 시험한다",
          "Standardize lock order where possible and contention-test whole-transaction retries and duplicate effects"
        ],
        [
          "필요한 격리나 잠금을 정하고 경쟁 일정·중단 재시도로 불변식을 검증한다",
          "Choose appropriate isolation or locking and verify the invariant with competing schedules and abort retries"
        ],
        [
          "업무 식별자로 결과를 확인하고 멱등 재시도로 중복을 막는지 시험한다",
          "Resolve the outcome by business identity and test that idempotent retries prevent duplicates"
        ]
      ],
      "explanation": [
        "잠금 구간에서 외부 대기를 줄이고 경쟁 부하에서 대기·일관성을 검증한다. 잠금은 일관성을 도울 수 있지만 보유 시간이 길면 지연을 키운다",
        "Reduce external waiting inside the lock scope and verify waits and consistency under contention. Locks can support consistency, but long holding times increase latency"
      ],
      "concept": "fullstack-transaction-pangolin/row-lock",
      "reference": "https://www.postgresql.org/docs/current/explicit-locking.html"
    },
    {
      "prompt": [
        "여러 자원 갱신과 교착 재시도가 필요하다. 계획은?",
        "Updates span several resources and need deadlock recovery. Which plan fits?"
      ],
      "choices": [
        [
          "가능하면 잠금 순서를 통일하고 전체 재시도·중복 효과를 경쟁 시험한다",
          "Standardize lock order where possible and contention-test whole-transaction retries and duplicate effects"
        ],
        [
          "유일성 제약과 충돌 결과 처리를 적용하고 동시 삽입·재시도 응답을 검증한다",
          "Use uniqueness constraints and conflict-result handling, then verify concurrent inserts and retry responses"
        ],
        [
          "원자적 아웃박스와 멱등 소비자를 결합하고 재시작 시 최종 업무 효과를 검증한다",
          "Combine an atomic outbox with an idempotent consumer and verify final effects after restarts"
        ],
        [
          "커밋 후 전달 가능한 이벤트를 원자적으로 남기고 롤백·재시도 시 발송 중복을 검증한다",
          "Atomically record an event for post-commit delivery and verify email behavior on rollback and retry"
        ]
      ],
      "explanation": [
        "가능하면 잠금 순서를 통일하고 전체 재시도·중복 효과를 경쟁 시험한다. 중단된 문장 하나만 재실행하면 전체 작업의 의미를 복원하지 못할 수 있다",
        "Standardize lock order where possible and contention-test whole-transaction retries and duplicate effects. Retrying only one aborted statement may not restore the whole operation's meaning"
      ],
      "concept": "fullstack-transaction-pangolin/deadlock",
      "reference": "https://www.postgresql.org/docs/current/explicit-locking.html"
    },
    {
      "prompt": [
        "여러 서버에서 중복 주문과 애매한 오류를 막아야 한다. 계획은?",
        "Several servers must prevent duplicate orders and ambiguous errors. Which plan fits?"
      ],
      "choices": [
        [
          "유일성 제약과 충돌 결과 처리를 적용하고 동시 삽입·재시도 응답을 검증한다",
          "Use uniqueness constraints and conflict-result handling, then verify concurrent inserts and retry responses"
        ],
        [
          "필요한 격리나 잠금을 정하고 경쟁 일정·중단 재시도로 불변식을 검증한다",
          "Choose appropriate isolation or locking and verify the invariant with competing schedules and abort retries"
        ],
        [
          "두 변경을 한 트랜잭션에 묶고 각 중간 실패에서 원복을 검증한다",
          "Group both changes in one transaction and verify rollback at every intermediate failure"
        ],
        [
          "원자적 조건부 차감과 영향 행 수 검사를 적용하고 마지막 한 개 경쟁을 시험한다",
          "Use atomic conditional decrement and affected-row checks, then test contention for the last item"
        ]
      ],
      "explanation": [
        "유일성 제약과 충돌 결과 처리를 적용하고 동시 삽입·재시도 응답을 검증한다. 애플리케이션 검사와 데이터베이스 제약은 경쟁 상황에서 다른 보장을 준다",
        "Use uniqueness constraints and conflict-result handling, then verify concurrent inserts and retry responses. Application prechecks and database constraints provide different guarantees under races"
      ],
      "concept": "fullstack-transaction-pangolin/uniqueness-constraint",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
      "prompt": [
        "여러 행 합계 불변식을 지켜야 하고 충돌 재시도도 허용된다. 계획은?",
        "A multi-row total invariant must hold and conflict retries are acceptable. Which plan fits?"
      ],
      "choices": [
        [
          "필요한 격리나 잠금을 정하고 경쟁 일정·중단 재시도로 불변식을 검증한다",
          "Choose appropriate isolation or locking and verify the invariant with competing schedules and abort retries"
        ],
        [
          "원자적 아웃박스와 멱등 소비자를 결합하고 재시작 시 최종 업무 효과를 검증한다",
          "Combine an atomic outbox with an idempotent consumer and verify final effects after restarts"
        ],
        [
          "업무 식별자로 결과를 확인하고 멱등 재시도로 중복을 막는지 시험한다",
          "Resolve the outcome by business identity and test that idempotent retries prevent duplicates"
        ],
        [
          "버전 조건 갱신과 충돌 UI를 두고 동시 편집에서 데이터 보존을 검증한다",
          "Use version-conditional updates and conflict UI, then verify preservation during simultaneous edits"
        ]
      ],
      "explanation": [
        "필요한 격리나 잠금을 정하고 경쟁 일정·중단 재시도로 불변식을 검증한다. 트랜잭션 사용 자체가 모든 동시성 이상을 막는 것은 아니다",
        "Choose appropriate isolation or locking and verify the invariant with competing schedules and abort retries. Using a transaction alone does not prevent every concurrency anomaly"
      ],
      "concept": "fullstack-transaction-pangolin/transaction-isolation-level",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html"
    },
    {
      "prompt": [
        "주문 이벤트는 유실되면 안 되고 중복 전달은 가능하다. 계획은?",
        "Order events must not be lost and duplicate delivery is possible. Which plan fits?"
      ],
      "choices": [
        [
          "원자적 아웃박스와 멱등 소비자를 결합하고 재시작 시 최종 업무 효과를 검증한다",
          "Combine an atomic outbox with an idempotent consumer and verify final effects after restarts"
        ],
        [
          "두 변경을 한 트랜잭션에 묶고 각 중간 실패에서 원복을 검증한다",
          "Group both changes in one transaction and verify rollback at every intermediate failure"
        ],
        [
          "커밋 후 전달 가능한 이벤트를 원자적으로 남기고 롤백·재시도 시 발송 중복을 검증한다",
          "Atomically record an event for post-commit delivery and verify email behavior on rollback and retry"
        ],
        [
          "잠금 구간에서 외부 대기를 줄이고 경쟁 부하에서 대기·일관성을 검증한다",
          "Reduce external waiting inside the lock scope and verify waits and consistency under contention"
        ]
      ],
      "explanation": [
        "원자적 아웃박스와 멱등 소비자를 결합하고 재시작 시 최종 업무 효과를 검증한다. 아웃박스는 중복 전달을 자동 제거하지 않으므로 소비자 설계도 필요하다",
        "Combine an atomic outbox with an idempotent consumer and verify final effects after restarts. An outbox does not automatically eliminate duplicate delivery; consumer design is also required"
      ],
      "concept": "fullstack-transaction-pangolin/transactional-outbox",
      "reference": "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html"
    }
  ]
} satisfies AuthoredLesson;
