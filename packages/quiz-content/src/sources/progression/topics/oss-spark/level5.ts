import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "여러 제약(SLA·메모리·자료 증가·정확성)을 함께 따져 실행 가능한 Spark 계획과 검증 방법을 고른다.",
    "Weigh several constraints (SLA, memory, data growth, correctness) together to choose an actionable Spark plan and how to verify it."
  ],
  "example": "| constraint          | value                     |\n|---------------------|---------------------------|\n| daily shuffle       | 20 GB - 2 TB              |\n| SLA                 | 45 min                    |\n| dimension table     | 50 MB now, ~30 GB in 1 yr |\n| sink requirement    | no duplicates on restart  |",
  "questions": [
    {
      "prompt": [
        "2TB 사실 테이블을 50MB 차원 테이블과 조인한다. 차원은 1년 안에 30GB로 커질 전망이며 executor 메모리는 16GB다. 가장 알맞은 계획은?",
        "A 2 TB fact table joins a 50 MB dimension expected to reach 30 GB within a year; executors have 16 GB memory. Which plan fits best?"
      ],
      "choices": [
        [
          "임계값 기반 선택에 맡기고 강제 브로드캐스트 힌트는 피하며, 배포 때마다 EXPLAIN으로 조인 전략과 차원 크기를 확인한다",
          "Rely on threshold-based selection, avoid forcing a broadcast hint, and check the join strategy and dimension size with EXPLAIN each release"
        ],
        [
          "지금 빠르니 broadcast 힌트를 영구적으로 고정한다",
          "Pin a broadcast hint permanently because it is fast today"
        ],
        [
          "임계값을 -1로 바꿔 브로드캐스트를 영원히 끈다",
          "Set the threshold to -1 and disable broadcasting forever"
        ],
        [
          "차원을 드라이버로 collect해 Python 사전으로 조인한다",
          "Collect the dimension to the driver and join through a Python dict"
        ]
      ],
      "explanation": [
        "강제 힌트는 차원이 executor 메모리에 가까워질 때 실패 위험을 만들고, 브로드캐스트를 끄면 지금의 이점을 버립니다. 계획 확인을 반복하면 전략 변화를 알아챌 수 있습니다.",
        "A forced hint risks failure as the dimension nears executor memory, and disabling broadcast throws away today's benefit. Repeated plan checks reveal when the strategy changes."
      ],
      "concept": "plan-broadcast-growth",
      "reference": "https://spark.apache.org/docs/latest/sql-performance-tuning.html"
    },
    {
      "prompt": [
        "sort-merge join에서 한 고객 ID가 행의 40%를 차지해 SLA를 놓친다. AQE를 쓸 수 있다. 계획과 검증으로 가장 알맞은 것은?",
        "In a sort-merge join, one customer ID holds 40% of rows and the SLA is missed. AQE is available. Which plan and verification fit best?"
      ],
      "choices": [
        [
          "AQE의 skew join 처리를 켜고, 최종 적응형 계획의 스큐 처리 표시와 task 시간 분포로 확인한다",
          "Enable AQE skew-join handling, then confirm skew handling in the final adaptive plan and the task-duration spread"
        ],
        [
          "셔플 파티션 수만 크게 늘린다",
          "Only raise the shuffle partition count"
        ],
        [
          "executor 수만 두 배로 늘린다",
          "Only double the number of executors"
        ],
        [
          "두 테이블을 모두 cache한다",
          "Cache both tables"
        ]
      ],
      "explanation": [
        "같은 키는 파티션 수를 늘려도 한 파티션에 남고, executor를 늘려도 그 한 task는 빨라지지 않습니다. 스큐 파티션을 쪼개는 처리를 적용하고 계획과 task 분포로 확인해야 합니다.",
        "A single key stays in one partition however many partitions exist, and more executors don't speed up that one task. Split the skewed partition and confirm it in the plan and task spread."
      ],
      "concept": "plan-skew-join-mitigation",
      "reference": "https://spark.apache.org/docs/latest/sql-performance-tuning.html#optimizing-skew-join"
    },
    {
      "prompt": [
        "재생 가능한 소스에서 파일 sink로 쓰는 스트리밍 질의가 재시작 후에도 중복 없이 기록해야 한다. 알맞은 계획과 검증은?",
        "A streaming query reads a replayable source and writes to a file sink; output must have no duplicates after restarts. Which plan and verification fit?"
      ],
      "choices": [
        [
          "고정된 checkpointLocation과 파일 sink를 쓰고, 처리 중 질의를 중단·재시작한 뒤 출력 건수를 입력과 비교한다",
          "Use a fixed checkpointLocation with the file sink, then kill and restart mid-run and compare output counts with input"
        ],
        [
          "속도를 위해 체크포인트를 끈다",
          "Disable checkpointing for speed"
        ],
        [
          "재시작할 때마다 새 체크포인트 경로를 만든다",
          "Create a new checkpoint path on every restart"
        ],
        [
          "멱등성 없이 foreach로 외부 DB에 쓰고 정확히 한 번이라고 간주한다",
          "Write to an external DB through foreach without idempotency and assume exactly-once"
        ]
      ],
      "explanation": [
        "정확히 한 번은 재생 가능한 소스, 같은 체크포인트, 멱등적 sink가 함께 있어야 합니다. 체크포인트를 끄거나 바꾸면 진행 기록을 잃어 재처리·누락이 생깁니다.",
        "Exactly-once needs a replayable source, the same checkpoint and an idempotent sink together. Disabling or changing the checkpoint loses progress and causes reprocessing or gaps."
      ],
      "concept": "plan-streaming-exactly-once",
      "reference": "https://spark.apache.org/docs/latest/structured-streaming-programming-guide.html#output-sinks"
    },
    {
      "prompt": [
        "일별 자료를 date로 파티션해 쓰는데 파일이 5만 개라 하류 조회가 느리다. 날짜마다 자료량은 비슷하다. 알맞은 계획과 검증은?",
        "Daily data is written partitioned by date and produces 50,000 files, slowing downstream reads. Each date holds a similar volume. Which plan and verification fit?"
      ],
      "choices": [
        [
          "쓰기 전에 date로 repartition한 뒤 partitionBy('date')로 쓰고, 디렉터리별 파일 수·크기와 가장 긴 쓰기 task 시간을 확인한다",
          "Repartition by date before partitionBy('date'), then check files and sizes per directory and the longest write task"
        ],
        [
          "작업 전체를 coalesce(1)로 쓴다",
          "Write the whole job with coalesce(1)"
        ],
        [
          "user_id로 partitionBy해 디렉터리를 더 잘게 나눈다",
          "partitionBy user_id to split directories more finely"
        ],
        [
          "파티션을 없애 하류 조회의 날짜 제외를 포기한다",
          "Drop partitioning and give up date pruning downstream"
        ]
      ],
      "explanation": [
        "같은 날짜를 한 task로 모으면 디렉터리당 파일 수가 줄어듭니다. coalesce(1)은 한 task 병목을, 고카디널리티 분할은 더 많은 작은 파일을 만들고, 분할 제거는 제외 이점을 잃습니다.",
        "Grouping each date into one task cuts files per directory. coalesce(1) creates a one-task bottleneck, high-cardinality partitioning makes more tiny files, and dropping partitioning loses pruning."
      ],
      "concept": "plan-small-file-control",
      "reference": "https://spark.apache.org/docs/latest/sql-data-sources-load-save-functions.html#bucketing-sorting-and-partitioning"
    },
    {
      "prompt": [
        "정제한 DataFrame을 반복 단계에서 5번 재사용하는데, 클러스터 메모리로는 전부 담기 어렵다. 알맞은 계획과 검증은?",
        "A cleaned DataFrame is reused five times in iterative steps, and cluster memory cannot hold all of it. Which plan and verification fit?"
      ],
      "choices": [
        [
          "정제 뒤 MEMORY_AND_DISK로 persist하고 액션으로 채운 뒤, Storage 탭에서 캐시 비율을 보고 끝나면 unpersist한다",
          "Persist the cleaned data with MEMORY_AND_DISK, fill it with an action, check the cached fraction in the Storage tab, then unpersist"
        ],
        [
          "모든 중간 DataFrame을 cache한다",
          "Cache every intermediate DataFrame"
        ],
        [
          "드라이버로 collect해 재사용한다",
          "Collect it to the driver and reuse it"
        ],
        [
          "메모리가 부족하니 매번 원본부터 다시 계산한다",
          "Recompute from the source every time because memory is short"
        ]
      ],
      "explanation": [
        "디스크로 넘칠 수 있는 저장 수준은 메모리 부족에서도 재계산을 줄입니다. 모든 중간 결과 캐시는 메모리를 낭비하고, 드라이버 수집은 감당할 수 없습니다.",
        "A storage level that can spill to disk reduces recomputation even when memory is short. Caching every intermediate wastes memory, and collecting to the driver can't scale."
      ],
      "concept": "plan-persistence-level",
      "reference": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#which-storage-level-to-choose"
    },
    {
      "prompt": [
        "행 단위 Python UDF가 문자열을 대문자로만 바꾸는데 job의 대부분 시간을 쓴다. 내장 upper() 함수가 있다. 알맞은 계획과 검증은?",
        "A row-at-a-time Python UDF that only uppercases strings dominates job time. The built-in upper() function exists. Which plan and verification fit?"
      ],
      "choices": [
        [
          "내장 upper()로 바꾸고, 계획에서 Python 평가 단계가 사라졌는지와 같은 입력의 실행 시간·결과를 비교한다",
          "Replace it with built-in upper(), then confirm the Python evaluation step is gone from the plan and compare runtime and results on the same input"
        ],
        [
          "executor 수를 늘려 UDF를 그대로 둔다",
          "Keep the UDF and add more executors"
        ],
        [
          "UDF 결과를 cache해 다음 실행부터 재사용한다",
          "Cache the UDF output for reuse in later runs"
        ],
        [
          "UDF를 드라이버에서 실행하도록 collect한다",
          "Collect the data so the UDF runs on the driver"
        ]
      ],
      "explanation": [
        "내장 함수는 엔진 안에서 실행되어 Python과의 행 단위 자료 교환이 필요 없습니다. executor를 늘려도 그 비용은 남고, 캐시는 다음 날 새 자료에 도움이 되지 않습니다.",
        "Built-in functions run inside the engine and need no row-by-row exchange with Python. More executors keep that cost, and caching does not help new data the next day."
      ],
      "concept": "plan-replace-python-udf",
      "reference": "https://spark.apache.org/docs/latest/api/python/user_guide/sql/arrow_pandas.html"
    },
    {
      "prompt": [
        "일별 셔플이 20GB~2TB로 변하는데 고정된 200 파티션이라 큰 날에는 파티션당 10GB, 작은 날에는 너무 잘다. 알맞은 계획과 검증은?",
        "Daily shuffle varies from 20 GB to 2 TB, but 200 fixed partitions give 10 GB each on big days and tiny ones on small days. Which plan and verification fit?"
      ],
      "choices": [
        [
          "AQE 파티션 병합을 켜고 초기 파티션 수를 크게, 권장 파티션 크기를 정한 뒤 최종 계획의 파티션 수와 spill을 확인한다",
          "Enable AQE partition coalescing with a large initial count and an advisory size, then check the final plan's partition count and spill"
        ],
        [
          "큰 날에 맞춰 영구히 4000으로 고정한다",
          "Fix it at 4000 permanently to suit big days"
        ],
        [
          "파티션을 1개로 설정한다",
          "Set partitions to 1"
        ],
        [
          "executor 수와 같게 설정한다",
          "Set it equal to the number of executors"
        ]
      ],
      "explanation": [
        "AQE는 실제 셔플 크기에 따라 파티션을 합치므로 두 상황 모두에 맞춥니다. 고정값은 한쪽 날에만 맞고, executor 수는 자료 크기와 무관합니다.",
        "AQE merges partitions from actual shuffle sizes, fitting both cases. A fixed value suits only one kind of day, and executor count is unrelated to data size."
      ],
      "concept": "plan-aqe-coalescing",
      "reference": "https://spark.apache.org/docs/latest/sql-performance-tuning.html#coalescing-post-shuffle-partitions"
    },
    {
      "prompt": [
        "Parquet 디렉터리에 coupon 열이 없는 옛 파일과 있는 새 파일이 섞여 있고, 읽은 결과에 coupon이 빠지는 경우가 있다. 알맞은 계획과 검증은?",
        "A Parquet directory mixes old files without a coupon column and new files with it, and reads sometimes lack coupon. Which plan and verification fit?"
      ],
      "choices": [
        [
          "coupon을 포함한 명시적 스키마(또는 mergeSchema=true)로 읽고, 옛 파일 행의 coupon이 NULL인지 확인한다",
          "Read with an explicit schema including coupon (or mergeSchema=true), then confirm old-file rows show coupon as NULL"
        ],
        [
          "옛 파일을 모두 삭제한다",
          "Delete all the old files"
        ],
        [
          "coupon이 빠진 결과를 정상으로 간주한다",
          "Treat results missing coupon as normal"
        ],
        [
          "옛 파일 이름을 바꾸면 스키마가 합쳐진다",
          "Renaming the old files merges the schemas"
        ]
      ],
      "explanation": [
        "스키마 병합은 비용 때문에 기본으로 꺼져 있어 한 파일의 스키마만 쓰일 수 있습니다. 명시적 스키마나 병합을 쓰면 옛 행은 NULL로 채워지며, 자료 삭제는 필요 없습니다.",
        "Schema merging is off by default due to cost, so one file's schema may be used. An explicit schema or merging fills old rows with NULL without deleting data."
      ],
      "concept": "plan-parquet-schema-evolution",
      "reference": "https://spark.apache.org/docs/latest/sql-data-sources-parquet.html#schema-merging"
    },
    {
      "prompt": [
        "공유 클러스터에서 부하가 몰렸다 줄어드는 batch에 동적 할당을 쓰려 한다. executor를 줄여도 셔플 자료 손실이 없어야 한다. 알맞은 계획과 검증은?",
        "On a shared cluster, bursty batch jobs should use dynamic allocation without losing shuffle data when executors are removed. Which plan and verification fit?"
      ],
      "choices": [
        [
          "외부 셔플 서비스나 셔플 추적과 함께 동적 할당을 켜고 최소·최대 executor를 정한 뒤, UI의 executor 증감과 셔플 fetch 실패 여부를 확인한다",
          "Enable dynamic allocation with an external shuffle service or shuffle tracking, set min/max executors, then watch executor scaling and fetch failures in the UI"
        ],
        [
          "동적 할당만 켜고 셔플 자료 보존 설정은 생략한다",
          "Enable dynamic allocation alone and skip shuffle preservation"
        ],
        [
          "최대 executor 수로 고정 할당한다",
          "Statically allocate the maximum executors"
        ],
        [
          "셔플을 피하려고 모든 집계를 드라이버에서 한다",
          "Do all aggregation on the driver to avoid shuffles"
        ]
      ],
      "explanation": [
        "executor를 제거해도 셔플 파일을 쓸 수 있도록 보존 장치가 필요합니다. 고정 최대 할당은 공유 자원을 낭비하고, 드라이버 집계는 규모를 감당하지 못합니다.",
        "Removing executors requires a mechanism that keeps shuffle files available. Static maximum allocation wastes shared capacity, and driver-side aggregation does not scale."
      ],
      "concept": "plan-dynamic-allocation",
      "reference": "https://spark.apache.org/docs/latest/job-scheduling.html#dynamic-resource-allocation"
    },
    {
      "prompt": [
        "이벤트가 최대 2시간 안에 재전송될 수 있다. event_id로 중복을 제거해야 하지만 상태가 무한히 커지면 안 된다. 알맞은 계획과 검증은?",
        "Events may be redelivered within 2 hours. Duplicates must be removed by event_id without unbounded state. Which plan and verification fit?"
      ],
      "choices": [
        [
          "withWatermark('eventTime', '2 hours') 뒤 event_id와 eventTime으로 dropDuplicates하고, 중복을 재전송해 결과와 상태 행 수 추이를 확인한다",
          "Apply withWatermark('eventTime', '2 hours') then dropDuplicates on event_id and eventTime; replay duplicates and check output and state-row trends"
        ],
        [
          "워터마크 없이 event_id로만 dropDuplicates한다",
          "dropDuplicates on event_id only, without a watermark"
        ],
        [
          "각 마이크로배치 안에서만 중복을 제거한다",
          "Remove duplicates only within each micro-batch"
        ],
        [
          "중복 제거를 하류 보고서 작성자에게 맡긴다",
          "Leave deduplication to downstream report authors"
        ]
      ],
      "explanation": [
        "워터마크와 이벤트 시각 열을 함께 쓰면 엔진이 옛 중복 기록을 정리할 수 있습니다. 워터마크가 없으면 모든 ID를 영원히 보관하고, 배치 안 제거는 배치를 넘는 중복을 놓칩니다.",
        "Using the watermark with the event-time column lets the engine drop old dedup records. Without a watermark every ID is kept forever, and per-batch removal misses cross-batch duplicates."
      ],
      "concept": "plan-streaming-dedup-bounded",
      "reference": "https://spark.apache.org/docs/latest/structured-streaming-programming-guide.html#streaming-deduplication"
    }
  ]
} satisfies AuthoredLesson;
