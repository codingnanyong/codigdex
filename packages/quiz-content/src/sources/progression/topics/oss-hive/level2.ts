import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 예제 데이터와 문장으로 Hive 쿼리의 실제 결과를 예측하고 적용한다.",
    "Predict and apply actual Hive query results using small example data and statements."
  ],
  "example": "t:\n| region | qty  |\n| kr     | 10   |\n| kr     | 5    |\n| us     | 7    |\n| us     | NULL |",
  "questions": [
    {
      "prompt": [
        "events는 하루 하나씩 365개 dt 파티션(0을 채운 'YYYY-MM-DD' 문자열)이 있다. WHERE dt BETWEEN '2026-03-01' AND '2026-03-07'이면 몇 개 파티션을 읽을까?",
        "events has 365 daily dt partitions (zero-padded 'YYYY-MM-DD' strings). With WHERE dt BETWEEN '2026-03-01' AND '2026-03-07', how many partitions are read?"
      ],
      "choices": [
        [
          "7개",
          "7"
        ],
        [
          "6개",
          "6"
        ],
        [
          "1개",
          "1"
        ],
        [
          "365개",
          "365"
        ]
      ],
      "explanation": [
        "BETWEEN은 양 끝을 포함하므로 1일부터 7일까지 7개입니다. 파티션 열 조건이므로 나머지 파티션은 읽지 않습니다(pruning).",
        "BETWEEN includes both ends, giving days 1–7: seven partitions. Because the filter is on the partition column, the rest are pruned."
      ],
      "concept": "partition-pruning-range",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+Select"
    },
    {
      "prompt": [
        "qty 열 값이 10, 5, 7, NULL, NULL이다. COUNT(*)와 COUNT(qty)의 결과는?",
        "Column qty holds 10, 5, 7, NULL, NULL. What do COUNT(*) and COUNT(qty) return?"
      ],
      "choices": [
        [
          "5와 3",
          "5 and 3"
        ],
        [
          "5와 5",
          "5 and 5"
        ],
        [
          "3과 3",
          "3 and 3"
        ],
        [
          "3과 5",
          "3 and 5"
        ]
      ],
      "explanation": [
        "COUNT(*)는 모든 행을 세고, COUNT(qty)는 qty가 NULL이 아닌 행만 셉니다.",
        "COUNT(*) counts every row; COUNT(qty) counts only rows where qty is not NULL."
      ],
      "concept": "count-null-semantics",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+UDF"
    },
    {
      "prompt": [
        "us 지역의 qty가 7, NULL, 9일 때 AVG(qty)는?",
        "Region us has qty values 7, NULL, 9. What is AVG(qty)?"
      ],
      "choices": [
        [
          "8.0",
          "8.0"
        ],
        [
          "약 5.33",
          "About 5.33"
        ],
        [
          "NULL",
          "NULL"
        ],
        [
          "16",
          "16"
        ]
      ],
      "explanation": [
        "AVG는 NULL을 제외하고 (7+9)/2를 계산합니다. NULL을 0으로 셈해 3으로 나누면 5.33이 되는데, 이것이 흔한 오답입니다.",
        "AVG ignores NULL and computes (7+9)/2. Treating NULL as 0 and dividing by 3 gives the tempting wrong 5.33."
      ],
      "concept": "avg-ignores-null",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+UDF"
    },
    {
      "prompt": [
        "t에 dt=d1, d2, d3 파티션이 있다. INSERT OVERWRITE TABLE t PARTITION (dt='d2') SELECT ...를 실행하면?",
        "t has partitions dt=d1, d2, d3. INSERT OVERWRITE TABLE t PARTITION (dt='d2') SELECT ... runs. What is the result?"
      ],
      "choices": [
        [
          "d2만 새 결과로 바뀌고 d1, d3은 그대로다",
          "Only d2 is replaced; d1 and d3 are unchanged"
        ],
        [
          "모든 파티션이 새 행으로 교체된다",
          "All partitions are replaced by the new rows"
        ],
        [
          "새 행이 d2의 기존 행 뒤에 추가된다",
          "New rows are appended after d2's existing rows"
        ],
        [
          "d2가 교체되고 d1, d3은 삭제된다",
          "d2 is replaced, and d1 and d3 are deleted"
        ]
      ],
      "explanation": [
        "정적 파티션을 지정한 OVERWRITE는 그 파티션만 교체합니다. 기존 행 뒤에 추가하는 것은 INSERT INTO의 동작입니다.",
        "OVERWRITE with a static partition replaces only that partition. Appending is what INSERT INTO does."
      ],
      "concept": "insert-overwrite-static-partition",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DML"
    },
    {
      "prompt": [
        "nonstrict 모드에서 INSERT OVERWRITE TABLE sales PARTITION (region) SELECT item, qty, region FROM staging을 실행한다. staging의 region은 kr, us, jp다. 기록되는 파티션은?",
        "In nonstrict mode, INSERT OVERWRITE TABLE sales PARTITION (region) SELECT item, qty, region FROM staging runs. staging has regions kr, us, jp. Which partitions are written?"
      ],
      "choices": [
        [
          "region=kr, region=us, region=jp",
          "region=kr, region=us and region=jp"
        ],
        [
          "이름이 region인 파티션 하나",
          "A single partition named region"
        ],
        [
          "알파벳 순 첫 값인 region=jp만",
          "Only region=jp, the first value alphabetically"
        ],
        [
          "없음 — 동적 파티션은 항상 정적 값이 필요하다",
          "None; dynamic partitions always need a static value"
        ]
      ],
      "explanation": [
        "동적 파티션은 SELECT 마지막 열의 값마다 파티션을 만듭니다. 정적 값이 반드시 필요한 것은 strict 모드일 때뿐입니다.",
        "Dynamic partitioning creates a partition for each value of the last SELECT column. A static value is required only in strict mode."
      ],
      "concept": "dynamic-partition-insert",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/DynamicPartitions"
    },
    {
      "prompt": [
        "Hive에서 SELECT 7 / 2;의 결과는?",
        "In Hive, what does SELECT 7 / 2; return?"
      ],
      "choices": [
        [
          "3.5",
          "3.5"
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
          "정수 나눗셈 오류",
          "An integer-division error"
        ]
      ],
      "explanation": [
        "Hive의 / 연산자는 정수끼리 나눠도 DOUBLE을 돌려줍니다. 몫만 원하면 7 DIV 2(결과 3)를 써야 합니다.",
        "Hive's / returns DOUBLE even for two integers. For an integer quotient use 7 DIV 2, which gives 3."
      ],
      "concept": "division-returns-double",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+UDF"
    },
    {
      "prompt": [
        "학생 10명, 반 3개이고 한 반은 1등이 두 명 동점이다. ROW_NUMBER() OVER (PARTITION BY class ORDER BY score DESC) AS rn 후 rn = 1만 남기면 몇 행일까?",
        "10 students in 3 classes; one class has two students tied for top. After ROW_NUMBER() OVER (PARTITION BY class ORDER BY score DESC) AS rn, keeping rn = 1 returns how many rows?"
      ],
      "choices": [
        [
          "3행",
          "3"
        ],
        [
          "4행",
          "4"
        ],
        [
          "10행",
          "10"
        ],
        [
          "1행",
          "1"
        ]
      ],
      "explanation": [
        "ROW_NUMBER는 동점이어도 반마다 1, 2, …를 하나씩 매기므로 반당 정확히 한 행입니다. 동점을 모두 1로 매기는 것은 RANK입니다.",
        "ROW_NUMBER numbers rows 1, 2, … per class even with ties, so exactly one row per class. Giving all tied rows 1 is RANK."
      ],
      "concept": "row-number-per-group",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+WindowingAndAnalytics"
    },
    {
      "prompt": [
        "orders는 4행이고 그중 1행의 customer_id가 customers(키 중복 없음)에 없다. orders LEFT OUTER JOIN customers의 결과는?",
        "orders has 4 rows; one customer_id has no match in customers (keys are unique). What does orders LEFT OUTER JOIN customers return?"
      ],
      "choices": [
        [
          "4행이며 매칭 없는 행의 customers 열은 NULL",
          "4 rows; the unmatched row has NULL customer columns"
        ],
        [
          "매칭된 3행만",
          "Only the 3 matched rows"
        ],
        [
          "5행",
          "5 rows"
        ],
        [
          "매칭되지 않는 키 때문에 오류",
          "An error because a key has no match"
        ]
      ],
      "explanation": [
        "LEFT OUTER JOIN은 왼쪽 행을 모두 유지하고, 짝이 없는 오른쪽 열은 NULL로 채웁니다. 3행만 나오는 것은 INNER JOIN입니다.",
        "LEFT OUTER JOIN keeps every left row and fills missing right-side columns with NULL. Returning only 3 rows is INNER JOIN behavior."
      ],
      "concept": "left-outer-join-nulls",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+Joins"
    },
    {
      "prompt": [
        "예제 테이블 t(kr 10, kr 5, us 7, us NULL)에서 SELECT region, SUM(qty) FROM t GROUP BY region HAVING SUM(qty) > 8의 결과는?",
        "Using the example t (kr 10, kr 5, us 7, us NULL): what does SELECT region, SUM(qty) FROM t GROUP BY region HAVING SUM(qty) > 8 return?"
      ],
      "choices": [
        [
          "kr 15 한 행",
          "One row: kr 15"
        ],
        [
          "kr 15와 us 7",
          "kr 15 and us 7"
        ],
        [
          "kr 15와 us NULL",
          "kr 15 and us NULL"
        ],
        [
          "결과 없음",
          "No rows"
        ]
      ],
      "explanation": [
        "SUM은 NULL을 건너뛰므로 us는 7이 되고, 7은 8보다 크지 않아 제외됩니다. NULL 하나 때문에 합계 전체가 NULL이 되지는 않습니다.",
        "SUM skips NULL, so us totals 7, which is not greater than 8. A single NULL does not make the whole sum NULL."
      ],
      "concept": "group-by-having-sum",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+GroupBy",
      "includeExample": true
    },
    {
      "prompt": [
        "CSV 텍스트 테이블에 TBLPROPERTIES ('skip.header.line.count'='1')가 있다. 파일 3개에 각각 머리글 1줄과 데이터 100행이 있다. COUNT(*)는?",
        "A CSV text table has TBLPROPERTIES ('skip.header.line.count'='1'). Each of 3 files has 1 header line and 100 data rows. What is COUNT(*)?"
      ],
      "choices": [
        [
          "300",
          "300"
        ],
        [
          "303",
          "303"
        ],
        [
          "301",
          "301"
        ],
        [
          "100",
          "100"
        ]
      ],
      "explanation": [
        "머리글 건너뛰기는 파일마다 적용되므로 3개 머리글이 모두 빠집니다. 테이블 전체에서 한 줄만 건너뛴다고 생각하면 301이라는 오답이 나옵니다.",
        "The header skip applies to each file, so all three headers are excluded. Assuming only one line is skipped for the whole table gives the wrong 301."
      ],
      "concept": "skip-header-per-file",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL"
    }
  ]
} satisfies AuthoredLesson;
