import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Spark의 구성 요소와 기본 동작(지연 실행, 파티션, 셔플, 실행 계획, 스트리밍 체크포인트)을 구체적으로 구별한다.",
    "Distinguish Spark components and basic behavior (lazy execution, partitions, shuffles, plans and streaming checkpoints) in concrete terms."
  ],
  "example": "df = spark.read.parquet(\"/data/orders\")      # 8 partitions\npaid = df.filter(df.status == \"PAID\")        # transformation: nothing runs yet\npaid.groupBy(\"country\").count().show()       # action: job starts, shuffle at groupBy",
  "questions": [
    {
      "prompt": [
        "2TB 테이블에서 `paid = df.filter(df.status == 'PAID')`가 즉시 반환되고 Web UI에는 새 job이 없다. 이유는?",
        "`paid = df.filter(df.status == 'PAID')` returns instantly on a 2 TB table, and the Web UI shows no new job. Why?"
      ],
      "choices": [
        [
          "filter는 지연 변환이라 count() 같은 액션이 호출될 때 실행된다",
          "filter is a lazy transformation; work starts when an action such as count() runs"
        ],
        [
          "Spark가 기본으로 테이블 전체를 미리 메모리에 캐시해 두었다",
          "Spark had already cached the whole table in memory by default"
        ],
        [
          "filter는 드라이버에서만 실행되므로 job으로 기록되지 않는다",
          "filter runs only on the driver, so it is not recorded as a job"
        ],
        [
          "filter는 액션이지만 결과를 stop() 호출 때까지 모아 둔다",
          "filter is an action whose result is buffered until stop() is called"
        ]
      ],
      "explanation": [
        "변환은 계보만 기록하고 액션이 호출될 때 실행됩니다. 기본 캐시는 없고, filter는 드라이버 전용 연산도 액션도 아닙니다.",
        "Transformations only record lineage and run when an action is called. Nothing is cached by default, and filter is neither a driver-only operation nor an action."
      ],
      "concept": "lazy-transformations",
      "reference": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#rdd-operations"
    },
    {
      "prompt": [
        "Spark 애플리케이션에서 main 프로그램을 실행하고 계획을 만들어 executor에 task를 보내는 프로세스는?",
        "In a Spark application, which process runs your main program, builds the plan and sends tasks to executors?"
      ],
      "choices": [
        [
          "드라이버",
          "The driver"
        ],
        [
          "워커 노드의 executor",
          "An executor on a worker node"
        ],
        [
          "애플리케이션에 자원을 할당하는 클러스터 매니저",
          "The cluster manager that allocates resources to the application"
        ],
        [
          "실행 중인 개별 task",
          "Each individual running task"
        ]
      ],
      "explanation": [
        "클러스터 매니저는 자원만 할당하고, executor는 받은 task를 실행합니다. 작업을 계획하고 task를 배정하는 쪽은 드라이버입니다.",
        "The cluster manager only allocates resources, and executors run the tasks they receive. The driver plans the work and schedules the tasks."
      ],
      "concept": "driver-executor-roles",
      "reference": "https://spark.apache.org/docs/latest/cluster-overview.html"
    },
    {
      "prompt": [
        "다음 DataFrame 연산 중 보통 행을 파티션 사이에 재배치(셔플)해야 하는 것은?",
        "Which of these DataFrame operations normally requires redistributing rows across partitions (a shuffle)?"
      ],
      "choices": [
        [
          "groupBy(\"country\").count()",
          "groupBy(\"country\").count()"
        ],
        [
          "select(\"id\", \"amount\")",
          "select(\"id\", \"amount\")"
        ],
        [
          "filter(col(\"amount\") > 0)",
          "filter(col(\"amount\") > 0)"
        ],
        [
          "withColumn(\"tax\", col(\"amount\") * 0.1)",
          "withColumn(\"tax\", col(\"amount\") * 0.1)"
        ]
      ],
      "explanation": [
        "select·filter·withColumn은 각 파티션 안에서 독립적으로 처리됩니다. 그룹 집계는 같은 키의 행을 한 파티션으로 모아야 해서 셔플이 필요합니다.",
        "select, filter and withColumn work within each partition independently. Grouping must bring all rows of a key together, which needs a shuffle."
      ],
      "concept": "narrow-vs-wide-transformations",
      "reference": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#shuffle-operations"
    },
    {
      "prompt": [
        "표 형태의 주문 자료에서 DataFrame과 순수 RDD의 차이를 올바르게 설명한 것은?",
        "For tabular order data, which statement correctly distinguishes a DataFrame from a raw RDD?"
      ],
      "choices": [
        [
          "DataFrame은 이름과 타입이 있는 열을 가져 SQL 최적화기가 실행 계획에 활용할 수 있다",
          "A DataFrame has named, typed columns that the SQL optimizer can use to plan work"
        ],
        [
          "DataFrame은 파티션으로 나뉘지 않는다",
          "A DataFrame is never split into partitions"
        ],
        [
          "RDD는 여러 executor에 분산될 수 없다",
          "An RDD cannot be distributed across executors"
        ],
        [
          "DataFrame은 항상 드라이버에서만 처리된다",
          "A DataFrame is always processed only on the driver"
        ]
      ],
      "explanation": [
        "두 구조 모두 파티션으로 나뉘어 executor에서 분산 처리됩니다. 차이는 DataFrame의 스키마가 최적화기에 구조 정보를 준다는 점입니다.",
        "Both are partitioned and processed on executors. The difference is that a DataFrame's schema gives the optimizer structural information."
      ],
      "concept": "dataframe-schema-optimization",
      "reference": "https://spark.apache.org/docs/latest/sql-programming-guide.html"
    },
    {
      "prompt": [
        "한 stage가 파티션 8개짜리 DataFrame을 읽는다. Spark는 이 stage의 작업을 어떻게 나눌까?",
        "A stage scans a DataFrame that has 8 partitions. How does Spark divide that stage's work?"
      ],
      "choices": [
        [
          "파티션마다 task 하나씩, 모두 8개",
          "Into 8 tasks, one per partition"
        ],
        [
          "stage 전체를 task 하나로",
          "Into a single task for the whole stage"
        ],
        [
          "파티션 수와 관계없이 executor마다 task 하나씩",
          "Into one task per executor, regardless of partitions"
        ],
        [
          "열마다 task 하나씩",
          "Into one task per column"
        ]
      ],
      "explanation": [
        "task는 파티션 단위로 만들어집니다. executor 수는 동시에 실행되는 task 수만 제한할 뿐 task 개수를 정하지 않습니다.",
        "Tasks are created per partition. The number of executors only limits how many tasks run at once; it does not set the task count."
      ],
      "concept": "partition-to-task",
      "reference": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#parallelized-collections"
    },
    {
      "prompt": [
        "`clean.cache()`를 호출한 뒤 `clean.count()`와 `clean.write...`가 실행된다. 여기서 cache()의 동작은?",
        "`clean.cache()` is called, then `clean.count()` and `clean.write...` run. What does cache() do here?"
      ],
      "choices": [
        [
          "재사용 대상으로 표시하고, 첫 액션이 캐시를 채운 뒤 이후 액션이 그것을 읽을 수 있게 한다",
          "Marks the data for reuse; the first action fills the cache, and later actions can read it"
        ],
        [
          "즉시 재시작 후에도 남는 영구 저장소에 clean을 쓴다",
          "Immediately writes clean to durable storage that survives restarts"
        ],
        [
          "빠른 접근을 위해 모든 행을 드라이버로 복사한다",
          "Copies all rows to the driver for faster access"
        ],
        [
          "바로 job을 실행하고 끝날 때까지 기다린다",
          "Runs a job at once and blocks until it finishes"
        ]
      ],
      "explanation": [
        "cache 자체도 지연 동작이며 첫 액션에서 채워집니다. 애플리케이션이 끝나면 사라지고, 자료를 드라이버로 모으지도 않습니다.",
        "cache is itself lazy and is filled by the first action. It does not outlive the application and does not gather data on the driver."
      ],
      "concept": "cache-materialization",
      "reference": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#rdd-persistence"
    },
    {
      "prompt": [
        "느린 질의에서 `df.explain()`(또는 SQL `EXPLAIN`)이 보여 주는 것은?",
        "What does `df.explain()` (or SQL `EXPLAIN`) show for a slow query?"
      ],
      "choices": [
        [
          "질의를 실행하지 않고 Spark가 실행하려는 논리·물리 계획",
          "The logical and physical plan Spark intends to run, without executing the query"
        ],
        [
          "직전에 끝난 실행의 실제 런타임 지표",
          "Runtime metrics from the query's last completed run"
        ],
        [
          "출력 행의 표본",
          "A sample of output rows"
        ],
        [
          "마지막 job의 executor 로그 줄",
          "Executor log lines from the last job"
        ]
      ],
      "explanation": [
        "EXPLAIN은 계획만 출력하고 질의를 실행하지 않습니다. 실제 실행 지표와 로그는 Web UI 같은 모니터링 화면에서 확인합니다.",
        "EXPLAIN prints the plan without running the query. Actual runtime metrics and logs come from monitoring views such as the Web UI."
      ],
      "concept": "explain-plan",
      "reference": "https://spark.apache.org/docs/latest/sql-ref-syntax-qry-explain.html"
    },
    {
      "prompt": [
        "Structured Streaming의 `checkpointLocation` 디렉터리에 저장되는 것은?",
        "In Structured Streaming, what is stored in the `checkpointLocation` directory?"
      ],
      "choices": [
        [
          "처리한 오프셋 같은 진행 정보와 상태로, 질의 복구에 쓰인다",
          "Progress information such as processed offsets, plus state, used to recover the query"
        ],
        [
          "sink에 기록된 최종 출력 행",
          "The final output rows written to the sink"
        ],
        [
          "애플리케이션의 컴파일된 코드",
          "The application's compiled code"
        ],
        [
          "드라이버 콘솔 로그만",
          "Only the driver's console logs"
        ]
      ],
      "explanation": [
        "체크포인트는 어디까지 처리했는지와 상태 정보를 저장합니다. 결과 자료는 sink에 따로 기록되고, 코드는 저장하지 않습니다.",
        "The checkpoint records how far the query has progressed and its state. Results go to the sink separately, and code is not stored there."
      ],
      "concept": "streaming-checkpoint-role",
      "reference": "https://spark.apache.org/docs/latest/structured-streaming-programming-guide.html#recovering-from-failures-with-checkpointing"
    },
    {
      "prompt": [
        "임시 뷰에 대해 같은 필터를 `spark.sql(...)`로 한 번, DataFrame API로 한 번 작성했다. 맞는 설명은?",
        "The same filter is written once with `spark.sql(...)` on a temp view and once with the DataFrame API. What is true?"
      ],
      "choices": [
        [
          "둘 다 같은 Spark SQL 엔진과 최적화기를 거친다",
          "Both go through the same Spark SQL engine and optimizer"
        ],
        [
          "SQL은 최적화기를 건너뛰고 쓴 그대로 실행된다",
          "SQL skips the optimizer and runs exactly as written"
        ],
        [
          "DataFrame API 쪽은 로컬 모드에서만 실행된다",
          "The DataFrame API version runs only in local mode"
        ],
        [
          "spark.sql은 실행하려면 외부 Hive 서버가 필요하다",
          "spark.sql needs an external Hive server to execute"
        ]
      ],
      "explanation": [
        "Spark SQL은 API나 언어와 관계없이 같은 실행 엔진을 씁니다. 임시 뷰에 대한 SQL은 외부 Hive 서버 없이 실행됩니다.",
        "Spark SQL uses the same execution engine regardless of API or language. SQL on a temp view runs without an external Hive server."
      ],
      "concept": "sql-dataframe-same-engine",
      "reference": "https://spark.apache.org/docs/latest/sql-programming-guide.html"
    },
    {
      "prompt": [
        "`.mode()` 없이 `df.write.parquet('/out')`를 실행했고 /out은 이미 있다. 기본 동작은?",
        "`df.write.parquet('/out')` runs without .mode(), and /out already exists. What is the default behavior?"
      ],
      "choices": [
        [
          "기본 모드가 error-if-exists라서 오류로 실패한다",
          "It fails with an error because the default mode is error-if-exists"
        ],
        [
          "새 파일을 덧붙인다",
          "It appends new files"
        ],
        [
          "기존 자료를 덮어쓴다",
          "It overwrites the existing data"
        ],
        [
          "아무 알림 없이 쓰기를 건너뛴다",
          "It silently skips the write"
        ]
      ],
      "explanation": [
        "append·overwrite·ignore는 명시해야 적용됩니다. 기본값은 경로가 있으면 실패해 실수로 자료를 바꾸는 것을 막습니다.",
        "append, overwrite and ignore apply only when set explicitly. The default fails when the path exists, which prevents accidental changes."
      ],
      "concept": "default-save-mode",
      "reference": "https://spark.apache.org/docs/latest/sql-data-sources-load-save-functions.html#save-modes"
    }
  ]
} satisfies AuthoredLesson;
