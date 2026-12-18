import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 질의·설정·수치로 Trino의 실제 결과를 예측하고 적용한다.",
    "Apply Trino and predict actual outcomes from small queries, configs and numbers."
  ],
  "example": "SELECT 7 / 2, count(*), count(email) FROM users;\n-- resource group: hardConcurrencyLimit=2, maxQueued=3",
  "questions": [
    {
      "prompt": [
        "Trino에서 SELECT 7 / 2 의 결과는?",
        "What does SELECT 7 / 2 return in Trino?"
      ],
      "choices": [
        [
          "3",
          "3"
        ],
        [
          "3.5",
          "3.5"
        ],
        [
          "4",
          "4"
        ],
        [
          "타입 오류",
          "A type error"
        ]
      ],
      "explanation": [
        "두 정수의 나눗셈은 정수 결과로 소수점 이하가 버려집니다. 3.5가 필요하면 한쪽을 double이나 decimal로 바꿔야 합니다.",
        "Dividing two integers yields an integer and truncates the fraction. To get 3.5, cast one operand to double or decimal."
      ],
      "concept": "integer-division",
      "reference": "https://trino.io/docs/current/functions/math.html"
    },
    {
      "prompt": [
        "users 테이블에 5행이 있고 그중 2행의 email이 NULL입니다. SELECT count(*), count(email) 의 결과는?",
        "Table users has 5 rows, and 2 have NULL email. What does SELECT count(*), count(email) return?"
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
          "5, 2",
          "5, 2"
        ]
      ],
      "explanation": [
        "count(*)는 모든 행을, count(열)은 그 열이 NULL이 아닌 행만 셉니다.",
        "count(*) counts every row, while count(column) counts only rows where that column is not NULL."
      ],
      "concept": "count-null",
      "reference": "https://trino.io/docs/current/functions/aggregate.html"
    },
    {
      "prompt": [
        "SELECT try_cast('12a' AS integer) 의 결과는?",
        "What does SELECT try_cast('12a' AS integer) return?"
      ],
      "choices": [
        [
          "NULL",
          "NULL"
        ],
        [
          "12",
          "12"
        ],
        [
          "0",
          "0"
        ],
        [
          "질의가 형 변환 오류로 실패한다",
          "The query fails with a cast error"
        ]
      ],
      "explanation": [
        "try_cast는 변환할 수 없으면 오류 대신 NULL을 돌려줍니다. 오류로 실패하는 것은 일반 CAST의 동작입니다.",
        "try_cast returns NULL instead of failing when conversion is impossible. Failing with an error is what a plain CAST does."
      ],
      "concept": "try-cast",
      "reference": "https://trino.io/docs/current/functions/conversion.html"
    },
    {
      "prompt": [
        "워커 10대, 조인 빌드 쪽 테이블이 약 2 GB입니다. 브로드캐스트(REPLICATED) 조인이면 워커 한 대가 담는 빌드 쪽 데이터는 대략?",
        "10 workers; the join build side is about 2 GB. With a broadcast (REPLICATED) join, roughly how much build-side data does each worker hold?"
      ],
      "choices": [
        [
          "약 2 GB(전체 사본)",
          "About 2 GB (a full copy)"
        ],
        [
          "약 200 MB(10분의 1)",
          "About 200 MB (one tenth)"
        ],
        [
          "0, 코디네이터만 보관",
          "None; only the coordinator holds it"
        ],
        [
          "약 20 GB",
          "About 20 GB"
        ]
      ],
      "explanation": [
        "브로드캐스트 조인은 빌드 쪽 전체를 모든 워커에 복제합니다. 10분의 1씩 나누는 것은 해시 분할(PARTITIONED) 조인의 특징입니다.",
        "A broadcast join replicates the whole build side to every worker. Splitting it into tenths describes a hash-partitioned join."
      ],
      "concept": "broadcast-join-memory",
      "reference": "https://trino.io/docs/current/optimizer/cost-based-optimizations.html"
    },
    {
      "prompt": [
        "기본 정적 카탈로그 관리에서, 실행 중인 클러스터의 모든 노드에 crm.properties를 추가했습니다. crm 카탈로그는 언제 쓸 수 있나요?",
        "Under default static catalog management, crm.properties is added to every node of a running cluster. When can catalog crm be used?"
      ],
      "choices": [
        [
          "노드를 재시작해 카탈로그가 로드된 뒤",
          "After the nodes restart and load the catalog"
        ],
        [
          "파일을 저장하는 즉시",
          "Immediately when the file is saved"
        ],
        [
          "다음 질의에서 자동으로 감지될 때",
          "When the next query auto-detects it"
        ],
        [
          "ANALYZE crm을 실행한 뒤",
          "After running ANALYZE crm"
        ]
      ],
      "explanation": [
        "정적 카탈로그 관리에서는 시작할 때 카탈로그 파일을 읽으므로 재시작이 필요합니다. 실행 중 추가를 원하면 동적 카탈로그 관리를 따로 켜야 합니다.",
        "Static catalog management reads catalog files at startup, so a restart is required. Adding catalogs at runtime needs dynamic catalog management enabled separately."
      ],
      "concept": "static-catalog-loading",
      "reference": "https://trino.io/docs/current/admin/properties-catalog.html"
    },
    {
      "prompt": [
        "hive 테이블이 dt로 파티션되어 30개 파티션이 있습니다. WHERE dt = DATE '2024-05-01' 질의는 무엇을 읽나요?",
        "A hive table is partitioned by dt with 30 partitions. What does a query with WHERE dt = DATE '2024-05-01' read?"
      ],
      "choices": [
        [
          "해당 날짜 파티션 하나의 파일",
          "Only the files of that one date partition"
        ],
        [
          "30개 파티션 전체를 읽은 뒤 거른다",
          "All 30 partitions, filtered afterwards"
        ],
        [
          "모든 파티션의 첫 파일",
          "The first file of each partition"
        ],
        [
          "파티션 메타데이터만 읽고 데이터는 읽지 않는다",
          "Only partition metadata, no data"
        ]
      ],
      "explanation": [
        "파티션 열에 대한 조건으로 Trino는 해당 파티션만 골라 읽습니다(파티션 정리). 데이터 파일은 그 파티션의 것만 읽습니다.",
        "A predicate on the partition column lets Trino read only the matching partition (partition pruning), scanning just that partition's data files."
      ],
      "concept": "partition-pruning",
      "reference": "https://trino.io/docs/current/connector/hive.html"
    },
    {
      "prompt": [
        "리소스 그룹이 hardConcurrencyLimit=2, maxQueued=3입니다. 질의 6개가 동시에 들어오면?",
        "A resource group has hardConcurrencyLimit=2 and maxQueued=3. Six queries arrive at once. What happens?"
      ],
      "choices": [
        [
          "2개 실행, 3개 대기, 1개 거부",
          "2 run, 3 queue, 1 is rejected"
        ],
        [
          "6개 모두 실행",
          "All 6 run"
        ],
        [
          "2개 실행, 4개 대기",
          "2 run, 4 queue"
        ],
        [
          "5개 실행, 1개 대기",
          "5 run, 1 queues"
        ]
      ],
      "explanation": [
        "동시 실행은 2개로 제한되고 대기열은 3개까지입니다. 대기열이 가득 차면 나머지 질의는 거부됩니다(QUERY_QUEUE_FULL).",
        "Concurrency is capped at 2 and the queue at 3; once the queue is full, further queries are rejected (QUERY_QUEUE_FULL)."
      ],
      "concept": "resource-group-limits",
      "reference": "https://trino.io/docs/current/admin/resource-groups.html"
    },
    {
      "prompt": [
        "fault-tolerant execution에서 retry-policy=QUERY입니다. 짧은 질의 도중 워커 하나가 죽으면?",
        "With fault-tolerant execution and retry-policy=QUERY, a worker dies during a short query. What happens?"
      ],
      "choices": [
        [
          "질의 전체가 자동으로 다시 실행된다",
          "The whole query is retried automatically"
        ],
        [
          "실패한 태스크만 다른 워커에서 다시 실행된다",
          "Only the failed tasks are retried on other workers"
        ],
        [
          "부분 결과가 반환된다",
          "Partial results are returned"
        ],
        [
          "재시도 없이 즉시 실패한다",
          "It fails immediately without retry"
        ]
      ],
      "explanation": [
        "QUERY 정책은 질의 전체를 다시 실행합니다. 실패한 태스크만 재실행하는 것은 TASK 정책이며, TASK 정책에는 교환 관리자(exchange manager)가 필요합니다.",
        "The QUERY policy reruns the whole query. Retrying only failed tasks is the TASK policy, which requires an exchange manager."
      ],
      "concept": "retry-policy-query",
      "reference": "https://trino.io/docs/current/admin/fault-tolerant-execution.html"
    },
    {
      "prompt": [
        "ORDER BY 없이 SELECT * FROM events LIMIT 5 를 두 번 실행했습니다. 결과에 대해 옳은 예측은?",
        "SELECT * FROM events LIMIT 5, with no ORDER BY, is run twice. Which prediction is correct?"
      ],
      "choices": [
        [
          "두 실행의 5행이 서로 다를 수 있다",
          "The two runs may return different 5 rows"
        ],
        [
          "항상 삽입 순서상 처음 5행이 나온다",
          "It always returns the first 5 inserted rows"
        ],
        [
          "항상 기본 키 순서의 처음 5행이 나온다",
          "It always returns the first 5 by primary key"
        ],
        [
          "ORDER BY가 없어 오류가 난다",
          "It errors because ORDER BY is missing"
        ]
      ],
      "explanation": [
        "분산 실행에서는 ORDER BY가 없으면 행 순서가 보장되지 않습니다. 결정적인 결과가 필요하면 ORDER BY를 함께 써야 합니다.",
        "In distributed execution, row order is not guaranteed without ORDER BY. Use ORDER BY with LIMIT for deterministic results."
      ],
      "concept": "limit-without-order",
      "reference": "https://trino.io/docs/current/sql/select.html"
    },
    {
      "prompt": [
        "실제 고유 사용자가 약 1,000,000명입니다. approx_distinct(user_id)의 결과로 합리적인 예측은?",
        "There are about 1,000,000 truly distinct users. What is a reasonable expectation for approx_distinct(user_id)?"
      ],
      "choices": [
        [
          "1,000,000 근처의 근사값(문서상 표준 오차 약 2.3%)",
          "A value near 1,000,000 (documented standard error about 2.3%)"
        ],
        [
          "항상 정확히 1,000,000",
          "Always exactly 1,000,000"
        ],
        [
          "항상 실제 값보다 작은 하한값",
          "Always a lower bound below the true value"
        ],
        [
          "10배 범위 안의 대략적 크기",
          "An order-of-magnitude estimate within 10x"
        ]
      ],
      "explanation": [
        "approx_distinct는 작은 오차를 감수하고 메모리를 아끼는 근사 함수입니다. 정확한 값도 아니고 항상 작게 나오는 것도 아닙니다.",
        "approx_distinct trades a small error for lower memory. It is neither exact nor a guaranteed lower bound."
      ],
      "concept": "approx-distinct",
      "reference": "https://trino.io/docs/current/functions/aggregate.html"
    }
  ]
} satisfies AuthoredLesson;
