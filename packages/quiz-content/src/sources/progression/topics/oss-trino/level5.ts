import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "여러 제약을 함께 고려해 Trino 운영·질의 계획을 고르고 검증 방법까지 정한다.",
    "Integrate multiple constraints into an actionable Trino plan, including how to verify it."
  ],
  "example": "workload      | runtime | concurrency\nBI dashboard  | < 5 s   | 40\nnightly ETL   | ~2 h    | 2",
  "questions": [
    {
      "prompt": [
        "대시보드가 Trino로 운영 PostgreSQL을 매번 크게 스캔해 주문 처리가 느려집니다. 데이터는 하루 단위로만 최신이면 됩니다. 가장 알맞은 계획은?",
        "A dashboard scans production PostgreSQL via Trino on every load, slowing order processing. Data only needs to be daily-fresh. Best plan?"
      ],
      "choices": [
        [
          "매일 CTAS/INSERT로 분석용 테이블(예: Iceberg)에 적재해 대시보드를 그쪽으로 돌리고, 원천 부하와 대시보드 지연을 전후 비교한다",
          "Load a daily analytics table (e.g. Iceberg) with CTAS/INSERT, point the dashboard there, and compare source load and latency before/after"
        ],
        [
          "워커를 늘려 PostgreSQL 스캔을 더 빠르게 한다",
          "Add workers so PostgreSQL scans finish faster"
        ],
        [
          "대시보드 새로고침 주기를 1분으로 줄인다",
          "Shorten dashboard refresh to 1 minute"
        ],
        [
          "PostgreSQL 카탈로그의 푸시다운을 끈다",
          "Disable pushdown on the PostgreSQL catalog"
        ]
      ],
      "explanation": [
        "병목은 원천 DB 부하입니다. 워커를 늘리면 원천에 더 많은 동시 읽기가 몰릴 수 있습니다. 하루 단위 신선도면 분석용 사본으로 옮기는 것이 원천을 보호합니다.",
        "The bottleneck is load on the source DB; more workers can push even more concurrent reads onto it. With daily freshness, a materialized analytics copy protects the source."
      ],
      "concept": "federation-vs-materialize",
      "reference": "https://trino.io/docs/current/sql/create-table-as.html"
    },
    {
      "prompt": [
        "BI 질의 40개(5초 미만)와 2시간짜리 ETL 2개가 같은 클러스터를 씁니다. ETL이 돌 때 BI가 막힙니다. 알맞은 계획과 검증은?",
        "40 BI queries (<5 s) and two 2-hour ETL jobs share a cluster; BI stalls while ETL runs. Suitable plan and verification?"
      ],
      "choices": [
        [
          "리소스 그룹으로 BI와 ETL을 나눠 동시 실행 한도와 대기열을 따로 두고, 그룹별 대기·실행 수와 BI 지연을 관찰한다",
          "Separate BI and ETL with resource groups, each with its own concurrency and queue limits, then watch per-group queued/running counts and BI latency"
        ],
        [
          "모든 질의를 하나의 그룹에 넣고 대기열만 늘린다",
          "Put all queries in one group with a bigger queue"
        ],
        [
          "ETL을 실행 중에 수동으로 취소한다",
          "Manually cancel ETL while it runs"
        ],
        [
          "워커만 늘리고 다른 설정은 그대로 둔다",
          "Only add workers, changing nothing else"
        ]
      ],
      "explanation": [
        "문제는 작업 유형 간 경쟁입니다. 리소스 그룹으로 몫을 나누면 ETL이 BI의 실행 슬롯을 다 차지하지 못합니다. 워커만 늘리면 비용은 늘고 격리는 생기지 않습니다.",
        "The problem is contention between workload types. Resource groups keep ETL from consuming all of BI's slots. Adding workers alone costs more and still gives no isolation."
      ],
      "concept": "workload-isolation",
      "reference": "https://trino.io/docs/current/admin/resource-groups.html"
    },
    {
      "prompt": [
        "2시간 ETL이 1.5시간째 워커 장애로 실패해 처음부터 다시 돕니다. 대화형 질의는 짧고 지연에 민감합니다. 알맞은 계획은?",
        "A 2-hour ETL fails at 1.5 hours on a worker loss and restarts from scratch. Interactive queries are short and latency-sensitive. Best plan?"
      ],
      "choices": [
        [
          "ETL용 클러스터에 retry-policy=TASK와 교환 관리자를 구성하고, 대화형 클러스터는 분리 유지하며, 테스트에서 워커를 종료해 재시도를 확인한다",
          "Give the ETL cluster retry-policy=TASK plus an exchange manager, keep interactive work on a separate cluster, and test by killing a worker"
        ],
        [
          "모든 클러스터에 retry-policy=QUERY를 켠다",
          "Enable retry-policy=QUERY on all clusters"
        ],
        [
          "ETL을 2시간 안에 끝나도록 LIMIT을 건다",
          "Add a LIMIT so ETL finishes within 2 hours"
        ],
        [
          "질의 최대 실행 시간을 늘린다",
          "Increase the maximum query run time"
        ]
      ],
      "explanation": [
        "QUERY 정책은 긴 질의를 처음부터 다시 돌리므로 이 문제를 풀지 못합니다. 태스크 재시도는 중간 데이터를 스풀해 지연이 늘 수 있으므로 대화형 작업과 분리하는 것이 맞습니다.",
        "The QUERY policy would rerun the long job from scratch. Task retry spools intermediate data and adds latency, so keep it apart from interactive work."
      ],
      "concept": "fault-tolerant-batch-plan",
      "reference": "https://trino.io/docs/current/admin/fault-tolerant-execution.html"
    },
    {
      "prompt": [
        "hive 테이블 간 조인이 느립니다. EXPLAIN의 예상 행 수가 '?'로 표시됩니다. 전역 설정을 바꾸기 전에 할 계획은?",
        "A join between hive tables is slow, and EXPLAIN shows '?' for estimated rows. What is the plan before changing any global settings?"
      ],
      "choices": [
        [
          "ANALYZE로 통계를 모으고 SHOW STATS로 확인한 뒤 EXPLAIN ANALYZE로 조인 분산 방식과 시간을 비교한다",
          "Run ANALYZE, confirm with SHOW STATS, then compare join distribution and time with EXPLAIN ANALYZE"
        ],
        [
          "클러스터 전체 join_distribution_type을 BROADCAST로 고정한다",
          "Force join_distribution_type=BROADCAST cluster-wide"
        ],
        [
          "조인 순서를 바꿔 다시 써 본다",
          "Rewrite the join with the tables swapped"
        ],
        [
          "워커 메모리 한도를 두 배로 올린다",
          "Double the worker memory limits"
        ]
      ],
      "explanation": [
        "비용 기반 최적화는 통계가 있어야 조인 방식과 순서를 제대로 고릅니다. 전역 강제 설정은 다른 질의까지 나쁘게 만들 수 있습니다.",
        "The cost-based optimizer needs statistics to choose join distribution and order well. Forcing a global setting can hurt other queries."
      ],
      "concept": "stats-driven-tuning",
      "reference": "https://trino.io/docs/current/sql/analyze.html"
    },
    {
      "prompt": [
        "PostgreSQL의 customers(1만 행, region 필터)를 hive events(50억 행)와 customer_id로 조인합니다. 이벤트 스캔을 줄이는 계획과 검증은?",
        "Join PostgreSQL customers (10k rows, region filter) with hive events (5B rows) on customer_id. Plan to cut the events scan, and how to verify?"
      ],
      "choices": [
        [
          "작은 customers를 빌드 쪽으로 두어 동적 필터가 events 스캔을 줄이게 하고, EXPLAIN ANALYZE에서 동적 필터와 감소한 입력 행 수를 확인한다",
          "Keep small customers as the build side so dynamic filtering trims the events scan; verify the dynamic filter and reduced input rows in EXPLAIN ANALYZE"
        ],
        [
          "events 전체를 PostgreSQL로 복사해 조인한다",
          "Copy all events into PostgreSQL and join there"
        ],
        [
          "customers를 프로브 쪽으로 강제한다",
          "Force customers to be the probe side"
        ],
        [
          "region 필터를 지우고 결과를 나중에 거른다",
          "Drop the region filter and filter results later"
        ]
      ],
      "explanation": [
        "빌드 쪽에서 모은 customer_id 값으로 큰 프로브 쪽 스캔을 줄이는 것이 동적 필터링입니다. 50억 행을 OLTP로 복사하는 것은 비용과 부하가 큽니다.",
        "Dynamic filtering uses customer_id values collected on the build side to shrink the large probe scan. Copying 5B rows into an OLTP database is costly and heavy."
      ],
      "concept": "dynamic-filtering-plan",
      "reference": "https://trino.io/docs/current/admin/dynamic-filtering.html"
    },
    {
      "prompt": [
        "분석가는 hive.sales는 읽되 hive.finance는 읽으면 안 됩니다. 엔지니어는 둘 다 읽습니다. 알맞은 계획과 검증은?",
        "Analysts may read hive.sales but not hive.finance; engineers read both. Suitable plan and verification?"
      ],
      "choices": [
        [
          "파일 기반 접근 제어에 사용자/그룹별 스키마·테이블 규칙을 두고, analyst로 finance 조회가 PERMISSION_DENIED인지, sales 조회는 되는지 테스트한다",
          "Write per-user/group schema and table rules in file-based access control, then test as analyst that finance gives PERMISSION_DENIED and sales works"
        ],
        [
          "finance 테이블 이름을 숨기기 어렵게 바꾼다",
          "Rename finance tables to something hard to guess"
        ],
        [
          "analyst용 카탈로그 파일을 지운다",
          "Delete the catalog file for analysts"
        ],
        [
          "대시보드에서만 finance 메뉴를 숨긴다",
          "Hide the finance menu only in dashboards"
        ]
      ],
      "explanation": [
        "권한은 질의 엔진에서 강제해야 하고, 거부와 허용을 모두 테스트해야 합니다. 이름 숨기기나 UI 숨김은 직접 SQL을 막지 못합니다.",
        "Authorization must be enforced in the engine and tested for both deny and allow. Obscure names or hidden UI do not stop direct SQL."
      ],
      "concept": "access-control-plan",
      "reference": "https://trino.io/docs/current/security/file-system-access-control.html"
    },
    {
      "prompt": [
        "PostgreSQL 질의의 WHERE lower(name) = 'kim' 이 푸시다운되지 않아 수백만 행을 가져옵니다. 이 검색은 자주 반복됩니다. 알맞은 개선과 검증은?",
        "WHERE lower(name) = 'kim' on PostgreSQL is not pushed down, fetching millions of rows. The search is frequent. Suitable fix and verification?"
      ],
      "choices": [
        [
          "원천에 정규화된 소문자 열(색인 포함)을 두고 그 열에 같다 조건을 쓰며, EXPLAIN에서 조건이 TableScan 제약에 들어갔는지 확인한다",
          "Add a normalized lowercase column (indexed) in the source, filter it with equality, and confirm in EXPLAIN the predicate moved into the TableScan constraint"
        ],
        [
          "Trino 워커를 늘려 필터 속도를 올린다",
          "Add Trino workers to filter faster"
        ],
        [
          "lower를 빼고 name = 'kim'만 써서 대소문자 다른 행을 놓친다",
          "Drop lower() and use name = 'kim', missing other-case rows"
        ],
        [
          "결과를 Trino 쪽에서 LIMIT으로 자른다",
          "Cut results with LIMIT on the Trino side"
        ]
      ],
      "explanation": [
        "같다 조건은 커넥터가 넘길 수 있으므로 원천 열을 정규화하면 정확성을 지키면서 전송량이 줄어듭니다. lower를 그냥 빼면 결과가 달라집니다.",
        "The connector can push equality predicates, so normalizing in the source keeps correctness and cuts transfer. Just dropping lower() changes the results."
      ],
      "concept": "pushdown-friendly-design",
      "reference": "https://trino.io/docs/current/optimizer/pushdown.html"
    },
    {
      "prompt": [
        "대시보드의 일일 방문자 수와 청구용 고유 고객 수를 같은 대형 테이블에서 계산합니다. 대시보드는 빠르면 되고 청구는 정확해야 합니다. 알맞은 선택은?",
        "A dashboard's daily visitors and billing's distinct customers come from the same huge table. The dashboard needs speed; billing needs exactness. Best choice?"
      ],
      "choices": [
        [
          "대시보드는 approx_distinct, 청구는 count(DISTINCT)를 쓰고, 표본 기간에서 두 값의 차이가 허용 범위인지 확인한다",
          "Use approx_distinct for the dashboard and count(DISTINCT) for billing, and check on a sample period that the gap is within tolerance"
        ],
        [
          "둘 다 approx_distinct로 통일한다",
          "Use approx_distinct for both"
        ],
        [
          "둘 다 count(DISTINCT)로 통일하고 워커를 늘린다",
          "Use count(DISTINCT) for both and add workers"
        ],
        [
          "청구는 approx_distinct에 5%를 더한다",
          "For billing, add 5% to approx_distinct"
        ]
      ],
      "explanation": [
        "근사 집계는 오차가 허용되는 곳에만 맞습니다. 청구처럼 정확성이 필요한 곳에 보정값을 더하는 것은 근거가 없습니다.",
        "Approximate aggregation fits only where error is acceptable. Adding a fudge factor for billing is unjustified."
      ],
      "concept": "approx-vs-exact",
      "reference": "https://trino.io/docs/current/functions/aggregate.html"
    },
    {
      "prompt": [
        "정적 카탈로그 관리인 운영 클러스터에 새 원천 crm을 추가해야 하고, 진행 중 질의를 끊지 않아야 합니다. 알맞은 계획은?",
        "A production cluster uses static catalog management. New source crm must be added without breaking running queries. Best plan?"
      ],
      "choices": [
        [
          "모든 노드에 crm.properties를 배포하고 점검 시간에 재시작한 뒤, SHOW CATALOGS와 SHOW SCHEMAS FROM crm으로 확인한다",
          "Deploy crm.properties to all nodes, restart in a maintenance window, then verify with SHOW CATALOGS and SHOW SCHEMAS FROM crm"
        ],
        [
          "코디네이터에만 파일을 두고 즉시 사용한다",
          "Place the file only on the coordinator and use it immediately"
        ],
        [
          "업무 시간에 바로 전체를 재시작한다",
          "Restart everything immediately during business hours"
        ],
        [
          "기존 카탈로그 파일에 crm 설정을 덧붙인다",
          "Append crm settings to an existing catalog file"
        ]
      ],
      "explanation": [
        "정적 모드에서 카탈로그는 시작할 때 로드되고 모든 노드에 같은 설정이 필요합니다. 재시작은 진행 중 질의에 영향을 주므로 점검 시간에 해야 합니다. 기존 파일에 덧붙이면 그 카탈로그 설정만 바뀝니다.",
        "In static mode catalogs load at startup and every node needs the same file. Restarting affects running queries, so use a window. Appending to another file only changes that catalog."
      ],
      "concept": "catalog-rollout-plan",
      "reference": "https://trino.io/docs/current/admin/properties-catalog.html"
    },
    {
      "prompt": [
        "PostgreSQL의 amount(decimal(12,2))와 hive의 amount_text(varchar)를 맞춰 대사합니다. 일부 텍스트는 숫자가 아닙니다. 알맞은 계획과 검증은?",
        "Reconcile PostgreSQL amount (decimal(12,2)) with hive amount_text (varchar). Some text values are non-numeric. Suitable plan and verification?"
      ],
      "choices": [
        [
          "try_cast(amount_text AS decimal(12,2))로 맞춰 비교하고, 변환 실패(NULL) 행 수와 불일치 행 수를 따로 보고한다",
          "Compare using try_cast(amount_text AS decimal(12,2)) and report the counts of failed-cast (NULL) rows and mismatched rows separately"
        ],
        [
          "CAST로 바꿔 실패하면 그 날 대사를 건너뛴다",
          "Use CAST and skip the day's reconciliation if it fails"
        ],
        [
          "양쪽을 varchar로 바꿔 문자열로 비교한다",
          "Cast both to varchar and compare strings"
        ],
        [
          "변환 실패 행을 0으로 채운다",
          "Fill failed conversions with 0"
        ]
      ],
      "explanation": [
        "try_cast는 질의를 끝까지 돌리면서 문제 행을 NULL로 드러냅니다. 문자열 비교는 '10.0'과 '10.00'을 다르게 봅니다. 0으로 채우면 데이터 품질 문제가 가려집니다.",
        "try_cast lets the query finish while exposing bad rows as NULL. String comparison treats '10.0' and '10.00' as different, and filling with 0 hides quality issues."
      ],
      "concept": "cross-source-type-reconciliation",
      "reference": "https://trino.io/docs/current/functions/conversion.html"
    }
  ]
} satisfies AuthoredLesson;
