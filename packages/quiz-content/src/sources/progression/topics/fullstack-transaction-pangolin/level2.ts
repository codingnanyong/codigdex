import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "일관된 변경과 충돌: 구체적인 입력으로 결과를 예측한다.",
    "Consistent updates and conflicts: Predict results from concrete inputs."
  ],
  "example": "BEGIN\nUPDATE stock SET qty=qty-1 WHERE qty>0;\nINSERT INTO orders ...;\nCOMMIT -- rollback the whole unit on failure",
  "questions": [
    {
      "prompt": [
        "같은 DB에서 재고 차감 후 주문 저장이 실패했다. 요구된 원자적 결과는?",
        "In one database, order insertion fails after stock decrement. What is the required atomic outcome?"
      ],
      "choices": [
        [
          "주문과 재고 변경을 함께 취소한다",
          "Cancel both the order and stock changes"
        ],
        [
          "재고 차감만 확정한다",
          "Finalize only the stock decrement"
        ],
        [
          "주문 실패를 숨기고 성공 응답한다",
          "Hide order failure and return success"
        ],
        [
          "재고를 한 번 더 차감한다",
          "Decrement stock a second time"
        ]
      ],
      "explanation": [
        "주문과 재고 변경을 함께 취소한다. 작업 순서만 맞추는 것으로 원자성이 생기지는 않는다",
        "Cancel both the order and stock changes. Ordering operations alone does not provide atomicity"
      ],
      "concept": "fullstack-transaction-pangolin/transaction-atomicity",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "BEGIN 뒤 두 쓰기가 성공했지만 COMMIT 전 연결이 끊겼다. 성공 응답을 확정할 근거는?",
        "Two writes succeed after BEGIN, but the connection drops before COMMIT. Is success established?"
      ],
      "choices": [
        [
          "쓰기 호출 성공만으로 커밋 성공은 확정되지 않는다",
          "Successful write calls alone do not establish successful commit"
        ],
        [
          "쓰기 성공이면 커밋도 확정이다",
          "Successful writes establish commit"
        ],
        [
          "연결 단절은 반드시 커밋 성공이다",
          "Disconnection necessarily means commit success"
        ],
        [
          "연결 단절은 반드시 저장 실패다",
          "Disconnection necessarily means persistence failure"
        ]
      ],
      "explanation": [
        "쓰기 호출 성공만으로 커밋 성공은 확정되지 않는다. 커밋 여부를 모르는 상황은 무조건 실패로 처리하면 중복 효과를 만들 수 있다",
        "Successful write calls alone do not establish successful commit. Treating uncertain commit as definite failure can create duplicate effects"
      ],
      "concept": "fullstack-transaction-pangolin/commit",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "명시적 ROLLBACK을 실행했다. 트랜잭션 안의 재고 차감은?",
        "An explicit ROLLBACK is executed. What happens to the transaction's stock decrement?"
      ],
      "choices": [
        [
          "커밋되지 않은 차감이 취소된다",
          "The uncommitted decrement is cancelled"
        ],
        [
          "이미 커밋한 다른 거래도 취소된다",
          "Other already-committed transactions are cancelled"
        ],
        [
          "외부 이메일도 자동 취소된다",
          "External email is automatically cancelled"
        ],
        [
          "트랜잭션 밖 쓰기까지 취소된다",
          "Writes outside the transaction are cancelled"
        ]
      ],
      "explanation": [
        "커밋되지 않은 차감이 취소된다. DB 내부 원복과 외부 보상은 별도로 설계해야 한다",
        "The uncommitted decrement is cancelled. Database rollback and external compensation require separate design"
      ],
      "concept": "fullstack-transaction-pangolin/rollback",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "재고 1개에 UPDATE ... WHERE qty>=1 후 영향 행 수가 0이다. 의미는?",
        "Stock is updated with WHERE qty>=1 and the affected-row count is zero. What follows?"
      ],
      "choices": [
        [
          "차감 조건을 만족한 행이 없어 구매를 확정하면 안 된다",
          "No row met the decrement condition, so purchase must not be confirmed"
        ],
        [
          "영향 행 수를 무시하고 주문을 확정한다",
          "Ignore affected rows and confirm the order"
        ],
        [
          "현재 재고를 읽지 않고 성공으로 간주한다",
          "Assume success without checking current stock"
        ],
        [
          "0행이므로 차감을 한 번 더 무조건 실행한다",
          "Unconditionally repeat the decrement because zero rows changed"
        ]
      ],
      "explanation": [
        "차감 조건을 만족한 행이 없어 구매를 확정하면 안 된다. 사전 조회만으로는 조회와 쓰기 사이의 경쟁을 막지 못한다",
        "No row met the decrement condition, so purchase must not be confirmed. A prior read cannot prevent races between the read and write"
      ],
      "concept": "fullstack-transaction-pangolin/conditional-update",
      "reference": "https://www.postgresql.org/docs/current/sql-update.html"
    },
    {
      "prompt": [
        "version=4로 읽었는데 저장 조건의 영향 행 수는 0이다. 어떻게 처리할까?",
        "A record was read at version 4 but the conditional update affects zero rows. What follows?"
      ],
      "choices": [
        [
          "충돌을 알리고 최신 상태 기준으로 재평가한다",
          "Report a conflict and reevaluate using the latest state"
        ],
        [
          "기존 값으로 무조건 덮어쓴다",
          "Overwrite unconditionally with the old value"
        ],
        [
          "0행을 저장 성공으로 알린다",
          "Report zero affected rows as success"
        ],
        [
          "버전 조건만 제거하고 다시 쓴다",
          "Remove only the version condition and write again"
        ]
      ],
      "explanation": [
        "충돌을 알리고 최신 상태 기준으로 재평가한다. 충돌 거부 뒤 재시도도 최신 업무 조건을 다시 확인해야 한다",
        "Report a conflict and reevaluate using the latest state. Retries after a conflict must recheck business conditions against current data"
      ],
      "concept": "fullstack-transaction-pangolin/optimistic-version-checking",
      "reference": "https://www.postgresql.org/docs/current/sql-update.html"
    },
    {
      "prompt": [
        "한 트랜잭션이 행 잠금을 보유한다. 다른 트랜잭션의 충돌 갱신은?",
        "One transaction holds a row lock. What about another transaction's conflicting update?"
      ],
      "choices": [
        [
          "잠금 해제나 제한 시간까지 대기할 수 있다",
          "It may wait until lock release or a timeout"
        ],
        [
          "잠금과 무관하게 같은 행을 즉시 바꾼다",
          "Change the same row immediately regardless of the lock"
        ],
        [
          "대기 없이 이전 값을 자동 덮어쓴다",
          "Automatically overwrite an old value without waiting"
        ],
        [
          "잠금 보유자의 변경이 자동 커밋된다",
          "The lock holder's changes automatically commit"
        ]
      ],
      "explanation": [
        "잠금 해제나 제한 시간까지 대기할 수 있다. 잠금은 일관성을 도울 수 있지만 보유 시간이 길면 지연을 키운다",
        "It may wait until lock release or a timeout. Locks can support consistency, but long holding times increase latency"
      ],
      "concept": "fullstack-transaction-pangolin/row-lock",
      "reference": "https://www.postgresql.org/docs/current/explicit-locking.html"
    },
    {
      "prompt": [
        "T1은 A 뒤 B, T2는 B 뒤 A를 잠근다. 위험은?",
        "T1 locks A then B; T2 locks B then A. What is the risk?"
      ],
      "choices": [
        [
          "서로의 잠금을 기다리는 교착이 생길 수 있다",
          "They can deadlock waiting for each other's locks"
        ],
        [
          "잠금 순서 차이가 경쟁을 제거한다",
          "Different lock orders remove contention"
        ],
        [
          "두 트랜잭션이 서로 대기할 수 없다",
          "The transactions cannot wait for each other"
        ],
        [
          "한 세션의 읽기만으로 교착이 확정된다",
          "One session's read alone establishes deadlock"
        ]
      ],
      "explanation": [
        "서로의 잠금을 기다리는 교착이 생길 수 있다. 중단된 문장 하나만 재실행하면 전체 작업의 의미를 복원하지 못할 수 있다",
        "They can deadlock waiting for each other's locks. Retrying only one aborted statement may not restore the whole operation's meaning"
      ],
      "concept": "fullstack-transaction-pangolin/deadlock",
      "reference": "https://www.postgresql.org/docs/current/explicit-locking.html"
    },
    {
      "prompt": [
        "두 서버가 동시에 같은 주문 번호를 생성한다. 최종 방어선은?",
        "Two servers create the same order number concurrently. What is the final safeguard?"
      ],
      "choices": [
        [
          "주문 번호의 데이터베이스 유일성 제약이다",
          "A database uniqueness constraint on the order number"
        ],
        [
          "삽입 전 SELECT만 사용한다",
          "Use only a SELECT before insertion"
        ],
        [
          "각 서버 메모리에서만 중복 검사한다",
          "Check duplicates only in each server's memory"
        ],
        [
          "클라이언트 버튼 잠금만 사용한다",
          "Use only a disabled client button"
        ]
      ],
      "explanation": [
        "주문 번호의 데이터베이스 유일성 제약이다. 애플리케이션 검사와 데이터베이스 제약은 경쟁 상황에서 다른 보장을 준다",
        "A database uniqueness constraint on the order number. Application prechecks and database constraints provide different guarantees under races"
      ],
      "concept": "fullstack-transaction-pangolin/uniqueness-constraint",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
      "prompt": [
        "PostgreSQL Read Committed에서 두 SELECT 사이 다른 트랜잭션이 커밋했다. 두 결과는?",
        "In PostgreSQL Read Committed, another transaction commits between two SELECTs. What about the results?"
      ],
      "choices": [
        [
          "서로 다른 커밋 상태를 볼 수 있다",
          "They may see different committed states"
        ],
        [
          "두 SELECT는 반드시 같은 상태를 본다",
          "Both SELECTs must see the same state"
        ],
        [
          "두 SELECT 모두 미커밋 변경을 본다",
          "Both SELECTs see uncommitted changes"
        ],
        [
          "두 번째 SELECT는 처음 읽은 행만 볼 수 있다",
          "The second SELECT can see only initially read rows"
        ]
      ],
      "explanation": [
        "서로 다른 커밋 상태를 볼 수 있다. 트랜잭션 사용 자체가 모든 동시성 이상을 막는 것은 아니다",
        "They may see different committed states. Using a transaction alone does not prevent every concurrency anomaly"
      ],
      "concept": "fullstack-transaction-pangolin/transaction-isolation-level",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html"
    },
    {
      "prompt": [
        "주문 커밋 뒤 프로세스가 죽어 이벤트를 못 보냈다. 유실을 줄일 설계는?",
        "A process dies after order commit but before event delivery. Which design reduces event loss?"
      ],
      "choices": [
        [
          "주문과 아웃박스 이벤트를 같은 트랜잭션에 저장한다",
          "Persist the order and outbox event in the same transaction"
        ],
        [
          "커밋 뒤 메모리에만 이벤트를 남긴다",
          "Keep the event only in memory after commit"
        ],
        [
          "주문 성공과 무관하게 먼저 발행한다",
          "Publish first regardless of order success"
        ],
        [
          "발행 성공으로 주문 커밋을 대신한다",
          "Use publish success instead of committing the order"
        ]
      ],
      "explanation": [
        "주문과 아웃박스 이벤트를 같은 트랜잭션에 저장한다. 아웃박스는 중복 전달을 자동 제거하지 않으므로 소비자 설계도 필요하다",
        "Persist the order and outbox event in the same transaction. An outbox does not automatically eliminate duplicate delivery; consumer design is also required"
      ],
      "concept": "fullstack-transaction-pangolin/transactional-outbox",
      "reference": "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html"
    }
  ]
} satisfies AuthoredLesson;
