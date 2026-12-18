import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "일관된 변경과 충돌: 경계와 실패 조건을 검증한다.",
    "Consistent updates and conflicts: Verify boundaries and failure conditions."
  ],
  "example": "BEGIN\nUPDATE stock SET qty=qty-1 WHERE qty>0;\nINSERT INTO orders ...;\nCOMMIT -- rollback the whole unit on failure",
  "questions": [
    {
      "prompt": [
        "두 쓰기가 성공하는 경로만 시험했다. 첫 쓰기 뒤 실패의 빠진 검증은?",
        "Only the path where both writes succeed was tested. What verification is missing after failure following the first write?"
      ],
      "choices": [
        [
          "첫 변경 뒤 예외를 넣고 두 테이블이 원래 상태인지 확인한다",
          "Inject failure after the first change and check both tables retain their original state"
        ],
        [
          "커밋 전후 연결 손실을 나눠 최종 업무 식별자로 결과를 조회한다",
          "Drop connections before and after commit and query the final outcome by business identity"
        ],
        [
          "재고 1에서 두 구매를 동시에 보내 성공 1건과 비음수 재고를 확인한다",
          "Send two purchases concurrently against stock 1 and verify one success and nonnegative stock"
        ],
        [
          "반대 순서 경쟁을 재현하고 중단된 전체 트랜잭션의 제한 재시도를 확인한다",
          "Reproduce opposite-order contention and check bounded retries of the whole aborted transaction"
        ]
      ],
      "explanation": [
        "첫 변경 뒤 예외를 넣고 두 테이블이 원래 상태인지 확인한다. 작업 순서만 맞추는 것으로 원자성이 생기지는 않는다",
        "Inject failure after the first change and check both tables retain their original state. Ordering operations alone does not provide atomicity"
      ],
      "concept": "fullstack-transaction-pangolin/transaction-atomicity",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "COMMIT 응답 정상만 시험했다. 응답 손실 시 최종 결과의 빠진 검증은?",
        "Only successful COMMIT responses were tested. What outcome verification is missing when that response is lost?"
      ],
      "choices": [
        [
          "커밋 전후 연결 손실을 나눠 최종 업무 식별자로 결과를 조회한다",
          "Drop connections before and after commit and query the final outcome by business identity"
        ],
        [
          "DB 쓰기와 외부 호출 뒤 실패를 넣어 각각의 최종 효과를 확인한다",
          "Fail after database writes and external calls and inspect each final effect"
        ],
        [
          "같은 버전을 읽은 두 저장을 경합시켜 오래된 쓰기 거부를 확인한다",
          "Race two saves from the same version and verify stale-write rejection"
        ],
        [
          "같은 업무 키를 동시 삽입하고 한 행과 명시적 충돌 처리를 확인한다",
          "Insert one business key concurrently and verify one row plus explicit conflict handling"
        ]
      ],
      "explanation": [
        "커밋 전후 연결 손실을 나눠 최종 업무 식별자로 결과를 조회한다. 커밋 여부를 모르는 상황은 무조건 실패로 처리하면 중복 효과를 만들 수 있다",
        "Drop connections before and after commit and query the final outcome by business identity. Treating uncertain commit as definite failure can create duplicate effects"
      ],
      "concept": "fullstack-transaction-pangolin/commit",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "DB 롤백만 확인했고 외부 호출은 모형 처리했다. 빠진 부작용 범위 검증은?",
        "Only database rollback was checked and external calls were mocked. Which side-effect scope check is missing?"
      ],
      "choices": [
        [
          "DB 쓰기와 외부 호출 뒤 실패를 넣어 각각의 최종 효과를 확인한다",
          "Fail after database writes and external calls and inspect each final effect"
        ],
        [
          "재고 1에서 두 구매를 동시에 보내 성공 1건과 비음수 재고를 확인한다",
          "Send two purchases concurrently against stock 1 and verify one success and nonnegative stock"
        ],
        [
          "한 세션이 잠금을 잡고 커밋·롤백할 때 대기 세션 진행을 확인한다",
          "Hold a lock in one session and check a waiting session after commit and rollback"
        ],
        [
          "두 세션의 읽기·쓰기 순서를 제어해 금지해야 할 결과가 나오는지 본다",
          "Control read-write ordering in two sessions and check for forbidden outcomes"
        ]
      ],
      "explanation": [
        "DB 쓰기와 외부 호출 뒤 실패를 넣어 각각의 최종 효과를 확인한다. DB 내부 원복과 외부 보상은 별도로 설계해야 한다",
        "Fail after database writes and external calls and inspect each final effect. Database rollback and external compensation require separate design"
      ],
      "concept": "fullstack-transaction-pangolin/rollback",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "재고 10개에 직렬 구매만 시험했다. 마지막 1개 경쟁의 빠진 검증은?",
        "Only serial purchases against stock 10 were tested. What verification is missing for contention on the last unit?"
      ],
      "choices": [
        [
          "재고 1에서 두 구매를 동시에 보내 성공 1건과 비음수 재고를 확인한다",
          "Send two purchases concurrently against stock 1 and verify one success and nonnegative stock"
        ],
        [
          "같은 버전을 읽은 두 저장을 경합시켜 오래된 쓰기 거부를 확인한다",
          "Race two saves from the same version and verify stale-write rejection"
        ],
        [
          "반대 순서 경쟁을 재현하고 중단된 전체 트랜잭션의 제한 재시도를 확인한다",
          "Reproduce opposite-order contention and check bounded retries of the whole aborted transaction"
        ],
        [
          "커밋·발행·완료 기록 사이마다 장애를 넣어 유실과 중복 처리를 확인한다",
          "Fail between commit, publish and delivery recording and verify loss and duplicate handling"
        ]
      ],
      "explanation": [
        "재고 1에서 두 구매를 동시에 보내 성공 1건과 비음수 재고를 확인한다. 사전 조회만으로는 조회와 쓰기 사이의 경쟁을 막지 못한다",
        "Send two purchases concurrently against stock 1 and verify one success and nonnegative stock. A prior read cannot prevent races between the read and write"
      ],
      "concept": "fullstack-transaction-pangolin/conditional-update",
      "reference": "https://www.postgresql.org/docs/current/sql-update.html"
    },
    {
      "prompt": [
        "한 편집자 저장만 통과했다. 동일 버전 동시 편집의 빠진 검증은?",
        "Only one editor's save passed. What verification is missing for concurrent edits from the same version?"
      ],
      "choices": [
        [
          "같은 버전을 읽은 두 저장을 경합시켜 오래된 쓰기 거부를 확인한다",
          "Race two saves from the same version and verify stale-write rejection"
        ],
        [
          "한 세션이 잠금을 잡고 커밋·롤백할 때 대기 세션 진행을 확인한다",
          "Hold a lock in one session and check a waiting session after commit and rollback"
        ],
        [
          "같은 업무 키를 동시 삽입하고 한 행과 명시적 충돌 처리를 확인한다",
          "Insert one business key concurrently and verify one row plus explicit conflict handling"
        ],
        [
          "첫 변경 뒤 예외를 넣고 두 테이블이 원래 상태인지 확인한다",
          "Inject failure after the first change and check both tables retain their original state"
        ]
      ],
      "explanation": [
        "같은 버전을 읽은 두 저장을 경합시켜 오래된 쓰기 거부를 확인한다. 충돌 거부 뒤 재시도도 최신 업무 조건을 다시 확인해야 한다",
        "Race two saves from the same version and verify stale-write rejection. Retries after a conflict must recheck business conditions against current data"
      ],
      "concept": "fullstack-transaction-pangolin/optimistic-version-checking",
      "reference": "https://www.postgresql.org/docs/current/sql-update.html"
    },
    {
      "prompt": [
        "잠금 보유 중 대기만 확인했다. 커밋·롤백 뒤 진행의 빠진 검증은?",
        "Waiting under a held lock was checked. What verification is missing after commit or rollback?"
      ],
      "choices": [
        [
          "한 세션이 잠금을 잡고 커밋·롤백할 때 대기 세션 진행을 확인한다",
          "Hold a lock in one session and check a waiting session after commit and rollback"
        ],
        [
          "반대 순서 경쟁을 재현하고 중단된 전체 트랜잭션의 제한 재시도를 확인한다",
          "Reproduce opposite-order contention and check bounded retries of the whole aborted transaction"
        ],
        [
          "두 세션의 읽기·쓰기 순서를 제어해 금지해야 할 결과가 나오는지 본다",
          "Control read-write ordering in two sessions and check for forbidden outcomes"
        ],
        [
          "커밋 전후 연결 손실을 나눠 최종 업무 식별자로 결과를 조회한다",
          "Drop connections before and after commit and query the final outcome by business identity"
        ]
      ],
      "explanation": [
        "한 세션이 잠금을 잡고 커밋·롤백할 때 대기 세션 진행을 확인한다. 잠금은 일관성을 도울 수 있지만 보유 시간이 길면 지연을 키운다",
        "Hold a lock in one session and check a waiting session after commit and rollback. Locks can support consistency, but long holding times increase latency"
      ],
      "concept": "fullstack-transaction-pangolin/row-lock",
      "reference": "https://www.postgresql.org/docs/current/explicit-locking.html"
    },
    {
      "prompt": [
        "한 자원만 갱신했다. A→B와 B→A 경쟁에서 복구의 빠진 검증은?",
        "Only one resource was updated. What recovery verification is missing for A→B versus B→A contention?"
      ],
      "choices": [
        [
          "반대 순서 경쟁을 재현하고 중단된 전체 트랜잭션의 제한 재시도를 확인한다",
          "Reproduce opposite-order contention and check bounded retries of the whole aborted transaction"
        ],
        [
          "같은 업무 키를 동시 삽입하고 한 행과 명시적 충돌 처리를 확인한다",
          "Insert one business key concurrently and verify one row plus explicit conflict handling"
        ],
        [
          "커밋·발행·완료 기록 사이마다 장애를 넣어 유실과 중복 처리를 확인한다",
          "Fail between commit, publish and delivery recording and verify loss and duplicate handling"
        ],
        [
          "DB 쓰기와 외부 호출 뒤 실패를 넣어 각각의 최종 효과를 확인한다",
          "Fail after database writes and external calls and inspect each final effect"
        ]
      ],
      "explanation": [
        "반대 순서 경쟁을 재현하고 중단된 전체 트랜잭션의 제한 재시도를 확인한다. 중단된 문장 하나만 재실행하면 전체 작업의 의미를 복원하지 못할 수 있다",
        "Reproduce opposite-order contention and check bounded retries of the whole aborted transaction. Retrying only one aborted statement may not restore the whole operation's meaning"
      ],
      "concept": "fullstack-transaction-pangolin/deadlock",
      "reference": "https://www.postgresql.org/docs/current/explicit-locking.html"
    },
    {
      "prompt": [
        "exists 조회 후 삽입을 직렬로만 시험했다. 중복 키 경쟁의 빠진 검증은?",
        "Exists-then-insert was tested only serially. What verification is missing for duplicate-key races?"
      ],
      "choices": [
        [
          "같은 업무 키를 동시 삽입하고 한 행과 명시적 충돌 처리를 확인한다",
          "Insert one business key concurrently and verify one row plus explicit conflict handling"
        ],
        [
          "두 세션의 읽기·쓰기 순서를 제어해 금지해야 할 결과가 나오는지 본다",
          "Control read-write ordering in two sessions and check for forbidden outcomes"
        ],
        [
          "첫 변경 뒤 예외를 넣고 두 테이블이 원래 상태인지 확인한다",
          "Inject failure after the first change and check both tables retain their original state"
        ],
        [
          "재고 1에서 두 구매를 동시에 보내 성공 1건과 비음수 재고를 확인한다",
          "Send two purchases concurrently against stock 1 and verify one success and nonnegative stock"
        ]
      ],
      "explanation": [
        "같은 업무 키를 동시 삽입하고 한 행과 명시적 충돌 처리를 확인한다. 애플리케이션 검사와 데이터베이스 제약은 경쟁 상황에서 다른 보장을 준다",
        "Insert one business key concurrently and verify one row plus explicit conflict handling. Application prechecks and database constraints provide different guarantees under races"
      ],
      "concept": "fullstack-transaction-pangolin/uniqueness-constraint",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
      "prompt": [
        "격리 시험을 한 세션에서만 했다. 동시 읽기·쓰기의 빠진 검증은?",
        "Isolation was tested only in one session. What verification is missing for concurrent reads and writes?"
      ],
      "choices": [
        [
          "두 세션의 읽기·쓰기 순서를 제어해 금지해야 할 결과가 나오는지 본다",
          "Control read-write ordering in two sessions and check for forbidden outcomes"
        ],
        [
          "커밋·발행·완료 기록 사이마다 장애를 넣어 유실과 중복 처리를 확인한다",
          "Fail between commit, publish and delivery recording and verify loss and duplicate handling"
        ],
        [
          "커밋 전후 연결 손실을 나눠 최종 업무 식별자로 결과를 조회한다",
          "Drop connections before and after commit and query the final outcome by business identity"
        ],
        [
          "같은 버전을 읽은 두 저장을 경합시켜 오래된 쓰기 거부를 확인한다",
          "Race two saves from the same version and verify stale-write rejection"
        ]
      ],
      "explanation": [
        "두 세션의 읽기·쓰기 순서를 제어해 금지해야 할 결과가 나오는지 본다. 트랜잭션 사용 자체가 모든 동시성 이상을 막는 것은 아니다",
        "Control read-write ordering in two sessions and check for forbidden outcomes. Using a transaction alone does not prevent every concurrency anomaly"
      ],
      "concept": "fullstack-transaction-pangolin/transaction-isolation-level",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html"
    },
    {
      "prompt": [
        "아웃박스 발행 성공만 시험했다. 발행 후 완료 기록 전 장애의 빠진 검증은?",
        "Only successful outbox publishing was tested. What verification is missing for failure after publish but before delivery recording?"
      ],
      "choices": [
        [
          "커밋·발행·완료 기록 사이마다 장애를 넣어 유실과 중복 처리를 확인한다",
          "Fail between commit, publish and delivery recording and verify loss and duplicate handling"
        ],
        [
          "첫 변경 뒤 예외를 넣고 두 테이블이 원래 상태인지 확인한다",
          "Inject failure after the first change and check both tables retain their original state"
        ],
        [
          "DB 쓰기와 외부 호출 뒤 실패를 넣어 각각의 최종 효과를 확인한다",
          "Fail after database writes and external calls and inspect each final effect"
        ],
        [
          "한 세션이 잠금을 잡고 커밋·롤백할 때 대기 세션 진행을 확인한다",
          "Hold a lock in one session and check a waiting session after commit and rollback"
        ]
      ],
      "explanation": [
        "커밋·발행·완료 기록 사이마다 장애를 넣어 유실과 중복 처리를 확인한다. 아웃박스는 중복 전달을 자동 제거하지 않으므로 소비자 설계도 필요하다",
        "Fail between commit, publish and delivery recording and verify loss and duplicate handling. An outbox does not automatically eliminate duplicate delivery; consumer design is also required"
      ],
      "concept": "fullstack-transaction-pangolin/transactional-outbox",
      "reference": "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html"
    }
  ]
} satisfies AuthoredLesson;
