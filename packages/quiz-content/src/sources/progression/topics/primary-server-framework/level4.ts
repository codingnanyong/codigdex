import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "서비스 계층에서 트랜잭션·중복·보상 경계를 검증합니다.",
    "Verify transaction, duplication and compensation boundaries in services."
  ],
  "example": "OrderService: reserve stock -> save pending order -> request payment -> reconcile",
  "questions": [
    {
      "prompt": [
        "DB 커밋 후 결제 API가 실패한다. 검증할 결과는?",
        "A payment API fails after DB commit. What should be verified?"
      ],
      "choices": [
        [
          "주문 상태와 취소·보상 절차",
          "Order state and cancellation or compensation"
        ],
        [
          "DB가 외부 결제도 자동 취소함",
          "The DB automatically cancels external payment"
        ],
        [
          "HTTP 500이 행을 자동 삭제함",
          "HTTP 500 automatically deletes the row"
        ],
        [
          "실패하면 무조건 새 주문 생성",
          "Every failure creates a fresh order"
        ]
      ],
      "explanation": [
        "외부 시스템 작업은 DB 트랜잭션만으로 되돌릴 수 없습니다.",
        "External operations are not undone by a DB transaction alone."
      ],
      "concept": "service-compensation",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction"
    },
    {
      "prompt": [
        "주문 저장과 재고 차감을 한 DB 트랜잭션에 넣었다. 실패 경계 검사는?",
        "Order storage and stock reduction use one DB transaction. Which failure check is needed?"
      ],
      "choices": [
        [
          "두 번째 쓰기 실패 시 둘 다 반영되지 않음",
          "If the second write fails, neither change persists"
        ],
        [
          "첫 쓰기는 항상 남음",
          "The first write always remains"
        ],
        [
          "실패 응답만 확인",
          "Check only the failure response"
        ],
        [
          "로그 건수만 확인",
          "Check only log count"
        ]
      ],
      "explanation": [
        "원자성은 부분 상태가 남지 않는지로 검증합니다.",
        "Verify atomicity by checking that no partial state remains."
      ],
      "concept": "service-atomicity",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction"
    },
    {
      "prompt": [
        "같은 주문 요청이 두 번 동시에 들어온다. 검증할 서비스 계약은?",
        "The same order request arrives twice concurrently. What contract should be tested?"
      ],
      "choices": [
        [
          "동일 멱등 키에 한 번의 업무 효과",
          "One business effect for the same idempotency key"
        ],
        [
          "매 요청 새 키 생성",
          "Generate a new key for every attempt"
        ],
        [
          "순차 요청만 검사",
          "Test only sequential requests"
        ],
        [
          "응답 시간만 비교",
          "Compare only response times"
        ]
      ],
      "explanation": [
        "중복 제어는 경쟁 상황에서도 성립해야 합니다.",
        "Duplicate protection must hold under races too."
      ],
      "concept": "service-concurrent-idempotency",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction"
    },
    {
      "prompt": [
        "캐시 삭제가 DB 커밋 전에 일어난다. 읽기가 끼면 오래된 값을 재캐시할 수 있다. 검증은?",
        "Cache invalidation precedes DB commit; an interleaved read can recache stale data. What needs testing?"
      ],
      "choices": [
        [
          "커밋·무효화 순서와 경쟁 읽기",
          "Commit/invalidation ordering and racing reads"
        ],
        [
          "캐시 키 길이만",
          "Only cache-key length"
        ],
        [
          "단일 정상 조회만",
          "Only one normal read"
        ],
        [
          "무조건 캐시 영구 삭제",
          "Unconditionally remove caching forever"
        ]
      ],
      "explanation": [
        "저장과 캐시 갱신의 경계에는 동시성 검증이 필요합니다.",
        "The storage/cache boundary requires concurrency verification."
      ],
      "concept": "service-cache-race",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction"
    },
    {
      "prompt": [
        "결제 타임아웃은 실제 성공일 수도 있다. 서비스 재시도 전 검증은?",
        "A payment timeout may hide success. What should be verified before retrying?"
      ],
      "choices": [
        [
          "같은 키와 상태 조회로 중복 효과 방지",
          "Use the same key and status lookup to prevent duplicates"
        ],
        [
          "새 결제 키로 무조건 재실행",
          "Always retry with a new payment key"
        ],
        [
          "타임아웃이면 주문 즉시 삭제",
          "Immediately delete the order on timeout"
        ],
        [
          "500이면 실패가 확실하다고 가정",
          "Assume 500 proves no effect occurred"
        ]
      ],
      "explanation": [
        "알 수 없는 결과는 실패 확정과 다릅니다.",
        "An unknown outcome is not a proven lack of effect."
      ],
      "concept": "service-unknown-outcome",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction"
    },
    {
      "prompt": [
        "재고 1개에 두 구매가 경합한다. 어떤 검증이 필요한가?",
        "Two purchases compete for one stock item. What should be verified?"
      ],
      "choices": [
        [
          "원자적 조건부 차감과 초과 판매 방지",
          "Atomic conditional decrement and prevention of overselling"
        ],
        [
          "화면의 품절 표시만",
          "Only the sold-out UI"
        ],
        [
          "정적 상품 이름만",
          "Only the static product name"
        ],
        [
          "차감 전 읽기만 각각 성공",
          "Only that both initial reads succeed"
        ]
      ],
      "explanation": [
        "읽기 후 쓰기만으로는 경쟁에 안전하지 않을 수 있습니다.",
        "Separate read-then-write steps may not be race-safe."
      ],
      "concept": "service-stock-race",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction"
    },
    {
      "prompt": [
        "DB 저장 후 이벤트 발행 전에 프로세스가 죽는다. 검증할 설계는?",
        "The process dies after DB save but before event publication. Which design needs verification?"
      ],
      "choices": [
        [
          "트랜잭션 outbox와 재전달·중복 처리",
          "A transactional outbox with redelivery and deduplication"
        ],
        [
          "메모리 이벤트만 유지",
          "Keep only an in-memory event"
        ],
        [
          "로그 한 줄만 남기기",
          "Write only one log line"
        ],
        [
          "응답 성공이면 발행됐다고 가정",
          "Assume a successful response proves publication"
        ]
      ],
      "explanation": [
        "상태 저장과 전달 사이의 틈을 내구성 있게 연결해야 합니다.",
        "Durably bridge the gap between state persistence and delivery."
      ],
      "concept": "service-outbox",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction"
    },
    {
      "prompt": [
        "한 서비스 호출이 다른 DB 두 개를 수정한다. 단일 DB 롤백 테스트만 충분한가?",
        "One service call writes to two databases. Is testing rollback of one DB enough?"
      ],
      "choices": [
        [
          "아니다. 부분 성공과 조정·보상도 검증해야 한다",
          "No; partial success and reconciliation or compensation need tests"
        ],
        [
          "그렇다. 모든 DB가 자동 참여",
          "Yes; every DB automatically participates"
        ],
        [
          "그렇다. HTTP 연결이 트랜잭션",
          "Yes; the HTTP connection is the transaction"
        ],
        [
          "그렇다. 예외가 모든 쓰기를 취소",
          "Yes; exceptions cancel every write"
        ]
      ],
      "explanation": [
        "트랜잭션 경계 밖 작업의 원자성은 별도입니다.",
        "Atomicity of work outside a transaction is a separate concern."
      ],
      "concept": "service-multiple-db",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction"
    },
    {
      "prompt": [
        "취소된 주문에 늦은 결제 성공 이벤트가 도착한다. 검증할 규칙은?",
        "A late payment-success event arrives for a canceled order. What rule should be verified?"
      ],
      "choices": [
        [
          "허용 상태 전이와 필요한 환불·대사",
          "Allowed state transitions and any refund or reconciliation"
        ],
        [
          "성공이면 무조건 배송",
          "Always ship on success"
        ],
        [
          "가장 마지막 이벤트가 무조건 정답",
          "Always trust the last arrival"
        ],
        [
          "취소 기록을 무조건 삭제",
          "Always delete cancellation records"
        ]
      ],
      "explanation": [
        "도착 순서보다 업무 상태와 보상 규칙이 중요합니다.",
        "Business state and compensation rules matter more than arrival order."
      ],
      "concept": "service-late-event",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction"
    },
    {
      "prompt": [
        "서비스 호출에 긴 외부 작업이 있고 DB 잠금을 오래 잡는다. 검증할 개선은?",
        "A service holds DB locks during a long external operation. What improvement needs checking?"
      ],
      "choices": [
        [
          "짧은 트랜잭션과 명시적 중간 상태·실패 복구",
          "Short transactions with explicit intermediate states and recovery"
        ],
        [
          "잠금 timeout만 무한대로",
          "Make lock timeouts infinite"
        ],
        [
          "외부 호출 실패 무시",
          "Ignore external failures"
        ],
        [
          "DB 격리 수준 무조건 제거",
          "Unconditionally remove DB isolation"
        ]
      ],
      "explanation": [
        "잠금 시간과 작업 일관성을 함께 다뤄야 합니다.",
        "Address lock duration and workflow consistency together."
      ],
      "concept": "service-lock-duration",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction"
    }
  ]
} satisfies AuthoredLesson;
