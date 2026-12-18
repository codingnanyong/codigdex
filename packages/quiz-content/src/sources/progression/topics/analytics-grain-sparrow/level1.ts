import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "행 하나가 무엇을 뜻하는지, 키와 관계 유형으로 테이블의 단위를 알아본다.",
    "Recognize a table's grain: what one row means, its key, and its relationship type."
  ],
  "example": "order_items\norder_id | line_no | sku | qty | amount\n1001     | 1       | A   | 2   | 20\n1001     | 2       | B   | 1   | 15\n1002     | 1       | A   | 1   | 10",
  "questions": [
    {
      "prompt": [
        "예시의 order_items에서 행 하나는 무엇을 나타내나요?",
        "In the example order_items table, what does one row represent?"
      ],
      "choices": [
        [
          "주문 안의 상품 한 줄(주문 항목)",
          "One product line within an order"
        ],
        [
          "주문 한 건",
          "One whole order"
        ],
        [
          "고객 한 명",
          "One customer"
        ],
        [
          "하루치 매출",
          "One day of sales"
        ]
      ],
      "explanation": [
        "주문 1001이 두 행에 나오므로 행은 주문이 아니라 주문 안의 한 줄입니다.",
        "Order 1001 appears on two rows, so a row is a line inside an order, not the order itself."
      ],
      "concept": "row-grain-definition",
      "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html",
      "includeExample": true
    },
    {
      "prompt": [
        "예시 order_items의 행을 유일하게 식별하는 열 조합은?",
        "Which column set uniquely identifies a row in the example order_items?"
      ],
      "choices": [
        [
          "(order_id, line_no)",
          "(order_id, line_no)"
        ],
        [
          "order_id 단독",
          "order_id alone"
        ],
        [
          "sku 단독",
          "sku alone"
        ],
        [
          "(sku, qty)",
          "(sku, qty)"
        ]
      ],
      "explanation": [
        "order_id는 1001이 반복되고 sku는 A가 반복됩니다. 주문과 줄 번호의 조합만 행마다 다릅니다.",
        "order_id repeats 1001 and sku repeats A; only order plus line number differs on every row."
      ],
      "concept": "composite-grain-key",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html",
      "includeExample": true
    },
    {
      "prompt": [
        "orders(주문당 1행)와 order_items의 관계는?",
        "What is the relationship between orders (one row per order) and order_items?"
      ],
      "choices": [
        [
          "주문 1건에 항목 여러 건(일대다)",
          "One order to many items (one-to-many)"
        ],
        [
          "항목 1건에 주문 여러 건",
          "One item to many orders"
        ],
        [
          "주문마다 항목이 정확히 1건(일대일)",
          "Exactly one item per order (one-to-one)"
        ],
        [
          "두 테이블 사이에 정해진 관계가 없음",
          "No defined relationship between them"
        ]
      ],
      "explanation": [
        "항목은 주문 하나에 속하지만 주문은 여러 항목을 가질 수 있으므로 일대일이 아닙니다.",
        "Each item belongs to one order, but an order can have several items, so it is not one-to-one."
      ],
      "concept": "join-cardinality",
      "reference": "https://www.postgresql.org/docs/current/tutorial-join.html"
    },
    {
      "prompt": [
        "order_items에서 줄 수가 아니라 주문 수를 세는 식은?",
        "On order_items, which expression counts orders rather than lines?"
      ],
      "choices": [
        [
          "COUNT(DISTINCT order_id)",
          "COUNT(DISTINCT order_id)"
        ],
        [
          "COUNT(*)",
          "COUNT(*)"
        ],
        [
          "COUNT(line_no)",
          "COUNT(line_no)"
        ],
        [
          "SUM(qty)",
          "SUM(qty)"
        ]
      ],
      "explanation": [
        "COUNT(*)와 COUNT(line_no)는 줄을 세고 SUM(qty)는 수량입니다. 고유 order_id만 주문 수입니다.",
        "COUNT(*) and COUNT(line_no) count lines and SUM(qty) is units; only distinct order_id counts orders."
      ],
      "concept": "entity-vs-row-count",
      "reference": "https://www.postgresql.org/docs/current/functions-aggregate.html"
    },
    {
      "prompt": [
        "고객당 1행이고 지역·가입일 같은 설명 속성을 담는 테이블의 역할은?",
        "A table has one row per customer with descriptive attributes like region and signup date. What is its role?"
      ],
      "choices": [
        [
          "고객 차원 테이블",
          "A customer dimension table"
        ],
        [
          "주문 항목 사실 테이블",
          "An order-line fact table"
        ],
        [
          "일별 매출 스냅숏",
          "A daily sales snapshot"
        ],
        [
          "원시 클릭 이벤트 로그",
          "A raw click event log"
        ]
      ],
      "explanation": [
        "사실 테이블은 사건 단위로 행이 쌓이고, 개체를 설명하는 1행짜리 속성 테이블은 차원입니다.",
        "Fact tables add rows per event; a one-row-per-entity descriptive table is a dimension."
      ],
      "concept": "fact-vs-dimension",
      "reference": "https://docs.getdbt.com/docs/build/documentation"
    },
    {
      "prompt": [
        "SQL에서 PRIMARY KEY로 선언한 열이 보장하는 것은?",
        "What does declaring a column PRIMARY KEY guarantee in SQL?"
      ],
      "choices": [
        [
          "값이 유일하고 NULL이 아니다",
          "Values are unique and non-null"
        ],
        [
          "유일하지만 NULL은 허용한다",
          "Values are unique but may be null"
        ],
        [
          "NULL만 금지하고 중복은 허용한다",
          "Only nulls are forbidden; duplicates allowed"
        ],
        [
          "인덱스만 만들고 중복을 허용한다",
          "Only an index is created; duplicates allowed"
        ]
      ],
      "explanation": [
        "기본 키는 UNIQUE와 NOT NULL을 함께 강제합니다. 둘 중 하나만으로는 행을 식별할 수 없습니다.",
        "A primary key enforces both UNIQUE and NOT NULL; either one alone cannot identify a row."
      ],
      "concept": "primary-key-semantics",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
      "prompt": [
        "dbt에서 단일 열 기본 키의 단위를 확인하는 내장 일반 테스트 조합은?",
        "In dbt, which built-in generic tests together check a single-column primary key?"
      ],
      "choices": [
        [
          "unique와 not_null",
          "unique and not_null"
        ],
        [
          "accepted_values와 relationships",
          "accepted_values and relationships"
        ],
        [
          "relationships와 not_null",
          "relationships and not_null"
        ],
        [
          "accepted_values만",
          "accepted_values only"
        ]
      ],
      "explanation": [
        "unique는 중복을, not_null은 빈 키를 잡습니다. relationships는 참조 존재 여부라 유일성을 보지 않습니다.",
        "unique catches duplicates and not_null catches missing keys; relationships checks reference existence, not uniqueness."
      ],
      "concept": "dbt-key-tests",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "order_items.order_id에서 orders.order_id로 거는 dbt relationships 테스트가 확인하는 것은?",
        "A dbt relationships test from order_items.order_id to orders.order_id checks what?"
      ],
      "choices": [
        [
          "NULL이 아닌 order_id 값이 모두 orders에 존재한다",
          "Every non-null order_id value exists in orders"
        ],
        [
          "orders.order_id가 유일하다",
          "orders.order_id is unique"
        ],
        [
          "모든 주문에 항목이 하나 이상 있다",
          "Every order has at least one item"
        ],
        [
          "항목 금액 합이 주문 금액과 같다",
          "Item amounts sum to the order amount"
        ]
      ],
      "explanation": [
        "relationships는 자식 쪽 값이 부모에 있는지만 봅니다. 부모의 유일성이나 반대 방향은 확인하지 않습니다.",
        "It only checks that child values exist in the parent; not parent uniqueness or the reverse direction."
      ],
      "concept": "referential-integrity-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "모델 설명 중 단위(grain)를 가장 정확히 밝힌 것은?",
        "Which model description states the grain most precisely?"
      ],
      "choices": [
        [
          "주문 항목당 1행, (order_id, line_no)로 유일",
          "One row per order line, unique on (order_id, line_no)"
        ],
        [
          "주문 데이터가 들어 있음",
          "Contains order data"
        ],
        [
          "매일 쇼핑몰 원천에서 갱신됨",
          "Refreshed daily from the store source"
        ],
        [
          "재무팀용 매출 테이블",
          "Sales table for finance"
        ]
      ],
      "explanation": [
        "나머지는 내용·주기·사용자를 말할 뿐 행 하나의 뜻과 유일 키를 밝히지 않습니다.",
        "The others describe content, cadence or audience but not what one row means or its unique key."
      ],
      "concept": "grain-documentation",
      "reference": "https://docs.getdbt.com/docs/build/documentation"
    },
    {
      "prompt": [
        "dim_customer가 이력을 보존해 고객 지역이 바뀌면 새 행이 추가된다. 이제 행 하나의 뜻은?",
        "dim_customer keeps history: a region change adds a new row. What does one row now represent?"
      ],
      "choices": [
        [
          "유효 기간이 있는 고객의 한 버전",
          "One version of a customer valid for a time range"
        ],
        [
          "고객 한 명 전체(영구히 1행)",
          "One customer, always a single row"
        ],
        [
          "지역 하나",
          "One region"
        ],
        [
          "속성 없이 변경 이벤트만 기록",
          "Only a change event without attributes"
        ]
      ],
      "explanation": [
        "이력형 차원은 같은 고객이 여러 행을 가지므로 단위가 '고객'이 아니라 '고객 버전'입니다.",
        "A history-keeping dimension gives one customer several rows, so the grain is a customer version, not a customer."
      ],
      "concept": "scd-type2-grain",
      "reference": "https://docs.getdbt.com/docs/build/snapshots"
    }
  ]
} satisfies AuthoredLesson;
