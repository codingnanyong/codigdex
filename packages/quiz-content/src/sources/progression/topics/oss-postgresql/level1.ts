import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "PostgreSQL의 구성 역할을 구분한다.",
    "Distinguish PostgreSQL component roles."
  ],
  "example": "BEGIN;\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nCOMMIT;",
  "questions": [
    {
      "prompt": [
        "관계형 테이블의 행은?",
        "What is a table row?"
      ],
      "choices": [
        [
          "한 레코드",
          "One record"
        ],
        [
          "항상 하나의 DB",
          "Always one database"
        ],
        [
          "인덱스 전체",
          "Entire index"
        ],
        [
          "권한 정책",
          "Permission policy"
        ]
      ],
      "explanation": [
        "행은 열 값들의 레코드다.",
        "Rows contain records of column values."
      ],
      "concept": "postgresql-l1-q1",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "Primary key의 역할은?",
        "Role of a primary key?"
      ],
      "choices": [
        [
          "행의 고유한 비NULL 식별",
          "Unique non-null row identification"
        ],
        [
          "자동 정렬 보장",
          "Guaranteed automatic ordering"
        ],
        [
          "모든 열 암호화",
          "Encrypt every column"
        ],
        [
          "항상 연속 번호",
          "Always consecutive numbers"
        ]
      ],
      "explanation": [
        "고유성과 비NULL을 요구한다.",
        "It requires uniqueness and non-null values."
      ],
      "concept": "postgresql-l1-q2",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
      "prompt": [
        "Foreign key의 역할은?",
        "Role of a foreign key?"
      ],
      "choices": [
        [
          "참조 무결성 제약",
          "Referential integrity constraint"
        ],
        [
          "질의 결과 자동 정렬",
          "Automatically sort results"
        ],
        [
          "모든 삭제 금지",
          "Forbid every deletion"
        ],
        [
          "항상 인덱스 강제 생성",
          "Always force index creation"
        ]
      ],
      "explanation": [
        "다른 키와의 관계를 검증한다.",
        "It validates references to keys."
      ],
      "concept": "postgresql-l1-q3",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
      "prompt": [
        "트랜잭션의 목적은?",
        "Purpose of a transaction?"
      ],
      "choices": [
        [
          "관련 변경의 원자적 처리",
          "Atomic handling of related changes"
        ],
        [
          "모든 쿼리 병렬화",
          "Parallelize every query"
        ],
        [
          "모든 lock 제거",
          "Remove every lock"
        ],
        [
          "Index 자동 최적화",
          "Automatically optimize indexes"
        ]
      ],
      "explanation": [
        "Commit 또는 rollback으로 변경을 묶는다.",
        "Commit or rollback groups changes."
      ],
      "concept": "postgresql-l1-q4",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html"
    },
    {
      "prompt": [
        "Index의 일반 목적은?",
        "General purpose of an index?"
      ],
      "choices": [
        [
          "일부 조회 경로 가속",
          "Accelerate some access paths"
        ],
        [
          "모든 쓰기 비용 제거",
          "Remove all write costs"
        ],
        [
          "무조건 조회 정렬",
          "Always sort query output"
        ],
        [
          "데이터 중복 금지 전부",
          "Forbid every duplicate"
        ]
      ],
      "explanation": [
        "읽기 이득과 유지 비용을 교환한다.",
        "Read benefits trade off against maintenance."
      ],
      "concept": "postgresql-l1-q5",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "EXPLAIN의 목적은?",
        "Purpose of EXPLAIN?"
      ],
      "choices": [
        [
          "실행 계획 확인",
          "Inspect execution plan"
        ],
        [
          "항상 쿼리 실행",
          "Always execute query"
        ],
        [
          "사용자 권한 생성",
          "Create user permissions"
        ],
        [
          "모든 통계 초기화",
          "Reset all statistics"
        ]
      ],
      "explanation": [
        "계획 확인과 실제 실행은 다르다.",
        "Inspecting a plan differs from executing it."
      ],
      "concept": "postgresql-l1-q6",
      "reference": "https://www.postgresql.org/docs/current/using-explain.html"
    },
    {
      "prompt": [
        "VACUUM의 일반 역할은?",
        "General role of VACUUM?"
      ],
      "choices": [
        [
          "죽은 튜플 공간 재사용 지원",
          "Enable reuse of dead-tuple space"
        ],
        [
          "모든 행 삭제",
          "Delete every row"
        ],
        [
          "항상 파일 크기 즉시 축소",
          "Always shrink files immediately"
        ],
        [
          "모든 index 제거",
          "Remove every index"
        ]
      ],
      "explanation": [
        "MVCC의 오래된 버전 정리를 돕는다.",
        "It cleans obsolete MVCC versions."
      ],
      "concept": "postgresql-l1-q7",
      "reference": "https://www.postgresql.org/docs/current/routine-vacuuming.html"
    },
    {
      "prompt": [
        "MVCC가 제공하는 것은?",
        "What does MVCC provide?"
      ],
      "choices": [
        [
          "스냅숏 기반 동시 접근",
          "Snapshot-based concurrent access"
        ],
        [
          "항상 lock 없는 쓰기",
          "Always lock-free writes"
        ],
        [
          "모든 거래 직렬 실행",
          "Run all transactions sequentially"
        ],
        [
          "즉시 원격 복제 보장",
          "Guaranteed immediate remote replication"
        ]
      ],
      "explanation": [
        "다중 버전으로 읽기 일관성을 제공한다.",
        "Multiple versions provide read consistency."
      ],
      "concept": "postgresql-l1-q8",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html"
    },
    {
      "prompt": [
        "Role이 다루는 것은?",
        "What do roles govern?"
      ],
      "choices": [
        [
          "DB 소유·권한·회원 관계",
          "Ownership, privileges and membership"
        ],
        [
          "행 정렬만",
          "Only row sorting"
        ],
        [
          "Index 압축만",
          "Only index compression"
        ],
        [
          "쿼리 시간대만",
          "Only query timezone"
        ]
      ],
      "explanation": [
        "접근 권한 주체다.",
        "Roles are authorization principals."
      ],
      "concept": "postgresql-l1-q9",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "WAL의 목적은?",
        "Purpose of WAL?"
      ],
      "choices": [
        [
          "변경 기록으로 복구 지원",
          "Support recovery with change records"
        ],
        [
          "질의 결과 표시",
          "Display query results"
        ],
        [
          "모든 비밀 암호화",
          "Encrypt every secret"
        ],
        [
          "자동 schema 정규화",
          "Automatically normalize schema"
        ]
      ],
      "explanation": [
        "데이터 파일보다 먼저 변경 기록을 남긴다.",
        "Changes are logged before data-file persistence."
      ],
      "concept": "postgresql-l1-q10",
      "reference": "https://www.postgresql.org/docs/current/"
    }
  ]
} satisfies AuthoredLesson;
