import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "PostgreSQL 경계 조건과 실패 의미를 판단한다.",
    "Reason about PostgreSQL limits and failure semantics."
  ],
  "example": "NULL IS NULL\n-- NULL = NULL is unknown",
  "questions": [
    {
      "prompt": [
        "Read Committed에서 두 SELECT 사이 다른 세션이 커밋했다. 읽기 전용인 현재 트랜잭션이 볼 수 있는 값은?\n\ninitial balance=10; first SELECT returns 10; other session commits balance=20; second SELECT runs afterward.",
        "Under Read Committed, another session commits between two SELECTs in a read-only transaction. Which values can this transaction see?\n\ninitial balance=10; first SELECT returns 10; other session commits balance=20; second SELECT runs afterward."
      ],
      "choices": [
        [
          "10, 20이 가능",
          "10, 20 is possible"
        ],
        [
          "10, 10만 가능",
          "Only 10, 10"
        ],
        [
          "20, 10만 가능",
          "Only 20, 10"
        ],
        [
          "두 번째 SELECT는 항상 오류",
          "The second SELECT always errors"
        ]
      ],
      "explanation": [
        "Read Committed는 각 명령의 시작 시점에 새 스냅샷을 얻을 수 있습니다.",
        "Read Committed can obtain a new snapshot at each command's start."
      ],
      "concept": "postgresql-l4-q1",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html"
    },
    {
      "prompt": [
        "Serializable 트랜잭션이 SQLSTATE 40001로 실패했다. 일관된 재시도 단위는?\n\nThe transaction reads eligibility, computes an amount, and writes two rows.",
        "A Serializable transaction fails with SQLSTATE 40001. What is the consistent retry unit?\n\nThe transaction reads eligibility, computes an amount, and writes two rows."
      ],
      "choices": [
        [
          "전체 트랜잭션의 읽기·계산·쓰기를 새로 수행",
          "Redo the whole transaction's reads, computation, and writes"
        ],
        [
          "실패한 마지막 INSERT만",
          "Only the final failed INSERT"
        ],
        [
          "기존 읽기 결과로 COMMIT만 재실행",
          "Retry only COMMIT with old read results"
        ],
        [
          "격리를 낮추고 무조건 성공 처리",
          "Lower isolation and declare success"
        ]
      ],
      "explanation": [
        "앞선 읽기와 계산도 직렬화 충돌의 영향을 받으므로 전체 업무 트랜잭션을 다시 수행해야 합니다.",
        "Prior reads and computation are part of the serialization conflict, so repeat the whole business transaction."
      ],
      "concept": "postgresql-l4-q2",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html"
    },
    {
      "prompt": [
        "EXPLAIN ANALYZE로 UPDATE 비용을 보려 한다. 운영 데이터를 바꾸지 않으려면 어떤 점을 인지해야 하는가?\n\nUPDATE accounts SET balance=0; no rollback wrapper has been supplied.",
        "EXPLAIN ANALYZE is proposed to measure an UPDATE. What must be understood to avoid unintentionally changing production data?\n\nUPDATE accounts SET balance=0; no rollback wrapper has been supplied."
      ],
      "choices": [
        [
          "ANALYZE가 실제 쓰기를 실행한다",
          "ANALYZE executes the write"
        ],
        [
          "EXPLAIN이므로 어떤 옵션도 쓰지 않는다",
          "EXPLAIN never writes with any option"
        ],
        [
          "행이 0개일 때만 쓰기를 실행",
          "It writes only when no rows match"
        ],
        [
          "비용 숫자만 만들고 항상 취소한다",
          "It always cancels after computing costs"
        ]
      ],
      "explanation": [
        "계획만 보는 EXPLAIN과 실제 실행을 계측하는 ANALYZE를 구분해야 합니다.",
        "Distinguish plan-only EXPLAIN from ANALYZE, which measures actual execution."
      ],
      "concept": "postgresql-l4-q3",
      "reference": "https://www.postgresql.org/docs/current/using-explain.html"
    },
    {
      "prompt": [
        "대량 DELETE 뒤 일반 VACUUM을 실행했다. 새 쓰기는 공간을 재사용하지만 파일 크기는 그대로다. 해석은?\n\nNo VACUUM FULL or table rewrite ran.",
        "After a large DELETE, ordinary VACUUM runs. New writes reuse space but the file remains large. How should this be interpreted?\n\nNo VACUUM FULL or table rewrite ran."
      ],
      "choices": [
        [
          "일반 VACUUM의 재사용 목적과 일치할 수 있다",
          "This can match ordinary VACUUM's space-reuse behavior"
        ],
        [
          "삭제가 반드시 롤백됐다",
          "The deletion must have rolled back"
        ],
        [
          "VACUUM이 모든 행을 복구했다",
          "VACUUM restored every row"
        ],
        [
          "파일 크기가 같으면 DB가 새 쓰기를 거부한다",
          "An unchanged file size prevents new writes"
        ]
      ],
      "explanation": [
        "일반 VACUUM의 공간 재사용과 운영체제 파일 축소는 같은 보장이 아닙니다.",
        "Space reuse from ordinary VACUUM is not the same guarantee as shrinking the operating-system file."
      ],
      "concept": "postgresql-l4-q4",
      "reference": "https://www.postgresql.org/docs/current/routine-vacuuming.html"
    },
    {
      "prompt": [
        "기본 UNIQUE(email)만 있고 NOT NULL은 없다. 두 NULL 삽입의 결과는?\n\nNo NULLS NOT DISTINCT option is specified.",
        "Only default UNIQUE(email) exists, without NOT NULL. What happens when two NULL values are inserted?\n\nNo NULLS NOT DISTINCT option is specified."
      ],
      "choices": [
        [
          "기본 NULL 구분 의미에서 둘 다 허용",
          "Both are allowed under default distinct-null semantics"
        ],
        [
          "두 번째 NULL은 고유성 위반",
          "The second NULL violates uniqueness"
        ],
        [
          "첫 번째 NULL만 0으로 바뀜",
          "Only the first NULL becomes zero"
        ],
        [
          "NULL은 문자열 'NULL'로 저장",
          "NULL is stored as the string 'NULL'"
        ]
      ],
      "explanation": [
        "기본 고유 제약과 필수값 제약은 별개입니다. NULL 정책을 명시해야 합니다.",
        "Default uniqueness and required values are separate constraints. Specify the null policy."
      ],
      "concept": "postgresql-l4-q5",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
      "prompt": [
        "CHECK(balance>0)만 있는 열에 NULL을 넣었다. NULL을 막기 위해 빠진 것은?\n\nNo domain or trigger adds another constraint.",
        "A column has only CHECK(balance>0). What is missing if NULL must be rejected?\n\nNo domain or trigger adds another constraint."
      ],
      "choices": [
        [
          "NOT NULL",
          "NOT NULL"
        ],
        [
          "ORDER BY",
          "ORDER BY"
        ],
        [
          "VACUUM",
          "VACUUM"
        ],
        [
          "LIMIT 1",
          "LIMIT 1"
        ]
      ],
      "explanation": [
        "CHECK가 unknown을 내는 NULL과 양수 조건을 분리해 검증해야 합니다.",
        "Separately enforce non-nullness; a CHECK yielding unknown does not reject NULL."
      ],
      "concept": "postgresql-l4-q6",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
      "prompt": [
        "시퀀스 nextval로 41을 받은 트랜잭션이 롤백됐다. 번호 공백에 대한 올바른 가정은?\n\nNo custom gapless allocator is used.",
        "A transaction obtains sequence value 41 and rolls back. What is the correct assumption about gaps?\n\nNo custom gapless allocator is used."
      ],
      "choices": [
        [
          "41이 소비되어 번호 공백이 남을 수 있다",
          "41 can remain consumed, leaving a gap"
        ],
        [
          "롤백이므로 41이 반드시 재사용",
          "41 must be reused after rollback"
        ],
        [
          "모든 이전 번호도 취소",
          "Every earlier number is canceled"
        ],
        [
          "다음 값은 항상 1",
          "The next value is always 1"
        ]
      ],
      "explanation": [
        "시퀀스는 트랜잭션 롤백과 같은 방식의 gapless 번호를 보장하지 않습니다.",
        "Sequences do not provide gapless numbering through transaction rollback."
      ],
      "concept": "postgresql-l4-q7",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "선택 조건이 전체 행의 90%를 반환한다. 새 인덱스가 있어도 planner가 순차 스캔을 고른다. 먼저 검증할 것은?\n\nStatistics are available; the query needs most table columns.",
        "A predicate returns 90% of rows. The planner still chooses a sequential scan after an index is added. What should be verified first?\n\nStatistics are available; the query needs most table columns."
      ],
      "choices": [
        [
          "대표 데이터의 비용·실제 I/O와 실행 시간",
          "Cost, actual I/O, and runtime on representative data"
        ],
        [
          "인덱스 이름만 길게 변경",
          "Only make the index name longer"
        ],
        [
          "모든 순차 스캔은 오류로 취급",
          "Treat every sequential scan as a defect"
        ],
        [
          "인덱스가 있으므로 측정 없이 강제",
          "Force the index without measurement"
        ]
      ],
      "explanation": [
        "대부분의 행을 읽을 때 인덱스 접근이 더 비쌀 수 있습니다. 실제 비용과 결과를 비교해야 합니다.",
        "Index access can cost more when reading most rows. Compare actual cost and results."
      ],
      "concept": "postgresql-l4-q8",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "당직 의사 두 명이 각자 다른 의사가 있음을 읽고 자신을 off-call로 바꾼다. Repeatable Read만으로 막지 못할 수 있는 것은?\n\nInitial rows: A=on, B=on; invariant: at least one on-call doctor; transactions update different rows.",
        "Two on-call doctors each read that another remains on call, then update their own distinct row to off-call. What can Repeatable Read alone fail to prevent?\n\nInitial rows: A=on, B=on; invariant: at least one on-call doctor; transactions update different rows."
      ],
      "choices": [
        [
          "두 트랜잭션이 각자 통과해 불변식이 깨지는 write skew",
          "Both transactions can pass and violate the invariant through write skew"
        ],
        [
          "미커밋 행을 항상 읽는 것",
          "Always reading uncommitted rows"
        ],
        [
          "한 행을 두 번 만드는 것만",
          "Only creating a duplicate row"
        ],
        [
          "모든 SELECT가 실패하는 것",
          "Every SELECT failing"
        ]
      ],
      "explanation": [
        "각 행의 갱신 충돌만으로 여러 행의 업무 불변식을 지키지는 못합니다. 직렬화 또는 명시적 동시성 설계가 필요합니다.",
        "Row-update conflicts alone do not enforce a cross-row invariant. Use serializable execution or explicit concurrency design."
      ],
      "concept": "postgresql-l4-q9",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html"
    },
    {
      "prompt": [
        "클라이언트가 COMMIT 응답을 잃고 재전송하려 한다. 두 번 이체를 막는 첫 판단은?\n\nThe server may have committed; no confirmed result has returned.",
        "A client loses the COMMIT response and plans to retry. What initial assessment prevents a double transfer?\n\nThe server may have committed; no confirmed result has returned."
      ],
      "choices": [
        [
          "결과는 불확정이므로 동일 업무 키로 결과 조회·멱등 재시도",
          "The outcome is uncertain; query/retry idempotently with the same business key"
        ],
        [
          "응답 없음은 확정 롤백",
          "No response proves rollback"
        ],
        [
          "새 이체 ID로 즉시 다시 실행",
          "Immediately rerun with a new transfer ID"
        ],
        [
          "계좌 잔액만 임의 복구",
          "Arbitrarily restore account balances"
        ]
      ],
      "explanation": [
        "응답 유실과 업무 실패는 같지 않습니다. 같은 논리 작업으로 결과를 확인해야 합니다.",
        "A lost response is not proof of business failure. Resolve the result as the same logical operation."
      ],
      "concept": "postgresql-l4-q10",
      "reference": "https://www.postgresql.org/docs/current/"
    }
  ]
} satisfies AuthoredLesson;
