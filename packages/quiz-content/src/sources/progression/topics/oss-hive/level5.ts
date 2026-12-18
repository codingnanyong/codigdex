import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "저장 구조, 재실행 안전성, 성능, 정확성 제약을 함께 고려해 실행 가능한 Hive 계획과 검증 방법을 고른다.",
    "Weigh storage layout, rerun safety, performance and correctness together to choose an actionable Hive plan and its verification."
  ],
  "example": "| need          | constraint                  |\n| daily reports | filter by dt, 400 GB/day    |\n| user lookups  | user_id, 10M distinct       |\n| reruns        | must not duplicate rows     |",
  "questions": [
    {
      "prompt": [
        "원본 CSV 로그가 매일 /landing/dt=...에 쌓이고 다른 팀도 이 파일을 읽는다. 분석가는 최근 며칠을 dt로 빠르게 조회하고 싶다. 가장 알맞은 계획은?",
        "Raw CSV logs land daily under /landing/dt=..., and other teams also read those files. Analysts want fast scans of recent days by dt. Which plan fits best?"
      ],
      "choices": [
        [
          "원본은 EXTERNAL 파티션 테이블로 두고, dt별로 INSERT OVERWRITE해 ORC 관리형 테이블에 적재한 뒤 dt별 행 수를 비교한다",
          "Keep an EXTERNAL partitioned table on the raw files, INSERT OVERWRITE each dt into a managed ORC table, then compare row counts per dt"
        ],
        [
          "원본 테이블을 관리형으로 바꾸고, 변환 후 DROP해 공간을 아낀다",
          "Convert the raw table to managed and DROP it after conversion to save space"
        ],
        [
          "원본 CSV만 조회하고 ORDER BY로 속도를 높인다",
          "Query only the raw CSV and add ORDER BY for speed"
        ],
        [
          "매 실행마다 INSERT INTO로 파티션 없는 ORC 테이블 하나에 모두 넣는다",
          "INSERT INTO one unpartitioned ORC table on every run"
        ]
      ],
      "explanation": [
        "외부 테이블은 공유 원본을 보호하고, dt 파티션 ORC는 가지치기와 열 기반 읽기를 가능하게 하며, OVERWRITE는 재실행을 안전하게 만듭니다. 원본을 관리형으로 바꾸고 DROP하면 다른 팀의 파일까지 지워집니다.",
        "The external table protects the shared raw files, dt-partitioned ORC enables pruning and columnar reads, and OVERWRITE keeps reruns safe. Converting raw to managed and dropping it deletes the other teams' files."
      ],
      "concept": "raw-to-orc-pipeline",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+ORC"
    },
    {
      "prompt": [
        "사용자 1,000만 명, 매일 400GB가 쌓인다. 대부분의 쿼리는 dt로 거르고 가끔 user_id 조회도 있다. 테이블 설계와 검증 방법은?",
        "There are 10M users and 400 GB per day. Most queries filter by dt; some also look up user_id. Which table design and verification fit?"
      ],
      "choices": [
        [
          "dt로 파티션, user_id로 버킷하고 EXPLAIN에서 dt 가지치기를 확인한다",
          "Partition by dt, bucket by user_id, and confirm dt pruning in EXPLAIN"
        ],
        [
          "user_id로 파티션한다",
          "Partition by user_id"
        ],
        [
          "dt와 user_id로 함께 파티션한다",
          "Partition by both dt and user_id"
        ],
        [
          "파티션 없이 ORDER BY로 정렬해 저장한다",
          "Skip partitioning and store rows sorted with ORDER BY"
        ]
      ],
      "explanation": [
        "카디널리티가 높은 user_id로 파티션하면 디렉터리와 메타스토어 항목이 수백만 개로 폭증합니다. 주된 조건인 dt는 파티션으로, user_id는 고정된 수의 버킷으로 나누는 것이 맞습니다.",
        "Partitioning by high-cardinality user_id explodes into millions of directories and metastore entries. Partition by the main filter, dt, and spread user_id across a fixed number of buckets."
      ],
      "concept": "partition-vs-bucket-design",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL+BucketedTables"
    },
    {
      "prompt": [
        "버그를 고친 뒤 daily_summary(dt로 파티션)의 30일치를 원본에서 다시 계산한다. 재실행해도 중복되면 안 되고 다른 날짜는 그대로여야 한다. 계획은?",
        "After a bug fix, recompute 30 days of daily_summary (partitioned by dt) from raw. Reruns must not duplicate, and other days must stay intact. Which plan?"
      ],
      "choices": [
        [
          "WHERE로 30일만 골라 동적 dt INSERT OVERWRITE하고, dt별 행 수를 원본과 대조한다",
          "Dynamic-dt INSERT OVERWRITE restricted to the 30 days by WHERE, then compare per-dt counts with raw"
        ],
        [
          "30일치를 INSERT INTO로 넣고 나중에 중복을 제거한다",
          "INSERT INTO the 30 days and deduplicate later"
        ],
        [
          "테이블을 DROP하고 전체 기간을 다시 만든다",
          "DROP the table and rebuild the full history"
        ],
        [
          "dt 조건 없이 전체를 INSERT OVERWRITE한다",
          "INSERT OVERWRITE everything with no dt filter"
        ]
      ],
      "explanation": [
        "동적 OVERWRITE는 출력이 있는 30개 파티션만 교체하므로 다시 실행해도 같은 결과가 나오고 다른 날짜는 건드리지 않습니다. INSERT INTO는 재실행할 때마다 중복을 만듭니다.",
        "Dynamic OVERWRITE replaces only the 30 partitions that receive output, so reruns are repeatable and other days stay intact. INSERT INTO duplicates on every rerun."
      ],
      "concept": "idempotent-backfill",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/DynamicPartitions"
    },
    {
      "prompt": [
        "transactional이 아닌 외부 텍스트 테이블에서 특정 사용자 200명의 행을 지워야 한다. 다른 사용자 데이터는 유지해야 한다. 안전한 계획은?",
        "Rows for 200 specific users must be removed from a non-transactional external text table, keeping everyone else's data. Which plan is safe?"
      ],
      "choices": [
        [
          "대상 파티션을 그 사용자를 뺀 채 staging에 쓰고, 대상 ID 0건과 행 수를 검증한 뒤 INSERT OVERWRITE로 반영한다",
          "Write affected partitions minus those users to staging, verify zero target IDs and expected counts, then INSERT OVERWRITE them"
        ],
        [
          "DELETE FROM으로 해당 사용자를 바로 지운다",
          "Run DELETE FROM for those users directly"
        ],
        [
          "해당 사용자가 들어 있는 파티션을 모두 DROP한다",
          "DROP every partition containing those users"
        ],
        [
          "사용자를 걸러 내는 뷰를 만들어 조회를 그쪽으로 돌린다",
          "Create a view that filters them out and point queries at it"
        ]
      ],
      "explanation": [
        "transactional이 아닌 테이블에는 DELETE를 쓸 수 없고, 파티션을 DROP하면 다른 사용자 데이터까지 사라집니다. 뷰로 가리면 데이터는 여전히 남아 있습니다.",
        "DELETE is unsupported on a non-transactional table, and DROP PARTITION loses other users' rows. A view only hides the data, which remains stored."
      ],
      "concept": "non-acid-targeted-removal",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DML"
    },
    {
      "prompt": [
        "2TB 팩트 테이블을 20MB 차원 테이블과 조인한다. 세션에서 hive.auto.convert.join=false이고 EXPLAIN은 셔플 조인을 보여 준다. 계획은?",
        "A 2 TB fact table joins a 20 MB dimension. The session has hive.auto.convert.join=false, and EXPLAIN shows a shuffle join. Which plan?"
      ],
      "choices": [
        [
          "hive.auto.convert.join=true로 켜고 메모리 여유·변환 크기 한도를 확인·설정한 뒤, EXPLAIN의 Map Join과 실제 결과를 검증한다",
          "Enable hive.auto.convert.join=true, verify memory headroom and configure the conversion size limit; confirm Map Join in EXPLAIN and validate results"
        ],
        [
          "조인 뒤에 ORDER BY를 추가한다",
          "Add ORDER BY after the join"
        ],
        [
          "차원 테이블을 조인 키로 파티션한다",
          "Partition the dimension table by the join key"
        ],
        [
          "CROSS JOIN 후 WHERE로 거른다",
          "Use a CROSS JOIN followed by a WHERE filter"
        ]
      ],
      "explanation": [
        "작은 쪽의 해시 테이블이 메모리에 들어가야 하고, 자동 map join 변환의 크기 한도도 충족해야 합니다. 20MB라는 숫자만으로 기본 설정에서 자동 변환을 보장할 수 없으므로 계획·메모리·결과를 함께 확인합니다.",
        "The small side's hash table must fit memory and satisfy the configured auto-map-join size threshold. A 20 MB input alone does not guarantee conversion under defaults; verify the plan, memory and result equivalence."
      ],
      "concept": "map-join-plan",
      "reference": "https://hive.apache.org/docs/latest/language/languagemanual-joinoptimization/"
    },
    {
      "prompt": [
        "하위 작업이 오래된 파티션도 읽는 파티션 테이블에 channel 열을 추가해야 한다. 기존 파티션에서도 새 열이 인식돼야 한다. 계획은?",
        "Add a channel column to a partitioned table whose consumers read old partitions too. The column must be recognized in existing partitions. Which plan?"
      ],
      "choices": [
        [
          "ADD COLUMNS (channel STRING) CASCADE로 추가하고, 하위에서 COALESCE로 NULL을 처리하며, 오래된 파티션을 DESCRIBE로 확인한다",
          "ADD COLUMNS (channel STRING) CASCADE, handle NULL with COALESCE downstream, and DESCRIBE an old partition"
        ],
        [
          "REPLACE COLUMNS로 순서를 바꾼 새 목록을 지정한다",
          "Use REPLACE COLUMNS with a reordered column list"
        ],
        [
          "테이블을 지우고 새 스키마로 다시 만든다",
          "Drop the table and recreate it with the new schema"
        ],
        [
          "channel을 기존 열 사이 중간에 넣는다",
          "Insert channel between existing columns"
        ]
      ],
      "explanation": [
        "CASCADE는 기존 파티션의 메타데이터까지 갱신하고, 맨 뒤에 열을 추가하면 기존 파일의 위치 기반 매핑이 유지됩니다. 열 순서를 바꾸면 기존 텍스트 데이터가 엉뚱한 열에 매핑됩니다.",
        "CASCADE updates existing partition metadata too, and appending at the end keeps the positional mapping of old files. Reordering columns misaligns existing text data."
      ],
      "concept": "schema-evolution-cascade",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL"
    },
    {
      "prompt": [
        "transactional이 아닌 ORC 테이블에 매시간 INSERT INTO하자 DESCRIBE FORMATTED의 numFiles가 날마다 수천 개다. 조회가 느리다. 계획은?",
        "Hourly INSERT INTO a non-transactional ORC table leaves thousands of files per day in DESCRIBE FORMATTED numFiles, and scans are slow. Which plan?"
      ],
      "choices": [
        [
          "마감된 dt 파티션에 ALTER TABLE ... PARTITION (dt=...) CONCATENATE를 실행하고, numFiles 감소와 행 수 유지를 확인한다",
          "Run ALTER TABLE ... PARTITION (dt=...) CONCATENATE on closed dt partitions, then confirm numFiles fell and row count is unchanged"
        ],
        [
          "시와 분까지 파티션을 더 잘게 나눈다",
          "Partition further by hour and minute"
        ],
        [
          "형식을 텍스트 파일로 바꾼다",
          "Switch the format to text files"
        ],
        [
          "MSCK REPAIR TABLE을 실행한다",
          "Run MSCK REPAIR TABLE"
        ]
      ],
      "explanation": [
        "CONCATENATE는 ORC 파티션의 작은 파일을 합쳐 줍니다. 파티션을 더 잘게 나누면 작은 파일만 더 늘고, MSCK는 파티션 등록만 할 뿐 파일을 합치지 않습니다.",
        "CONCATENATE merges small files in ORC partitions. Finer partitions create even more small files, and MSCK only registers partitions; it does not merge files."
      ],
      "concept": "small-files-concatenate",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL"
    },
    {
      "prompt": [
        "카테고리마다 매출 1위인 상품을 동점까지 모두, 그리고 정확히 그것만 보여 줘야 한다. 계획과 검증은?",
        "Show every product tied for top sales in each category, and only those. Which plan and verification?"
      ],
      "choices": [
        [
          "RANK() OVER (PARTITION BY category ORDER BY sales DESC) = 1로 고르고, 동점이 있는 테스트 데이터로 확인한다",
          "Filter RANK() OVER (PARTITION BY category ORDER BY sales DESC) = 1, and test with a fixture containing a tie"
        ],
        [
          "ROW_NUMBER() = 1로 고른다",
          "Filter ROW_NUMBER() = 1"
        ],
        [
          "전체를 ORDER BY sales DESC LIMIT 1로 고른다",
          "Use ORDER BY sales DESC LIMIT 1 across all rows"
        ],
        [
          "category별 MAX(sales)만 GROUP BY로 구한다",
          "Compute only MAX(sales) per category with GROUP BY"
        ]
      ],
      "explanation": [
        "RANK는 동점에 같은 순위를 주므로 공동 1위가 모두 남습니다. ROW_NUMBER는 동점이어도 하나만 남기고, MAX만 구하면 어떤 상품인지 알 수 없습니다.",
        "RANK gives ties the same rank, so all co-leaders remain. ROW_NUMBER keeps only one of the tied rows, and MAX alone loses which products they are."
      ],
      "concept": "top-n-with-ties",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+WindowingAndAnalytics"
    },
    {
      "prompt": [
        "대시보드가 7일 동안의 일별 COUNT(DISTINCT user_id)를 더해 주간 순사용자로 보여 주는데 값이 너무 크다. 계획은?",
        "A dashboard sums 7 daily COUNT(DISTINCT user_id) values as weekly unique users, and the number is too high. Which plan?"
      ],
      "choices": [
        [
          "7일 dt 범위 전체에서 COUNT(DISTINCT user_id)를 직접 계산하고, 여러 날 방문한 사용자가 있는 작은 표본으로 검증한다",
          "Compute COUNT(DISTINCT user_id) over the 7-day dt range directly, and verify on a small sample with multi-day users"
        ],
        [
          "합계를 7로 나눈다",
          "Divide the sum by 7"
        ],
        [
          "COUNT(user_id)로 바꾼다",
          "Switch to COUNT(user_id)"
        ],
        [
          "일별 값의 최댓값을 주간 값으로 쓴다",
          "Use the largest daily value as the weekly value"
        ]
      ],
      "explanation": [
        "여러 날 방문한 사용자는 일별 순사용자에서 날마다 한 번씩 세어지므로, 합계는 주간 순사용자보다 커집니다. 7로 나누거나 최댓값을 쓰는 것은 추정일 뿐 정확한 값이 아닙니다.",
        "A user active on several days is counted once per day, so the sum exceeds weekly uniques. Dividing by 7 or taking the maximum is a guess, not the correct value."
      ],
      "concept": "distinct-not-additive",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+GroupBy"
    },
    {
      "prompt": [
        "ACID 테이블에 하루치를 INSERT 문 3개로 나눠 적재한다. 대시보드에 반쯤 적재된 하루가 보이면 안 된다. 계획은?",
        "A day is loaded into an ACID table with 3 separate INSERT statements. The dashboard must never show a half-loaded day. Which plan?"
      ],
      "choices": [
        [
          "세 단계를 staging에 모아 검증한 뒤, 대상에는 INSERT 문 하나로 그날을 쓰고 조회 결과가 0 또는 전체인지 확인한다",
          "Collect the three steps in staging, validate, then write the day to the target in one INSERT statement and check reads show zero or all rows"
        ],
        [
          "세 INSERT를 BEGIN ... COMMIT으로 묶는다",
          "Wrap the three INSERTs in BEGIN ... COMMIT"
        ],
        [
          "세 INSERT를 더 빠르게 연달아 실행한다",
          "Run the three INSERTs faster, back to back"
        ],
        [
          "대시보드 쿼리에 ORDER BY를 추가한다",
          "Add ORDER BY to the dashboard query"
        ]
      ],
      "explanation": [
        "Hive에서는 문장 하나가 하나의 트랜잭션으로 자동 커밋되며, 여러 문장을 묶는 BEGIN/COMMIT은 지원되지 않습니다. 그래서 첫 INSERT가 커밋되면 그 일부만 보입니다. 하루치를 한 문장으로 쓰면 스냅샷 격리에 따라 전부 보이거나 아무것도 보이지 않습니다.",
        "In Hive each statement auto-commits as its own transaction, and multi-statement BEGIN/COMMIT is unsupported, so the first INSERT is visible alone. Writing the day in one statement makes it all-or-nothing under snapshot isolation."
      ],
      "concept": "single-statement-atomic-publish",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/Hive+Transactions"
    }
  ]
} satisfies AuthoredLesson;
