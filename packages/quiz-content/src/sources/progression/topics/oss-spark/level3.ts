import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·지표·계획 같은 구체적 증거로 Spark 문제를 진단하되, 증거가 뒷받침하는 범위만 결론 내린다.",
    "Diagnose Spark problems from concrete evidence such as logs, metrics and plans, concluding only what the evidence supports."
  ],
  "example": "Stage 7: 200 tasks   duration median 5 s, max 41 min\n         shuffle read median 210 MB, max 52 GB\nExecutors: 50 alive, 0 lost",
  "questions": [
    {
      "prompt": [
        "join stage의 task 200개 중 199개는 약 5초, 1개는 41분 걸렸다. 그 task의 셔플 읽기는 52GB(중앙값 210MB)이고 executor 손실은 없다. 증거가 뒷받침하는 진단은?",
        "In a join stage, 199 of 200 tasks take about 5 s and one takes 41 min. That task reads 52 GB of shuffle data (median 210 MB), and no executors were lost. What does the evidence support?"
      ],
      "choices": [
        [
          "한 파티션에 셔플 자료가 몰렸으니 조인 키의 빈도 분포(스큐)를 확인한다",
          "One partition received far more shuffle data; check join-key frequencies for skew"
        ],
        [
          "클러스터에 executor가 훨씬 더 많이 필요하다",
          "The cluster needs many more executors"
        ],
        [
          "드라이버 메모리가 부족하다",
          "The driver is out of memory"
        ],
        [
          "입력 파일이 손상되었다",
          "The input files are corrupt"
        ]
      ],
      "explanation": [
        "다른 task는 5초에 끝나므로 전체 용량 부족이 아닙니다. 증거는 특정 파티션의 자료 집중을 보여 주며, 원인 키는 분포를 확인해야 알 수 있습니다.",
        "The other tasks finish in 5 s, so total capacity is not the problem. The evidence shows data concentrated in one partition; the key responsible must be confirmed from the distribution."
      ],
      "concept": "diagnose-data-skew",
      "reference": "https://spark.apache.org/docs/latest/sql-performance-tuning.html#optimizing-skew-join"
    },
    {
      "prompt": [
        "300GB 테이블에서 `rows = df.collect()` 직후 드라이버 로그에 `java.lang.OutOfMemoryError: Java heap space`가 남았다. 적절한 진단은?",
        "Right after `rows = df.collect()` on a 300 GB table, the driver log shows `java.lang.OutOfMemoryError: Java heap space`. What is the right diagnosis?"
      ],
      "choices": [
        [
          "collect가 모든 행을 드라이버로 가져오므로 결과를 쓰거나 take/limit로 줄여야 한다",
          "collect brings every row to the driver; write the result out or bound it with take/limit"
        ],
        [
          "executor 메모리를 늘리면 해결된다",
          "Increasing executor memory fixes it"
        ],
        [
          "셔플 파티션 수를 늘리면 해결된다",
          "Increasing shuffle partitions fixes it"
        ],
        [
          "collect 전에 cache를 호출하면 해결된다",
          "Calling cache before collect fixes it"
        ]
      ],
      "explanation": [
        "오류는 executor가 아니라 드라이버에서 났고, 원인은 전체 결과를 한 프로세스에 모으는 collect입니다. 셔플 설정이나 캐시는 드라이버로 오는 양을 줄이지 못합니다.",
        "The error is on the driver, not an executor, and it comes from collect gathering the whole result into one process. Shuffle settings or caching do not reduce what reaches the driver."
      ],
      "concept": "driver-collect-oom",
      "reference": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#printing-elements-of-an-rdd"
    },
    {
      "prompt": [
        "task가 하나도 시작되기 전에 `AnalysisException: cannot resolve 'custid' given input columns: [cust_id, amount]`가 났다. 증거가 뒷받침하는 것은?",
        "Before any task starts, the query fails with `AnalysisException: cannot resolve 'custid' given input columns: [cust_id, amount]`. What does this evidence support?"
      ],
      "choices": [
        [
          "스키마에 없는 열 이름을 참조해 분석 단계에서 실패했으니 열 이름을 고친다",
          "The query references a column absent from the schema and failed at analysis; fix the name"
        ],
        [
          "실행 중 executor가 손실되었다",
          "An executor was lost mid-job"
        ],
        [
          "자료가 메모리에 비해 너무 크다",
          "The data is too large for memory"
        ],
        [
          "파일을 읽다 네트워크 시간 초과가 났다",
          "A network timeout occurred while reading files"
        ]
      ],
      "explanation": [
        "task가 시작되기 전 분석 단계 오류이므로 executor·메모리·네트워크 문제가 아닙니다. 입력 열 목록에 cust_id가 있어 이름 불일치를 보여 줍니다.",
        "The failure happens at analysis, before tasks run, so it is not an executor, memory or network issue. The input column list shows cust_id, pointing to a name mismatch."
      ],
      "concept": "analysis-unresolved-column",
      "reference": "https://spark.apache.org/docs/latest/sql-error-conditions.html"
    },
    {
      "prompt": [
        "df는 파티션 500개이고 각 파티션에 날짜 40개의 행이 섞여 있다. write.partitionBy('date')로 쓰니 작은 파일이 약 20,000개 생겼다. 이유는?",
        "df has 500 partitions, each holding rows for all 40 dates. Writing with write.partitionBy('date') produces about 20,000 small files. Why?"
      ],
      "choices": [
        [
          "각 쓰기 task가 자기가 가진 날짜 값마다 파일을 써서 최대 500×40개가 된다",
          "Each write task writes a file for every date value it holds, up to 500 × 40"
        ],
        [
          "Parquet는 행마다 파일 하나를 만들어야 한다",
          "Parquet must create one file per row"
        ],
        [
          "partitionBy가 자료를 열마다 복제한다",
          "partitionBy duplicates the data once per column"
        ],
        [
          "spark.sql.shuffle.partitions가 출력 파일 수를 직접 정한다",
          "spark.sql.shuffle.partitions directly sets the output file count"
        ]
      ],
      "explanation": [
        "파일 수는 쓰기 task 수와 각 task가 가진 파티션 값의 조합으로 정해집니다. 쓰기 전에 셔플이 없으므로 셔플 설정은 이 수를 정하지 않습니다.",
        "File count follows the write tasks times the partition values each task holds. No shuffle happens before this write, so the shuffle setting does not determine it."
      ],
      "concept": "small-files-from-partitionby",
      "reference": "https://spark.apache.org/docs/latest/sql-data-sources-load-save-functions.html#bucketing-sorting-and-partitioning"
    },
    {
      "prompt": [
        "스트리밍 질의 `groupBy(window(eventTime, '5 minutes')).count()`에 withWatermark가 없다. 상태 행 수 지표가 매일 계속 늘어난다. 진단은?",
        "A streaming query runs `groupBy(window(eventTime, '5 minutes')).count()` with no withWatermark. Its state-row metric grows every day. What is the diagnosis?"
      ],
      "choices": [
        [
          "워터마크가 없어 엔진이 모든 창의 상태를 유지하니, 워터마크로 상태를 제한한다",
          "Without a watermark the engine keeps state for every window; add one to bound state"
        ],
        [
          "트리거 간격이 너무 짧아 상태가 늘어난다",
          "The trigger interval is too short, so state grows"
        ],
        [
          "complete 출력 모드로 바꾸면 상태가 줄어든다",
          "Switching to complete output mode shrinks the state"
        ],
        [
          "체크포인트 위치가 없어 상태가 중복된다",
          "A missing checkpoint location duplicates state"
        ]
      ],
      "explanation": [
        "늦은 자료가 언제 끝나는지 모르면 엔진은 옛 창을 정리할 수 없습니다. complete 모드는 모든 결과를 유지하므로 상태를 줄이지 못합니다.",
        "Without knowing when late data ends, the engine cannot drop old windows. Complete mode keeps all results, so it does not shrink state."
      ],
      "concept": "unbounded-streaming-state",
      "reference": "https://spark.apache.org/docs/latest/structured-streaming-programming-guide.html#handling-late-data-and-watermarking"
    },
    {
      "prompt": [
        "테이블은 `date` 열로 파티션되어 있다. 질의는 `WHERE to_date(ts) = '2026-01-01'`이고, 계획의 FileScan에 `PartitionFilters: []`가 보이며 모든 날짜 디렉터리를 읽는다. 진단은?",
        "A table is partitioned by `date`. The query uses `WHERE to_date(ts) = '2026-01-01'`; the plan's FileScan shows `PartitionFilters: []` and every date directory is read. Diagnosis?"
      ],
      "choices": [
        [
          "필터가 파티션 열이 아닌 ts 식에 걸려 디렉터리를 제외하지 못하니 date 열로 거른다",
          "The filter is on a ts expression, not the partition column, so no directories are pruned; filter on date"
        ],
        [
          "Parquet는 파티션 제외를 지원하지 않는다",
          "Parquet does not support partition pruning"
        ],
        [
          "먼저 테이블을 cache해야 제외가 동작한다",
          "The table must be cached before pruning works"
        ],
        [
          "셔플 파티션 수를 늘려야 한다",
          "Shuffle partitions must be increased"
        ]
      ],
      "explanation": [
        "파티션 제외는 파티션 열에 대한 조건으로 동작합니다. 계획의 빈 PartitionFilters가 그 조건이 없음을 보여 주며, 캐시나 셔플 설정과는 무관합니다.",
        "Partition pruning works from conditions on the partition column. The empty PartitionFilters shows none exists; caching and shuffle settings are unrelated."
      ],
      "concept": "partition-pruning-diagnosis",
      "reference": "https://spark.apache.org/docs/latest/sql-data-sources-parquet.html#partition-discovery"
    },
    {
      "prompt": [
        "executor 로그: `Container killed by YARN for exceeding memory limits ... Consider boosting spark.executor.memoryOverhead`. 힙 OOM 로그는 없다. 증거가 뒷받침하는 것은?",
        "Executor log: `Container killed by YARN for exceeding memory limits ... Consider boosting spark.executor.memoryOverhead`. There is no heap OOM. What does the evidence support?"
      ],
      "choices": [
        [
          "executor 프로세스 전체(힙+오버헤드)가 컨테이너 한도를 넘었으니 오버헤드와 파티션 크기를 검토한다",
          "The whole executor process (heap plus overhead) exceeded the container limit; review overhead and partition sizes"
        ],
        [
          "드라이버 힙이 부족하다",
          "The driver heap is too small"
        ],
        [
          "로컬 디스크가 가득 찼다",
          "The local disk is full"
        ],
        [
          "입력 파일의 스키마가 바뀌었다",
          "The input file schema changed"
        ]
      ],
      "explanation": [
        "컨테이너는 힙 밖의 메모리까지 포함해 한도를 적용합니다. 힙 OOM이 없고 executor가 종료되었으므로 드라이버나 디스크 문제로 볼 근거가 없습니다.",
        "The container limit covers memory outside the heap too. With no heap OOM and an executor killed, there is no evidence for a driver or disk problem."
      ],
      "concept": "executor-memory-overhead",
      "reference": "https://spark.apache.org/docs/latest/configuration.html#application-properties"
    },
    {
      "prompt": [
        "`Task not serializable: java.io.NotSerializableException: com.acme.DbClient`가 났다. DbClient는 드라이버에서 만들고 map 안의 함수에서 참조한다. 진단은?",
        "The job fails with `Task not serializable: java.io.NotSerializableException: com.acme.DbClient`. DbClient is created on the driver and referenced inside a map function. Diagnosis?"
      ],
      "choices": [
        [
          "클로저가 직렬화할 수 없는 드라이버 객체를 담고 있으니 executor 안에서(예: 파티션마다) 만든다",
          "The closure captures a non-serializable driver object; create the client on executors, e.g. per partition"
        ],
        [
          "자료가 너무 커서 직렬화되지 않는다",
          "The data is too large to serialize"
        ],
        [
          "입력 자료의 스키마가 맞지 않는다",
          "The input schema does not match"
        ],
        [
          "클러스터 매니저가 응답하지 않는다",
          "The cluster manager is not responding"
        ]
      ],
      "explanation": [
        "함수와 그 함수가 참조하는 객체는 직렬화되어 executor로 전송됩니다. 예외에 자료가 아니라 DbClient 클래스가 찍혀 있으므로 클로저 문제입니다.",
        "Functions and the objects they reference are serialized and shipped to executors. The exception names the DbClient class, not the data, so it is a closure problem."
      ],
      "concept": "closure-serialization",
      "reference": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#understanding-closures-"
    },
    {
      "prompt": [
        "주문 100만 행을 customers와 id로 inner join했더니 130만 행이 되었다. customers.groupBy('id').count()에 count > 1인 id가 있다. 진단은?",
        "Inner-joining 1,000,000 orders to customers on id yields 1,300,000 rows. customers.groupBy('id').count() shows ids with count > 1. Diagnosis?"
      ],
      "choices": [
        [
          "customers 쪽 키가 유일하지 않아 일치 행마다 주문이 곱해졌다",
          "The customers key is not unique, so each order multiplies per matching row"
        ],
        [
          "Spark가 셔플 재시도에서 행을 중복시켰다",
          "Spark duplicated rows during a shuffle retry"
        ],
        [
          "브로드캐스트가 행을 executor 수만큼 복사했다",
          "Broadcasting copied rows once per executor"
        ],
        [
          "inner join이 일치하지 않는 행도 추가했다",
          "The inner join added unmatched rows"
        ]
      ],
      "explanation": [
        "조인은 일치하는 행 쌍마다 결과를 만들며, 중복 id 증거가 그 증가를 설명합니다. inner join은 불일치 행을 넣지 않고 브로드캐스트는 결과 행을 늘리지 않습니다.",
        "A join emits one row per matching pair, and the duplicate-id evidence explains the growth. Inner joins drop unmatched rows, and broadcasting does not add result rows."
      ],
      "concept": "join-row-multiplication",
      "reference": "https://spark.apache.org/docs/latest/sql-ref-syntax-qry-select-join.html"
    },
    {
      "prompt": [
        "Web UI의 stage에 Shuffle Read 40GB, 파티션 200개, Spill (Disk) 80GB가 보이고 task가 느리다. 증거와 맞는 해석은?",
        "A Web UI stage shows Shuffle Read 40 GB over 200 partitions, Spill (Disk) 80 GB, and slow tasks. Which interpretation fits the evidence?"
      ],
      "choices": [
        [
          "task당 자료(약 200MB)가 실행 메모리를 넘어 정렬·집계 자료가 디스크로 흘러넘쳤으니 파티션 크기를 확인한다",
          "Per-task data (about 200 MB) exceeds execution memory, so sort/aggregation data spilled to disk; check partition sizes"
        ],
        [
          "디스크 장치가 고장 났다",
          "A disk device has failed"
        ],
        [
          "셔플 자료가 손상되어 다시 읽고 있다",
          "Shuffle data is corrupt and being re-read"
        ],
        [
          "드라이버가 결과를 수집하느라 느리다",
          "The driver is slow because it is collecting results"
        ]
      ],
      "explanation": [
        "Spill 지표는 메모리에 다 담지 못한 자료를 디스크에 썼다는 뜻입니다. 장치 고장이나 손상을 보여 주는 오류는 없으므로 파티션 크기와 메모리부터 봅니다.",
        "The spill metric means data that didn't fit in memory was written to disk. No errors indicate device failure or corruption, so check partition size and memory first."
      ],
      "concept": "shuffle-spill-diagnosis",
      "reference": "https://spark.apache.org/docs/latest/web-ui.html"
    }
  ]
} satisfies AuthoredLesson;
