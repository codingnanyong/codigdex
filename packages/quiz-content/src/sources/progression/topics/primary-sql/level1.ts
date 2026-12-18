import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "쿼리 두더지가 길을 막고 있어요. 작은 표를 보고 SELECT/WHERE가 실제로 어떤 행을 돌려주는지 가려내세요.",
    "Query Mole blocks the path. Read small tables and tell which rows SELECT/WHERE actually returns."
  ],
  "example": "-- Assume PostgreSQL\norders\nid | customer | status   | total\n 1 | ana      | paid     | 30\n 2 | bo       | NULL     | 15\n 3 | ana      | refunded | 50\nSELECT customer FROM orders WHERE status = 'paid';  -- ana",
  "questions": [
    {
      "prompt": [
        "orders(customer, status) 테이블에서 status가 'paid'인 주문의 고객 이름만 가져오는 쿼리는?",
        "Which query returns only the customer names of orders whose status is 'paid' in orders(customer, status)?"
      ],
      "choices": [
        [
          "SELECT customer FROM orders WHERE status = 'paid'",
          "SELECT customer FROM orders WHERE status = 'paid'"
        ],
        [
          "SELECT customer FROM orders HAVING status = 'paid'",
          "SELECT customer FROM orders HAVING status = 'paid'"
        ],
        [
          "SELECT status = 'paid' FROM orders",
          "SELECT status = 'paid' FROM orders"
        ],
        [
          "SELECT customer FROM orders ORDER BY status = 'paid'",
          "SELECT customer FROM orders ORDER BY status = 'paid'"
        ]
      ],
      "explanation": [
        "WHERE는 행을 거른 뒤 열을 고릅니다. HAVING은 그룹을 거르는 절이라 GROUP BY 없이 이 열을 쓰면 오류가 나고, 나머지 둘은 모든 행을 돌려줍니다.",
        "WHERE filters rows before the columns are projected. HAVING filters groups, so using this column there without GROUP BY is an error. The other two return every row."
      ],
      "concept": "sql-where-row-filter",
      "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-WHERE"
    },
    {
      "prompt": [
        "status 값이 'paid', NULL, 'refunded'인 세 행에 WHERE status <> 'paid'를 적용하면 몇 행이 나오나?",
        "Three rows have status 'paid', NULL and 'refunded'. How many rows does WHERE status <> 'paid' return?"
      ],
      "choices": [
        [
          "1행 ('refunded'만)",
          "1 row (only 'refunded')"
        ],
        [
          "2행 (NULL과 'refunded')",
          "2 rows (NULL and 'refunded')"
        ],
        [
          "0행",
          "0 rows"
        ],
        [
          "3행 전부",
          "All 3 rows"
        ]
      ],
      "explanation": [
        "NULL <> 'paid'의 결과는 참이 아니라 NULL(알 수 없음)이고, WHERE는 참인 행만 남깁니다. NULL 행도 원하면 OR status IS NULL을 더해야 합니다.",
        "NULL <> 'paid' evaluates to NULL (unknown), not true, and WHERE keeps only true rows. Add OR status IS NULL if the NULL row is wanted."
      ],
      "concept": "sql-null-three-valued-comparison",
      "reference": "https://www.postgresql.org/docs/current/functions-comparison.html"
    },
    {
      "prompt": [
        "email이 NULL인 사용자를 찾으려 한다. 그런 행을 실제로 돌려주는 WHERE 조건은?",
        "You need users whose email is NULL. Which WHERE condition actually returns those rows?"
      ],
      "choices": [
        [
          "WHERE email IS NULL",
          "WHERE email IS NULL"
        ],
        [
          "WHERE email = NULL",
          "WHERE email = NULL"
        ],
        [
          "WHERE email = ''",
          "WHERE email = ''"
        ],
        [
          "WHERE email IN (NULL)",
          "WHERE email IN (NULL)"
        ]
      ],
      "explanation": [
        "= NULL과 IN (NULL)은 비교 결과가 NULL이라 어떤 행도 고르지 못합니다. ''는 NULL이 아닌 빈 문자열이라 다른 값입니다.",
        "= NULL and IN (NULL) compare to NULL, yield NULL, and select nothing. '' is an empty string, a real value distinct from NULL."
      ],
      "concept": "sql-is-null-predicate",
      "reference": "https://www.postgresql.org/docs/current/functions-comparison.html"
    },
    {
      "prompt": [
        "code 열 값이 'ab', 'abc', 'cab'이다. 'ab'와 'abc'는 고르고 'cab'은 고르지 않는 조건은?",
        "A code column holds 'ab', 'abc' and 'cab'. Which condition matches 'ab' and 'abc' but not 'cab'?"
      ],
      "choices": [
        [
          "code LIKE 'ab%'",
          "code LIKE 'ab%'"
        ],
        [
          "code LIKE '%ab%'",
          "code LIKE '%ab%'"
        ],
        [
          "code LIKE 'ab_'",
          "code LIKE 'ab_'"
        ],
        [
          "code LIKE 'ab*'",
          "code LIKE 'ab*'"
        ]
      ],
      "explanation": [
        "%는 0개 이상의 문자이므로 'ab%'는 'ab'도 맞춥니다. '%ab%'는 'cab'까지 맞추고, '_'는 정확히 한 글자라 'ab'를 놓치며, *는 LIKE에서 와일드카드가 아닙니다.",
        "% matches zero or more characters, so 'ab%' also matches 'ab'. '%ab%' also matches 'cab', '_' needs exactly one character so it misses 'ab', and * is not a LIKE wildcard."
      ],
      "concept": "sql-like-wildcards",
      "reference": "https://www.postgresql.org/docs/current/functions-matching.html#FUNCTIONS-LIKE"
    },
    {
      "prompt": [
        "WHERE status = 'paid' OR status = 'refunded' AND total > 40 은 어떤 행을 고르나?",
        "Which rows does WHERE status = 'paid' OR status = 'refunded' AND total > 40 select?"
      ],
      "choices": [
        [
          "모든 paid 주문 + total이 40을 넘는 refunded 주문",
          "All paid orders, plus refunded orders with total over 40"
        ],
        [
          "total이 40을 넘는 paid 또는 refunded 주문만",
          "Only paid or refunded orders with total over 40"
        ],
        [
          "paid이면서 동시에 refunded인 주문 (없음)",
          "Orders that are both paid and refunded (none)"
        ],
        [
          "상태와 무관하게 total이 40을 넘는 주문",
          "Any order with total over 40, whatever its status"
        ]
      ],
      "explanation": [
        "AND가 OR보다 먼저 묶이므로 paid OR (refunded AND total > 40)으로 해석됩니다. 두 번째 뜻을 원하면 (… OR …) AND total > 40처럼 괄호가 필요합니다.",
        "AND binds tighter than OR, so it reads as paid OR (refunded AND total > 40). The second meaning needs parentheses: (… OR …) AND total > 40."
      ],
      "concept": "sql-and-or-precedence",
      "reference": "https://www.postgresql.org/docs/current/sql-syntax-lexical.html#SQL-PRECEDENCE"
    },
    {
      "prompt": [
        "total 값이 10, 15, 30, 31인 네 행에 WHERE total BETWEEN 15 AND 30 을 쓰면 어떤 값이 남나?",
        "Four rows have total 10, 15, 30 and 31. Which values does WHERE total BETWEEN 15 AND 30 keep?"
      ],
      "choices": [
        [
          "15와 30",
          "15 and 30"
        ],
        [
          "15만",
          "Only 15"
        ],
        [
          "없음 (양 끝은 제외)",
          "None (both bounds excluded)"
        ],
        [
          "10, 15, 30, 31 전부",
          "All of 10, 15, 30 and 31"
        ]
      ],
      "explanation": [
        "BETWEEN a AND b는 a <= x AND x <= b와 같아 양 끝을 포함합니다. 끝을 빼려면 <와 >를 직접 써야 합니다.",
        "BETWEEN a AND b means a <= x AND x <= b, so both bounds are included. Use < and > explicitly to exclude them."
      ],
      "concept": "sql-between-inclusive",
      "reference": "https://www.postgresql.org/docs/current/functions-comparison.html"
    },
    {
      "prompt": [
        "orders의 (id, total)이 (1,30), (2,15), (3,50)일 때 SELECT id FROM orders ORDER BY total DESC LIMIT 1 의 결과는?",
        "orders has (id, total) = (1,30), (2,15), (3,50). What does SELECT id FROM orders ORDER BY total DESC LIMIT 1 return?"
      ],
      "choices": [
        [
          "3",
          "3"
        ],
        [
          "1",
          "1"
        ],
        [
          "2",
          "2"
        ],
        [
          "1, 2, 3 세 행",
          "Three rows: 1, 2, 3"
        ]
      ],
      "explanation": [
        "정렬이 먼저 적용되고 LIMIT가 그 결과의 첫 행만 남깁니다. total이 가장 큰 50의 id는 3입니다.",
        "Sorting is applied first, then LIMIT keeps the first row of the sorted result. The largest total, 50, belongs to id 3."
      ],
      "concept": "sql-order-then-limit",
      "reference": "https://www.postgresql.org/docs/current/queries-limit.html"
    },
    {
      "prompt": [
        "ORDER BY 없이 SELECT * FROM orders LIMIT 1 만 실행했다. 보장되는 것은?",
        "You run SELECT * FROM orders LIMIT 1 with no ORDER BY. What is guaranteed?"
      ],
      "choices": [
        [
          "최대 한 행이 나오지만 어떤 행인지는 보장되지 않는다",
          "At most one row, but which row is not guaranteed"
        ],
        [
          "항상 가장 먼저 삽입된 행이 나온다",
          "Always the first row ever inserted"
        ],
        [
          "항상 기본 키가 가장 작은 행이 나온다",
          "Always the row with the smallest primary key"
        ],
        [
          "항상 가장 최근에 수정된 행이 나온다",
          "Always the most recently modified row"
        ]
      ],
      "explanation": [
        "ORDER BY가 없으면 행 순서가 정해져 있지 않아 실행마다 다른 행이 나올 수 있습니다. 특정 행이 필요하면 ORDER BY로 고정해야 합니다.",
        "Without ORDER BY the row order is unspecified, so different runs may return different rows. Pin it with ORDER BY when a specific row matters."
      ],
      "concept": "sql-limit-unordered",
      "reference": "https://www.postgresql.org/docs/current/queries-limit.html"
    },
    {
      "prompt": [
        "status 값이 'paid', NULL, 'refunded'인 세 행에서 SELECT COUNT(*), COUNT(status) 의 결과는?",
        "Three rows have status 'paid', NULL and 'refunded'. What does SELECT COUNT(*), COUNT(status) return?"
      ],
      "choices": [
        [
          "3, 2",
          "3, 2"
        ],
        [
          "3, 3",
          "3, 3"
        ],
        [
          "2, 2",
          "2, 2"
        ],
        [
          "2, 3",
          "2, 3"
        ]
      ],
      "explanation": [
        "COUNT(*)는 행 자체를 세고, COUNT(열)은 그 열이 NULL이 아닌 행만 셉니다. 그래서 NULL 한 행만큼 차이가 납니다.",
        "COUNT(*) counts rows, while COUNT(column) counts only rows where that column is not NULL. They differ by the one NULL row."
      ],
      "concept": "sql-count-star-vs-column",
      "reference": "https://www.postgresql.org/docs/current/functions-aggregate.html"
    },
    {
      "prompt": [
        "customer 열 값이 'ana', 'bo', 'ana'인 세 행에서 SELECT DISTINCT customer FROM orders 의 결과는?",
        "Three rows have customer 'ana', 'bo' and 'ana'. What does SELECT DISTINCT customer FROM orders return?"
      ],
      "choices": [
        [
          "2행 (ana, bo)",
          "2 rows (ana, bo)"
        ],
        [
          "3행 (ana, bo, ana)",
          "3 rows (ana, bo, ana)"
        ],
        [
          "1행 (ana)",
          "1 row (ana)"
        ],
        [
          "GROUP BY가 없어 오류",
          "An error because GROUP BY is missing"
        ]
      ],
      "explanation": [
        "DISTINCT는 선택한 열 값이 같은 행을 하나로 합칩니다. GROUP BY 없이도 쓸 수 있으며, 등장 횟수와 상관없이 값마다 한 행이 남습니다.",
        "DISTINCT collapses rows whose selected values are equal. It needs no GROUP BY, and each value appears once regardless of how often it occurred."
      ],
      "concept": "sql-select-distinct",
      "reference": "https://www.postgresql.org/docs/current/sql-select.html#SQL-DISTINCT"
    }
  ]
} satisfies AuthoredLesson;
