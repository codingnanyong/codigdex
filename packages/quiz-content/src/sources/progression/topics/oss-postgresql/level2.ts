import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "PostgreSQL 코드와 설정의 결과를 예측한다.",
    "Predict PostgreSQL code and configuration results."
  ],
  "example": "SELECT COUNT(*), COUNT(value) FROM samples;",
  "questions": [
    {
      "prompt": [
        "SELECT 2+3*4의 결과는?",
        "Result of SELECT 2+3*4?"
      ],
      "choices": [
        [
          "14",
          "14"
        ],
        [
          "20",
          "20"
        ],
        [
          "24",
          "24"
        ],
        [
          "9",
          "9"
        ]
      ],
      "explanation": [
        "곱셈을 먼저 계산한다.",
        "Multiplication comes first."
      ],
      "concept": "postgresql-l2-q1",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "NULL 비교에서 x = NULL의 WHERE 결과는?",
        "In WHERE, what does x = NULL yield?"
      ],
      "choices": [
        [
          "참인 행을 고르지 못함",
          "Selects no true rows"
        ],
        [
          "NULL 행만",
          "Only NULL rows"
        ],
        [
          "모든 행",
          "Every row"
        ],
        [
          "0 행만",
          "Only zero rows"
        ]
      ],
      "explanation": [
        "NULL은 IS NULL로 검사한다.",
        "Use IS NULL to test nulls."
      ],
      "concept": "postgresql-l2-q2",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "COUNT(*)와 COUNT(x)의 차이는?",
        "Difference between COUNT(*) and COUNT(x)?"
      ],
      "choices": [
        [
          "전체 행과 비NULL x 수",
          "All rows versus non-null x values"
        ],
        [
          "둘 다 NULL만",
          "Both count only NULLs"
        ],
        [
          "전자는 고유값만",
          "First counts distinct values only"
        ],
        [
          "후자는 항상 전체",
          "Second always counts all"
        ]
      ],
      "explanation": [
        "열 count는 NULL을 제외한다.",
        "Column counts exclude NULLs."
      ],
      "concept": "postgresql-l2-q3",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "값 [1,NULL,3]의 SUM은?",
        "SUM over [1,NULL,3]?"
      ],
      "choices": [
        [
          "4",
          "4"
        ],
        [
          "NULL",
          "NULL"
        ],
        [
          "3",
          "3"
        ],
        [
          "1",
          "1"
        ]
      ],
      "explanation": [
        "집계는 NULL 입력을 무시한다.",
        "SUM ignores null inputs."
      ],
      "concept": "postgresql-l2-q4",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "ORDER BY 없는 SELECT의 순서는?",
        "Row order without ORDER BY?"
      ],
      "choices": [
        [
          "보장 안 됨",
          "Not guaranteed"
        ],
        [
          "삽입 순서 보장",
          "Insertion order guaranteed"
        ],
        [
          "PK순 보장",
          "Primary-key order guaranteed"
        ],
        [
          "항상 역순",
          "Always reverse order"
        ]
      ],
      "explanation": [
        "필요한 순서를 명시해야 한다.",
        "Specify ordering when required."
      ],
      "concept": "postgresql-l2-q5",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "WHERE region='A' GROUP BY region의 집계 대상은?",
        "What is aggregated after WHERE region='A' GROUP BY region?"
      ],
      "choices": [
        [
          "A 행만",
          "Only A rows"
        ],
        [
          "모든 지역",
          "All regions"
        ],
        [
          "A 제외",
          "Everything except A"
        ],
        [
          "가장 최근 한 행",
          "Only latest row"
        ]
      ],
      "explanation": [
        "WHERE가 그룹화 전에 행을 거른다.",
        "WHERE filters rows before grouping."
      ],
      "concept": "postgresql-l2-q6",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "BEGIN; UPDATE...; ROLLBACK; 결과는?",
        "BEGIN; UPDATE...; ROLLBACK; result?"
      ],
      "choices": [
        [
          "해당 변경 취소",
          "Those changes are undone"
        ],
        [
          "해당 변경 commit",
          "Those changes committed"
        ],
        [
          "DB 삭제",
          "Database deleted"
        ],
        [
          "Index만 유지",
          "Only index changes persist"
        ]
      ],
      "explanation": [
        "Rollback은 트랜잭션 변경을 취소한다.",
        "Rollback undoes transaction changes."
      ],
      "concept": "postgresql-l2-q7",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html"
    },
    {
      "prompt": [
        "UNIQUE(x) 기본 NULL 의미에서 NULL 두 개는?",
        "With default UNIQUE(x) null semantics, can two NULLs exist?"
      ],
      "choices": [
        [
          "가능",
          "Yes"
        ],
        [
          "항상 불가",
          "Never"
        ],
        [
          "PK로 자동 변환",
          "Auto-converted to PK"
        ],
        [
          "둘 다 0으로",
          "Both become zero"
        ]
      ],
      "explanation": [
        "기본 unique는 NULL을 서로 같다고 보지 않는다.",
        "Default uniqueness treats nulls as distinct."
      ],
      "concept": "postgresql-l2-q8",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
      "prompt": [
        "LIMIT 10 OFFSET 20은?",
        "What does LIMIT 10 OFFSET 20 do?"
      ],
      "choices": [
        [
          "20행 건너뛰고 최대 10행",
          "Skip 20, return at most 10"
        ],
        [
          "10행 건너뛰고 20행",
          "Skip 10, return 20"
        ],
        [
          "항상 30행",
          "Always 30 rows"
        ],
        [
          "정렬 자동 보장",
          "Ordering automatically guaranteed"
        ]
      ],
      "explanation": [
        "개수 제한은 순서를 만들지 않는다.",
        "Limiting does not establish ordering."
      ],
      "concept": "postgresql-l2-q9",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "가격 10인 행에 UPDATE SET price=price+2를 했다. 값은?",
        "A row price is 10; UPDATE SET price=price+2. New value?"
      ],
      "choices": [
        [
          "12",
          "12"
        ],
        [
          "2",
          "2"
        ],
        [
          "20",
          "20"
        ],
        [
          "10",
          "10"
        ]
      ],
      "explanation": [
        "기존 열 값을 식에 사용한다.",
        "The expression uses the existing value."
      ],
      "concept": "postgresql-l2-q10",
      "reference": "https://www.postgresql.org/docs/current/"
    }
  ]
} satisfies AuthoredLesson;
