import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 예제의 파일 패턴·분할·SQL 문법을 적용하고 실제 결과를 예측한다.",
    "Apply file patterns, partitioning and SQL syntax on small examples and predict actual results."
  ],
  "example": "FROM read_parquet('orders/*/*.parquet', hive_partitioning = true)\nSELECT year, count(*) WHERE year = 2024 GROUP BY ALL;\n-- orders/year=2023/a.parquet, orders/year=2024/b.parquet",
  "questions": [
    {
      "prompt": [
        "'logs/2024-*.parquet'와 맞는 파일이 셋이고 행 수가 100, 250, 50이다. SELECT count(*) FROM 'logs/2024-*.parquet'의 결과는?",
        "'logs/2024-*.parquet' matches three files with 100, 250 and 50 rows. What does SELECT count(*) FROM 'logs/2024-*.parquet' return?"
      ],
      "choices": [
        [
          "400",
          "400"
        ],
        [
          "100 (첫 파일만 읽음)",
          "100 (first file only)"
        ],
        [
          "250 (가장 큰 파일만 읽음)",
          "250 (largest file only)"
        ],
        [
          "여러 파일이라 오류",
          "An error, because several files match"
        ]
      ],
      "explanation": [
        "글롭 패턴은 맞는 모든 파일을 하나의 입력처럼 합쳐 읽는다. 첫 파일만 읽는다고 생각하면 결과를 과소 예측한다.",
        "A glob reads every matching file as one combined input. Assuming only the first file is read under-predicts the result."
      ],
      "concept": "glob-multiple-files",
      "reference": "https://duckdb.org/docs/stable/data/multiple_files/overview"
    },
    {
      "prompt": [
        "orders/year=2023/a.parquet(1,000행), orders/year=2024/b.parquet(600행)를 hive_partitioning=true로 읽고 WHERE year=2024로 count(*)하면?",
        "Reading orders/year=2023/a.parquet (1,000 rows) and orders/year=2024/b.parquet (600 rows) with hive_partitioning=true, what does count(*) WHERE year=2024 give?"
      ],
      "choices": [
        [
          "600이며 2023 파일은 경로 기준으로 건너뛸 수 있다",
          "600, and the 2023 file can be skipped based on its path"
        ],
        [
          "1600이며 폴더 이름은 열이 되지 않는다",
          "1600, because folder names never become columns"
        ],
        [
          "year 열이 없다는 오류",
          "An error saying column year does not exist"
        ],
        [
          "0, 분할 값은 항상 문자열이라 비교되지 않는다",
          "0, because partition values are always strings and never match"
        ]
      ],
      "explanation": [
        "hive_partitioning을 켜면 year=... 경로가 열이 되고, 필터로 맞지 않는 파일을 제외할 수 있다. 이 옵션이 없을 때의 동작과 혼동하지 말아야 한다.",
        "With hive_partitioning on, year=... paths become a column, and the filter can exclude non-matching files. Do not confuse this with behavior when the option is off."
      ],
      "concept": "hive-partition-pruning",
      "reference": "https://duckdb.org/docs/stable/data/partitioning/hive_partitioning"
    },
    {
      "prompt": [
        "sales의 region 값이 KR, US뿐일 때 COPY sales TO 'out' (FORMAT parquet, PARTITION_BY (region)); 의 결과 구조는?",
        "sales has only region values KR and US. What layout does COPY sales TO 'out' (FORMAT parquet, PARTITION_BY (region)); produce?"
      ],
      "choices": [
        [
          "out/region=KR/와 out/region=US/ 하위 폴더에 파일이 생긴다",
          "Files under out/region=KR/ and out/region=US/ subfolders"
        ],
        [
          "region 열을 가진 out.parquet 파일 하나",
          "A single out.parquet file containing a region column"
        ],
        [
          "out_KR.parquet와 out_US.parquet 두 파일",
          "Two files named out_KR.parquet and out_US.parquet"
        ],
        [
          "행마다 하나씩 폴더가 생긴다",
          "One folder per row"
        ]
      ],
      "explanation": [
        "PARTITION_BY는 Hive 방식의 키=값 폴더로 나눠 쓴다. 파일 하나나 이름 접미사로 나뉜다고 예측하기 쉽지만 틀렸다.",
        "PARTITION_BY writes Hive-style key=value folders. Predicting a single file or name suffixes is a common mistake."
      ],
      "concept": "partitioned-write",
      "reference": "https://duckdb.org/docs/stable/data/partitioning/partitioned_writes"
    },
    {
      "prompt": [
        "users는 5행이고 email이 NULL인 행이 2개다. SELECT count(*), count(email) FROM users; 의 결과는?",
        "users has 5 rows, 2 with NULL email. What does SELECT count(*), count(email) FROM users; return?"
      ],
      "choices": [
        [
          "5, 3",
          "5, 3"
        ],
        [
          "5, 5",
          "5, 5"
        ],
        [
          "3, 3",
          "3, 3"
        ],
        [
          "3, 5",
          "3, 5"
        ]
      ],
      "explanation": [
        "count(*)는 모든 행을, count(열)은 그 열이 NULL이 아닌 행만 센다. 두 함수가 같다고 보면 5, 5로 잘못 예측한다.",
        "count(*) counts all rows; count(column) counts only rows where that column is non-NULL. Treating them as equal wrongly predicts 5, 5."
      ],
      "concept": "count-null-semantics",
      "reference": "https://duckdb.org/docs/stable/sql/functions/aggregates"
    },
    {
      "prompt": [
        "행 (KR,A),(KR,A),(KR,B),(US,A)에 SELECT region, product, sum(qty) FROM t GROUP BY ALL; 을 실행하면 결과 행 수는?",
        "For rows (KR,A),(KR,A),(KR,B),(US,A), how many rows does SELECT region, product, sum(qty) FROM t GROUP BY ALL; return?"
      ],
      "choices": [
        [
          "3 (region, product 조합별)",
          "3 (one per region, product pair)"
        ],
        [
          "2 (region별)",
          "2 (one per region)"
        ],
        [
          "4 (원본 행마다)",
          "4 (one per input row)"
        ],
        [
          "1 (전체 합계)",
          "1 (a grand total)"
        ]
      ],
      "explanation": [
        "GROUP BY ALL은 집계가 아닌 SELECT 열 전부(region, product)로 묶는다. 첫 열로만 묶는다고 보면 2행으로 잘못 계산한다.",
        "GROUP BY ALL groups by every non-aggregate SELECT column (region, product). Assuming it groups only by the first column gives a wrong 2."
      ],
      "concept": "group-by-all",
      "reference": "https://duckdb.org/docs/stable/sql/query_syntax/groupby"
    },
    {
      "prompt": [
        "users 열이 id, name, ssn, city일 때 SELECT * EXCLUDE (ssn) FROM users; 의 결과 열은?",
        "users has columns id, name, ssn, city. Which columns does SELECT * EXCLUDE (ssn) FROM users; return?"
      ],
      "choices": [
        [
          "id, name, city",
          "id, name, city"
        ],
        [
          "ssn만",
          "Only ssn"
        ],
        [
          "id, name, ssn, city (ssn 값만 NULL)",
          "id, name, ssn, city with ssn values set to NULL"
        ],
        [
          "ssn이 NULL인 행만 제외한 모든 열",
          "All columns, excluding rows where ssn is NULL"
        ]
      ],
      "explanation": [
        "EXCLUDE는 * 확장에서 지정한 열을 뺀다. 행을 거르거나 값을 비우는 동작이 아니다.",
        "EXCLUDE removes the named column from the * expansion. It does not filter rows or blank values."
      ],
      "concept": "star-exclude",
      "reference": "https://duckdb.org/docs/stable/sql/expressions/star"
    },
    {
      "prompt": [
        "d/a.parquet(10행), d/b.parquet(4행)에 SELECT filename, count(*) FROM read_parquet('d/*.parquet', filename = true) GROUP BY filename; 의 결과는?",
        "For d/a.parquet (10 rows) and d/b.parquet (4 rows), what does SELECT filename, count(*) FROM read_parquet('d/*.parquet', filename = true) GROUP BY filename; return?"
      ],
      "choices": [
        [
          "파일별 두 행: a는 10, b는 4",
          "Two rows: 10 for a, 4 for b"
        ],
        [
          "filename 열이 없다는 오류",
          "An error that column filename does not exist"
        ],
        [
          "한 행: 'd/*.parquet', 14",
          "One row: 'd/*.parquet', 14"
        ],
        [
          "두 행 모두 14",
          "Two rows, each 14"
        ]
      ],
      "explanation": [
        "filename=true는 각 행에 원본 파일 경로 열을 붙여 파일별 집계를 가능하게 한다. 패턴 문자열 하나가 들어간다고 생각하면 틀린다.",
        "filename=true adds each row's source file path, enabling per-file counts. It does not insert the single pattern string."
      ],
      "concept": "filename-column",
      "reference": "https://duckdb.org/docs/stable/data/multiple_files/overview"
    },
    {
      "prompt": [
        "기본 DB에서 ATTACH 'sales.duckdb' AS s; 를 실행했다(USE는 안 함). sales.duckdb의 orders 표를 조회하는 방법은?",
        "In the default database you run ATTACH 'sales.duckdb' AS s; (no USE). How do you query its orders table?"
      ],
      "choices": [
        [
          "SELECT * FROM s.orders;",
          "SELECT * FROM s.orders;"
        ],
        [
          "SELECT * FROM orders; (자동으로 s에서 찾음)",
          "SELECT * FROM orders; (it searches s automatically)"
        ],
        [
          "SELECT * FROM 'sales.duckdb'.orders;",
          "SELECT * FROM 'sales.duckdb'.orders;"
        ],
        [
          "SELECT * FROM main.orders;",
          "SELECT * FROM main.orders;"
        ]
      ],
      "explanation": [
        "ATTACH한 DB는 별칭으로 한정해 참조한다. USE를 하지 않았다면 이름만 쓰면 기본 DB에서 찾는다.",
        "An attached database is referenced through its alias. Without USE, a bare name resolves in the default database."
      ],
      "concept": "attach-alias",
      "reference": "https://duckdb.org/docs/stable/sql/statements/attach"
    },
    {
      "prompt": [
        "visits에 a의 방문 3건, b의 방문 2건이 있다. ... QUALIFY row_number() OVER (PARTITION BY user ORDER BY ts DESC) = 1 의 결과는?",
        "visits has 3 rows for user a and 2 for user b. What does ... QUALIFY row_number() OVER (PARTITION BY user ORDER BY ts DESC) = 1 return?"
      ],
      "choices": [
        [
          "사용자별 가장 최근 방문 1건씩, 총 2행",
          "The latest visit per user, 2 rows in total"
        ],
        [
          "전체에서 가장 최근 1행",
          "The single latest row overall"
        ],
        [
          "사용자별 가장 오래된 방문, 총 2행",
          "The oldest visit per user, 2 rows in total"
        ],
        [
          "WHERE에서 창 함수를 못 써 오류",
          "An error, since window functions are not allowed there"
        ]
      ],
      "explanation": [
        "QUALIFY는 창 함수 결과로 행을 거르며, PARTITION BY 단위로 번호를 매긴다. ts DESC이므로 1번은 가장 최근이다.",
        "QUALIFY filters on window results, numbering within each PARTITION BY group. With ts DESC, number 1 is the latest."
      ],
      "concept": "qualify-window",
      "reference": "https://duckdb.org/docs/stable/sql/query_syntax/qualify"
    },
    {
      "prompt": [
        "100만 행 표에 SELECT * FROM big USING SAMPLE 10%; 를 실행하면?",
        "On a 1,000,000-row table, what does SELECT * FROM big USING SAMPLE 10%; return?"
      ],
      "choices": [
        [
          "무작위로 고른 약 10만 행(정확한 수는 아닐 수 있음)",
          "About 100,000 randomly chosen rows (not necessarily exact)"
        ],
        [
          "항상 처음 10만 행",
          "Always the first 100,000 rows"
        ],
        [
          "정확히 10행",
          "Exactly 10 rows"
        ],
        [
          "매 실행마다 같은 행이 보장된다",
          "The same rows guaranteed every run"
        ]
      ],
      "explanation": [
        "백분율 표본은 무작위 추출이라 행 수가 대략적이다. LIMIT처럼 앞부분을 자르는 것으로 오해하기 쉽다.",
        "Percentage sampling is random, so the row count is approximate. It is easy to mistake it for a LIMIT that takes the first rows."
      ],
      "concept": "sampling",
      "reference": "https://duckdb.org/docs/stable/sql/samples"
    }
  ]
} satisfies AuthoredLesson;
