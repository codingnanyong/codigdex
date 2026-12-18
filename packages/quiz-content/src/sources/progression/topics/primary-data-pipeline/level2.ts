import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "변환 규칙으로 행·단위·집계 결과를 계산합니다.",
    "Apply transformation rules to rows, units and aggregates."
  ],
  "example": "raw amount_cents=1250 -> amount=12.50; normalize timestamps to UTC",
  "questions": [
    {
      "prompt": [
        "센트 금액 1250을 달러로 바꾸면?",
        "What is 1,250 cents converted to dollars?"
      ],
      "choices": [
        [
          "12.50",
          "12.50"
        ],
        [
          "125.00",
          "125.00"
        ],
        [
          "1.25",
          "1.25"
        ],
        [
          "1250.00",
          "1250.00"
        ]
      ],
      "explanation": [
        "100센트가 1달러입니다.",
        "One hundred cents equals one dollar."
      ],
      "concept": "transform-unit",
      "reference": "https://www.postgresql.org/docs/current/tutorial-agg.html"
    },
    {
      "prompt": [
        "값 [2, null, 4]에 대해 SQL AVG가 반환하는 값은?",
        "What does SQL AVG return for [2, null, 4]?"
      ],
      "choices": [
        [
          "3",
          "3"
        ],
        [
          "2",
          "2"
        ],
        [
          "6",
          "6"
        ],
        [
          "0",
          "0"
        ]
      ],
      "explanation": [
        "AVG는 null을 제외한 두 값을 평균냅니다.",
        "AVG averages the two non-null values."
      ],
      "concept": "transform-null-average",
      "reference": "https://www.postgresql.org/docs/current/tutorial-agg.html"
    },
    {
      "prompt": [
        "id=7의 v1, v2가 있고 최신 버전만 유지한다. 남는 것은?",
        "ID 7 has versions v1 and v2; keep only the newest version. What remains?"
      ],
      "choices": [
        [
          "v2 한 행",
          "One v2 row"
        ],
        [
          "v1 한 행",
          "One v1 row"
        ],
        [
          "두 행 모두",
          "Both rows"
        ],
        [
          "둘 다 삭제",
          "Neither row"
        ]
      ],
      "explanation": [
        "최신 버전이라는 선택 규칙을 적용합니다.",
        "Apply the newest-version selection rule."
      ],
      "concept": "transform-dedup-version",
      "reference": "https://www.postgresql.org/docs/current/tutorial-agg.html"
    },
    {
      "prompt": [
        "매출 A:10,A:20,B:5를 지역별 합산하면?",
        "Sum sales A:10, A:20, B:5 by region. What results?"
      ],
      "choices": [
        [
          "A=30, B=5",
          "A=30, B=5"
        ],
        [
          "A=15, B=5",
          "A=15, B=5"
        ],
        [
          "A=35, B=35",
          "A=35, B=35"
        ],
        [
          "A=20, B=5",
          "A=20, B=5"
        ]
      ],
      "explanation": [
        "동일 그룹의 금액을 더합니다.",
        "Add amounts within each group."
      ],
      "concept": "transform-group-sum",
      "reference": "https://www.postgresql.org/docs/current/tutorial-agg.html"
    },
    {
      "prompt": [
        "UTC+9의 2026-01-02 01:00을 UTC로 변환하면?",
        "Convert 2026-01-02 01:00 at UTC+9 to UTC."
      ],
      "choices": [
        [
          "2026-01-01 16:00",
          "2026-01-01 16:00"
        ],
        [
          "2026-01-02 10:00",
          "2026-01-02 10:00"
        ],
        [
          "2026-01-02 01:00",
          "2026-01-02 01:00"
        ],
        [
          "2026-01-01 01:00",
          "2026-01-01 01:00"
        ]
      ],
      "explanation": [
        "9시간을 빼며 날짜도 바뀝니다.",
        "Subtract nine hours, crossing the date boundary."
      ],
      "concept": "transform-timezone",
      "reference": "https://www.postgresql.org/docs/current/tutorial-agg.html"
    },
    {
      "prompt": [
        "지역 코드 ' kr '를 trim 후 대문자로 만들면?",
        "What results from trimming and uppercasing region code ' kr '?"
      ],
      "choices": [
        [
          "KR",
          "KR"
        ],
        [
          "K R",
          "K R"
        ],
        [
          "K-R",
          "K-R"
        ],
        [
          "K_R",
          "K_R"
        ]
      ],
      "explanation": [
        "공백 제거 후 문자 대소문자를 정규화합니다.",
        "Remove surrounding spaces, then normalize case."
      ],
      "concept": "transform-normalize",
      "reference": "https://www.postgresql.org/docs/current/tutorial-agg.html"
    },
    {
      "prompt": [
        "수량이 양수인 행만 남긴다. [-1,0,2]의 결과는?",
        "Keep only rows with positive quantity. What remains from [-1,0,2]?"
      ],
      "choices": [
        [
          "[2]",
          "[2]"
        ],
        [
          "[0,2]",
          "[0,2]"
        ],
        [
          "[-1,2]",
          "[-1,2]"
        ],
        [
          "[-1,0,2]",
          "[-1,0,2]"
        ]
      ],
      "explanation": [
        "양수 조건은 0도 제외합니다.",
        "Positive excludes zero as well."
      ],
      "concept": "transform-filter",
      "reference": "https://www.postgresql.org/docs/current/tutorial-agg.html"
    },
    {
      "prompt": [
        "주문 2행을 키가 각각 하나인 고객 테이블과 내부 조인한다. 둘 다 일치하면 행 수는?",
        "Two orders inner-join customers having one row per key. Both orders match. How many output rows?"
      ],
      "choices": [
        [
          "2",
          "2"
        ],
        [
          "1",
          "1"
        ],
        [
          "3",
          "3"
        ],
        [
          "4",
          "4"
        ]
      ],
      "explanation": [
        "각 주문은 고객 한 행과 결합됩니다.",
        "Each order matches one customer row."
      ],
      "concept": "transform-join-cardinality",
      "reference": "https://www.postgresql.org/docs/current/tutorial-agg.html"
    },
    {
      "prompt": [
        "SCD Type 2에서 고객 주소가 바뀌면?",
        "What happens when a customer's address changes under SCD Type 2?"
      ],
      "choices": [
        [
          "이전 기간을 닫고 새 이력 행 추가",
          "Close the old interval and add a history row"
        ],
        [
          "이전 행만 덮어쓰기",
          "Overwrite only the old row"
        ],
        [
          "고객의 모든 주문 삭제",
          "Delete every customer order"
        ],
        [
          "주소 변경을 무시",
          "Ignore the change"
        ]
      ],
      "explanation": [
        "Type 2는 유효 기간별 행으로 과거를 보존합니다.",
        "Type 2 preserves history in rows for distinct validity periods."
      ],
      "concept": "transform-scd2",
      "reference": "https://www.postgresql.org/docs/current/tutorial-agg.html"
    },
    {
      "prompt": [
        "원본 총액 100에서 취소 20을 제외하는 규칙이다. 변환 총액은?",
        "The rule excludes 20 of canceled sales from a raw total of 100. What is the result?"
      ],
      "choices": [
        [
          "80",
          "80"
        ],
        [
          "100",
          "100"
        ],
        [
          "120",
          "120"
        ],
        [
          "20",
          "20"
        ]
      ],
      "explanation": [
        "취소분을 합계에서 뺍니다.",
        "Subtract canceled sales from the total."
      ],
      "concept": "transform-cancel-exclude",
      "reference": "https://www.postgresql.org/docs/current/tutorial-agg.html"
    }
  ]
} satisfies AuthoredLesson;
