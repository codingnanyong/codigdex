import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "일관된 변경과 충돌: 기본 역할을 구분한다.",
    "Consistent updates and conflicts: Distinguish basic roles."
  ],
  "example": "BEGIN\nUPDATE stock SET qty=qty-1 WHERE qty>0;\nINSERT INTO orders ...;\nCOMMIT -- rollback the whole unit on failure",
  "questions": [
    {
      "prompt": [
        "원자성의 역할은?",
        "What is the role of transaction atomicity?"
      ],
      "choices": [
        [
          "묶인 변경이 모두 반영되거나 모두 취소되게 한다",
          "Make grouped changes take effect together or be cancelled together"
        ],
        [
          "성공한 트랜잭션 변경을 확정한다",
          "Finalize successful transaction changes"
        ],
        [
          "현재 조건을 만족할 때만 값을 바꾼다",
          "Change a value only when its current condition holds"
        ],
        [
          "서로 필요한 잠금을 보유하며 순환 대기한다",
          "A circular wait where transactions hold locks each other needs"
        ]
      ],
      "explanation": [
        "묶인 변경이 모두 반영되거나 모두 취소되게 한다. 작업 순서만 맞추는 것으로 원자성이 생기지는 않는다",
        "Make grouped changes take effect together or be cancelled together. Ordering operations alone does not provide atomicity"
      ],
      "concept": "fullstack-transaction-pangolin/transaction-atomicity",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "커밋의 역할은?",
        "What is the role of commit?"
      ],
      "choices": [
        [
          "성공한 트랜잭션 변경을 확정한다",
          "Finalize successful transaction changes"
        ],
        [
          "트랜잭션의 미확정 변경을 취소한다",
          "Cancel uncommitted changes in a transaction"
        ],
        [
          "읽은 버전이 유지될 때만 갱신한다",
          "Update only if the version read is still current"
        ],
        [
          "동일 키의 중복 저장을 데이터베이스에서 막는다",
          "Prevent duplicate key persistence in the database"
        ]
      ],
      "explanation": [
        "성공한 트랜잭션 변경을 확정한다. 커밋 여부를 모르는 상황은 무조건 실패로 처리하면 중복 효과를 만들 수 있다",
        "Finalize successful transaction changes. Treating uncertain commit as definite failure can create duplicate effects"
      ],
      "concept": "fullstack-transaction-pangolin/commit",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "롤백의 역할은?",
        "What is the role of rollback?"
      ],
      "choices": [
        [
          "트랜잭션의 미확정 변경을 취소한다",
          "Cancel uncommitted changes in a transaction"
        ],
        [
          "현재 조건을 만족할 때만 값을 바꾼다",
          "Change a value only when its current condition holds"
        ],
        [
          "경합하는 행 변경을 직렬화한다",
          "Serialize competing changes to a row"
        ],
        [
          "동시 트랜잭션 사이에 보이는 상태를 정한다",
          "Define visible state between concurrent transactions"
        ]
      ],
      "explanation": [
        "트랜잭션의 미확정 변경을 취소한다. DB 내부 원복과 외부 보상은 별도로 설계해야 한다",
        "Cancel uncommitted changes in a transaction. Database rollback and external compensation require separate design"
      ],
      "concept": "fullstack-transaction-pangolin/rollback",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "조건부 갱신의 역할은?",
        "What is the role of a conditional update?"
      ],
      "choices": [
        [
          "현재 조건을 만족할 때만 값을 바꾼다",
          "Change a value only when its current condition holds"
        ],
        [
          "읽은 버전이 유지될 때만 갱신한다",
          "Update only if the version read is still current"
        ],
        [
          "서로 필요한 잠금을 보유하며 순환 대기한다",
          "A circular wait where transactions hold locks each other needs"
        ],
        [
          "업무 변경과 전송할 이벤트를 같은 DB에 원자적으로 기록한다",
          "Atomically persist a business change and its outbound event in one database"
        ]
      ],
      "explanation": [
        "현재 조건을 만족할 때만 값을 바꾼다. 사전 조회만으로는 조회와 쓰기 사이의 경쟁을 막지 못한다",
        "Change a value only when its current condition holds. A prior read cannot prevent races between the read and write"
      ],
      "concept": "fullstack-transaction-pangolin/conditional-update",
      "reference": "https://www.postgresql.org/docs/current/sql-update.html"
    },
    {
      "prompt": [
        "낙관적 버전 검사의 역할은?",
        "What is the role of optimistic version checking?"
      ],
      "choices": [
        [
          "읽은 버전이 유지될 때만 갱신한다",
          "Update only if the version read is still current"
        ],
        [
          "경합하는 행 변경을 직렬화한다",
          "Serialize competing changes to a row"
        ],
        [
          "동일 키의 중복 저장을 데이터베이스에서 막는다",
          "Prevent duplicate key persistence in the database"
        ],
        [
          "묶인 변경이 모두 반영되거나 모두 취소되게 한다",
          "Make grouped changes take effect together or be cancelled together"
        ]
      ],
      "explanation": [
        "읽은 버전이 유지될 때만 갱신한다. 충돌 거부 뒤 재시도도 최신 업무 조건을 다시 확인해야 한다",
        "Update only if the version read is still current. Retries after a conflict must recheck business conditions against current data"
      ],
      "concept": "fullstack-transaction-pangolin/optimistic-version-checking",
      "reference": "https://www.postgresql.org/docs/current/sql-update.html"
    },
    {
      "prompt": [
        "행 잠금의 역할은?",
        "What is the role of a row lock?"
      ],
      "choices": [
        [
          "경합하는 행 변경을 직렬화한다",
          "Serialize competing changes to a row"
        ],
        [
          "서로 필요한 잠금을 보유하며 순환 대기한다",
          "A circular wait where transactions hold locks each other needs"
        ],
        [
          "동시 트랜잭션 사이에 보이는 상태를 정한다",
          "Define visible state between concurrent transactions"
        ],
        [
          "성공한 트랜잭션 변경을 확정한다",
          "Finalize successful transaction changes"
        ]
      ],
      "explanation": [
        "경합하는 행 변경을 직렬화한다. 잠금은 일관성을 도울 수 있지만 보유 시간이 길면 지연을 키운다",
        "Serialize competing changes to a row. Locks can support consistency, but long holding times increase latency"
      ],
      "concept": "fullstack-transaction-pangolin/row-lock",
      "reference": "https://www.postgresql.org/docs/current/explicit-locking.html"
    },
    {
      "prompt": [
        "교착 상태의 역할은?",
        "What is the role of a deadlock?"
      ],
      "choices": [
        [
          "서로 필요한 잠금을 보유하며 순환 대기한다",
          "A circular wait where transactions hold locks each other needs"
        ],
        [
          "동일 키의 중복 저장을 데이터베이스에서 막는다",
          "Prevent duplicate key persistence in the database"
        ],
        [
          "업무 변경과 전송할 이벤트를 같은 DB에 원자적으로 기록한다",
          "Atomically persist a business change and its outbound event in one database"
        ],
        [
          "트랜잭션의 미확정 변경을 취소한다",
          "Cancel uncommitted changes in a transaction"
        ]
      ],
      "explanation": [
        "서로 필요한 잠금을 보유하며 순환 대기한다. 중단된 문장 하나만 재실행하면 전체 작업의 의미를 복원하지 못할 수 있다",
        "A circular wait where transactions hold locks each other needs. Retrying only one aborted statement may not restore the whole operation's meaning"
      ],
      "concept": "fullstack-transaction-pangolin/deadlock",
      "reference": "https://www.postgresql.org/docs/current/explicit-locking.html"
    },
    {
      "prompt": [
        "유일성 제약의 역할은?",
        "What is the role of a uniqueness constraint?"
      ],
      "choices": [
        [
          "동일 키의 중복 저장을 데이터베이스에서 막는다",
          "Prevent duplicate key persistence in the database"
        ],
        [
          "동시 트랜잭션 사이에 보이는 상태를 정한다",
          "Define visible state between concurrent transactions"
        ],
        [
          "묶인 변경이 모두 반영되거나 모두 취소되게 한다",
          "Make grouped changes take effect together or be cancelled together"
        ],
        [
          "현재 조건을 만족할 때만 값을 바꾼다",
          "Change a value only when its current condition holds"
        ]
      ],
      "explanation": [
        "동일 키의 중복 저장을 데이터베이스에서 막는다. 애플리케이션 검사와 데이터베이스 제약은 경쟁 상황에서 다른 보장을 준다",
        "Prevent duplicate key persistence in the database. Application prechecks and database constraints provide different guarantees under races"
      ],
      "concept": "fullstack-transaction-pangolin/uniqueness-constraint",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
      "prompt": [
        "격리 수준의 역할은?",
        "What is the role of a transaction isolation level?"
      ],
      "choices": [
        [
          "동시 트랜잭션 사이에 보이는 상태를 정한다",
          "Define visible state between concurrent transactions"
        ],
        [
          "업무 변경과 전송할 이벤트를 같은 DB에 원자적으로 기록한다",
          "Atomically persist a business change and its outbound event in one database"
        ],
        [
          "성공한 트랜잭션 변경을 확정한다",
          "Finalize successful transaction changes"
        ],
        [
          "읽은 버전이 유지될 때만 갱신한다",
          "Update only if the version read is still current"
        ]
      ],
      "explanation": [
        "동시 트랜잭션 사이에 보이는 상태를 정한다. 트랜잭션 사용 자체가 모든 동시성 이상을 막는 것은 아니다",
        "Define visible state between concurrent transactions. Using a transaction alone does not prevent every concurrency anomaly"
      ],
      "concept": "fullstack-transaction-pangolin/transaction-isolation-level",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html"
    },
    {
      "prompt": [
        "트랜잭션 아웃박스의 역할은?",
        "What is the role of a transactional outbox?"
      ],
      "choices": [
        [
          "업무 변경과 전송할 이벤트를 같은 DB에 원자적으로 기록한다",
          "Atomically persist a business change and its outbound event in one database"
        ],
        [
          "묶인 변경이 모두 반영되거나 모두 취소되게 한다",
          "Make grouped changes take effect together or be cancelled together"
        ],
        [
          "트랜잭션의 미확정 변경을 취소한다",
          "Cancel uncommitted changes in a transaction"
        ],
        [
          "경합하는 행 변경을 직렬화한다",
          "Serialize competing changes to a row"
        ]
      ],
      "explanation": [
        "업무 변경과 전송할 이벤트를 같은 DB에 원자적으로 기록한다. 아웃박스는 중복 전달을 자동 제거하지 않으므로 소비자 설계도 필요하다",
        "Atomically persist a business change and its outbound event in one database. An outbox does not automatically eliminate duplicate delivery; consumer design is also required"
      ],
      "concept": "fullstack-transaction-pangolin/transactional-outbox",
      "reference": "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html"
    }
  ]
} satisfies AuthoredLesson;
