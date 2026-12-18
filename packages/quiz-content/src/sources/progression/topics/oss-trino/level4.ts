import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "경계 조건·호환성·실패 경계를 검증해 Trino 동작을 정확히 판단한다.",
    "Verify edge cases, compatibility and failure boundaries of Trino behavior."
  ],
  "example": "retry-policy=TASK\nexchange-manager.name=filesystem\nquery.max-memory-per-node=10GB",
  "questions": [
    {
      "prompt": [
        "배치 클러스터에 retry-policy=TASK를 켜려 합니다. 반드시 함께 구성해야 하는 것은?",
        "You want retry-policy=TASK on a batch cluster. What must also be configured?"
      ],
      "choices": [
        [
          "중간 데이터를 보관할 교환 관리자(exchange manager) 저장소",
          "An exchange manager with storage for spooled intermediate data"
        ],
        [
          "코디네이터 두 대",
          "Two coordinators"
        ],
        [
          "모든 카탈로그의 푸시다운 해제",
          "Pushdown disabled on all catalogs"
        ],
        [
          "리소스 그룹 하나만 사용",
          "A single resource group"
        ]
      ],
      "explanation": [
        "태스크 단위 재시도는 실패한 태스크의 입력을 다시 읽어야 하므로 중간 데이터를 스풀할 교환 관리자가 필요합니다. 다른 선택지는 재시도와 무관합니다.",
        "Task-level retry must re-read a failed task's input, so it needs an exchange manager that spools intermediate data. The other choices are unrelated to retry."
      ],
      "concept": "task-retry-exchange-manager",
      "reference": "https://trino.io/docs/current/admin/fault-tolerant-execution.html"
    },
    {
      "prompt": [
        "b.id에 NULL이 한 행 있습니다. SELECT count(*) FROM a WHERE id NOT IN (SELECT id FROM b) 의 결과는? (a에는 b에 없는 id가 있음)",
        "b.id contains one NULL. What does SELECT count(*) FROM a WHERE id NOT IN (SELECT id FROM b) return? (a has ids absent from b)"
      ],
      "choices": [
        [
          "0",
          "0"
        ],
        [
          "b에 없는 a 행의 수",
          "The number of a rows absent from b"
        ],
        [
          "a의 전체 행 수",
          "All rows of a"
        ],
        [
          "NULL 비교 오류",
          "A NULL comparison error"
        ]
      ],
      "explanation": [
        "목록에 NULL이 있으면 NOT IN 비교는 참이 아닌 UNKNOWN이 되어 어떤 행도 통과하지 못합니다. NOT EXISTS를 쓰거나 NULL을 걸러야 합니다.",
        "With a NULL in the list, NOT IN evaluates to UNKNOWN rather than true, so no row passes. Use NOT EXISTS or filter out NULLs."
      ],
      "concept": "not-in-null",
      "reference": "https://trino.io/docs/current/functions/comparison.html"
    },
    {
      "prompt": [
        "자동 커밋 모드에서 INSERT INTO iceberg.s.t 는 성공했고, 이어서 INSERT INTO pg.public.t 가 실패했습니다. iceberg 쪽 결과는?",
        "In autocommit mode, INSERT INTO iceberg.s.t succeeds, then INSERT INTO pg.public.t fails. What about the iceberg write?"
      ],
      "choices": [
        [
          "이미 커밋되어 남아 있다",
          "It is already committed and remains"
        ],
        [
          "두 번째 실패로 자동 롤백된다",
          "It is rolled back automatically by the second failure"
        ],
        [
          "두 번째가 성공할 때까지 보류된다",
          "It is held until the second succeeds"
        ],
        [
          "두 문장이 자동으로 하나의 분산 트랜잭션이 된다",
          "Both statements automatically form one distributed transaction"
        ]
      ],
      "explanation": [
        "자동 커밋에서는 각 문장이 따로 커밋됩니다. 카탈로그를 넘나드는 쓰기를 원자적으로 묶어 준다고 가정하면 안 되며, 재실행에 안전한 설계가 필요합니다.",
        "In autocommit each statement commits on its own. Do not assume cross-catalog writes are atomic; design for idempotent reruns."
      ],
      "concept": "autocommit-cross-catalog",
      "reference": "https://trino.io/docs/current/sql/start-transaction.html"
    },
    {
      "prompt": [
        "PostgreSQL 커넥터 테이블에 WHERE name > 'M' (name은 varchar)를 씁니다. 문서상 이 범위 조건은 어떻게 처리되나요?",
        "On a PostgreSQL connector table you use WHERE name > 'M' (name is varchar). Per the docs, how is this range predicate handled?"
      ],
      "choices": [
        [
          "원천으로 넘기지 않고 Trino에서 평가한다",
          "It is not pushed down; Trino evaluates it"
        ],
        [
          "항상 PostgreSQL에서 평가한다",
          "It is always evaluated in PostgreSQL"
        ],
        [
          "지원되지 않아 질의가 실패한다",
          "The query fails as unsupported"
        ],
        [
          "대소문자를 무시하고 비교한다",
          "It compares case-insensitively"
        ]
      ],
      "explanation": [
        "PostgreSQL 커넥터는 문자열 열의 범위 조건(<, >, BETWEEN)을 넘기지 않습니다. 원천과 정렬 규칙이 달라 결과가 바뀔 수 있기 때문입니다. 같다/IN 조건은 넘어갑니다. 질의는 실패하지 않고 Trino가 정확히 평가합니다.",
        "The PostgreSQL connector does not push range predicates (<, >, BETWEEN) on string columns, because collation could change results. Equality and IN are pushed. The query still succeeds, evaluated correctly in Trino."
      ],
      "concept": "varchar-range-pushdown-boundary",
      "reference": "https://trino.io/docs/current/connector/postgresql.html"
    },
    {
      "prompt": [
        "기본 설정에서 SELECT 0.1 + 0.2 = 0.3 의 결과는? (리터럴 타입에 주의)",
        "With default settings, what does SELECT 0.1 + 0.2 = 0.3 return? (Mind the literal types.)"
      ],
      "choices": [
        [
          "true, 소수 리터럴은 DECIMAL로 정확히 계산된다",
          "true; decimal literals are DECIMAL and exact"
        ],
        [
          "false, 부동소수점 오차 때문",
          "false, due to floating-point error"
        ],
        [
          "NULL",
          "NULL"
        ],
        [
          "타입 오류",
          "A type error"
        ]
      ],
      "explanation": [
        "Trino는 기본적으로 0.1 같은 리터럴을 DECIMAL로 해석해 정확히 더합니다. double 값이었다면 이진 부동소수점 오차로 false가 될 수 있습니다.",
        "By default Trino parses literals like 0.1 as DECIMAL and adds them exactly. With double values, binary floating-point error could make it false."
      ],
      "concept": "decimal-literals",
      "reference": "https://trino.io/docs/current/language/types.html"
    },
    {
      "prompt": [
        "워커 하나를 SHUTTING_DOWN 상태로 바꿔 정상 종료를 요청했습니다. 그 워커의 동작은?",
        "You request graceful shutdown by setting one worker to SHUTTING_DOWN. How does that worker behave?"
      ],
      "choices": [
        [
          "새 태스크는 받지 않고 진행 중인 태스크를 마친 뒤 종료한다",
          "Accepts no new tasks, finishes active ones, then exits"
        ],
        [
          "즉시 종료되어 진행 중인 질의가 실패한다",
          "Exits immediately, failing active queries"
        ],
        [
          "진행 중 태스크를 다른 워커로 옮긴 뒤 종료한다",
          "Migrates active tasks to other workers, then exits"
        ],
        [
          "코디네이터 역할로 전환된다",
          "Switches to the coordinator role"
        ]
      ],
      "explanation": [
        "정상 종료는 새 작업을 막고 현재 작업을 마무리하게 합니다. 실행 중인 태스크를 다른 노드로 옮기는 기능은 아닙니다.",
        "Graceful shutdown stops new work and lets current tasks finish. It does not migrate running tasks to other nodes."
      ],
      "concept": "graceful-shutdown",
      "reference": "https://trino.io/docs/current/admin/graceful-shutdown.html"
    },
    {
      "prompt": [
        "fact LEFT JOIN dim 에서 fact가 프로브(왼쪽), dim이 빌드 쪽입니다. dim 값으로 fact 행을 걸러내는 동적 필터링이 적용될 수 있나요?",
        "In fact LEFT JOIN dim, fact is the probe (left) side and dim the build side. Can dynamic filtering drop fact rows using dim values?"
      ],
      "choices": [
        [
          "아니다. 매칭되지 않는 fact 행도 결과에 남아야 한다",
          "No; unmatched fact rows must still appear in the result"
        ],
        [
          "그렇다. 모든 조인 유형에 적용된다",
          "Yes; it applies to every join type"
        ],
        [
          "그렇다. dim이 작으면 항상 적용된다",
          "Yes, whenever dim is small"
        ],
        [
          "아니다. 동적 필터링은 Hive 테이블에만 쓰인다",
          "No; dynamic filtering works only on Hive tables"
        ]
      ],
      "explanation": [
        "LEFT JOIN은 왼쪽 행을 모두 보존하므로 빌드 쪽 값으로 프로브 행을 미리 지울 수 없습니다. 동적 필터링은 내부 조인, 오른쪽 조인, 세미 조인 같은 경우에 쓰입니다.",
        "A LEFT JOIN preserves every left row, so build values cannot pre-remove probe rows. Dynamic filtering applies to cases such as inner joins, right joins and semi-joins."
      ],
      "concept": "dynamic-filter-boundary",
      "reference": "https://trino.io/docs/current/admin/dynamic-filtering.html"
    },
    {
      "prompt": [
        "SELECT CAST(2147483647 AS integer) + CAST(1 AS integer) 의 결과는?",
        "What does SELECT CAST(2147483647 AS integer) + CAST(1 AS integer) return?"
      ],
      "choices": [
        [
          "정수 범위 초과 오류로 실패한다",
          "It fails with an integer overflow error"
        ],
        [
          "-2147483648로 순환한다",
          "It wraps to -2147483648"
        ],
        [
          "자동으로 bigint 2147483648이 된다",
          "It auto-widens to bigint 2147483648"
        ],
        [
          "NULL",
          "NULL"
        ]
      ],
      "explanation": [
        "Trino는 정수 연산이 범위를 넘으면 값을 순환시키거나 넓히지 않고 오류를 냅니다(NUMERIC_VALUE_OUT_OF_RANGE). 큰 값이 예상되면 미리 bigint로 바꿔야 합니다.",
        "Trino raises an error (NUMERIC_VALUE_OUT_OF_RANGE) on integer overflow instead of wrapping or widening. Cast to bigint first when large values are possible."
      ],
      "concept": "integer-overflow",
      "reference": "https://trino.io/docs/current/language/types.html"
    },
    {
      "prompt": [
        "revenue와 qty가 integer이고 일부 행의 qty가 0입니다. SELECT revenue / qty 의 동작과 안전한 대안은?",
        "revenue and qty are integers; some rows have qty = 0. What does SELECT revenue / qty do, and what is a safe alternative?"
      ],
      "choices": [
        [
          "질의가 0으로 나누기 오류로 실패한다. revenue / NULLIF(qty, 0)은 해당 행을 NULL로 만든다",
          "The query fails with division by zero; revenue / NULLIF(qty, 0) yields NULL for those rows"
        ],
        [
          "해당 행만 NULL이 되고 질의는 성공한다",
          "Only those rows become NULL; the query succeeds"
        ],
        [
          "해당 행은 0이 된다",
          "Those rows become 0"
        ],
        [
          "해당 행은 결과에서 자동 제외된다",
          "Those rows are silently dropped"
        ]
      ],
      "explanation": [
        "정수 0 나누기는 행 하나만으로도 질의 전체를 실패시킵니다(DIVISION_BY_ZERO). NULLIF로 0을 NULL로 바꾸면 그 행의 결과만 NULL이 됩니다.",
        "Integer division by zero fails the whole query, even for one row (DIVISION_BY_ZERO). NULLIF turns 0 into NULL so only those rows yield NULL."
      ],
      "concept": "division-by-zero",
      "reference": "https://trino.io/docs/current/functions/math.html"
    },
    {
      "prompt": [
        "query.max-memory-per-node=10GB이고 클러스터 전체에는 메모리가 40 GB 남아 있습니다. 한 노드의 태스크가 12 GB를 필요로 하면?",
        "query.max-memory-per-node=10GB, and the cluster has 40 GB free in total. A task on one node needs 12 GB. What happens?"
      ],
      "choices": [
        [
          "노드별 한도를 넘어 질의가 실패한다",
          "The query fails by exceeding the per-node limit"
        ],
        [
          "남은 클러스터 메모리로 자동 분산되어 성공한다",
          "It succeeds by spreading into free cluster memory"
        ],
        [
          "다른 노드의 메모리를 빌려 성공한다",
          "It borrows memory from another node and succeeds"
        ],
        [
          "한도는 경고일 뿐 계속 실행된다",
          "The limit is only a warning, so it continues"
        ]
      ],
      "explanation": [
        "노드별 한도와 클러스터 전체 한도는 따로 검사됩니다. 클러스터 전체에 여유가 있어도 한 노드가 한도를 넘으면 실패합니다(EXCEEDED_LOCAL_MEMORY_LIMIT).",
        "Per-node and cluster-wide limits are checked separately. Spare cluster memory does not help when one node exceeds its limit (EXCEEDED_LOCAL_MEMORY_LIMIT)."
      ],
      "concept": "per-node-memory-limit",
      "reference": "https://trino.io/docs/current/admin/properties-query-management.html"
    }
  ]
} satisfies AuthoredLesson;
