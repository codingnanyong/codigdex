import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "경계 조건·실패 한계·호환성·동시성에서 Spark가 보장하는 것과 보장하지 않는 것을 검증한다.",
    "Verify what Spark does and does not guarantee at edge cases, failure boundaries, compatibility limits and under concurrency."
  ],
  "example": "jdbc: partitionColumn=id lowerBound=0 upperBound=1000 numPartitions=4\nspark.sql.sources.partitionOverwriteMode=dynamic\nwithWatermark(\"eventTime\", \"10 minutes\")   # watermark now 12:20",
  "questions": [
    {
      "prompt": [
        "창 집계에 withWatermark('eventTime', '10 minutes')를 쓰며 현재 워터마크는 12:20이다. 이벤트 시각 12:15인 자료가 도착했다. 보장되는 것은?",
        "A window aggregation uses withWatermark('eventTime', '10 minutes'), and the watermark is now 12:20. An event with time 12:15 arrives. What is guaranteed?"
      ],
      "choices": [
        [
          "어느 쪽도 보장되지 않는다. 허용치 안의 자료만 집계가 보장된다",
          "Neither outcome is guaranteed; only data within the threshold is guaranteed to be aggregated"
        ],
        [
          "반드시 버려진다",
          "It is always dropped"
        ],
        [
          "반드시 집계에 포함된다",
          "It is always included in the aggregate"
        ],
        [
          "질의가 오류로 멈춘다",
          "The query stops with an error"
        ]
      ],
      "explanation": [
        "워터마크는 허용치 안의 자료를 버리지 않는다는 한쪽 방향만 보장합니다. 허용치를 넘은 자료는 처리될 수도, 버려질 수도 있습니다.",
        "The watermark guarantees only one direction: data within the threshold is not dropped. Data later than that may or may not be processed."
      ],
      "concept": "watermark-late-data-guarantee",
      "reference": "https://spark.apache.org/docs/latest/structured-streaming-programming-guide.html#semantic-guarantees-of-aggregation-with-watermarking"
    },
    {
      "prompt": [
        "map 변환 안에서 accumulator를 1씩 더한 뒤 액션을 실행했다. 실행 중 일부 task가 재시도되었다. accumulator 값에 대해 맞는 것은?",
        "An accumulator is incremented by 1 inside a map transformation, then an action runs. Some tasks were retried. What is true about the accumulator's value?"
      ],
      "choices": [
        [
          "변환 안의 갱신은 재실행 때 두 번 이상 반영될 수 있어 실제 행 수보다 클 수 있다",
          "Updates inside transformations may be applied more than once on re-execution, so it can exceed the row count"
        ],
        [
          "재시도와 관계없이 항상 정확히 한 번 반영된다",
          "Updates are always applied exactly once regardless of retries"
        ],
        [
          "재시도된 task의 갱신은 항상 버려져 더 작아진다",
          "Retried tasks' updates are always discarded, so it is smaller"
        ],
        [
          "변환 안에서는 accumulator를 갱신할 수 없어 오류가 난다",
          "Accumulators can't be updated in transformations, so it errors"
        ]
      ],
      "explanation": [
        "한 번 반영이 보장되는 것은 액션 안의 갱신뿐입니다. 변환 안의 갱신은 오류가 아니지만 재실행되면 중복 반영될 수 있습니다.",
        "Only updates inside actions are guaranteed to apply once. Updates in transformations are allowed but can be applied again on re-execution."
      ],
      "concept": "accumulator-in-transformations",
      "reference": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#accumulators"
    },
    {
      "prompt": [
        "JDBC 읽기에 partitionColumn=id, lowerBound=0, upperBound=1000, numPartitions=4를 설정했다. 원본에 id=5000인 행이 있다. 이 행은?",
        "A JDBC read sets partitionColumn=id, lowerBound=0, upperBound=1000, numPartitions=4. The source has a row with id=5000. What happens to it?"
      ],
      "choices": [
        [
          "읽힌다. 경계값은 파티션 간격만 정하고 행을 거르지 않는다",
          "It is read; the bounds set the partition stride and do not filter rows"
        ],
        [
          "upperBound 밖이라 제외된다",
          "It is excluded because it is above upperBound"
        ],
        [
          "읽기가 범위 오류로 실패한다",
          "The read fails with a range error"
        ],
        [
          "별도의 다섯 번째 파티션으로 읽힌다",
          "It is read into a separate fifth partition"
        ]
      ],
      "explanation": [
        "경계값은 파티션 나누기에만 쓰이므로 범위 밖 행은 마지막 파티션에 들어갑니다. 행을 걸러야 하면 별도 조건을 넣어야 합니다.",
        "The bounds are used only to split partitions, so out-of-range rows go into the last partition. To filter rows, add an explicit condition."
      ],
      "concept": "jdbc-partition-bounds",
      "reference": "https://spark.apache.org/docs/latest/sql-data-sources-jdbc.html"
    },
    {
      "prompt": [
        "테이블은 date로 파티션되어 30일치가 있다. partitionOverwriteMode=dynamic에서 mode('overwrite')와 partitionBy('date')로 date=D만 담긴 df를 쓰면 다른 날짜는?",
        "A table partitioned by date holds 30 days. With partitionOverwriteMode=dynamic, a df containing only date=D is written with mode('overwrite') and partitionBy('date'). What happens to other dates?"
      ],
      "choices": [
        [
          "그대로 남고 D 파티션만 교체된다",
          "They are kept; only partition D is replaced"
        ],
        [
          "모두 삭제되고 D만 남는다",
          "All are deleted and only D remains"
        ],
        [
          "D는 교체되지 않고 덧붙여진다",
          "D is appended rather than replaced"
        ],
        [
          "파티션된 테이블에는 overwrite할 수 없어 실패한다",
          "It fails because partitioned tables can't be overwritten"
        ]
      ],
      "explanation": [
        "dynamic 모드는 쓰는 자료에 있는 파티션만 덮어씁니다. 모든 파티션을 지우는 것은 기본값인 static 모드의 동작입니다.",
        "Dynamic mode overwrites only partitions present in the written data. Deleting all partitions is the behavior of the default static mode."
      ],
      "concept": "dynamic-partition-overwrite",
      "reference": "https://spark.apache.org/docs/latest/configuration.html#runtime-sql-configuration"
    },
    {
      "prompt": [
        "파티션 4개인 DataFrame에 monotonically_increasing_id()로 열을 추가했다. 이 값에 대해 보장되는 것은?",
        "A column is added with monotonically_increasing_id() to a DataFrame with 4 partitions. What is guaranteed about the values?"
      ],
      "choices": [
        [
          "유일하고 증가하지만 연속적이지는 않다",
          "They are unique and increasing, but not consecutive"
        ],
        [
          "0부터 n-1까지 빈틈없는 연속 값이다",
          "They are consecutive values from 0 to n-1"
        ],
        [
          "파티션이 달라도 1부터 다시 시작한다",
          "Each partition restarts from 1"
        ],
        [
          "유일성도 보장되지 않는다",
          "Not even uniqueness is guaranteed"
        ]
      ],
      "explanation": [
        "ID의 상위 비트에 파티션 번호가 들어가므로 파티션 사이에 큰 간격이 생깁니다. 연속 번호가 필요하면 순위 함수 같은 다른 방법이 필요합니다.",
        "The partition ID occupies the upper bits, leaving large gaps between partitions. Consecutive numbers need another approach, such as a ranking function."
      ],
      "concept": "monotonically-increasing-id",
      "reference": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.functions.monotonically_increasing_id.html"
    },
    {
      "prompt": [
        "상태가 있는 스트리밍 집계의 그룹 키를 user에서 (user, device)로 바꾸고 같은 checkpointLocation으로 재시작하려 한다. 맞는 판단은?",
        "A stateful streaming aggregation's grouping key changes from user to (user, device), and the query will restart with the same checkpointLocation. What is the correct judgment?"
      ],
      "choices": [
        [
          "상태 연산의 그룹 키 변경은 기존 체크포인트와 호환되지 않으니 새 체크포인트와 재처리 계획이 필요하다",
          "Changing a stateful operation's grouping keys is incompatible with the checkpoint; plan a new checkpoint and reprocessing"
        ],
        [
          "엔진이 기존 상태를 새 키로 자동 변환한다",
          "The engine converts existing state to the new key automatically"
        ],
        [
          "새 키의 상태는 0부터 시작하고 옛 상태는 그대로 쓰인다",
          "New-key state starts at zero while old state is still used"
        ],
        [
          "체크포인트는 오프셋만 담으므로 아무 문제 없다",
          "Checkpoints hold only offsets, so nothing breaks"
        ]
      ],
      "explanation": [
        "체크포인트에는 상태도 저장되며, 상태 스키마나 그룹 키 변경은 재시작 호환 범위 밖입니다. 엔진이 상태를 자동 변환하지 않습니다.",
        "Checkpoints also store state, and changing state schema or grouping keys is outside restart compatibility. The engine does not migrate state automatically."
      ],
      "concept": "stateful-checkpoint-compatibility",
      "reference": "https://spark.apache.org/docs/latest/structured-streaming-programming-guide.html#recovery-semantics-after-changes-in-a-streaming-query"
    },
    {
      "prompt": [
        "left outer join에서 왼쪽(보존되는 쪽)에 broadcast 힌트를 주었는데 계획에는 SortMergeJoin이 나온다. 이 결과에 대한 올바른 검증은?",
        "A broadcast hint is put on the left (preserved) side of a left outer join, but the plan shows SortMergeJoin. What correctly explains this result?"
      ],
      "choices": [
        [
          "broadcast hash join은 left outer join의 보존 쪽을 빌드할 수 없어 힌트를 그대로 적용할 수 없다",
          "A broadcast hash join can't build on the preserved side of a left outer join, so the hint can't apply as requested"
        ],
        [
          "힌트는 SQL에서만 동작하고 DataFrame API에서는 무시된다",
          "Hints work only in SQL and are ignored in the DataFrame API"
        ],
        [
          "AQE가 켜져 있으면 모든 힌트가 무시된다",
          "All hints are ignored whenever AQE is enabled"
        ],
        [
          "힌트 문법이 틀렸다면 질의가 실패했어야 하니 계획 출력이 잘못되었다",
          "A bad hint should have failed the query, so the plan output is wrong"
        ]
      ],
      "explanation": [
        "힌트는 요청일 뿐이며, 해당 조인 유형이 그 전략을 지원하지 않으면 다른 전략이 선택됩니다. DataFrame API에도 힌트가 있고 AQE가 모든 힌트를 무시하지는 않습니다.",
        "Hints are requests; if the join type doesn't support the strategy, another one is chosen. The DataFrame API supports hints too, and AQE does not ignore all hints."
      ],
      "concept": "broadcast-hint-join-type-limit",
      "reference": "https://spark.apache.org/docs/latest/sql-ref-syntax-qry-select-hints.html"
    },
    {
      "prompt": [
        "a에는 k가 NULL인 행 2개, b에는 k가 NULL인 행 1개가 있다. inner join `a.k = b.k`에서 NULL 키 행은 몇 개의 결과를 만들까?",
        "Table a has 2 rows with k NULL; table b has 1 row with k NULL. In the inner join `a.k = b.k`, how many result rows do the NULL-key rows produce?"
      ],
      "choices": [
        [
          "0개. NULL = NULL은 참이 아니며, 맞추려면 <=>를 쓴다",
          "0; NULL = NULL is not true, and <=> is needed to match them"
        ],
        [
          "2개",
          "2"
        ],
        [
          "1개",
          "1"
        ],
        [
          "3개",
          "3"
        ]
      ],
      "explanation": [
        "= 비교에서 NULL이 있으면 결과는 NULL이고 조인 조건을 만족하지 않습니다. NULL끼리 맞춰야 한다면 null-safe 비교 <=>가 2개를 만듭니다.",
        "With =, any NULL operand yields NULL, which fails the join condition. The null-safe <=> would match them and produce 2 rows."
      ],
      "concept": "null-join-keys",
      "reference": "https://spark.apache.org/docs/latest/sql-ref-null-semantics.html"
    },
    {
      "prompt": [
        "spark.sql.ansi.enabled=true로 설정되어 있다. `SELECT CAST('abc' AS INT)`의 결과는?",
        "spark.sql.ansi.enabled is set to true. What does `SELECT CAST('abc' AS INT)` do?"
      ],
      "choices": [
        [
          "실행 오류가 난다. NULL이 필요하면 try_cast를 쓴다",
          "It raises a runtime error; try_cast returns NULL instead"
        ],
        [
          "NULL을 돌려준다",
          "It returns NULL"
        ],
        [
          "0을 돌려준다",
          "It returns 0"
        ],
        [
          "문자 코드 값을 정수로 돌려준다",
          "It returns the character codes as an integer"
        ]
      ],
      "explanation": [
        "ANSI 모드에서는 잘못된 형변환이 NULL로 숨지 않고 오류가 됩니다. NULL을 돌려주는 것은 ANSI를 끈 경우나 try_cast의 동작입니다.",
        "In ANSI mode, an invalid cast raises an error instead of silently becoming NULL. Returning NULL is the non-ANSI behavior or what try_cast does."
      ],
      "concept": "ansi-cast-behavior",
      "reference": "https://spark.apache.org/docs/latest/sql-ref-ansi-compliance.html"
    },
    {
      "prompt": [
        "두 Spark job이 같은 Parquet 경로에 동시에 쓴다. 하나는 append, 하나는 overwrite다. save mode가 보장하는 것은?",
        "Two Spark jobs write to the same Parquet path at the same time, one with append and one with overwrite. What do save modes guarantee here?"
      ],
      "choices": [
        [
          "아무것도 보장하지 않는다. save mode는 잠금이 없고 원자적이지 않으니 쓰기 주체를 하나로 조정한다",
          "Nothing here: save modes take no locks and are not atomic, so coordinate a single writer"
        ],
        [
          "overwrite가 항상 나중에 끝나 결과를 확정한다",
          "overwrite always finishes last and wins"
        ],
        [
          "Spark가 두 job을 자동으로 직렬화한다",
          "Spark automatically serializes the two jobs"
        ],
        [
          "append 자료는 overwrite에서 항상 보호된다",
          "Appended data is always protected from the overwrite"
        ]
      ],
      "explanation": [
        "파일 소스의 save mode는 잠금이나 원자성을 제공하지 않으므로 동시 쓰기 결과를 예측할 수 없습니다. 격리가 필요하면 쓰기를 조정하거나 트랜잭션을 지원하는 테이블 계층을 써야 합니다.",
        "File-source save modes provide no locking or atomicity, so concurrent writes are unpredictable. Isolation requires coordinating writers or a transactional table layer."
      ],
      "concept": "save-mode-concurrency",
      "reference": "https://spark.apache.org/docs/latest/sql-data-sources-load-save-functions.html#save-modes"
    }
  ]
} satisfies AuthoredLesson;
