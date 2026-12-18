import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "오류 메시지·계획·통계 같은 구체적 증거로 Trino 문제를 진단한다.",
    "Diagnose Trino problems from concrete evidence such as errors, plans and statistics."
  ],
  "example": "Query failed (TYPE_MISMATCH): Cannot apply operator: date = varchar(10)\n  WHERE order_date = '2024-05-01'",
  "questions": [
    {
      "prompt": [
        "오류 TABLE_NOT_FOUND: Table 'hive.web.click' does not exist. 그런데 SHOW TABLES FROM hive.web 에는 clicks가 보입니다. 가장 근거 있는 진단은?",
        "Error TABLE_NOT_FOUND: Table 'hive.web.click' does not exist. SHOW TABLES FROM hive.web lists clicks. Best-supported diagnosis?"
      ],
      "choices": [
        [
          "질의의 테이블 이름 오타(click → clicks)",
          "A typo in the query's table name (click vs clicks)"
        ],
        [
          "hive 카탈로그가 로드되지 않았다",
          "The hive catalog is not loaded"
        ],
        [
          "워커가 메타스토어에 연결하지 못했다",
          "Workers cannot reach the metastore"
        ],
        [
          "사용자에게 SELECT 권한이 없다",
          "The user lacks SELECT permission"
        ]
      ],
      "explanation": [
        "같은 스키마 목록에 clicks가 보이므로 카탈로그와 메타스토어는 동작합니다. 권한 문제였다면 테이블 없음이 아니라 접근 거부 오류가 납니다.",
        "Listing clicks proves the catalog and metastore work. A permission problem would raise an access-denied error, not table-not-found."
      ],
      "concept": "table-not-found",
      "reference": "https://trino.io/docs/current/sql/show-tables.html"
    },
    {
      "prompt": [
        "WHERE order_date = '2024-05-01' 에서 TYPE_MISMATCH: Cannot apply operator: date = varchar(10) 이 났습니다. order_date는 date 열입니다. 올바른 수정은?",
        "WHERE order_date = '2024-05-01' fails with TYPE_MISMATCH: date = varchar(10). order_date is a date column. Correct fix?"
      ],
      "choices": [
        [
          "WHERE order_date = DATE '2024-05-01'",
          "WHERE order_date = DATE '2024-05-01'"
        ],
        [
          "WHERE order_date = \"2024-05-01\"",
          "WHERE order_date = \"2024-05-01\""
        ],
        [
          "WHERE order_date LIKE '2024-05-01'",
          "WHERE order_date LIKE '2024-05-01'"
        ],
        [
          "열을 varchar로 바꾸는 테이블 변경",
          "Alter the column to varchar"
        ]
      ],
      "explanation": [
        "Trino는 date와 varchar를 암묵적으로 비교하지 않으므로 DATE 리터럴로 타입을 맞춥니다. 큰따옴표는 문자열이 아니라 식별자이고, LIKE도 date에 맞지 않습니다.",
        "Trino will not implicitly compare date with varchar, so use a DATE literal. Double quotes denote identifiers, not strings, and LIKE does not fit a date."
      ],
      "concept": "date-literal-type-mismatch",
      "reference": "https://trino.io/docs/current/language/types.html"
    },
    {
      "prompt": [
        "WHERE status = \"active\" 가 COLUMN_NOT_FOUND: Column 'active' cannot be resolved 로 실패합니다. 원인은?",
        "WHERE status = \"active\" fails with COLUMN_NOT_FOUND: Column 'active' cannot be resolved. What is the cause?"
      ],
      "choices": [
        [
          "큰따옴표가 식별자로 해석되어 active라는 열을 찾았다",
          "Double quotes made active an identifier, so a column named active was looked up"
        ],
        [
          "status 열이 테이블에 없다",
          "The status column does not exist"
        ],
        [
          "값 active가 데이터에 없다",
          "No row has the value active"
        ],
        [
          "status가 예약어다",
          "status is a reserved word"
        ]
      ],
      "explanation": [
        "오류가 찾지 못한 것은 status가 아니라 active입니다. 문자열 값은 작은따옴표로 써야 합니다. 값이 데이터에 없으면 오류가 아니라 빈 결과가 나옵니다.",
        "The unresolved name is active, not status. String values need single quotes. A missing value would return no rows, not an error."
      ],
      "concept": "identifier-vs-string-quotes",
      "reference": "https://trino.io/docs/current/language/reserved.html"
    },
    {
      "prompt": [
        "EXCEEDED_LOCAL_MEMORY_LIMIT. EXPLAIN에서 Distribution: REPLICATED이고 빌드 쪽 예상 행 수는 '?'인데, 실제로는 4억 행입니다. 가장 근거 있는 다음 단계는?",
        "EXCEEDED_LOCAL_MEMORY_LIMIT. EXPLAIN shows Distribution: REPLICATED, build-side estimate '?', actual 400M rows. Best-supported next step?"
      ],
      "choices": [
        [
          "통계를 수집하거나 PARTITIONED로 지정해 다시 실행하고 노드별 메모리를 비교한다",
          "Collect stats or force PARTITIONED, rerun, and compare per-node memory"
        ],
        [
          "워커 수를 두 배로 늘린다",
          "Double the number of workers"
        ],
        [
          "질의를 여러 번 재시도한다",
          "Retry the query several times"
        ],
        [
          "카탈로그 연결 설정을 바꾼다",
          "Change the catalog connection settings"
        ]
      ],
      "explanation": [
        "통계가 없어 큰 테이블이 모든 노드에 복제된 정황입니다. 브로드캐스트는 노드마다 전체 사본을 담으므로 워커를 늘려도 노드별 메모리는 줄지 않습니다.",
        "The evidence suggests a large, stats-less table was broadcast. Broadcast puts a full copy on every node, so adding workers does not cut per-node memory."
      ],
      "concept": "diagnose-broadcast-oom",
      "reference": "https://trino.io/docs/current/optimizer/cost-based-optimizations.html"
    },
    {
      "prompt": [
        "postgresql 테이블 EXPLAIN: TableScan 제약에 country = 'KR'이 있고, 그 위 Trino ScanFilter에 lower(name) = 'kim'이 남아 있습니다. 해석은?",
        "EXPLAIN on a postgresql table: TableScan's constraint has country = 'KR'; a Trino ScanFilter above it keeps lower(name) = 'kim'. Interpretation?"
      ],
      "choices": [
        [
          "country 조건은 원천으로 넘어갔고 lower(name) 조건은 Trino가 평가한다",
          "country was pushed to the source; lower(name) is evaluated by Trino"
        ],
        [
          "두 조건 모두 PostgreSQL에서 평가된다",
          "Both predicates run in PostgreSQL"
        ],
        [
          "두 조건 모두 무시된다",
          "Both predicates are ignored"
        ],
        [
          "lower(name) 조건이 잘못되어 결과가 틀린다",
          "The lower(name) predicate produces wrong results"
        ]
      ],
      "explanation": [
        "원천 스캔 제약에 들어간 조건만 푸시다운된 것입니다. Trino에 남은 필터도 결과는 정확하지만, 원천에서 더 많은 행을 가져옵니다.",
        "Only predicates in the scan constraint were pushed down. A filter left in Trino is still correct, but more rows are fetched from the source."
      ],
      "concept": "read-pushdown-plan",
      "reference": "https://trino.io/docs/current/optimizer/pushdown.html"
    },
    {
      "prompt": [
        "질의가 몇 분째 QUEUED입니다. 리소스 그룹 화면에서 running이 hardConcurrencyLimit과 같고 워커 CPU는 여유가 있습니다. 가장 근거 있는 진단은?",
        "A query has been QUEUED for minutes. The resource group shows running equal to hardConcurrencyLimit; worker CPU is idle. Best-supported diagnosis?"
      ],
      "choices": [
        [
          "그룹의 동시 실행 한도 때문에 대기 중이다",
          "It waits because the group's concurrency limit is reached"
        ],
        [
          "데이터 원천이 응답하지 않는다",
          "The data source is not responding"
        ],
        [
          "워커 CPU가 부족하다",
          "Workers are out of CPU"
        ],
        [
          "질의 문법 오류다",
          "The query has a syntax error"
        ]
      ],
      "explanation": [
        "실행 수가 한도에 도달했고 CPU는 남으므로 대기 원인은 리소스 그룹 정책입니다. 원천이나 문법 문제였다면 질의가 실행 단계까지 간 뒤 실패합니다.",
        "Running equals the limit while CPU is idle, so the wait comes from resource-group policy. A source or syntax problem would surface after the query started, not as queueing."
      ],
      "concept": "diagnose-queued",
      "reference": "https://trino.io/docs/current/admin/resource-groups.html"
    },
    {
      "prompt": [
        "CAST(amount_text AS integer) 질의가 INVALID_CAST_ARGUMENT: Cannot cast '12a' to INT 로 실패합니다. 다음 행동으로 가장 알맞은 것은?",
        "CAST(amount_text AS integer) fails with INVALID_CAST_ARGUMENT: Cannot cast '12a' to INT. Most appropriate next action?"
      ],
      "choices": [
        [
          "try_cast(amount_text AS integer) IS NULL 인 행을 찾아 원천 데이터를 확인한다",
          "Find rows where try_cast(amount_text AS integer) IS NULL and inspect the source data"
        ],
        [
          "integer 대신 bigint로 바꾼다",
          "Switch integer to bigint"
        ],
        [
          "워커를 재시작한다",
          "Restart the workers"
        ],
        [
          "세션 시간대를 바꾼다",
          "Change the session time zone"
        ]
      ],
      "explanation": [
        "오류는 숫자가 아닌 값이 있다는 증거입니다. 더 큰 정수형으로 바꿔도 '12a'는 변환되지 않습니다.",
        "The error proves at least one value is not numeric. A wider integer type still cannot convert '12a'."
      ],
      "concept": "diagnose-invalid-cast",
      "reference": "https://trino.io/docs/current/functions/conversion.html"
    },
    {
      "prompt": [
        "사용자 analyst가 PERMISSION_DENIED: Access Denied: Cannot select from table hive.finance.salaries 를 받았고, 관리자 계정으로는 조회됩니다. 진단은?",
        "User analyst gets PERMISSION_DENIED: Access Denied: Cannot select from table hive.finance.salaries; an admin can query it. Diagnosis?"
      ],
      "choices": [
        [
          "테이블은 있고, 설정된 접근 제어가 analyst를 막는다",
          "The table exists; the configured access control blocks analyst"
        ],
        [
          "테이블이 존재하지 않는다",
          "The table does not exist"
        ],
        [
          "hive 카탈로그가 analyst 세션에만 로드되지 않았다",
          "The hive catalog is not loaded for analyst's session"
        ],
        [
          "메모리 한도로 질의가 거부됐다",
          "The query was rejected by a memory limit"
        ]
      ],
      "explanation": [
        "관리자는 조회되므로 테이블과 카탈로그는 정상입니다. 접근 거부 오류는 권한 규칙의 결과입니다.",
        "The admin can read it, so the table and catalog are fine. An access-denied error comes from authorization rules."
      ],
      "concept": "diagnose-access-denied",
      "reference": "https://trino.io/docs/current/security/file-system-access-control.html"
    },
    {
      "prompt": [
        "GROUP BY customer_id 질의의 EXPLAIN ANALYZE에서 한 태스크의 입력은 9.8 GB, 나머지는 약 50 MB씩입니다. 가장 근거 있는 진단은?",
        "EXPLAIN ANALYZE of a GROUP BY customer_id shows one task with 9.8 GB input while the others have about 50 MB. Best-supported diagnosis?"
      ],
      "choices": [
        [
          "특정 키에 행이 몰린 데이터 쏠림(skew)",
          "Data skew: rows concentrated on a few key values"
        ],
        [
          "한 워커의 디스크가 느리다",
          "One worker has a slow disk"
        ],
        [
          "푸시다운이 꺼졌다",
          "Pushdown is disabled"
        ],
        [
          "코디네이터 메모리가 부족하다",
          "The coordinator is out of memory"
        ]
      ],
      "explanation": [
        "같은 키는 같은 태스크로 모이므로 입력량 불균형은 키 분포 쏠림을 가리킵니다. 느린 디스크는 처리 시간을 늘릴 뿐 입력 크기를 바꾸지 않습니다.",
        "Equal keys hash to the same task, so unequal input sizes point to skewed keys. A slow disk would lengthen time, not change input size."
      ],
      "concept": "diagnose-skew",
      "reference": "https://trino.io/docs/current/sql/explain-analyze.html"
    },
    {
      "prompt": [
        "dt로 파티션된 hive 테이블에 WHERE event_time >= TIMESTAMP '2024-05-01 00:00' 만 썼더니 365개 파티션을 모두 읽었습니다. 원인은?",
        "A hive table partitioned by dt is queried with only WHERE event_time >= TIMESTAMP '2024-05-01 00:00'. All 365 partitions were read. Why?"
      ],
      "choices": [
        [
          "조건이 파티션 열 dt가 아니라 event_time에 있어 파티션 정리가 적용되지 않았다",
          "The predicate is on event_time, not partition column dt, so pruning could not apply"
        ],
        [
          "파티션이 너무 많아 Trino가 정리를 끈다",
          "Trino disables pruning when there are many partitions"
        ],
        [
          "TIMESTAMP 리터럴은 항상 전체 스캔을 일으킨다",
          "TIMESTAMP literals always cause full scans"
        ],
        [
          "메타스토어 통계가 오래됐다",
          "Metastore statistics are stale"
        ]
      ],
      "explanation": [
        "파티션 정리는 파티션 열 조건에서 작동합니다. dt 조건을 함께 쓰면 읽을 파티션이 줄어듭니다. 오래된 통계는 계획 비용에 영향을 줄 뿐 정리 여부를 정하지 않습니다.",
        "Pruning works from predicates on partition columns, so adding a dt predicate limits the partitions read. Stale stats affect cost estimates, not whether pruning happens."
      ],
      "concept": "diagnose-no-pruning",
      "reference": "https://trino.io/docs/current/connector/hive.html"
    }
  ]
} satisfies AuthoredLesson;
