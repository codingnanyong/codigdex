import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "PostgreSQL 관측 증거로 원인을 진단한다.",
    "Diagnose PostgreSQL from observed evidence."
  ],
  "example": "EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM orders WHERE customer_id=7;",
  "questions": [
    {
      "prompt": [
        "느린 조회에 seq scan이지만 테이블이 작다. 판단은?",
        "A slow query shows seq scan on a tiny table. Assessment?"
      ],
      "choices": [
        [
          "Scan 자체가 문제라는 증거 부족",
          "Scan alone does not prove a problem"
        ],
        [
          "항상 index 강제",
          "Always force index"
        ],
        [
          "DB 손상 확정",
          "Database certainly corrupt"
        ],
        [
          "통계 필요 없음",
          "Statistics unnecessary"
        ]
      ],
      "explanation": [
        "작은 테이블은 순차 조회가 합리적일 수 있다.",
        "Sequential access may be sensible for small tables."
      ],
      "concept": "postgresql-l3-q1",
      "reference": "https://www.postgresql.org/docs/current/using-explain.html"
    },
    {
      "prompt": [
        "EXPLAIN 추정 10행, 실제 100만 행이다. 확인은?",
        "EXPLAIN estimates 10 rows but actual is one million. Check?"
      ],
      "choices": [
        [
          "통계·분포·상관관계",
          "Statistics, distributions and correlations"
        ],
        [
          "사용자 표시명",
          "User display name"
        ],
        [
          "Index 이름만",
          "Index name only"
        ],
        [
          "SQL 대소문자만",
          "SQL case only"
        ]
      ],
      "explanation": [
        "카디널리티 오차는 계획 선택을 왜곡한다.",
        "Cardinality errors distort planning."
      ],
      "concept": "postgresql-l3-q2",
      "reference": "https://www.postgresql.org/docs/current/using-explain.html"
    },
    {
      "prompt": [
        "UPDATE가 오래 대기하며 blocking PID가 있다. 다음은?",
        "UPDATE waits with a blocking PID. Next?"
      ],
      "choices": [
        [
          "차단 세션·트랜잭션 조사",
          "Inspect blocker and transaction"
        ],
        [
          "Index 즉시 삭제",
          "Immediately drop index"
        ],
        [
          "모든 lock 비활성화",
          "Disable all locks"
        ],
        [
          "쿼리 결과 정렬",
          "Sort query results"
        ]
      ],
      "explanation": [
        "대기 원인을 추적한다.",
        "Trace the blocking cause."
      ],
      "concept": "postgresql-l3-q3",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "트랜잭션 안 오류 뒤 다음 SQL도 거절된다. 조치는?",
        "After an error inside a transaction, later SQL is rejected. Action?"
      ],
      "choices": [
        [
          "Rollback 또는 savepoint 복귀",
          "Rollback or roll back to savepoint"
        ],
        [
          "계속 commit 강제",
          "Force commit anyway"
        ],
        [
          "서버 재설치",
          "Reinstall server"
        ],
        [
          "Index 재명명",
          "Rename index"
        ]
      ],
      "explanation": [
        "실패한 트랜잭션 상태를 복구해야 한다.",
        "Recover the failed transaction state."
      ],
      "concept": "postgresql-l3-q4",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html"
    },
    {
      "prompt": [
        "Deadlock detected가 발생했다. 적절한 대응은?",
        "Deadlock detected occurs. Appropriate response?"
      ],
      "choices": [
        [
          "실패 거래 재시도·lock 순서 개선",
          "Retry failed transaction and improve lock order"
        ],
        [
          "모든 데이터 삭제",
          "Delete all data"
        ],
        [
          "항상 서버 손상",
          "Always server corruption"
        ],
        [
          "Index명 변경",
          "Rename index"
        ]
      ],
      "explanation": [
        "교착 피해 거래는 다시 수행해야 한다.",
        "The aborted transaction needs a retry."
      ],
      "concept": "postgresql-l3-q5",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "죽은 튜플이 쌓이고 오래 열린 거래가 있다. 확인은?",
        "Dead tuples accumulate and an old transaction remains open. Check?"
      ],
      "choices": [
        [
          "오래된 snapshot의 정리 방해",
          "Old snapshot delaying cleanup"
        ],
        [
          "SQL 키워드 길이",
          "SQL keyword length"
        ],
        [
          "Role 이름",
          "Role name"
        ],
        [
          "결과 정렬만",
          "Output ordering only"
        ]
      ],
      "explanation": [
        "오래된 거래가 버전 보존을 요구할 수 있다.",
        "Old transactions can require old versions."
      ],
      "concept": "postgresql-l3-q6",
      "reference": "https://www.postgresql.org/docs/current/routine-vacuuming.html"
    },
    {
      "prompt": [
        "인덱스 열에 함수 조건을 썼더니 scan이 늘었다. 확인은?",
        "A function predicate on an indexed column increases scans. Check?"
      ],
      "choices": [
        [
          "조건과 index 식의 일치",
          "Predicate and index-expression alignment"
        ],
        [
          "DB 이름만",
          "Database name only"
        ],
        [
          "Role 암호만",
          "Role password only"
        ],
        [
          "행 표시 순서",
          "Display row order"
        ]
      ],
      "explanation": [
        "일반 열 index가 임의 식을 지원하지 않는다.",
        "A plain-column index does not support every expression."
      ],
      "concept": "postgresql-l3-q7",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "쓰기 후 replica에서 이전 값이 보인다. 확인은?",
        "A replica shows old data after a write. Check?"
      ],
      "choices": [
        [
          "복제 지연·읽기 일관성 요구",
          "Replication lag and read-consistency needs"
        ],
        [
          "주키 길이",
          "Primary-key length"
        ],
        [
          "Index 색인명",
          "Index name"
        ],
        [
          "SQL 공백",
          "SQL whitespace"
        ]
      ],
      "explanation": [
        "비동기 replica는 최신값이 늦을 수 있다.",
        "Asynchronous replicas may lag."
      ],
      "concept": "postgresql-l3-q8",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "파라미터를 문자열 연결해 SQL 주입이 생겼다. 수정은?",
        "SQL string concatenation permits injection. Fix?"
      ],
      "choices": [
        [
          "파라미터 바인딩",
          "Parameter binding"
        ],
        [
          "따옴표만 임의 삭제",
          "Arbitrarily remove quotes"
        ],
        [
          "Index 추가만",
          "Add index only"
        ],
        [
          "연결 수 증가",
          "More connections"
        ]
      ],
      "explanation": [
        "값과 SQL 구조를 분리한다.",
        "Separate values from SQL structure."
      ],
      "concept": "postgresql-l3-q9",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "DB CPU는 낮고 연결 한도 오류다. 확인은?",
        "DB CPU is low but connection-limit errors occur. Check?"
      ],
      "choices": [
        [
          "연결 누수·풀·동시 접속",
          "Connection leaks, pooling and concurrency"
        ],
        [
          "CPU만 증설",
          "Only add CPU"
        ],
        [
          "Index만 재생성",
          "Only rebuild indexes"
        ],
        [
          "정렬 방향만",
          "Sort direction only"
        ]
      ],
      "explanation": [
        "처리 부하와 연결 점유는 다르다.",
        "Compute load differs from occupied connections."
      ],
      "concept": "postgresql-l3-q10",
      "reference": "https://www.postgresql.org/docs/current/"
    }
  ]
} satisfies AuthoredLesson;
