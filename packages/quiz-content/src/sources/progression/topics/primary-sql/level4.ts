import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "스키마 감시자가 길을 막고 있어요. 실행 계획과 경계 조건을 확인해 인덱스가 정말 쓰이는지 검증하세요.",
    "Schema Warden blocks the path. Verify whether an index really applies by checking plans and boundary cases."
  ],
  "example": "-- Assume PostgreSQL, B-tree indexes\nCREATE INDEX orders_cust_created ON orders (customer_id, created_at);\nEXPLAIN ANALYZE SELECT id FROM orders WHERE customer_id = 7;\n-- Index Only Scan using orders_cust_created ...\n--   Heap Fetches: 9800",
  "questions": [
    {
      "prompt": [
        "orders에 인덱스 (customer_id, created_at)만 있다. WHERE created_at > now() - interval '1 day' 만 쓰는 쿼리에 대해 맞는 설명은?",
        "orders has only an index on (customer_id, created_at). A query filters only on created_at > now() - interval '1 day'. Which statement is correct?"
      ],
      "choices": [
        [
          "선두 열에 조건이 없어 범위를 좁히지 못하고, 써도 인덱스 전체를 훑어야 한다",
          "With no condition on the leading column it can't narrow a range; at best it scans the whole index"
        ],
        [
          "customer_id로 거를 때와 똑같이 효율적으로 쓰인다",
          "It is used exactly as efficiently as a customer_id filter"
        ],
        [
          "이 인덱스는 어떤 경우에도 절대 사용될 수 없다",
          "This index can never be used under any circumstances"
        ],
        [
          "데이터베이스가 인덱스 열 순서를 자동으로 바꿔 준다",
          "The database automatically reorders the index columns"
        ]
      ],
      "explanation": [
        "다중 열 B-tree는 선두 열 조건이 있을 때 가장 효율적입니다. 이 경우 전체 인덱스를 읽는 것은 가능하지만 비싸므로, 자주 쓰는 조회라면 created_at으로 시작하는 인덱스가 필요합니다.",
        "A multicolumn B-tree is most efficient with conditions on its leading column. A full index scan is still possible but costly; if this query is common, add an index led by created_at."
      ],
      "concept": "index-multicolumn-leading-column",
      "reference": "https://www.postgresql.org/docs/current/indexes-multicolumn.html"
    },
    {
      "prompt": [
        "CREATE INDEX ON users (lower(email)); 를 만들었다. WHERE email = 'A@x.io' 쿼리에 대해 맞는 것은?",
        "You created CREATE INDEX ON users (lower(email)). Which is true for a query WHERE email = 'A@x.io'?"
      ],
      "choices": [
        [
          "식이 일치하지 않아 이 인덱스를 못 쓴다. WHERE lower(email) = lower('A@x.io')로 써야 한다",
          "The expression doesn't match, so the index is unused; write WHERE lower(email) = lower('A@x.io')"
        ],
        [
          "lower()가 자동 적용돼 인덱스를 쓴다",
          "lower() is applied automatically and the index is used"
        ],
        [
          "식 인덱스가 있으면 email 비교는 오류가 난다",
          "Comparing email is an error once an expression index exists"
        ],
        [
          "인덱스가 대소문자를 구분하지 않는 열로 바꿔 준다",
          "The index turns email into a case-insensitive column"
        ]
      ],
      "explanation": [
        "식 인덱스는 쿼리에 같은 식이 나올 때만 쓰입니다. 열의 비교 규칙은 바뀌지 않으므로 'A@x.io'와 'a@x.io'도 여전히 다른 값입니다.",
        "An expression index is used only when the query contains the same expression. The column's comparison rules don't change, so 'A@x.io' and 'a@x.io' still differ."
      ],
      "concept": "index-expression-match",
      "reference": "https://www.postgresql.org/docs/current/indexes-expressional.html"
    },
    {
      "prompt": [
        "CREATE INDEX ON tickets (created_at) WHERE status = 'open'; 이 있다. WHERE status = 'closed' AND created_at > '2026-01-01' 쿼리는?",
        "There is CREATE INDEX ON tickets (created_at) WHERE status = 'open'. What about WHERE status = 'closed' AND created_at > '2026-01-01'?"
      ],
      "choices": [
        [
          "쿼리 조건이 인덱스 조건을 함의하지 않아 이 부분 인덱스를 쓸 수 없다",
          "The query doesn't imply the index predicate, so this partial index can't be used"
        ],
        [
          "created_at 조건이 있으니 부분 인덱스를 그대로 쓴다",
          "It uses the partial index because created_at is filtered"
        ],
        [
          "부분 인덱스를 쓴 뒤 closed 행을 따로 찾아 붙인다",
          "It uses the partial index, then fetches closed rows separately"
        ],
        [
          "부분 인덱스와 다른 조건이라 오류가 난다",
          "It errors because the condition differs from the index"
        ]
      ],
      "explanation": [
        "부분 인덱스에는 open 행만 들어 있어 closed 행을 찾는 데 쓸 수 없습니다. 플래너는 다른 경로를 고를 뿐 오류를 내지 않습니다.",
        "The partial index only contains open rows, so it can't answer a query for closed rows. The planner just picks another path; there's no error."
      ],
      "concept": "index-partial-predicate",
      "reference": "https://www.postgresql.org/docs/current/indexes-partial.html"
    },
    {
      "prompt": [
        "created_at은 timestamp이고 일반 B-tree 인덱스가 있다. 2026-01-01 하루치 행을 정확히 찾으면서 이 인덱스를 쓸 수 있는 조건은?",
        "created_at is a timestamp with a plain B-tree index. Which condition returns exactly the rows from 2026-01-01 and can use this index?"
      ],
      "choices": [
        [
          "created_at >= '2026-01-01' AND created_at < '2026-01-02'",
          "created_at >= '2026-01-01' AND created_at < '2026-01-02'"
        ],
        [
          "created_at BETWEEN '2026-01-01' AND '2026-01-02'",
          "created_at BETWEEN '2026-01-01' AND '2026-01-02'"
        ],
        [
          "created_at::date = '2026-01-01'",
          "created_at::date = '2026-01-01'"
        ],
        [
          "created_at = '2026-01-01'",
          "created_at = '2026-01-01'"
        ]
      ],
      "explanation": [
        "반열린 범위가 정확하고 열 그대로라 인덱스를 씁니다. BETWEEN은 다음 날 0시 행까지 포함하고, ::date 변환은 결과는 맞지만 일반 인덱스를 못 쓰며, = 는 0시 정각만 찾습니다.",
        "The half-open range is exact and uses the bare column, so the index applies. BETWEEN also includes midnight of the next day, ::date gives the right rows but bypasses the plain index, and = matches only midnight."
      ],
      "concept": "index-range-boundary",
      "reference": "https://www.postgresql.org/docs/current/indexes-types.html#INDEXES-TYPES-BTREE"
    },
    {
      "prompt": [
        "EXPLAIN ANALYZE가 Index Only Scan … rows=10000, Heap Fetches: 9800 을 보여 준다. 이 결과를 바르게 해석한 것은?",
        "EXPLAIN ANALYZE shows Index Only Scan … rows=10000, Heap Fetches: 9800. Which interpretation is correct?"
      ],
      "choices": [
        [
          "대부분 페이지가 visibility map에서 all-visible이 아니라 테이블을 다시 읽었다. VACUUM 후 재확인한다",
          "Most pages weren't all-visible in the visibility map, so the heap was read; VACUUM and re-check"
        ],
        [
          "인덱스가 손상돼 9800행을 다시 계산했다",
          "The index is corrupted and 9800 rows were recomputed"
        ],
        [
          "테이블을 전혀 읽지 않고 인덱스만 읽었다",
          "Only the index was read; the table was never touched"
        ],
        [
          "9800행이 필터에 걸려 결과에서 빠졌다",
          "9800 rows were removed by a filter"
        ]
      ],
      "explanation": [
        "Index-only scan도 가시성을 확인하려고 all-visible이 아닌 페이지는 테이블을 읽으며, Heap Fetches가 그 횟수입니다. VACUUM이 visibility map을 갱신하면 이 값이 줄어드는 것이 보통입니다.",
        "An index-only scan still reads the heap for pages not marked all-visible, and Heap Fetches counts those visits. VACUUM updates the visibility map, which usually lowers this number."
      ],
      "concept": "index-only-scan-heap-fetches",
      "reference": "https://www.postgresql.org/docs/current/indexes-index-only-scans.html"
    },
    {
      "prompt": [
        "100만 행 중 60%가 status = 'active'다. status에 인덱스가 있는데 WHERE status = 'active'의 계획은 Seq Scan이다. 맞는 판단은?",
        "60% of 1M rows have status = 'active'. status is indexed, yet the plan for WHERE status = 'active' is a Seq Scan. Which judgment is right?"
      ],
      "choices": [
        [
          "정상이다. 대부분 행을 읽을 땐 순차 읽기가 무작위 인덱스 조회보다 싸다",
          "Expected: reading most rows sequentially is cheaper than many random index lookups"
        ],
        [
          "인덱스가 고장 났으니 REINDEX해야 한다",
          "The index is broken and needs REINDEX"
        ],
        [
          "플래너는 text 열 인덱스를 무시한다",
          "The planner ignores indexes on text columns"
        ],
        [
          "인덱스가 있으면 항상 인덱스를 써야 하니 버그다",
          "Indexes must always be used when they exist, so it's a bug"
        ]
      ],
      "explanation": [
        "플래너는 비용을 추정해 고르며, 결과가 테이블의 큰 비율이면 순차 스캔이 유리합니다. 인덱스는 선택도가 높은 조건에서 효과가 큽니다.",
        "The planner chooses by estimated cost, and when a large fraction of the table matches, a sequential scan wins. Indexes pay off for selective conditions."
      ],
      "concept": "index-low-selectivity-seq-scan",
      "reference": "https://www.postgresql.org/docs/current/using-explain.html"
    },
    {
      "prompt": [
        "운영 DB에서 DELETE FROM sessions WHERE expires_at < now() 의 실제 실행 시간을 보려고 한다. 데이터는 지우면 안 된다. 맞는 방법은?",
        "On production you want the real run time of DELETE FROM sessions WHERE expires_at < now(), without deleting data. What's correct?"
      ],
      "choices": [
        [
          "BEGIN; EXPLAIN ANALYZE DELETE …; ROLLBACK; 으로 감싼다",
          "Wrap it: BEGIN; EXPLAIN ANALYZE DELETE …; ROLLBACK;"
        ],
        [
          "EXPLAIN ANALYZE DELETE …를 그냥 실행한다. ANALYZE는 실행하지 않는다",
          "Run EXPLAIN ANALYZE DELETE … directly; ANALYZE doesn't execute it"
        ],
        [
          "EXPLAIN DELETE …의 cost 값이 실제 밀리초다",
          "EXPLAIN DELETE …'s cost value is real milliseconds"
        ],
        [
          "ANALYZE sessions; 를 먼저 실행하면 시간이 출력된다",
          "Run ANALYZE sessions; first and it prints the time"
        ]
      ],
      "explanation": [
        "EXPLAIN ANALYZE는 문장을 실제로 실행하므로 DELETE라면 행이 지워집니다. 트랜잭션으로 감싸 롤백하면 측정 뒤 되돌릴 수 있습니다. cost는 임의 단위 추정치이고, ANALYZE 명령은 통계만 모읍니다.",
        "EXPLAIN ANALYZE really executes the statement, so a DELETE removes rows. Wrapping it in a transaction and rolling back undoes it. cost is an estimate in arbitrary units, and the ANALYZE command only gathers statistics."
      ],
      "concept": "explain-analyze-executes",
      "reference": "https://www.postgresql.org/docs/current/sql-explain.html"
    },
    {
      "prompt": [
        "BEGIN; CREATE INDEX CONCURRENTLY orders_status_idx ON orders (status); 를 실행하면?",
        "What happens with BEGIN; CREATE INDEX CONCURRENTLY orders_status_idx ON orders (status);?"
      ],
      "choices": [
        [
          "트랜잭션 블록 안에서는 실행할 수 없다는 오류가 난다",
          "It fails: it cannot run inside a transaction block"
        ],
        [
          "쓰기를 막지 않고 만들어진 뒤 COMMIT 때 확정된다",
          "It builds without blocking writes and is confirmed at COMMIT"
        ],
        [
          "조용히 일반 CREATE INDEX로 바뀌어 실행된다",
          "It silently becomes a regular CREATE INDEX"
        ],
        [
          "COMMIT까지 미뤘다가 그때 실행된다",
          "It is deferred and runs at COMMIT"
        ]
      ],
      "explanation": [
        "CONCURRENTLY는 여러 트랜잭션에 걸쳐 동작하므로 트랜잭션 블록 안에서 거부됩니다. 자동 커밋 상태에서 단독으로 실행해야 합니다.",
        "CONCURRENTLY works across several transactions, so it is refused inside a transaction block. Run it on its own in autocommit mode."
      ],
      "concept": "create-index-concurrently-txn",
      "reference": "https://www.postgresql.org/docs/current/sql-createindex.html#SQL-CREATEINDEX-CONCURRENTLY"
    },
    {
      "prompt": [
        "인덱스가 (created_at ASC, id ASC)뿐이다. 다음 중 인덱스 순서만으로는 정렬을 만족시킬 수 없는 ORDER BY는?",
        "The only index is (created_at ASC, id ASC). Which ORDER BY can't be satisfied by index order alone?"
      ],
      "choices": [
        [
          "ORDER BY created_at ASC, id DESC",
          "ORDER BY created_at ASC, id DESC"
        ],
        [
          "ORDER BY created_at DESC, id DESC",
          "ORDER BY created_at DESC, id DESC"
        ],
        [
          "ORDER BY created_at ASC, id ASC",
          "ORDER BY created_at ASC, id ASC"
        ],
        [
          "ORDER BY created_at ASC",
          "ORDER BY created_at ASC"
        ]
      ],
      "explanation": [
        "B-tree는 정방향과 역방향으로 읽을 수 있어 둘 다 ASC나 둘 다 DESC는 가능합니다. 방향이 섞이면 (created_at ASC, id DESC) 같은 인덱스가 따로 필요합니다.",
        "A B-tree can be read forward or backward, so all-ASC or all-DESC works. Mixed directions need a separate index such as (created_at ASC, id DESC)."
      ],
      "concept": "index-ordering-mixed-direction",
      "reference": "https://www.postgresql.org/docs/current/indexes-ordering.html"
    },
    {
      "prompt": [
        "50만 행을 대량 적재한 직후 EXPLAIN ANALYZE가 Nested Loop (rows=1) (actual rows=500000)를 보여 준다. 먼저 할 검증 행동은?",
        "Right after bulk-loading 500k rows, EXPLAIN ANALYZE shows Nested Loop (rows=1) (actual rows=500000). What should you verify first?"
      ],
      "choices": [
        [
          "통계가 낡았다. ANALYZE를 실행하고 계획과 추정치를 다시 비교한다",
          "Statistics are stale: run ANALYZE, then compare the plan and estimates again"
        ],
        [
          "모든 열에 인덱스를 즉시 추가한다",
          "Immediately add indexes on every column"
        ],
        [
          "rows=1은 상한값이니 문제없다",
          "rows=1 is an upper bound, so it's fine"
        ],
        [
          "서버를 재시작해 추정치를 초기화한다",
          "Restart the server to reset the estimates"
        ]
      ],
      "explanation": [
        "rows=는 플래너 추정치, actual rows는 실제 값입니다. 차이가 크면 통계가 데이터를 반영하지 못한 것이므로 ANALYZE로 갱신한 뒤 계획이 바뀌는지 확인합니다. 재시작은 통계를 갱신하지 않습니다.",
        "rows= is the planner's estimate and actual rows is the real count. A big gap means statistics don't reflect the data; refresh them with ANALYZE and check whether the plan changes. A restart doesn't refresh statistics."
      ],
      "concept": "planner-stale-statistics",
      "reference": "https://www.postgresql.org/docs/current/planner-stats.html"
    }
  ]
} satisfies AuthoredLesson;
