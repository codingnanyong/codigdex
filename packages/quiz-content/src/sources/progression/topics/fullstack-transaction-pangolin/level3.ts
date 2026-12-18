import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "일관된 변경과 충돌: 관측 증거로 가능한 원인을 좁힌다.",
    "Consistent updates and conflicts: Narrow explanations using observed evidence."
  ],
  "example": "BEGIN\nUPDATE stock SET qty=qty-1 WHERE qty>0;\nINSERT INTO orders ...;\nCOMMIT -- rollback the whole unit on failure",
  "questions": [
    {
      "prompt": [
        "로그: 재고 차감 커밋 후 주문 삽입 실패. 어떤 한계가 보이는가?",
        "Log: stock decrement commits, then order insertion fails. What limitation is evident?"
      ],
      "choices": [
        [
          "두 변경이 하나의 원자적 단위가 아니다",
          "The changes are not one atomic unit"
        ],
        [
          "한 원자적 단위가 정상 작동했다",
          "One atomic unit worked correctly"
        ],
        [
          "주문 실패가 커밋 재고를 자동 취소했다",
          "Order failure automatically cancelled committed stock"
        ],
        [
          "작업 순서가 원자성을 증명한다",
          "Operation order proves atomicity"
        ]
      ],
      "explanation": [
        "두 변경이 하나의 원자적 단위가 아니다. 작업 순서만 맞추는 것으로 원자성이 생기지는 않는다",
        "The changes are not one atomic unit. Ordering operations alone does not provide atomicity"
      ],
      "concept": "fullstack-transaction-pangolin/transaction-atomicity",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "로그에 statement OK만 있고 commit 결과는 없다. 무엇이 불명확한가?",
        "Logs show statement OK but no commit result. What is uncertain?"
      ],
      "choices": [
        [
          "전체 트랜잭션의 최종 확정 여부다",
          "Whether the whole transaction was finalized"
        ],
        [
          "두 문장 성공이 최종 성공을 증명한다",
          "Successful statements prove final success"
        ],
        [
          "커밋 로그 부재는 롤백을 확정한다",
          "No commit log proves rollback"
        ],
        [
          "연결 손실은 최종 상태와 무관하다",
          "Connection loss is irrelevant to final state"
        ]
      ],
      "explanation": [
        "전체 트랜잭션의 최종 확정 여부다. 커밋 여부를 모르는 상황은 무조건 실패로 처리하면 중복 효과를 만들 수 있다",
        "Whether the whole transaction was finalized. Treating uncertain commit as definite failure can create duplicate effects"
      ],
      "concept": "fullstack-transaction-pangolin/commit",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "DB는 롤백됐지만 이메일은 발송됐다. 무엇이 드러나는가?",
        "The database rolled back but an email was sent. What is evident?"
      ],
      "choices": [
        [
          "외부 부작용은 DB 롤백에 자동 포함되지 않는다",
          "External side effects are not automatically covered by database rollback"
        ],
        [
          "이메일도 반드시 취소됐다",
          "The email must also be cancelled"
        ],
        [
          "DB 롤백 실패가 증명됐다",
          "Database rollback failure is proven"
        ],
        [
          "외부 발송은 DB 커밋을 증명한다",
          "External sending proves database commit"
        ]
      ],
      "explanation": [
        "외부 부작용은 DB 롤백에 자동 포함되지 않는다. DB 내부 원복과 외부 보상은 별도로 설계해야 한다",
        "External side effects are not automatically covered by database rollback. Database rollback and external compensation require separate design"
      ],
      "concept": "fullstack-transaction-pangolin/rollback",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "두 요청이 재고 1을 읽고 각자 0을 썼다. 가능한 문제는?",
        "Two requests read stock 1 and each writes 0. What problem is possible?"
      ],
      "choices": [
        [
          "읽기 후 무조건 쓰기가 초과 판매를 숨길 수 있다",
          "Read-then-unconditional-write can hide overselling"
        ],
        [
          "두 성공이 재고 보존을 증명한다",
          "Two successes prove stock conservation"
        ],
        [
          "최종 0이면 초과 판매가 불가능하다",
          "A final zero rules out overselling"
        ],
        [
          "같은 값을 쓰면 경쟁이 제거된다",
          "Writing the same value removes races"
        ]
      ],
      "explanation": [
        "읽기 후 무조건 쓰기가 초과 판매를 숨길 수 있다. 사전 조회만으로는 조회와 쓰기 사이의 경쟁을 막지 못한다",
        "Read-then-unconditional-write can hide overselling. A prior read cannot prevent races between the read and write"
      ],
      "concept": "fullstack-transaction-pangolin/conditional-update",
      "reference": "https://www.postgresql.org/docs/current/sql-update.html"
    },
    {
      "prompt": [
        "로그: 두 편집이 모두 version=7, 첫 저장만 성공했다. 근거 있는 해석은?",
        "Log: both edits use version=7 and only the first save succeeds. Which interpretation is supported?"
      ],
      "choices": [
        [
          "버전 검사가 오래된 쓰기를 차단했다",
          "Version checking blocked a stale write"
        ],
        [
          "버전 검사가 두 저장을 모두 확정했다",
          "Version checking finalized both saves"
        ],
        [
          "첫 저장만 성공이면 데이터가 반드시 손상됐다",
          "Only one success means corruption"
        ],
        [
          "두 편집이 다른 버전으로 시작했다",
          "The edits started from different versions"
        ]
      ],
      "explanation": [
        "버전 검사가 오래된 쓰기를 차단했다. 충돌 거부 뒤 재시도도 최신 업무 조건을 다시 확인해야 한다",
        "Version checking blocked a stale write. Retries after a conflict must recheck business conditions against current data"
      ],
      "concept": "fullstack-transaction-pangolin/optimistic-version-checking",
      "reference": "https://www.postgresql.org/docs/current/sql-update.html"
    },
    {
      "prompt": [
        "trace: DB 호출 5초 중 lock wait 4.8초. 무엇이 뒷받침되는가?",
        "Trace: a five-second database call includes 4.8 seconds of lock wait. What is supported?"
      ],
      "choices": [
        [
          "이 호출 지연의 대부분은 잠금 대기다",
          "Most latency in this call is lock waiting"
        ],
        [
          "쿼리 실행 자체가 4.8초다",
          "Query execution itself took 4.8 seconds"
        ],
        [
          "네트워크가 4.8초의 확정 원인이다",
          "The network is the proven cause of 4.8 seconds"
        ],
        [
          "잠금 대기는 전체 지연에 포함되지 않는다",
          "Lock wait is excluded from total latency"
        ]
      ],
      "explanation": [
        "이 호출 지연의 대부분은 잠금 대기다. 잠금은 일관성을 도울 수 있지만 보유 시간이 길면 지연을 키운다",
        "Most latency in this call is lock waiting. Locks can support consistency, but long holding times increase latency"
      ],
      "concept": "fullstack-transaction-pangolin/row-lock",
      "reference": "https://www.postgresql.org/docs/current/explicit-locking.html"
    },
    {
      "prompt": [
        "DB 로그에 deadlock detected와 한 트랜잭션 중단이 있다. 확인된 사실은?",
        "The database reports deadlock detected and aborts one transaction. What is established?"
      ],
      "choices": [
        [
          "순환 대기로 한 트랜잭션이 중단됐다",
          "One transaction was aborted due to circular lock waiting"
        ],
        [
          "두 트랜잭션 모두 커밋됐음이 확정됐다",
          "Both transactions are proven committed"
        ],
        [
          "중단은 업무 효과 중복을 보장한다",
          "Aborting guarantees duplicate effects"
        ],
        [
          "잠금 대기가 순환하지 않았음이 증명됐다",
          "Acyclic waiting is proven"
        ]
      ],
      "explanation": [
        "순환 대기로 한 트랜잭션이 중단됐다. 중단된 문장 하나만 재실행하면 전체 작업의 의미를 복원하지 못할 수 있다",
        "One transaction was aborted due to circular lock waiting. Retrying only one aborted statement may not restore the whole operation's meaning"
      ],
      "concept": "fullstack-transaction-pangolin/deadlock",
      "reference": "https://www.postgresql.org/docs/current/explicit-locking.html"
    },
    {
      "prompt": [
        "사전 exists=false가 두 번 찍히고 중복 키 오류가 하나 있다. 진단은?",
        "Two exists=false checks are followed by one duplicate-key error. What is supported?"
      ],
      "choices": [
        [
          "사전 조회는 경쟁을 막지 못했고 제약이 중복을 막았다",
          "Prechecks did not prevent the race; the constraint prevented duplication"
        ],
        [
          "사전 조회가 경쟁을 막았다",
          "The precheck prevented contention"
        ],
        [
          "중복 키 오류는 유일성 제약 부재를 증명한다",
          "Duplicate-key error proves no uniqueness constraint"
        ],
        [
          "두 삽입이 모두 저장됐다",
          "Both inserts persisted"
        ]
      ],
      "explanation": [
        "사전 조회는 경쟁을 막지 못했고 제약이 중복을 막았다. 애플리케이션 검사와 데이터베이스 제약은 경쟁 상황에서 다른 보장을 준다",
        "Prechecks did not prevent the race; the constraint prevented duplication. Application prechecks and database constraints provide different guarantees under races"
      ],
      "concept": "fullstack-transaction-pangolin/uniqueness-constraint",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
      "prompt": [
        "동일 트랜잭션의 두 조회 합계가 다른데 중간 커밋이 있다. 무엇을 조사할까?",
        "Two reads in one transaction have different totals and an intervening commit exists. What needs checking?"
      ],
      "choices": [
        [
          "격리 수준과 각 문장의 스냅샷 의미를 확인한다",
          "Check the isolation level and each statement's snapshot semantics"
        ],
        [
          "같은 트랜잭션이면 조회는 항상 같다",
          "Reads always match within one transaction"
        ],
        [
          "다른 결과는 데이터 손상을 확정한다",
          "Different results prove corruption"
        ],
        [
          "중간 커밋이 조회에 영향 줄 수 없다",
          "An intervening commit cannot affect reads"
        ]
      ],
      "explanation": [
        "격리 수준과 각 문장의 스냅샷 의미를 확인한다. 트랜잭션 사용 자체가 모든 동시성 이상을 막는 것은 아니다",
        "Check the isolation level and each statement's snapshot semantics. Using a transaction alone does not prevent every concurrency anomaly"
      ],
      "concept": "fullstack-transaction-pangolin/transaction-isolation-level",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html"
    },
    {
      "prompt": [
        "발행 후 전송 완료 기록 전에 장애가 났다. 다음 발행에서 가능한 일은?",
        "Failure occurs after publish but before recording delivery. What can happen on the next publish?"
      ],
      "choices": [
        [
          "같은 이벤트가 다시 전달될 수 있다",
          "The same event may be delivered again"
        ],
        [
          "발행은 정확히 한 번으로 보장된다",
          "Delivery is guaranteed exactly once"
        ],
        [
          "완료 기록 누락은 이벤트 유실을 확정한다",
          "Missing delivery recording proves loss"
        ],
        [
          "재발행은 기존 업무 효과를 자동 취소한다",
          "Republishing automatically cancels the prior business effect"
        ]
      ],
      "explanation": [
        "같은 이벤트가 다시 전달될 수 있다. 아웃박스는 중복 전달을 자동 제거하지 않으므로 소비자 설계도 필요하다",
        "The same event may be delivered again. An outbox does not automatically eliminate duplicate delivery; consumer design is also required"
      ],
      "concept": "fullstack-transaction-pangolin/transactional-outbox",
      "reference": "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html"
    }
  ]
} satisfies AuthoredLesson;
