import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 설정·예시·수치를 적용해 Spark의 실제 결과를 예측한다.",
    "Apply small configurations, examples and numbers to predict Spark's actual outcomes."
  ],
  "example": "spark.sql.adaptive.enabled=false\nspark.sql.shuffle.partitions=200\norders: 10 partitions -> groupBy(\"country\").count()\nresult partitions = ?",
  "questions": [
    {
      "prompt": [
        "AQE는 꺼져 있고 spark.sql.shuffle.partitions=200이다. 파티션 10개인 DataFrame에 groupBy('country').count()(국가 12개)를 실행하면 결과 파티션 수는?",
        "AQE is disabled and spark.sql.shuffle.partitions=200. A 10-partition DataFrame runs groupBy('country').count() with 12 countries. How many partitions does the result have?"
      ],
      "choices": [
        [
          "200",
          "200"
        ],
        [
          "10",
          "10"
        ],
        [
          "12",
          "12"
        ],
        [
          "1",
          "1"
        ]
      ],
      "explanation": [
        "셔플 뒤 파티션 수는 입력 파티션 수나 키 개수가 아니라 이 설정에서 정해집니다. 키가 12개뿐이라 상당수 파티션은 비어 있습니다.",
        "The post-shuffle partition count comes from this setting, not from the input partitions or the number of keys. With only 12 keys, many partitions are empty."
      ],
      "concept": "shuffle-partitions-setting",
      "reference": "https://spark.apache.org/docs/latest/sql-performance-tuning.html"
    },
    {
      "prompt": [
        "df의 파티션은 100개다. `df.coalesce(400).rdd.getNumPartitions()`의 결과는?",
        "df has 100 partitions. What does `df.coalesce(400).rdd.getNumPartitions()` return?"
      ],
      "choices": [
        [
          "100",
          "100"
        ],
        [
          "400",
          "400"
        ],
        [
          "200",
          "200"
        ],
        [
          "1",
          "1"
        ]
      ],
      "explanation": [
        "coalesce는 셔플 없이 파티션을 줄이기만 하며, 더 큰 수를 요청하면 현재 수를 유지합니다. 늘리려면 셔플하는 repartition(400)을 씁니다.",
        "coalesce only reduces partitions without a shuffle; asking for more keeps the current count. To increase them, use repartition(400), which shuffles."
      ],
      "concept": "coalesce-cannot-increase",
      "reference": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.coalesce.html"
    },
    {
      "prompt": [
        "cache/persist 없이 `x = spark.read.parquet(p).filter(...)` 후 `x.count()`, 이어서 `x.write.parquet(out)`를 실행한다. 원본 전체 스캔은 몇 번 일어날까?",
        "With no cache/persist, `x = spark.read.parquet(p).filter(...)` runs, then `x.count()`, then `x.write.parquet(out)`. How many full source scans occur?"
      ],
      "choices": [
        [
          "두 번, 액션마다 계보를 다시 계산한다",
          "Two; each action recomputes the lineage"
        ],
        [
          "한 번, write가 count의 결과를 자동으로 재사용한다",
          "One; the write automatically reuses count's result"
        ],
        [
          "0번, count는 파일 메타데이터만 읽는다",
          "Zero; count reads only file metadata"
        ],
        [
          "세 번, filter·count·write가 각각 스캔한다",
          "Three; filter, count and write each scan"
        ]
      ],
      "explanation": [
        "filter는 변환이라 스캔하지 않습니다. 영속화하지 않으면 각 액션이 원본부터 다시 계산하며, 필터가 있는 count는 행을 읽어야 합니다.",
        "filter is a transformation and does not scan. Without persistence, each action recomputes from the source, and a filtered count must read rows."
      ],
      "concept": "recompute-without-persist",
      "reference": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#rdd-operations"
    },
    {
      "prompt": [
        "통계상 차원 테이블은 4MB, 사실 테이블은 500GB다. spark.sql.autoBroadcastJoinThreshold=10MB이고 동등 조인이며 힌트는 없다. 계획에 나올 조인 전략은?",
        "Statistics estimate a dimension table at 4 MB and a fact table at 500 GB. spark.sql.autoBroadcastJoinThreshold is 10 MB; it is an equi-join with no hints. Which join strategy should the plan show?"
      ],
      "choices": [
        [
          "차원 테이블을 브로드캐스트하는 broadcast hash join",
          "A broadcast hash join that broadcasts the dimension table"
        ],
        [
          "양쪽을 모두 셔플하는 sort-merge join",
          "A sort-merge join that shuffles both sides"
        ],
        [
          "카티션 곱",
          "A cartesian product"
        ],
        [
          "500GB 사실 테이블을 브로드캐스트하는 join",
          "A join that broadcasts the 500 GB fact table"
        ]
      ],
      "explanation": [
        "추정 크기가 임계값보다 작은 쪽은 브로드캐스트 대상입니다. 그러면 큰 테이블을 셔플하지 않아도 되며, 큰 쪽을 브로드캐스트하지는 않습니다.",
        "A side estimated below the threshold is eligible for broadcast, which avoids shuffling the large table. The large side is never the one broadcast."
      ],
      "concept": "broadcast-join-threshold",
      "reference": "https://spark.apache.org/docs/latest/sql-performance-tuning.html"
    },
    {
      "prompt": [
        "`df.write.partitionBy('country', 'date').parquet('/out')`의 결과 경로로 맞는 것은?",
        "`df.write.partitionBy('country', 'date').parquet('/out')`. Which path matches the written layout?"
      ],
      "choices": [
        [
          "/out/country=KR/date=2026-01-01/part-...parquet",
          "/out/country=KR/date=2026-01-01/part-...parquet"
        ],
        [
          "/out/date=2026-01-01/country=KR/part-...parquet",
          "/out/date=2026-01-01/country=KR/part-...parquet"
        ],
        [
          "값 조합마다 파일 하나인 /out/KR_2026-01-01.parquet",
          "/out/KR_2026-01-01.parquet, one file per value pair"
        ],
        [
          "하위 디렉터리 없는 /out/part-...parquet",
          "/out/part-...parquet with no subdirectories"
        ]
      ],
      "explanation": [
        "partitionBy는 column=value 디렉터리를 지정한 열 순서대로 중첩합니다. 값 조합마다 파일 하나로 합치는 방식이 아닙니다.",
        "partitionBy nests column=value directories in the order the columns are given. It does not merge each value pair into a single file."
      ],
      "concept": "partitionby-directory-layout",
      "reference": "https://spark.apache.org/docs/latest/sql-data-sources-parquet.html#partition-discovery"
    },
    {
      "prompt": [
        "withWatermark('eventTime', '10 minutes')를 쓰고, 지금까지 본 최대 이벤트 시각은 12:30이다. 워터마크는?",
        "A query uses withWatermark('eventTime', '10 minutes'), and the maximum event time seen so far is 12:30. What is the watermark?"
      ],
      "choices": [
        [
          "12:20",
          "12:20"
        ],
        [
          "12:40",
          "12:40"
        ],
        [
          "12:30",
          "12:30"
        ],
        [
          "12:10",
          "12:10"
        ]
      ],
      "explanation": [
        "워터마크는 관측된 최대 이벤트 시각에서 지연 허용치를 뺀 값입니다. 더하거나 그대로 쓰지 않습니다.",
        "The watermark is the maximum observed event time minus the delay threshold. It is not added, and it is not the raw maximum."
      ],
      "concept": "watermark-calculation",
      "reference": "https://spark.apache.org/docs/latest/structured-streaming-programming-guide.html#handling-late-data-and-watermarking"
    },
    {
      "prompt": [
        "행 (k, v)가 (a, 1), (a, NULL), (b, NULL)이다. groupBy('k').agg(sum('v'))의 결과는?",
        "Rows (k, v) are (a, 1), (a, NULL), (b, NULL). What does groupBy('k').agg(sum('v')) return?"
      ],
      "choices": [
        [
          "a=1, b=NULL",
          "a=1, b=NULL"
        ],
        [
          "a=1, b=0",
          "a=1, b=0"
        ],
        [
          "a=NULL, b=NULL",
          "a=NULL, b=NULL"
        ],
        [
          "NULL 입력 때문에 질의가 실패한다",
          "The query fails on NULL input"
        ]
      ],
      "explanation": [
        "집계 함수는 NULL을 건너뜁니다. 그래서 a는 1이 되고, 값이 모두 NULL인 b는 0이 아니라 NULL입니다.",
        "Aggregate functions skip NULLs. So a is 1, and b, whose values are all NULL, is NULL rather than 0."
      ],
      "concept": "aggregate-null-semantics",
      "reference": "https://spark.apache.org/docs/latest/sql-ref-null-semantics.html"
    },
    {
      "prompt": [
        "df1의 열은 (id, name), df2의 열은 (name, id)이며 모두 문자열이다. df1.union(df2)에서 df2의 행은 어떻게 될까?",
        "df1 has columns (id, name) and df2 has (name, id), all strings. What does df1.union(df2) produce for df2's rows?"
      ],
      "choices": [
        [
          "union은 위치로 열을 맞추므로 df2의 name 값이 id 열에 들어간다",
          "name values land in the id column, because union matches columns by position"
        ],
        [
          "열 이름으로 자동 정렬된다",
          "Columns are aligned by name automatically"
        ],
        [
          "열 순서가 달라서 union이 실패한다",
          "union fails because the column order differs"
        ],
        [
          "중복 행이 제거되고 열이 이름으로 맞춰진다",
          "Duplicate rows are removed and columns aligned by name"
        ]
      ],
      "explanation": [
        "union은 UNION ALL처럼 위치로 열을 맞추고 중복도 제거하지 않습니다. 타입이 같으면 오류 없이 값이 섞이므로 unionByName을 써야 합니다.",
        "union matches columns by position like UNION ALL and keeps duplicates. With matching types it silently misaligns values, so unionByName is needed."
      ],
      "concept": "union-by-position",
      "reference": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.union.html"
    },
    {
      "prompt": [
        "트리거가 processingTime='1 minute'이다. 마이크로배치가 10:00:00에 시작해 10:00:20에 끝났고 새 자료가 대기 중이다. 다음 배치 시작 시각은?",
        "The trigger is processingTime='1 minute'. A micro-batch starts at 10:00:00 and finishes at 10:00:20, and new data is waiting. When does the next micro-batch start?"
      ],
      "choices": [
        [
          "10:01:00",
          "10:01:00"
        ],
        [
          "10:00:20, 즉시",
          "10:00:20, immediately"
        ],
        [
          "10:01:20",
          "10:01:20"
        ],
        [
          "수동으로 재시작한 뒤에만",
          "Only after a manual restart"
        ]
      ],
      "explanation": [
        "배치가 간격 안에 끝나면 엔진은 간격이 끝날 때까지 기다립니다. 즉시 시작은 배치가 간격을 넘긴 경우이고, 종료 시각에 1분을 더하지는 않습니다.",
        "When a batch finishes within the interval, the engine waits for the interval to end. It starts immediately only when a batch overruns, and it does not add a minute to the finish time."
      ],
      "concept": "processing-time-trigger",
      "reference": "https://spark.apache.org/docs/latest/structured-streaming-programming-guide.html#triggers"
    },
    {
      "prompt": [
        "orders의 id는 [1, 2, 3], customers의 id는 [2, 3, 4]다. orders.join(customers, 'id', 'left_anti')의 결과는?",
        "orders ids are [1, 2, 3] and customers ids are [2, 3, 4]. What does orders.join(customers, 'id', 'left_anti') return?"
      ],
      "choices": [
        [
          "주문 1만",
          "Order 1 only"
        ],
        [
          "고객 4만",
          "Customer 4 only"
        ],
        [
          "주문 2와 3",
          "Orders 2 and 3"
        ],
        [
          "주문 1과 고객 4",
          "Order 1 and customer 4"
        ]
      ],
      "explanation": [
        "anti join은 오른쪽에 일치 항목이 없는 왼쪽 행만 남깁니다. 2·3은 semi join의 결과이고, 오른쪽 행은 결과에 들어오지 않습니다.",
        "An anti join keeps only left rows with no match on the right. Orders 2 and 3 are the semi-join result, and right-side rows never appear."
      ],
      "concept": "left-anti-join",
      "reference": "https://spark.apache.org/docs/latest/sql-ref-syntax-qry-select-join.html"
    }
  ]
} satisfies AuthoredLesson;
