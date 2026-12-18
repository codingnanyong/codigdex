import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그, 쿼리 결과, 메타데이터 증거로 Hive 문제의 원인을 진단하고 알맞은 조치를 고른다.",
    "Diagnose Hive problems from logs, query results and metadata evidence, then choose the matching fix."
  ],
  "example": "FAILED: SemanticException [Error 10025]: Line 1:7\nExpression not in GROUP BY key 'name'",
  "questions": [
    {
      "prompt": [
        "hdfs dfs -put으로 /data/sales/dt=2026-05-02/에 파일을 넣었다. WHERE dt='2026-05-02' 조회는 0행이고, SHOW PARTITIONS에 이 파티션이 없다. 조치는?",
        "Files were put into /data/sales/dt=2026-05-02/ with hdfs dfs -put. WHERE dt='2026-05-02' returns 0 rows, and SHOW PARTITIONS lacks it. What fixes it?"
      ],
      "choices": [
        [
          "ALTER TABLE ADD PARTITION 또는 MSCK REPAIR TABLE로 파티션을 등록한다",
          "Register the partition with ALTER TABLE ADD PARTITION or MSCK REPAIR TABLE"
        ],
        [
          "ANALYZE TABLE로 통계를 다시 계산한다",
          "Recompute statistics with ANALYZE TABLE"
        ],
        [
          "테이블을 관리형으로 다시 만든다",
          "Recreate the table as a managed table"
        ],
        [
          "쿼리에 ORDER BY dt를 추가한다",
          "Add ORDER BY dt to the query"
        ]
      ],
      "explanation": [
        "메타스토어에 파티션이 등록되지 않아 쿼리가 그 디렉터리를 모릅니다. 통계 계산으로는 새 파티션이 등록되지 않습니다.",
        "The metastore has no entry for the partition, so queries don't know the directory exists. Computing statistics does not register new partitions."
      ],
      "concept": "unregistered-partition",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL"
    },
    {
      "prompt": [
        "FIELDS TERMINATED BY ','로 정의한 텍스트 테이블에서 첫 열에 'a|3|kr' 전체가 들어가고 나머지 열은 NULL이다. 이 증거와 가장 잘 맞는 원인은?",
        "A text table is defined with FIELDS TERMINATED BY ','. The first column shows 'a|3|kr' and the other columns are NULL. Which cause best fits this evidence?"
      ],
      "choices": [
        [
          "파일 구분자는 '|'인데 테이블 정의는 ','다",
          "The file is '|'-delimited but the table expects ','"
        ],
        [
          "메타스토어가 응답하지 않는다",
          "The metastore is not responding"
        ],
        [
          "파티션이 등록되지 않았다",
          "The partition is not registered"
        ],
        [
          "나머지 열을 STRING으로 선언해야 한다",
          "The other columns must be declared STRING"
        ]
      ],
      "explanation": [
        "구분자를 찾지 못해 한 줄 전체가 첫 열로 들어갔습니다. 메타스토어나 파티션 문제라면 행 자체가 보이지 않았을 것입니다.",
        "No delimiter was found, so the whole line landed in the first column. A metastore or partition problem would hide the rows entirely."
      ],
      "concept": "row-format-delimiter-mismatch",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL"
    },
    {
      "prompt": [
        "SELECT name, region, SUM(qty) FROM t GROUP BY region이 예시 로그처럼 실패했다. 올바른 수정은?",
        "SELECT name, region, SUM(qty) FROM t GROUP BY region fails as in the example log. What is the correct fix?"
      ],
      "choices": [
        [
          "name을 GROUP BY에 넣거나 집계 함수로 감싼다",
          "Add name to GROUP BY, or wrap it in an aggregate function"
        ],
        [
          "HAVING 절을 추가한다",
          "Add a HAVING clause"
        ],
        [
          "GROUP BY를 SORT BY로 바꾼다",
          "Replace GROUP BY with SORT BY"
        ],
        [
          "테이블을 name으로 파티션한다",
          "Partition the table by name"
        ]
      ],
      "explanation": [
        "그룹 키도 집계도 아닌 열은 그룹당 값이 하나로 정해지지 않아 거부됩니다. HAVING을 추가해도 SELECT 목록의 문제는 그대로입니다.",
        "A column that is neither a group key nor aggregated has no single value per group, so it is rejected. Adding HAVING leaves the SELECT-list problem in place."
      ],
      "concept": "group-by-key-error",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+GroupBy",
      "includeExample": true
    },
    {
      "prompt": [
        "로그: 'Dynamic partition strict mode requires at least one static partition column.' INSERT는 PARTITION (country, dt)를 쓴다. 설정을 바꾸지 않고 통과하려면?",
        "Log: 'Dynamic partition strict mode requires at least one static partition column.' The INSERT uses PARTITION (country, dt). How can it pass without changing settings?"
      ],
      "choices": [
        [
          "앞쪽 열에 정적 값을 준다: PARTITION (country='kr', dt)",
          "Give the leading column a static value: PARTITION (country='kr', dt)"
        ],
        [
          "SELECT에서 dt를 첫 열로 옮긴다",
          "Move dt to the first SELECT column"
        ],
        [
          "INSERT OVERWRITE를 INSERT INTO로 바꾼다",
          "Change INSERT OVERWRITE to INSERT INTO"
        ],
        [
          "실행 전에 ANALYZE TABLE을 돌린다",
          "Run ANALYZE TABLE before the insert"
        ]
      ],
      "explanation": [
        "strict 모드에서는 정적 파티션 열이 최소 하나 필요하고, 정적 열은 동적 열보다 앞에 와야 합니다. 동적 파티션 열은 SELECT 맨 끝에 와야 하므로 dt를 앞으로 옮기면 안 됩니다.",
        "Strict mode needs at least one static partition column, and static columns must come before dynamic ones. Dynamic columns belong at the end of SELECT, so moving dt first is wrong."
      ],
      "concept": "dynamic-partition-strict-mode",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/DynamicPartitions"
    },
    {
      "prompt": [
        "텍스트 테이블에서 amount는 INT다. 원본 줄 'ord7,N/A,kr'에 대해 쿼리는 오류 없이 amount를 NULL로 보여 준다. 설명으로 맞는 것은?",
        "In a text table, amount is INT. For the raw line 'ord7,N/A,kr' the query shows amount as NULL with no error. Which explanation fits?"
      ],
      "choices": [
        [
          "'N/A'를 INT로 해석할 수 없어 읽을 때 NULL이 된다",
          "'N/A' cannot be read as INT, so it becomes NULL on read"
        ],
        [
          "Hive가 해당 행을 조용히 버렸다",
          "Hive silently dropped the row"
        ],
        [
          "LOAD 시점에 값이 NULL로 변환되어 저장됐다",
          "The value was converted to NULL when it was loaded"
        ],
        [
          "메타스토어의 열 타입이 손상됐다",
          "The column type in the metastore is corrupted"
        ]
      ],
      "explanation": [
        "읽을 때 스키마를 적용하므로 해석할 수 없는 값은 NULL이 되고, 행은 남아 있습니다. 파일 자체에는 여전히 'N/A'가 저장되어 있습니다.",
        "The schema is applied on read, so an unparsable value becomes NULL while the row remains. The file itself still contains 'N/A'."
      ],
      "concept": "unparsable-value-null",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+Types"
    },
    {
      "prompt": [
        "UPDATE orders SET status='x' WHERE id=7이 '테이블이 transactional이 아니다'는 오류로 실패한다. orders는 'transactional'='true'가 없는 텍스트 테이블이다. 직접적인 해결책은?",
        "UPDATE orders SET status='x' WHERE id=7 fails saying the table is not transactional. orders is a text table without 'transactional'='true'. What is the direct fix?"
      ],
      "choices": [
        [
          "ORC 기반 transactional(ACID) 관리형 테이블로 옮긴 뒤 UPDATE한다",
          "Migrate to a transactional (ACID) managed ORC table, then run the UPDATE"
        ],
        [
          "UPDATE에 파티션 조건을 추가해 다시 실행한다",
          "Retry the UPDATE with a partition filter"
        ],
        [
          "먼저 MSCK REPAIR TABLE을 실행한다",
          "Run MSCK REPAIR TABLE first"
        ],
        [
          "INSERT INTO로 수정한 행을 하나 더 넣는다",
          "Append a corrected row with INSERT INTO"
        ]
      ],
      "explanation": [
        "UPDATE와 DELETE는 transactional 테이블에서만 지원됩니다. INSERT INTO로 행을 추가하면 이전 값과 새 값이 둘 다 남습니다.",
        "UPDATE and DELETE are supported only on transactional tables. Appending with INSERT INTO leaves both the old and the new value."
      ],
      "concept": "acid-required-for-update",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/Hive+Transactions"
    },
    {
      "prompt": [
        "events는 dt로 파티션돼 있다. WHERE event_date = '2026-05-02'(일반 열)로 조회하자 EXPLAIN에서 모든 파티션을 읽는다. 개선책은?",
        "events is partitioned by dt. A query filters WHERE event_date = '2026-05-02' (a regular column), and EXPLAIN shows every partition read. What improves it?"
      ],
      "choices": [
        [
          "파티션 열 dt에도 조건을 건다",
          "Also filter on the partition column dt"
        ],
        [
          "event_date로 버킷을 추가한다",
          "Add bucketing on event_date"
        ],
        [
          "ANALYZE TABLE로 통계를 만든다",
          "Compute statistics with ANALYZE TABLE"
        ],
        [
          "ORDER BY event_date를 추가한다",
          "Add ORDER BY event_date"
        ]
      ],
      "explanation": [
        "파티션 가지치기는 파티션 열에 대한 조건에서만 일어납니다. 값이 같더라도 일반 열 조건으로는 디렉터리를 건너뛸 수 없습니다.",
        "Partition pruning happens only for predicates on partition columns. A filter on a regular column cannot skip directories, even if its values coincide with dt."
      ],
      "concept": "pruning-requires-partition-column",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+Select"
    },
    {
      "prompt": [
        "ALTER TABLE t ADD COLUMNS (channel STRING) 이후, 변경 전에 쓴 행은 channel이 NULL이고 이후 행은 값이 있다. 이 증거가 뜻하는 것은?",
        "After ALTER TABLE t ADD COLUMNS (channel STRING), rows written before the change show channel as NULL; later rows have values. What does this evidence indicate?"
      ],
      "choices": [
        [
          "정상이다 — 기존 파일에는 열이 없으니 필요하면 다시 써서 채운다",
          "Expected: old files lack the column; rewrite them if values are needed"
        ],
        [
          "테이블이 손상됐으니 백업에서 복구해야 한다",
          "The table is corrupted and must be restored from backup"
        ],
        [
          "메타스토어가 새 열 정의를 잃었다",
          "The metastore lost the new column definition"
        ],
        [
          "SerDe가 STRING 열을 읽지 못한다",
          "The SerDe cannot read STRING columns"
        ]
      ],
      "explanation": [
        "ADD COLUMNS는 메타데이터만 바꾸고 기존 파일을 다시 쓰지 않으므로, 기존 행의 새 열은 NULL로 읽힙니다. 새 행에는 값이 있으니 정의도 SerDe도 정상입니다.",
        "ADD COLUMNS changes only metadata and does not rewrite files, so old rows read the new column as NULL. New rows have values, so the definition and SerDe are fine."
      ],
      "concept": "add-columns-old-data-null",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL"
    },
    {
      "prompt": [
        "일일 작업 INSERT INTO TABLE daily PARTITION (dt='2026-05-02') SELECT ...가 타임아웃 후 재실행됐고, 그 dt의 행 수가 두 배가 됐다. 근본 수정은?",
        "A daily job INSERT INTO TABLE daily PARTITION (dt='2026-05-02') SELECT ... was rerun after a timeout, and that dt's row count doubled. What is the root fix?"
      ],
      "choices": [
        [
          "해당 파티션에 INSERT OVERWRITE를 써서 재실행 시 교체되게 한다",
          "Use INSERT OVERWRITE for the partition so reruns replace it"
        ],
        [
          "하위 쿼리마다 DISTINCT를 붙인다",
          "Add DISTINCT to every downstream query"
        ],
        [
          "재실행 전에 ANALYZE TABLE을 실행한다",
          "Run ANALYZE TABLE before rerunning"
        ],
        [
          "SELECT에 SORT BY를 추가한다",
          "Add SORT BY to the SELECT"
        ]
      ],
      "explanation": [
        "INSERT INTO는 추가하므로 재실행하면 중복이 생깁니다. 하위 쿼리마다 DISTINCT를 붙이면 증상만 가리고, 실제로 같은 값이 여러 번 나오는 정상 행까지 합칠 수 있습니다.",
        "INSERT INTO appends, so a rerun duplicates rows. DISTINCT downstream only hides the symptom and can merge legitimate repeated rows."
      ],
      "concept": "idempotent-insert-overwrite",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DML"
    },
    {
      "prompt": [
        "orders 1,000행을 customers와 customer_id로 INNER JOIN하자 3,000행이 됐다. SELECT customer_id, COUNT(*) FROM customers GROUP BY customer_id HAVING COUNT(*) > 1이 행을 반환한다. 원인은?",
        "orders (1,000 rows) INNER JOIN customers ON customer_id yields 3,000 rows. SELECT customer_id, COUNT(*) FROM customers GROUP BY customer_id HAVING COUNT(*) > 1 returns rows. What is the cause?"
      ],
      "choices": [
        [
          "customers에 중복 키가 있어 매칭이 곱해졌다 — 키당 한 행으로 정리한다",
          "Duplicate keys in customers multiply matches; reduce it to one row per key"
        ],
        [
          "NULL 키끼리 서로 매칭됐다",
          "NULL keys matched each other"
        ],
        [
          "INNER JOIN은 원래 행을 세 배로 만든다",
          "INNER JOIN inherently triples rows"
        ],
        [
          "맵 조인 변환이 행을 복제했다",
          "Map-join conversion duplicated rows"
        ]
      ],
      "explanation": [
        "한 키에 오른쪽 행이 여러 개면 왼쪽 행이 그 수만큼 반복됩니다. 중복 키 점검 쿼리가 행을 반환한 것이 바로 그 증거입니다. NULL 키는 등호 조인에서 매칭되지 않습니다.",
        "When one key has several right-side rows, each left row repeats that many times; the duplicate-key check confirms this. NULL keys never match in an equality join."
      ],
      "concept": "join-fanout-duplicate-keys",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+Joins"
    }
  ]
} satisfies AuthoredLesson;
