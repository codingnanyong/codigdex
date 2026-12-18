import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "NULL, 경계 시각, 지연 데이터, 동시 적재 같은 경계 조건에서 단위가 지켜지는지 검증한다.",
    "Verify grain holds at edge cases: nulls, boundary instants, late data and concurrent loads."
  ],
  "example": "SELECT order_id, line_no, COUNT(*)\nFROM order_items\nGROUP BY order_id, line_no\nHAVING COUNT(*) > 1;  -- expect 0 rows",
  "questions": [
    {
      "prompt": [
        "line_no는 주문마다 1부터 다시 시작한다. 잘못된 실패 없이 order_items 단위를 검증하는 단언은?",
        "line_no restarts at 1 in each order. Which assertion verifies the order_items grain without false failures?"
      ],
      "choices": [
        [
          "(order_id, line_no) 그룹 중 COUNT(*)>1인 것이 0건이고 두 열 모두 NOT NULL",
          "No (order_id, line_no) group has COUNT(*)>1, and both columns are non-null"
        ],
        [
          "order_id에 unique 테스트",
          "A unique test on order_id"
        ],
        [
          "line_no에 unique 테스트",
          "A unique test on line_no"
        ],
        [
          "COUNT(*) = COUNT(DISTINCT order_id)",
          "COUNT(*) = COUNT(DISTINCT order_id)"
        ]
      ],
      "explanation": [
        "order_id나 line_no 단독 유일성은 정상 데이터에서도 실패합니다. 조합 키와 NULL 검사가 단위를 확인합니다.",
        "Uniqueness on either column alone fails on valid data; the composite key plus null checks verifies the grain."
      ],
      "concept": "composite-key-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "기본 설정의 UNIQUE(order_id, line_no)가 있는 PostgreSQL 테이블에 (1, NULL)을 두 번 넣으면?",
        "A PostgreSQL table has a default UNIQUE(order_id, line_no). Inserting (1, NULL) twice does what?"
      ],
      "choices": [
        [
          "두 행 모두 들어간다(NULL은 서로 다르게 취급)",
          "Both rows are inserted; nulls are treated as distinct"
        ],
        [
          "두 번째 삽입이 거부된다",
          "The second insert is rejected"
        ],
        [
          "두 삽입 모두 거부된다",
          "Both inserts are rejected"
        ],
        [
          "NULL이 0으로 바뀌어 저장된다",
          "NULL is stored as 0"
        ]
      ],
      "explanation": [
        "기본 UNIQUE는 NULL끼리 같지 않다고 봅니다. 단위 열에는 NOT NULL을 함께 걸어야 합니다.",
        "By default UNIQUE treats nulls as not equal, so grain columns also need NOT NULL."
      ],
      "concept": "unique-null-distinct",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
      "prompt": [
        "모든 주문과 sku 'A' 줄 수(없으면 0)가 필요하다. 'A' 줄이 없는 주문도 남기는 쿼리는?",
        "You need every order with its count of sku 'A' lines, 0 if none. Which keeps orders with no 'A' lines?"
      ],
      "choices": [
        [
          "LEFT JOIN의 ON 절에 i.sku = 'A'를 두고 COUNT(i.order_id)",
          "Put i.sku = 'A' in the LEFT JOIN's ON clause and use COUNT(i.order_id)"
        ],
        [
          "LEFT JOIN 후 WHERE i.sku = 'A'",
          "LEFT JOIN, then WHERE i.sku = 'A'"
        ],
        [
          "INNER JOIN ... ON i.sku = 'A'",
          "INNER JOIN ... ON i.sku = 'A'"
        ],
        [
          "ON 절 조건에 COUNT(*) 사용",
          "Condition in ON, but COUNT(*)"
        ]
      ],
      "explanation": [
        "WHERE 조건은 NULL 행을 버려 내부 조인이 됩니다. COUNT(*)는 매칭 없는 주문을 1로 셉니다.",
        "A WHERE filter drops the NULL rows, acting as an inner join; COUNT(*) counts unmatched orders as 1."
      ],
      "concept": "outer-join-filter-placement",
      "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html"
    },
    {
      "prompt": [
        "이벤트가 최대 2일 늦게 도착한다. event_id 단위의 dbt 증분 모델에서 늦은 행을 빠짐없이 중복 없이 반영하는 필터는?",
        "Events arrive up to 2 days late. For a dbt incremental model at event_id grain, which captures late rows without duplicates?"
      ],
      "choices": [
        [
          "최근 3일을 재처리하고 unique_key='event_id'로 병합",
          "Reprocess the last 3 days with unique_key='event_id'"
        ],
        [
          "event_date > max(event_date)만 처리",
          "Process only event_date > max(event_date)"
        ],
        [
          "unique_key 없이 최근 3일 재처리",
          "Reprocess the last 3 days without a unique_key"
        ],
        [
          "event_date = current_date만 처리",
          "Process only event_date = current_date"
        ]
      ],
      "explanation": [
        "최댓값 이후만 보면 늦은 행이 빠지고, 키 없이 재처리하면 중복됩니다. 재처리 창과 키가 둘 다 필요합니다.",
        "Filtering after the max misses late rows; reprocessing without a key duplicates them. Both window and key are needed."
      ],
      "concept": "late-data-lookback",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "America/New_York의 2026-03-08은 서머타임 시작일이다. 그 현지 날짜에 존재하는 시간별 버킷 수는?",
        "In America/New_York, 2026-03-08 is the DST start date. How many hourly buckets exist in that local day?"
      ],
      "choices": [
        [
          "23",
          "23"
        ],
        [
          "24",
          "24"
        ],
        [
          "25",
          "25"
        ],
        [
          "22",
          "22"
        ]
      ],
      "explanation": [
        "02시가 03시로 건너뛰어 한 시간이 사라집니다. 매일 24행을 기대하는 검사는 이날 잘못 실패합니다.",
        "02:00 jumps to 03:00, removing an hour; a check expecting 24 rows per day would falsely fail."
      ],
      "concept": "dst-day-length",
      "reference": "https://www.postgresql.org/docs/current/datatype-datetime.html"
    },
    {
      "prompt": [
        "두 적재 작업이 같은 event_id를 동시에 넣을 수 있다. 앱에서 '있는지 확인 후 삽입'은 경쟁이 생긴다. 1행을 보장하는 방법은?",
        "Two loaders may insert the same event_id concurrently; app-side check-then-insert races. What guarantees one row?"
      ],
      "choices": [
        [
          "event_id에 UNIQUE 제약을 두고 INSERT ... ON CONFLICT DO NOTHING",
          "A UNIQUE constraint on event_id with INSERT ... ON CONFLICT DO NOTHING"
        ],
        [
          "삽입 전에 SELECT로 존재 여부를 더 자주 확인",
          "Check existence with SELECT more often before inserting"
        ],
        [
          "다음 날 DISTINCT로 정리",
          "Clean up with DISTINCT the next day"
        ],
        [
          "적재 작업 사이에 sleep 추가",
          "Add a sleep between loaders"
        ]
      ],
      "explanation": [
        "확인과 삽입 사이에 다른 트랜잭션이 끼어들 수 있습니다. 제약은 데이터베이스가 원자적으로 강제합니다.",
        "Another transaction can slip between check and insert; a constraint is enforced atomically by the database."
      ],
      "concept": "concurrent-dedup-constraint",
      "reference": "https://www.postgresql.org/docs/current/sql-insert.html"
    },
    {
      "prompt": [
        "fct_orders LEFT JOIN dim_customer가 주문 행을 절대 늘리지 않음을 보장하는 테스트는?",
        "Which test guarantees fct_orders LEFT JOIN dim_customer can never multiply order rows?"
      ],
      "choices": [
        [
          "dim_customer.customer_id에 unique",
          "unique on dim_customer.customer_id"
        ],
        [
          "fct_orders.customer_id에 not_null",
          "not_null on fct_orders.customer_id"
        ],
        [
          "fct_orders.customer_id → dim_customer relationships",
          "relationships from fct_orders.customer_id to dim_customer"
        ],
        [
          "dim_customer.region에 accepted_values",
          "accepted_values on dim_customer.region"
        ]
      ],
      "explanation": [
        "행 증가는 오른쪽 키가 중복될 때 생깁니다. relationships는 존재만 보고 중복은 확인하지 않습니다.",
        "Fan-out happens when the right-side key repeats; relationships checks existence, not duplicates."
      ],
      "concept": "join-safety-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "user_id 값이 u1, u2, NULL, NULL이다. COUNT(DISTINCT user_id)의 결과는?",
        "user_id values are u1, u2, NULL, NULL. What does COUNT(DISTINCT user_id) return?"
      ],
      "choices": [
        [
          "2",
          "2"
        ],
        [
          "3",
          "3"
        ],
        [
          "4",
          "4"
        ],
        [
          "NULL",
          "NULL"
        ]
      ],
      "explanation": [
        "COUNT(식)은 NULL을 세지 않습니다. 익명 이벤트를 따로 세려면 별도 지표가 필요합니다.",
        "COUNT(expression) ignores nulls; anonymous events need a separate metric if they matter."
      ],
      "concept": "count-distinct-nulls",
      "reference": "https://www.postgresql.org/docs/current/functions-aggregate.html"
    },
    {
      "prompt": [
        "dbt 스냅숏 기본값으로 이전 행의 dbt_valid_to는 새 행의 dbt_valid_from과 같고 현재 행은 NULL이다. 주문 시각 t에 정확히 한 버전만 맞추는 조건은?",
        "With dbt snapshot defaults, an old row's dbt_valid_to equals the new row's dbt_valid_from, and current rows are NULL. Which condition matches exactly one version at time t?"
      ],
      "choices": [
        [
          "t >= dbt_valid_from AND (t < dbt_valid_to OR dbt_valid_to IS NULL)",
          "t >= dbt_valid_from AND (t < dbt_valid_to OR dbt_valid_to IS NULL)"
        ],
        [
          "t BETWEEN dbt_valid_from AND dbt_valid_to",
          "t BETWEEN dbt_valid_from AND dbt_valid_to"
        ],
        [
          "t > dbt_valid_from AND t <= dbt_valid_to",
          "t > dbt_valid_from AND t <= dbt_valid_to"
        ],
        [
          "dbt_valid_to IS NULL만",
          "Only dbt_valid_to IS NULL"
        ]
      ],
      "explanation": [
        "BETWEEN은 경계 시각에 두 버전과 맞고 현재 행(NULL)을 놓칩니다. 현재 행만 쓰면 과거 시점이 틀립니다.",
        "BETWEEN matches two versions at the boundary and misses NULL current rows; current-only is wrong for past times."
      ],
      "concept": "scd-validity-boundary",
      "reference": "https://docs.getdbt.com/docs/build/snapshots"
    },
    {
      "prompt": [
        "두 주문의 배송비가 모두 5다. 팬아웃된 조인 뒤 SUM(DISTINCT shipping_fee)로 고치면 안전한가?",
        "Two orders both have shipping_fee 5. After a fanned-out join, is SUM(DISTINCT shipping_fee) a safe fix?"
      ],
      "choices": [
        [
          "아니다. 다른 주문의 같은 금액이 합쳐져 10 대신 5가 된다",
          "No: equal fees from different orders collapse, returning 5 instead of 10"
        ],
        [
          "그렇다. 항상 주문당 한 번씩 더한다",
          "Yes: it always adds each order's fee once"
        ],
        [
          "그렇다. 금액이 같을 때만 정확하다",
          "Yes, but only when fees are equal"
        ],
        [
          "아니다. NULL 오류가 난다",
          "No: it raises a null error"
        ]
      ],
      "explanation": [
        "DISTINCT는 주문이 아니라 값을 기준으로 중복을 없앱니다. 단위에 맞게 먼저 집계해야 합니다.",
        "DISTINCT dedupes by value, not by order; aggregate at the right grain first."
      ],
      "concept": "sum-distinct-trap",
      "reference": "https://www.postgresql.org/docs/current/functions-aggregate.html"
    }
  ]
} satisfies AuthoredLesson;
