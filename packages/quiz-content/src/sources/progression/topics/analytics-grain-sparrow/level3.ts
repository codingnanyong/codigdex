import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "테스트 결과·행 수·쿼리 같은 구체적 증거로 단위와 조인 오류를 진단한다.",
    "Diagnose grain and join errors from concrete evidence such as test output, row counts and queries."
  ],
  "example": "$ dbt test --select fct_orders\nFAIL 3 unique_fct_orders_order_id\n-- fct_orders = orders LEFT JOIN shipments ON order_id",
  "questions": [
    {
      "prompt": [
        "예시처럼 fct_orders.order_id unique 테스트가 3건 실패했다. 원인을 단정하지 않고 다음에 할 일은?",
        "As in the example, unique on fct_orders.order_id fails with 3 rows. Without assuming a cause, what is the next step?"
      ],
      "choices": [
        [
          "실패한 order_id를 조회해 어느 조인 쪽이 주문당 여러 행인지 확인",
          "Query the failing order_ids and check which joined side has several rows per order"
        ],
        [
          "unique 테스트를 삭제",
          "Remove the unique test"
        ],
        [
          "최종 SELECT에 DISTINCT 추가",
          "Add DISTINCT to the final SELECT"
        ],
        [
          "원천 orders 중복으로 보고 바로 삭제",
          "Assume source orders are duplicated and delete rows"
        ]
      ],
      "explanation": [
        "증거는 중복 키뿐입니다. 실패 행을 보면 shipments 분할 배송인지 원천 중복인지 가릴 수 있습니다.",
        "The evidence only shows duplicate keys; inspecting failing rows distinguishes split shipments from source duplicates."
      ],
      "concept": "investigate-failing-rows",
      "reference": "https://docs.getdbt.com/docs/build/data-tests",
      "includeExample": true
    },
    {
      "prompt": [
        "order_promotions를 조인한 뒤 주문 55의 매출이 두 번 집계된다. orders에는 55가 1행, order_promotions에는 2행이다. 진단은?",
        "After joining order_promotions, order 55's revenue is counted twice. orders has 1 row for 55; order_promotions has 2. Diagnosis?"
      ],
      "choices": [
        [
          "주문당 여러 프로모션이라 조인이 행을 늘렸다",
          "Promotions are many-per-order, so the join fanned out"
        ],
        [
          "금액 열 타입의 반올림 오류",
          "Rounding from the amount column type"
        ],
        [
          "주문 55가 원천 orders에서 중복됐다",
          "Order 55 is duplicated in source orders"
        ],
        [
          "시간대 변환으로 날짜가 바뀌었다",
          "A timezone conversion moved its date"
        ]
      ],
      "explanation": [
        "orders는 1행이라 원천 중복은 증거와 모순됩니다. 2행인 쪽과 조인해 매출이 복제됐습니다.",
        "orders has one row, contradicting a source duplicate; joining the two-row side copied the revenue."
      ],
      "concept": "diagnose-fan-out",
      "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html"
    },
    {
      "prompt": [
        "orders는 1,000행인데 fct_orders는 980행이다. 빠진 20건 모두 customer_id가 dim_customer에 없다. 모델은 INNER JOIN을 쓴다. 진단은?",
        "orders has 1,000 rows but fct_orders 980. All 20 missing orders have customer_ids absent from dim_customer. The model uses INNER JOIN. Diagnosis?"
      ],
      "choices": [
        [
          "차원에 없는 고객의 주문이 내부 조인에서 탈락했다",
          "The inner join dropped orders whose customer is missing from the dimension"
        ],
        [
          "조인이 행을 늘려 일부가 덮어써졌다",
          "The join fanned out and overwrote some rows"
        ],
        [
          "주문 키가 중복돼 병합됐다",
          "Duplicate order keys were merged"
        ],
        [
          "날짜 경계 때문에 다음 날로 밀렸다",
          "A date boundary pushed them to the next day"
        ]
      ],
      "explanation": [
        "내부 조인은 매칭이 없는 행을 버립니다. 행이 줄어든 것은 팬아웃이 아니라 누락입니다.",
        "Inner joins discard unmatched rows; a drop in rows points to loss, not fan-out."
      ],
      "concept": "inner-join-row-loss",
      "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html"
    },
    {
      "prompt": [
        "두 대시보드의 일 매출이 다르다. 차이는 15:00~24:00 UTC 주문에서만 나고, A는 created_at::date(UTC), B는 서울 시간으로 변환한다. 진단은?",
        "Two dashboards differ on daily sales only for orders 15:00–24:00 UTC. A uses created_at::date in UTC; B converts to Seoul time. Diagnosis?"
      ],
      "choices": [
        [
          "두 대시보드가 다른 시간대로 날짜 경계를 잡는다",
          "They compute the day boundary in different timezones"
        ],
        [
          "B의 주문 키가 중복됐다",
          "B has duplicate order keys"
        ],
        [
          "A의 조인이 행을 늘렸다",
          "A's join fans out"
        ],
        [
          "두 쪽 원천 갱신 주기가 다르다",
          "The two sources refresh on different schedules"
        ]
      ],
      "explanation": [
        "서울은 UTC+9라 15시 이후 UTC 주문이 서울에선 다음 날입니다. 차이가 그 시간대에만 몰린 증거와 일치합니다.",
        "Seoul is UTC+9, so UTC orders after 15:00 fall on the next Seoul day, matching where the gap appears."
      ],
      "concept": "diagnose-timezone-mismatch",
      "reference": "https://www.postgresql.org/docs/current/datatype-datetime.html"
    },
    {
      "prompt": [
        "order_items.product_id → dim_product relationships 테스트가 12건 실패했다. 모두 오늘 생성된 상품이고 dim_product는 어제 갱신됐다. 근거에 맞는 판단은?",
        "relationships from order_items.product_id to dim_product fails on 12 rows, all products created today; dim_product last refreshed yesterday. Best-supported reading?"
      ],
      "choices": [
        [
          "오늘 상품이 아직 차원에 없는 것과 일치하니 갱신 시점을 확인",
          "Consistent with today's products not yet in the dimension; confirm its refresh time"
        ],
        [
          "product_id 열 데이터 타입이 틀렸다",
          "The product_id data type is wrong"
        ],
        [
          "order_items에 중복 키가 있다",
          "order_items has duplicate keys"
        ],
        [
          "relationships 테스트 자체가 고장났다",
          "The relationships test itself is broken"
        ]
      ],
      "explanation": [
        "증거는 생성 시점과 갱신 시점의 차이만 가리킵니다. 단정 대신 차원 갱신을 확인하는 것이 맞습니다.",
        "The evidence only shows a timing gap; confirming the dimension refresh is better than asserting another cause."
      ],
      "concept": "late-arriving-dimension",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "COUNT(DISTINCT user_id)는 1,050인데 COUNT(DISTINCT lower(user_id))는 1,000이다. 진단은?",
        "COUNT(DISTINCT user_id) is 1,050 but COUNT(DISTINCT lower(user_id)) is 1,000. Diagnosis?"
      ],
      "choices": [
        [
          "대소문자만 다른 같은 사용자 ID가 별개로 세어진다",
          "The same user IDs differing only in case are counted separately"
        ],
        [
          "NULL user_id가 50개 있다",
          "There are 50 null user_ids"
        ],
        [
          "조인이 사용자 행을 늘렸다",
          "A join multiplied user rows"
        ],
        [
          "lower()가 일부 ID를 지웠다",
          "lower() deleted some IDs"
        ]
      ],
      "explanation": [
        "두 식의 차이는 대소문자 정규화뿐입니다. NULL은 두 COUNT(DISTINCT) 모두에서 제외됩니다.",
        "The only difference is case normalization; nulls are excluded by both COUNT(DISTINCT) forms."
      ],
      "concept": "key-normalization",
      "reference": "https://www.postgresql.org/docs/current/functions-string.html"
    },
    {
      "prompt": [
        "주문을 dim_customer_history에 customer_id로만 조인하니 버전이 2개인 고객의 주문이 2행씩 나온다. 진단은?",
        "Joining orders to dim_customer_history on customer_id only returns 2 rows per order for customers with 2 versions. Diagnosis?"
      ],
      "choices": [
        [
          "주문 시점에 유효한 버전으로 제한하는 기간 조건이 빠졌다",
          "The join lacks a validity-range condition for the version valid at order time"
        ],
        [
          "주문 원천에 중복이 있다",
          "The orders source has duplicates"
        ],
        [
          "customer_id가 NULL이다",
          "customer_id is null"
        ],
        [
          "이력 테이블의 시간대가 틀렸다",
          "The history table's timezone is wrong"
        ]
      ],
      "explanation": [
        "이력 차원은 고객당 여러 행이 정상입니다. 키만으로 조인하면 모든 버전과 매칭됩니다.",
        "Several rows per customer is normal in a history dimension; joining on the key alone matches every version."
      ],
      "concept": "scd-join-validity",
      "reference": "https://docs.getdbt.com/docs/build/snapshots"
    },
    {
      "prompt": [
        "dbt의 order_id unique 테스트는 통과했는데 not_null은 40건 실패했다. unique가 통과한 이유는?",
        "dbt's unique test on order_id passes, yet not_null fails with 40 rows. Why did unique pass?"
      ],
      "choices": [
        [
          "unique 테스트는 NULL 값을 제외하고 중복을 센다",
          "The unique test excludes null values when counting duplicates"
        ],
        [
          "40건의 NULL이 서로 다른 값으로 저장됐다",
          "The 40 nulls are stored as different values"
        ],
        [
          "unique 테스트가 표본만 검사한다",
          "The unique test only checks a sample"
        ],
        [
          "not_null 결과가 잘못됐다",
          "The not_null result is wrong"
        ]
      ],
      "explanation": [
        "unique는 NULL이 아닌 값만 묶어 봅니다. 그래서 빈 키는 not_null로 따로 막아야 합니다.",
        "unique groups only non-null values, so missing keys must be caught separately by not_null."
      ],
      "concept": "unique-ignores-null",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "unique_key 없는 dbt 증분 모델이 WHERE loaded_at >= (SELECT max(loaded_at) FROM {{ this }})로 거른다. 이전 최대 loaded_at과 같은 행이 두 번 있다. 진단은?",
        "A dbt incremental model has no unique_key and filters loaded_at >= (SELECT max(loaded_at) FROM {{ this }}). Rows at the previous max loaded_at appear twice. Diagnosis?"
      ],
      "choices": [
        [
          "포함 경계(>=)로 다시 고른 행이 키 없이 그대로 덧붙었다",
          "The inclusive >= reselects boundary rows, and without a key they are appended"
        ],
        [
          "원천이 같은 행을 두 번 보냈다",
          "The source sent those rows twice"
        ],
        [
          "full refresh가 실행됐다",
          "A full refresh ran"
        ],
        [
          "merge가 잘못된 키로 갱신했다",
          "Merge updated using the wrong key"
        ]
      ],
      "explanation": [
        "중복이 정확히 이전 최댓값 시각에만 있다는 증거가 경계 재선택을 가리킵니다. 키가 없으니 append됩니다.",
        "Duplicates exactly at the prior max point to boundary reselection; with no key, rows append."
      ],
      "concept": "incremental-boundary-duplicates",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "전환율이 120%로 나온다. 분자는 orders의 COUNT(*), 분모는 sessions의 COUNT(DISTINCT visitor_id)다. 진단은?",
        "Conversion rate shows 120%. Numerator is COUNT(*) of orders; denominator is COUNT(DISTINCT visitor_id) of sessions. Diagnosis?"
      ],
      "choices": [
        [
          "분자는 주문 단위, 분모는 방문자 단위라 단위가 다르다",
          "Numerator is at order grain and denominator at visitor grain"
        ],
        [
          "분모에 NULL visitor_id가 섞였다",
          "Null visitor_ids are in the denominator"
        ],
        [
          "시간대 차이로 주문이 하루 밀렸다",
          "A timezone gap shifted orders by a day"
        ],
        [
          "orders에 PRIMARY KEY가 없다",
          "orders lacks a primary key"
        ]
      ],
      "explanation": [
        "한 방문자가 여러 번 주문하면 주문 수가 방문자 수를 넘습니다. 비율의 두 항은 같은 단위여야 합니다.",
        "A visitor can order more than once, so orders can exceed visitors; both terms need the same grain."
      ],
      "concept": "ratio-grain-mismatch",
      "reference": "https://www.postgresql.org/docs/current/functions-aggregate.html"
    }
  ]
} satisfies AuthoredLesson;
