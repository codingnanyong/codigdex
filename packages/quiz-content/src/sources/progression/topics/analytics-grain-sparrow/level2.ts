import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 데이터로 조인·집계·시간 경계의 결과를 직접 계산해 예측한다.",
    "Predict join, aggregation and time-boundary results by computing them on small data."
  ],
  "example": "orders(order_id, shipping_fee): (1,5), (2,5), (3,5)\nitems(order_id, amount):        (1,10), (1,20), (2,30)\n\nSELECT SUM(o.shipping_fee)\nFROM orders o JOIN items i ON i.order_id = o.order_id;",
  "questions": [
    {
      "prompt": [
        "예시 쿼리(내부 조인 후 shipping_fee 합계)의 결과는?",
        "What does the example query (inner join, then SUM of shipping_fee) return?"
      ],
      "choices": [
        [
          "15",
          "15"
        ],
        [
          "10",
          "10"
        ],
        [
          "5",
          "5"
        ],
        [
          "60",
          "60"
        ]
      ],
      "explanation": [
        "주문 1은 항목 2개로 2행, 주문 2는 1행, 주문 3은 빠집니다. 5×3=15로, 실제 해당 배송비 10보다 부풀었습니다.",
        "Order 1 yields 2 rows, order 2 one, order 3 none: 5×3=15, inflated over the true 10."
      ],
      "concept": "fan-out-inflation",
      "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html",
      "includeExample": true
    },
    {
      "prompt": [
        "예시 데이터에서 orders LEFT JOIN items의 결과 행 수는?",
        "With the example data, how many rows does orders LEFT JOIN items return?"
      ],
      "choices": [
        [
          "4",
          "4"
        ],
        [
          "3",
          "3"
        ],
        [
          "5",
          "5"
        ],
        [
          "6",
          "6"
        ]
      ],
      "explanation": [
        "매칭된 3행에 더해, 항목이 없는 주문 3이 NULL과 함께 1행으로 남아 4행입니다.",
        "Three matched rows plus order 3, which has no items, kept once with NULLs: 4 rows."
      ],
      "concept": "left-join-row-count",
      "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html",
      "includeExample": true
    },
    {
      "prompt": [
        "주문당 1행을 유지하며 항목 금액 합계를 붙이는 방법은?",
        "How do you keep one row per order while adding the item amount total?"
      ],
      "choices": [
        [
          "items를 order_id별로 먼저 합산한 CTE를 orders에 LEFT JOIN",
          "Aggregate items by order_id in a CTE, then LEFT JOIN it to orders"
        ],
        [
          "조인 후 SELECT DISTINCT *",
          "Join first, then SELECT DISTINCT *"
        ],
        [
          "조인 후 shipping_fee를 COUNT로 나눔",
          "Join first, then divide shipping_fee by COUNT"
        ],
        [
          "amount 열로 조인",
          "Join on the amount column"
        ]
      ],
      "explanation": [
        "집계가 주문 단위가 되어 일대일 조인이 됩니다. DISTINCT는 금액이 다른 행을 합치지 못합니다.",
        "Pre-aggregating makes the join one-to-one; DISTINCT cannot merge rows whose amounts differ."
      ],
      "concept": "aggregate-before-join",
      "reference": "https://www.postgresql.org/docs/current/queries-with.html"
    },
    {
      "prompt": [
        "오늘 이벤트의 user_id가 u1,u1,u2,u3,u3,u3이다. COUNT(*)와 COUNT(DISTINCT user_id)의 결과는?",
        "Today's events have user_id u1,u1,u2,u3,u3,u3. What do COUNT(*) and COUNT(DISTINCT user_id) return?"
      ],
      "choices": [
        [
          "6과 3",
          "6 and 3"
        ],
        [
          "3과 6",
          "3 and 6"
        ],
        [
          "6과 6",
          "6 and 6"
        ],
        [
          "3과 3",
          "3 and 3"
        ]
      ],
      "explanation": [
        "COUNT(*)는 이벤트 행 6개를, DISTINCT는 사용자 3명을 셉니다.",
        "COUNT(*) counts 6 event rows; the DISTINCT form counts 3 users."
      ],
      "concept": "event-vs-entity-count",
      "reference": "https://www.postgresql.org/docs/current/functions-aggregate.html"
    },
    {
      "prompt": [
        "timestamptz 값 2026-03-01 23:30 UTC를 AT TIME ZONE 'Asia/Seoul'(UTC+9)로 바꾼 뒤 날짜만 취하면?",
        "A timestamptz 2026-03-01 23:30 UTC is converted AT TIME ZONE 'Asia/Seoul' (UTC+9), then cast to date. Result?"
      ],
      "choices": [
        [
          "2026-03-02",
          "2026-03-02"
        ],
        [
          "2026-03-01",
          "2026-03-01"
        ],
        [
          "2026-02-28",
          "2026-02-28"
        ],
        [
          "2026-03-03",
          "2026-03-03"
        ]
      ],
      "explanation": [
        "23:30에 9시간을 더하면 다음 날 08:30이므로 서울 기준 날짜는 3월 2일입니다.",
        "Adding 9 hours to 23:30 gives 08:30 the next day, so the Seoul date is March 2."
      ],
      "concept": "timezone-date-boundary",
      "reference": "https://www.postgresql.org/docs/current/functions-datetime.html"
    },
    {
      "prompt": [
        "PostgreSQL에서 date_trunc('week', DATE '2026-03-04')(수요일)의 결과 날짜는?",
        "In PostgreSQL, what date does date_trunc('week', DATE '2026-03-04') (a Wednesday) return?"
      ],
      "choices": [
        [
          "2026-03-02(월요일)",
          "2026-03-02 (Monday)"
        ],
        [
          "2026-03-01(일요일)",
          "2026-03-01 (Sunday)"
        ],
        [
          "2026-03-04(그대로)",
          "2026-03-04 (unchanged)"
        ],
        [
          "2026-02-23(전주 월요일)",
          "2026-02-23 (previous Monday)"
        ]
      ],
      "explanation": [
        "date_trunc의 week는 ISO 8601처럼 월요일에 시작합니다. 일요일 시작 주간과 다릅니다.",
        "date_trunc's week starts on Monday per ISO 8601, unlike Sunday-start week conventions."
      ],
      "concept": "week-start-convention",
      "reference": "https://www.postgresql.org/docs/current/functions-datetime.html"
    },
    {
      "prompt": [
        "created_at(타임스탬프, 소수 초 포함)으로 3월 전체만 정확히 고르는 조건은?",
        "created_at is a timestamp with fractional seconds. Which filter selects exactly all of March?"
      ],
      "choices": [
        [
          "created_at >= '2026-03-01' AND created_at < '2026-04-01'",
          "created_at >= '2026-03-01' AND created_at < '2026-04-01'"
        ],
        [
          "created_at BETWEEN '2026-03-01' AND '2026-03-31'",
          "created_at BETWEEN '2026-03-01' AND '2026-03-31'"
        ],
        [
          "created_at BETWEEN '2026-03-01' AND '2026-04-01'",
          "created_at BETWEEN '2026-03-01' AND '2026-04-01'"
        ],
        [
          "created_at > '2026-03-01' AND created_at <= '2026-03-31'",
          "created_at > '2026-03-01' AND created_at <= '2026-03-31'"
        ]
      ],
      "explanation": [
        "'2026-03-31'은 자정이라 31일 낮이 빠지고, '04-01'까지 BETWEEN이면 4월 1일 0시가 포함됩니다. 반개구간이 안전합니다.",
        "'2026-03-31' means midnight, missing most of the 31st; BETWEEN to '04-01' includes April 1 00:00. Half-open ranges are exact."
      ],
      "concept": "half-open-time-window",
      "reference": "https://www.postgresql.org/docs/current/functions-comparison.html"
    },
    {
      "prompt": [
        "행이 (e1, 10:00), (e1, 10:05), (e2, 10:01)이다. ROW_NUMBER() OVER (PARTITION BY event_id ORDER BY loaded_at DESC) = 1로 거르면 남는 행은?",
        "Rows: (e1,10:00), (e1,10:05), (e2,10:01). Filtering ROW_NUMBER() OVER (PARTITION BY event_id ORDER BY loaded_at DESC) = 1 keeps?"
      ],
      "choices": [
        [
          "(e1, 10:05)와 (e2, 10:01)",
          "(e1, 10:05) and (e2, 10:01)"
        ],
        [
          "(e1, 10:00)와 (e2, 10:01)",
          "(e1, 10:00) and (e2, 10:01)"
        ],
        [
          "(e1, 10:05)만",
          "Only (e1, 10:05)"
        ],
        [
          "세 행 모두",
          "All three rows"
        ]
      ],
      "explanation": [
        "event_id별로 최신 적재 행에 1이 붙습니다. e2도 자기 파티션에서 1번이므로 남습니다.",
        "Each event_id's latest load gets 1; e2 is also number 1 in its own partition, so it stays."
      ],
      "concept": "window-dedup-latest",
      "reference": "https://www.postgresql.org/docs/current/tutorial-window.html"
    },
    {
      "prompt": [
        "매장 A는 주문 2건 평균 10, 매장 B는 주문 8건 평균 20이다. 전체 주문당 평균 금액은?",
        "Store A has 2 orders averaging 10; store B has 8 orders averaging 20. What is the overall average order value?"
      ],
      "choices": [
        [
          "18",
          "18"
        ],
        [
          "15",
          "15"
        ],
        [
          "20",
          "20"
        ],
        [
          "30",
          "30"
        ]
      ],
      "explanation": [
        "(2×10+8×20)/10=18입니다. 매장 평균의 평균 15는 주문 수 차이를 무시합니다.",
        "(2×10 + 8×20)/10 = 18; the average of store averages, 15, ignores the different order counts."
      ],
      "concept": "average-of-averages",
      "reference": "https://www.postgresql.org/docs/current/functions-aggregate.html"
    },
    {
      "prompt": [
        "dbt 증분 모델이 unique_key='order_id'(merge 지원 어댑터)다. 기존 주문 7은 pending, 새 배치의 주문 7은 shipped다. 실행 후 결과는?",
        "A dbt incremental model has unique_key='order_id' on a merge-capable adapter. Existing order 7 is pending; the new batch has order 7 shipped. Result?"
      ],
      "choices": [
        [
          "주문 7이 1행이며 shipped로 갱신됨",
          "One row for order 7, updated to shipped"
        ],
        [
          "주문 7이 pending, shipped 2행",
          "Two rows for order 7: pending and shipped"
        ],
        [
          "새 행은 무시되고 pending 유지",
          "The new row is ignored; pending remains"
        ],
        [
          "테이블 전체가 처음부터 재생성됨",
          "The whole table is rebuilt from scratch"
        ]
      ],
      "explanation": [
        "unique_key가 있으면 같은 키의 기존 행이 갱신됩니다. 키가 없을 때만 그대로 덧붙여 2행이 됩니다.",
        "With unique_key, the existing row for that key is updated; only without a key would it append a second row."
      ],
      "concept": "incremental-unique-key",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    }
  ]
} satisfies AuthoredLesson;
