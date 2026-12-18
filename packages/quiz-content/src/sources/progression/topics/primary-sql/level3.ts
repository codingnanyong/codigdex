import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "조인 석공이 길을 막고 있어요. 결과 표와 오류 메시지를 근거로 JOIN 쿼리의 잘못을 진단하세요.",
    "Join Mason blocks the path. Diagnose faulty JOIN queries from result tables and error messages."
  ],
  "example": "-- Assume PostgreSQL\ncustomers(id, name): (1,'ana') (2,'bo') (3,'cy')\norders(id, customer_id, total): (10,1,30) (11,1,20) (12,2,15)\nSELECT c.name, COUNT(o.id)\nFROM customers c JOIN orders o ON o.customer_id = c.id\nGROUP BY c.name;   -- ana 2, bo 1   (cy missing)",
  "questions": [
    {
      "prompt": [
        "customers(ana, bo, cy)와 orders(ana 2건, bo 1건)를 JOIN … ON o.customer_id = c.id로 묶어 고객별 COUNT(o.id)를 냈더니 cy가 없다. 원인은?",
        "customers (ana, bo, cy) and orders (ana 2, bo 1) are combined with JOIN … ON o.customer_id = c.id, then COUNT(o.id) per customer. cy is missing. Why?"
      ],
      "choices": [
        [
          "INNER JOIN이 주문 없는 고객 행을 버렸다. LEFT JOIN이 필요하다",
          "INNER JOIN dropped the customer with no orders; a LEFT JOIN is needed"
        ],
        [
          "COUNT가 0인 그룹은 항상 숨겨진다",
          "Groups whose COUNT is 0 are always hidden"
        ],
        [
          "GROUP BY가 마지막 그룹을 잘랐다",
          "GROUP BY cut off the last group"
        ],
        [
          "조인 조건을 ON 대신 WHERE에 써야 한다",
          "The join condition must be in WHERE instead of ON"
        ]
      ],
      "explanation": [
        "INNER JOIN은 양쪽에 짝이 있는 행만 남기므로 cy 행은 집계 전에 사라집니다. LEFT JOIN이면 cy가 NULL 짝과 함께 남아 COUNT(o.id)가 0이 됩니다.",
        "INNER JOIN keeps only matched rows, so cy vanishes before aggregation. With LEFT JOIN, cy stays with a NULL partner and COUNT(o.id) gives 0."
      ],
      "concept": "join-inner-drops-unmatched",
      "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN"
    },
    {
      "prompt": [
        "customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.total > 10 결과에 주문 없는 cy가 빠졌다. 원인은?",
        "customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.total > 10 drops cy, who has no orders. Why?"
      ],
      "choices": [
        [
          "WHERE가 o.total이 NULL인 행을 걸러 냈다. 조건을 ON으로 옮겨야 한다",
          "WHERE removed rows where o.total is NULL; move the condition into ON"
        ],
        [
          "LEFT JOIN은 주문 없는 고객을 원래 버린다",
          "LEFT JOIN always discards customers without orders"
        ],
        [
          "total에 인덱스가 없어 행이 누락됐다",
          "A missing index on total caused rows to be skipped"
        ],
        [
          "10이 정수가 아니라 문자열로 비교됐다",
          "10 was compared as a string instead of an integer"
        ]
      ],
      "explanation": [
        "WHERE는 조인이 끝난 뒤 적용되고, NULL > 10은 참이 아니라 cy 행이 제거됩니다. 오른쪽 테이블 조건을 ON에 두면 cy가 NULL 짝과 함께 남습니다.",
        "WHERE runs after the join, and NULL > 10 is not true, so cy's row is removed. Putting the right-table condition in ON keeps cy with a NULL partner."
      ],
      "concept": "left-join-where-filters-nulls",
      "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN"
    },
    {
      "prompt": [
        "customers c LEFT JOIN orders o … GROUP BY c.name에서 COUNT(*)를 썼더니 주문이 없는 cy가 1로 나온다. 원인은?",
        "With customers c LEFT JOIN orders o … GROUP BY c.name and COUNT(*), cy, who has no orders, shows 1. Why?"
      ],
      "choices": [
        [
          "COUNT(*)가 NULL로 채워진 조인 행도 셌다. COUNT(o.id)를 써야 한다",
          "COUNT(*) counted the NULL-extended join row; use COUNT(o.id)"
        ],
        [
          "cy에게 숨겨진 주문이 하나 있다",
          "cy has one hidden order"
        ],
        [
          "LEFT JOIN이 가짜 주문 행을 만들었다",
          "LEFT JOIN inserted a fake order row into orders"
        ],
        [
          "GROUP BY가 빈 그룹을 1로 바꾼다",
          "GROUP BY turns empty groups into 1"
        ]
      ],
      "explanation": [
        "LEFT JOIN은 cy에 대해 오른쪽이 NULL인 결과 행 하나를 만들고, COUNT(*)는 그 행을 셉니다. COUNT(o.id)는 NULL을 건너뛰어 0이 됩니다.",
        "LEFT JOIN produces one result row for cy with NULLs on the right, and COUNT(*) counts it. COUNT(o.id) skips NULLs and gives 0."
      ],
      "concept": "left-join-count-star",
      "reference": "https://www.postgresql.org/docs/current/functions-aggregate.html"
    },
    {
      "prompt": [
        "ana의 주문 10(30원), 11(20원). orders를 order_items에 조인한 뒤 SUM(o.total)을 구하니 ana가 80이다. 주문 10은 품목이 2개다. 원인은?",
        "ana has orders 10 (30) and 11 (20). After joining orders to order_items, SUM(o.total) gives ana 80. Order 10 has 2 items. Why?"
      ],
      "choices": [
        [
          "주문 10이 품목 수만큼 복제돼 30이 두 번 더해졌다",
          "Order 10 was duplicated per item, so 30 was added twice"
        ],
        [
          "SUM이 소수점 반올림 오류를 냈다",
          "SUM made a rounding error"
        ],
        [
          "주문 11이 조인에서 빠졌다",
          "Order 11 was dropped by the join"
        ],
        [
          "order_items의 인덱스가 오래돼 값이 틀렸다",
          "A stale index on order_items returned wrong values"
        ]
      ],
      "explanation": [
        "1:N 조인은 주문 행을 품목 수만큼 늘리므로 30+30+20=80이 됩니다. 품목을 먼저 집계한 뒤 조인하거나 주문 합계는 orders만으로 구해야 합니다.",
        "A 1:N join repeats each order once per item, giving 30+30+20 = 80. Aggregate the items before joining, or sum order totals from orders alone."
      ],
      "concept": "join-fanout-double-count",
      "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-GROUP"
    },
    {
      "prompt": [
        "SELECT id, name FROM customers c JOIN orders o ON o.customer_id = c.id 가 column reference \"id\" is ambiguous 오류를 낸다. 해결책은?",
        "SELECT id, name FROM customers c JOIN orders o ON o.customer_id = c.id fails with column reference \"id\" is ambiguous. What fixes it?"
      ],
      "choices": [
        [
          "c.id나 o.id처럼 테이블 별칭으로 열을 한정한다",
          "Qualify the column with a table alias, such as c.id or o.id"
        ],
        [
          "GROUP BY id를 추가한다",
          "Add GROUP BY id"
        ],
        [
          "JOIN을 LEFT JOIN으로 바꾼다",
          "Change JOIN to LEFT JOIN"
        ],
        [
          "orders 테이블의 이름을 바꾼다",
          "Rename the orders table"
        ]
      ],
      "explanation": [
        "두 테이블 모두 id 열이 있어 어느 쪽인지 알 수 없다는 오류입니다. 별칭으로 한정하면 해결되며, 조인 종류나 그룹화는 이 모호성과 관계없습니다.",
        "Both tables have an id column, so the reference is ambiguous. Qualifying it with an alias fixes it; join type and grouping do not resolve the ambiguity."
      ],
      "concept": "join-ambiguous-column",
      "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-TABLE-ALIASES"
    },
    {
      "prompt": [
        "SELECT c.name, o.id FROM customers c, orders o WHERE c.name = 'ana' 가 ana에 주문 10, 11, 12를 붙여 3행을 낸다. ana의 주문은 10, 11뿐이다. 원인은?",
        "SELECT c.name, o.id FROM customers c, orders o WHERE c.name = 'ana' returns ana with orders 10, 11 and 12. ana only owns 10 and 11. Why?"
      ],
      "choices": [
        [
          "두 테이블을 잇는 조건이 없어 모든 주문과 짝지어졌다",
          "No condition links the tables, so ana is paired with every order"
        ],
        [
          "주문 12의 customer_id가 잘못 저장됐다",
          "Order 12's customer_id was stored incorrectly"
        ],
        [
          "쉼표 조인은 LEFT JOIN처럼 동작한다",
          "A comma join behaves like a LEFT JOIN"
        ],
        [
          "WHERE가 이름을 대소문자 무시로 비교했다",
          "WHERE compared the name case-insensitively"
        ]
      ],
      "explanation": [
        "쉼표로 나열한 테이블은 조건이 없으면 모든 조합(교차 곱)이 됩니다. AND o.customer_id = c.id를 추가해야 하며, 주문 12의 데이터를 의심할 근거는 없습니다.",
        "Comma-listed tables form every combination (a cross product) unless a condition links them. Add AND o.customer_id = c.id; nothing suggests order 12's data is wrong."
      ],
      "concept": "join-missing-predicate-cross-product",
      "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN"
    },
    {
      "prompt": [
        "customers의 id는 1~3, orders의 id는 10~12다. customers c JOIN orders o ON o.id = c.id 가 0행을 돌려준다. 원인은?",
        "customers have ids 1–3 and orders have ids 10–12. customers c JOIN orders o ON o.id = c.id returns 0 rows. Why?"
      ],
      "choices": [
        [
          "주문 id를 고객 id와 비교했다. o.customer_id = c.id여야 한다",
          "It compared order ids with customer ids; it should be o.customer_id = c.id"
        ],
        [
          "INNER JOIN은 기본 키끼리는 조인할 수 없다",
          "INNER JOIN cannot join two primary keys"
        ],
        [
          "orders 테이블이 비어 있다",
          "The orders table is empty"
        ],
        [
          "id 열에 인덱스가 없다",
          "The id columns have no index"
        ]
      ],
      "explanation": [
        "두 id 범위가 겹치지 않으니 같은 값이 없어 결과가 비는 것이 당연합니다. 관계를 담은 열은 o.customer_id이고, 인덱스는 결과 행이 아니라 속도에만 영향을 줍니다.",
        "The two id ranges never overlap, so no pair is equal and the result is empty. The relating column is o.customer_id; indexes affect speed, not which rows match."
      ],
      "concept": "join-wrong-key-column",
      "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN"
    },
    {
      "prompt": [
        "orders.customer_id에 NULL인 행이 하나 있다. WHERE c.id NOT IN (SELECT customer_id FROM orders)가 주문 없는 cy까지 포함해 0행을 낸다. 원인은?",
        "orders.customer_id contains one NULL. WHERE c.id NOT IN (SELECT customer_id FROM orders) returns 0 rows, even for cy who has no orders. Why?"
      ],
      "choices": [
        [
          "목록의 NULL 때문에 NOT IN이 참이 아닌 NULL이 된다. NOT EXISTS를 쓴다",
          "The NULL in the list makes NOT IN yield NULL instead of true; use NOT EXISTS"
        ],
        [
          "하위 쿼리는 한 행만 돌려줄 수 있다",
          "A subquery may return only one row"
        ],
        [
          "cy의 id가 다른 타입으로 저장됐다",
          "cy's id is stored with a different type"
        ],
        [
          "NOT IN은 기본 키에 쓸 수 없다",
          "NOT IN cannot be used on a primary key"
        ]
      ],
      "explanation": [
        "3 <> NULL이 NULL이라 NOT IN 전체가 참이 될 수 없습니다. NOT EXISTS (… WHERE o.customer_id = c.id)나 NULL을 걸러낸 하위 쿼리는 cy를 올바르게 찾습니다.",
        "3 <> NULL is NULL, so the whole NOT IN can never be true. NOT EXISTS (… WHERE o.customer_id = c.id), or a subquery that filters out NULLs, finds cy correctly."
      ],
      "concept": "anti-join-not-in-null",
      "reference": "https://www.postgresql.org/docs/current/functions-subquery.html#FUNCTIONS-SUBQUERY-NOTIN"
    },
    {
      "prompt": [
        "… JOIN orders o ON … WHERE COUNT(o.id) >= 2 GROUP BY c.name 이 aggregate functions are not allowed in WHERE 오류를 낸다. 고치는 방법은?",
        "… JOIN orders o ON … WHERE COUNT(o.id) >= 2 GROUP BY c.name fails with aggregate functions are not allowed in WHERE. What fixes it?"
      ],
      "choices": [
        [
          "조건을 GROUP BY 뒤 HAVING COUNT(o.id) >= 2로 옮긴다",
          "Move it to HAVING COUNT(o.id) >= 2 after GROUP BY"
        ],
        [
          "COUNT(o.id)를 COUNT(*)로 바꾼다",
          "Change COUNT(o.id) to COUNT(*)"
        ],
        [
          "JOIN을 LEFT JOIN으로 바꾼다",
          "Change JOIN to LEFT JOIN"
        ],
        [
          "GROUP BY를 WHERE 앞으로 옮긴다",
          "Move GROUP BY before WHERE"
        ]
      ],
      "explanation": [
        "WHERE는 그룹이 만들어지기 전에 행마다 평가되므로 집계 값을 아직 모릅니다. 그룹별 집계 조건은 HAVING에 써야 하며, 절 순서는 문법상 바꿀 수 없습니다.",
        "WHERE is evaluated per row before groups exist, so aggregates aren't known yet. Group-level conditions belong in HAVING; clause order is fixed by the grammar."
      ],
      "concept": "aggregate-filter-having",
      "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-GROUP"
    },
    {
      "prompt": [
        "orders.customer_ref는 text, customers.id는 integer다. ON o.customer_ref = c.id 가 operator does not exist: text = integer 오류를 낸다. 진단은?",
        "orders.customer_ref is text and customers.id is integer. ON o.customer_ref = c.id fails with operator does not exist: text = integer. Diagnosis?"
      ],
      "choices": [
        [
          "두 열의 타입이 달라 비교할 수 없다. 명시적 변환이나 열 타입 수정이 필요하다",
          "The column types differ, so they can't be compared; add an explicit cast or fix the column type"
        ],
        [
          "customer_ref에 인덱스가 없다",
          "customer_ref has no index"
        ],
        [
          "customer_ref에 NULL이 있다",
          "customer_ref contains NULLs"
        ],
        [
          "LEFT JOIN이어야 한다",
          "It needs to be a LEFT JOIN"
        ]
      ],
      "explanation": [
        "오류 메시지가 text와 integer 사이의 = 연산자가 없다고 직접 알려 줍니다. 인덱스, NULL, 조인 종류는 이 오류를 만들지 않으며, 장기적으로는 참조 열을 같은 타입으로 맞추는 것이 좋습니다.",
        "The message states there is no = operator between text and integer. Indexes, NULLs or join type don't cause it; long term, give the referencing column the same type."
      ],
      "concept": "join-type-mismatch",
      "reference": "https://www.postgresql.org/docs/current/typeconv-oper.html"
    }
  ]
} satisfies AuthoredLesson;
