import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Hive의 구성요소와 테이블·파티션·절(clause)의 기본 동작을 구분한다.",
    "Distinguish Hive's components and the basic behavior of tables, partitions and clauses."
  ],
  "example": "CREATE EXTERNAL TABLE sales (item STRING, qty INT)\nPARTITIONED BY (dt STRING)\nLOCATION '/data/sales';\n-- files: /data/sales/dt=2026-01-05/part-00000",
  "questions": [
    {
      "prompt": [
        "데이터 파일을 읽지 않고 sales 테이블의 열 정의, 저장 위치, 파티션 목록을 알아야 한다. 이 정보를 기록·관리하는 Hive 구성요소는?",
        "You need the sales table's columns, storage location and partition list without reading data files. Which Hive component records this information?"
      ],
      "choices": [
        [
          "Hive 메타스토어",
          "Hive Metastore"
        ],
        [
          "HiveServer2",
          "HiveServer2"
        ],
        [
          "Beeline 클라이언트",
          "The Beeline client"
        ],
        [
          "테이블의 ORC 데이터 파일",
          "The table's ORC data files"
        ]
      ],
      "explanation": [
        "메타스토어가 테이블·파티션·위치 정보를 보관합니다. HiveServer2는 쿼리를 받을 때 메타스토어에 이 정보를 물어볼 뿐, 직접 소유하지 않습니다.",
        "The metastore holds table, partition and location metadata. HiveServer2 asks the metastore for it when serving queries; it does not own that catalog."
      ],
      "concept": "metastore-catalog",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/Design"
    },
    {
      "prompt": [
        "BI 도구가 JDBC로 접속해 HiveQL을 제출하고 결과를 받아 간다. 이 도구가 대화하는 Hive 서비스는?",
        "A BI tool connects over JDBC, submits HiveQL and fetches results. Which Hive service is it talking to?"
      ],
      "choices": [
        [
          "HiveServer2",
          "HiveServer2"
        ],
        [
          "Hive 메타스토어",
          "Hive Metastore"
        ],
        [
          "Hive 컴팩터(compactor)",
          "The Hive compactor"
        ],
        [
          "테이블에 지정된 SerDe",
          "The table's SerDe"
        ]
      ],
      "explanation": [
        "HiveServer2가 원격 클라이언트의 쿼리 세션을 받습니다. 메타스토어는 메타데이터만 제공하므로 쿼리를 받아 결과를 돌려주지 않습니다.",
        "HiveServer2 accepts query sessions from remote clients. The metastore only serves metadata; it does not take queries or return results."
      ],
      "concept": "hiveserver2-role",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/Setting+Up+HiveServer2"
    },
    {
      "prompt": [
        "/data/logs를 위치로 쓰는 EXTERNAL 테이블 logs에서 DROP TABLE logs를 실행했다. 결과는?",
        "DROP TABLE logs runs on an EXTERNAL table located at /data/logs. What happens?"
      ],
      "choices": [
        [
          "테이블 메타데이터만 삭제되고 /data/logs의 파일은 남는다",
          "Table metadata is removed; files under /data/logs remain"
        ],
        [
          "메타데이터와 /data/logs의 파일이 모두 삭제된다",
          "Both the metadata and the files under /data/logs are deleted"
        ],
        [
          "파일만 삭제되고 테이블 정의는 남는다",
          "Only the files are deleted; the table definition remains"
        ],
        [
          "파일을 먼저 지우기 전까지 DROP이 거부된다",
          "DROP is refused until the files are deleted first"
        ]
      ],
      "explanation": [
        "외부 테이블을 DROP하면 메타데이터만 지워집니다. 데이터까지 함께 지워지는 것은 관리형(managed) 테이블의 동작입니다.",
        "Dropping an external table removes only its metadata. Deleting the data as well is the behavior of a managed table."
      ],
      "concept": "external-vs-managed-drop",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL"
    },
    {
      "prompt": [
        "sales는 /data/sales에 있고 PARTITIONED BY (dt STRING)이다. 기본 배치에서 dt='2026-01-05' 행은 어디에 저장될까?",
        "sales is at /data/sales and PARTITIONED BY (dt STRING). With the default layout, where are rows for dt='2026-01-05' stored?"
      ],
      "choices": [
        [
          "/data/sales/dt=2026-01-05/ 하위 디렉터리의 파일",
          "In files under the subdirectory /data/sales/dt=2026-01-05/"
        ],
        [
          "모든 데이터 파일 안에 dt 열로 함께 기록된다",
          "Inside every data file, with dt stored as a column"
        ],
        [
          "/data/sales에 있는 sales.dt라는 단일 파일",
          "In a single file named sales.dt under /data/sales"
        ],
        [
          "메타스토어 데이터베이스의 행으로 저장된다",
          "As rows in the metastore database"
        ]
      ],
      "explanation": [
        "파티션 값은 디렉터리 경로와 메타스토어로 표현되며, 데이터 파일 안에 열로 저장되지 않습니다. 메타스토어는 위치만 기록하고 행 데이터는 담지 않습니다.",
        "Partition values are expressed by the directory path and the metastore, not stored as a column inside data files. The metastore records the location, not the row data."
      ],
      "concept": "partition-directory-layout",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL"
    },
    {
      "prompt": [
        "region별 SUM(qty)가 100을 넘는 지역만 남기려 한다. 집계 결과에 조건을 거는 절은?",
        "Keep only regions whose SUM(qty) exceeds 100. Which clause filters on that aggregate?"
      ],
      "choices": [
        [
          "HAVING SUM(qty) > 100",
          "HAVING SUM(qty) > 100"
        ],
        [
          "WHERE SUM(qty) > 100",
          "WHERE SUM(qty) > 100"
        ],
        [
          "ORDER BY SUM(qty) DESC LIMIT 100",
          "ORDER BY SUM(qty) DESC LIMIT 100"
        ],
        [
          "region 파티션 필터",
          "A partition filter on region"
        ]
      ],
      "explanation": [
        "WHERE는 그룹을 만들기 전에 개별 행을 거르므로 집계값을 쓸 수 없습니다. LIMIT 100은 조건이 아니라 상위 100개를 자를 뿐입니다.",
        "WHERE filters individual rows before grouping, so it cannot reference aggregates. LIMIT 100 merely truncates to 100 rows; it is not a condition."
      ],
      "concept": "having-vs-where",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+Select"
    },
    {
      "prompt": [
        "텍스트 파일 위에 만든 Hive 테이블에서 파일 내용이 선언된 열 타입에 맞는지는 언제 해석될까?",
        "For a Hive table over text files, when is file content interpreted against the declared column types?"
      ],
      "choices": [
        [
          "쿼리가 데이터를 읽을 때",
          "When a query reads the data"
        ],
        [
          "파일을 테이블 위치로 옮길 때",
          "When the file is moved into the table location"
        ],
        [
          "CREATE TABLE을 실행할 때",
          "When CREATE TABLE runs"
        ],
        [
          "해석하지 않으며 모든 열이 문자열로 남는다",
          "Never; all columns stay strings"
        ]
      ],
      "explanation": [
        "Hive는 읽을 때 스키마를 적용(schema on read)합니다. LOAD로 파일을 넣을 때 형식을 검사하거나 변환하지 않으므로, 적재가 성공해도 데이터가 맞다는 뜻은 아닙니다.",
        "Hive applies the schema on read. LOAD does not validate or transform files, so a successful load does not mean the data fits the schema."
      ],
      "concept": "schema-on-read",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DML"
    },
    {
      "prompt": [
        "CLUSTERED BY (user_id) INTO 8 BUCKETS로 만든 테이블에서 이 설정이 정하는 것은?",
        "A table is created with CLUSTERED BY (user_id) INTO 8 BUCKETS. What does this setting control?"
      ],
      "choices": [
        [
          "user_id의 해시로 행을 8개 버킷 파일에 나눈다",
          "Rows are split into 8 bucket files by a hash of user_id"
        ],
        [
          "user_id 범위별로 8개의 파티션 디렉터리를 만든다",
          "Eight partition directories are created by user_id range"
        ],
        [
          "데이터를 8번 복제해 저장한다",
          "Data is stored as 8 replicas"
        ],
        [
          "쿼리의 병렬 작업 수를 8개로 제한한다",
          "Query parallelism is capped at 8 tasks"
        ]
      ],
      "explanation": [
        "버킷은 열 값의 해시로 행을 고정된 수의 파일에 나눕니다. 디렉터리를 나누는 것은 파티션이며, 버킷은 범위 분할도 복제도 아닙니다.",
        "Bucketing hashes a column value into a fixed number of files. Splitting into directories is partitioning; bucketing is neither range splitting nor replication."
      ],
      "concept": "bucketing-basics",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL+BucketedTables"
    },
    {
      "prompt": [
        "보고서에 여러 reducer를 거쳐도 전체가 하나로 정렬된 결과가 필요하다. 이를 보장하는 절은?",
        "A report needs one total ordering of the output across all reducers. Which clause guarantees it?"
      ],
      "choices": [
        [
          "ORDER BY",
          "ORDER BY"
        ],
        [
          "SORT BY",
          "SORT BY"
        ],
        [
          "DISTRIBUTE BY",
          "DISTRIBUTE BY"
        ],
        [
          "CLUSTER BY",
          "CLUSTER BY"
        ]
      ],
      "explanation": [
        "SORT BY와 CLUSTER BY는 각 reducer 안에서만 정렬하므로 전체 순서를 보장하지 않습니다. DISTRIBUTE BY는 행을 reducer로 나눌 뿐 정렬하지 않습니다.",
        "SORT BY and CLUSTER BY sort only within each reducer, so there is no total order. DISTRIBUTE BY only routes rows to reducers and does not sort."
      ],
      "concept": "order-by-vs-sort-by",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+SortBy"
    },
    {
      "prompt": [
        "텍스트 테이블 t에 LOAD DATA INPATH '/landing/a.csv' INTO TABLE t를 실행했다(LOCAL 없음). 파일은 어떻게 될까?",
        "LOAD DATA INPATH '/landing/a.csv' INTO TABLE t runs on a text table t (no LOCAL). What happens to the file?"
      ],
      "choices": [
        [
          "변환 없이 테이블 위치로 이동된다",
          "It is moved into the table location without transformation"
        ],
        [
          "행을 파싱해 ORC로 변환해 저장한다",
          "Rows are parsed and converted to ORC"
        ],
        [
          "복사되고 원본은 /landing에 남는다",
          "It is copied, and the original stays in /landing"
        ],
        [
          "각 행을 검사해 잘못된 줄을 거부한다",
          "Each row is validated and bad lines are rejected"
        ]
      ],
      "explanation": [
        "LOCAL이 없는 LOAD DATA는 파일을 이동하며 변환하지 않습니다. 원본을 남기며 복사하는 것은 LOCAL로 로컬 파일을 올릴 때의 동작입니다.",
        "LOAD DATA without LOCAL moves the file and does not transform it. Copying while leaving the original is what happens when LOCAL uploads a local file."
      ],
      "concept": "load-data-move",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DML"
    },
    {
      "prompt": [
        "Hive 쿼리를 실행하지 않고 실행 단계와 연산자 계획을 살펴보려면?",
        "How can a Hive query's execution stages and operator plan be inspected without running the query?"
      ],
      "choices": [
        [
          "EXPLAIN <쿼리>",
          "EXPLAIN <query>"
        ],
        [
          "ANALYZE TABLE ... COMPUTE STATISTICS",
          "ANALYZE TABLE ... COMPUTE STATISTICS"
        ],
        [
          "DESCRIBE FORMATTED <테이블>",
          "DESCRIBE FORMATTED <table>"
        ],
        [
          "SHOW PARTITIONS <테이블>",
          "SHOW PARTITIONS <table>"
        ]
      ],
      "explanation": [
        "EXPLAIN은 쿼리 실행 계획을 보여 줍니다. DESCRIBE와 SHOW PARTITIONS는 테이블 정보만 보여 줄 뿐 특정 쿼리가 무엇을 읽을지는 알려 주지 않습니다.",
        "EXPLAIN shows the execution plan of a query. DESCRIBE and SHOW PARTITIONS describe the table, not what a specific query will read."
      ],
      "concept": "explain-plan",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+Explain"
    }
  ]
} satisfies AuthoredLesson;
