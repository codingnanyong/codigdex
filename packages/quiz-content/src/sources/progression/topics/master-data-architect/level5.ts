import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "증분·파티션·클러스터링 설계가 비용을 줄이면서 정확성·신선도를 유지하는지 로그와 대조로 검증한다",
    "Verify from logs and reconciliation that incremental, partitioning and clustering designs cut cost while keeping correctness and freshness"
  ],
  "example": "{{ config(materialized='incremental', unique_key='order_id') }}\nselect * from {{ ref('stg_orders') }}\n{% if is_incremental() %}\nwhere updated_at > (select max(updated_at) from {{ this }})\n{% endif %}",
  "questions": [
    {
      "prompt": [
        "예시 증분 모델에서 늦게 도착한 행(updated_at이 대상의 max보다 이전)이 영영 빠진다. 정확성을 지키는 수정은?",
        "In the example incremental model, late rows (updated_at earlier than the target's max) are never picked up. Which fix preserves correctness?"
      ],
      "choices": [
        [
          "필터에 며칠의 lookback을 두고, unique_key 병합으로 다시 읽은 행이 중복되지 않게 한다",
          "Add a lookback of a few days to the filter and rely on the unique_key merge to avoid duplicating re-read rows"
        ],
        [
          "매번 전체 재빌드로 바꾼다",
          "Switch to a full rebuild every run"
        ],
        [
          "늦은 행은 버리는 것으로 문서화한다",
          "Document that late rows are discarded"
        ],
        [
          "필터를 >=로 바꾼다",
          "Change the filter to >="
        ]
      ],
      "explanation": [
        ">=는 최댓값과 같은 시각의 행만 더 포함할 뿐, 더 이른 시각으로 늦게 도착한 행은 여전히 놓칩니다. 전체 재빌드는 정확하지만 증분의 비용 이점을 버립니다.",
        ">= only adds rows at exactly the max timestamp; late rows with earlier timestamps are still missed. A full rebuild is correct but throws away the incremental cost benefit."
      ],
      "concept": "incremental-lookback-late-data",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models",
      "includeExample": true
    },
    {
      "prompt": [
        "lookback을 추가한 뒤 테스트 로그에 'unique_fct_orders_order_id: FAIL 214'가 나왔다. 모델 config에 unique_key가 없다. 원인은?",
        "After adding a lookback, tests log 'unique_fct_orders_order_id: FAIL 214'. The model config has no unique_key. What is the cause?"
      ],
      "choices": [
        [
          "unique_key가 없어 다시 읽은 행이 갱신되지 않고 추가로 쌓였다",
          "Without unique_key, re-read rows were appended instead of updated"
        ],
        [
          "unique 테스트 자체가 잘못 작성됐다",
          "The unique test itself is wrong"
        ],
        [
          "원천 시스템이 order_id를 재사용했다",
          "The source system reused order_ids"
        ],
        [
          "파티션 프루닝이 행을 복제했다",
          "Partition pruning duplicated the rows"
        ]
      ],
      "explanation": [
        "unique_key가 없으면 증분 실행은 새 결과를 추가합니다. lookback으로 겹친 구간이 그대로 중복이 되며, 같은 시점에 바뀐 설정이 가장 유력한 원인입니다.",
        "Without unique_key, incremental runs append. The overlap introduced by the lookback becomes duplicates, and the config change made at the same time is the prime suspect."
      ],
      "concept": "incremental-unique-key-merge",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "BigQuery에서 분석가가 '비용을 줄이려고' SELECT * ... LIMIT 100을 쓴다. 클러스터링되지 않은 테이블에서 읽는 바이트에 대한 올바른 이해는?",
        "In BigQuery, an analyst writes SELECT * ... LIMIT 100 'to cut cost'. On a non-clustered table, what is correct about bytes read?"
      ],
      "choices": [
        [
          "LIMIT는 읽는 양을 줄이지 않으므로, 필요한 열만 고르고 파티션을 걸러야 한다",
          "LIMIT does not reduce bytes read; select only needed columns and filter partitions"
        ],
        [
          "LIMIT 100이면 100행 분량만 과금된다",
          "LIMIT 100 bills only for 100 rows"
        ],
        [
          "ORDER BY를 추가하면 읽는 양이 줄어든다",
          "Adding ORDER BY reduces bytes read"
        ],
        [
          "SELECT *가 열 목록보다 저렴하다",
          "SELECT * is cheaper than a column list"
        ]
      ],
      "explanation": [
        "열 기반 저장소는 참조한 열과 파티션만큼 읽습니다. LIMIT는 결과만 자르고 스캔 범위는 줄이지 않습니다.",
        "Columnar storage reads the referenced columns and partitions. LIMIT trims only the result, not the scan."
      ],
      "concept": "bigquery-limit-not-cost",
      "reference": "https://cloud.google.com/bigquery/docs/best-practices-costs"
    },
    {
      "prompt": [
        "event_date로 파티션된 BigQuery 테이블에 'WHERE event_date >= loaded_date' 필터를 걸었는데 모든 파티션을 스캔했다. 원인과 수정은?",
        "A BigQuery table partitioned by event_date was queried with 'WHERE event_date >= loaded_date' and scanned every partition. Cause and fix?"
      ],
      "choices": [
        [
          "파티션 열을 다른 열과 비교하면 프루닝되지 않으므로, 상수나 쿼리 매개변수와 비교한다",
          "Comparing the partition column to another column prevents pruning; compare it to a constant or query parameter"
        ],
        [
          "event_date에 인덱스를 추가한다",
          "Add an index on event_date"
        ],
        [
          "필터를 HAVING 절로 옮긴다",
          "Move the filter into HAVING"
        ],
        [
          "테이블을 뷰로 감싼다",
          "Wrap the table in a view"
        ]
      ],
      "explanation": [
        "프루닝은 쿼리 시작 전에 어떤 파티션을 읽을지 결정할 수 있을 때만 일어납니다. 행마다 다른 열 값이 필요한 조건은 그 판단을 할 수 없습니다.",
        "Pruning happens only when the partitions to read can be determined before the scan. A condition that needs another column's per-row value cannot be resolved that way."
      ],
      "concept": "bigquery-partition-filter-isolation",
      "reference": "https://cloud.google.com/bigquery/docs/querying-partitioned-tables"
    },
    {
      "prompt": [
        "임시 쿼리 사용자들이 40TB 이벤트 테이블을 파티션 조건 없이 반복해서 스캔한다. BigQuery에서 실수를 구조적으로 막는 설정은?",
        "Ad hoc users repeatedly scan a 40 TB event table without partition filters. Which BigQuery setting structurally prevents the mistake?"
      ],
      "choices": [
        [
          "테이블에 require_partition_filter를 켜서 파티션 조건 없는 쿼리를 거부한다",
          "Enable require_partition_filter so queries without a partition filter are rejected"
        ],
        [
          "월말에 비용 보고 메일을 보낸다",
          "Send a cost report email at month end"
        ],
        [
          "오래된 파티션을 모두 삭제한다",
          "Delete all old partitions"
        ],
        [
          "테이블 이름을 events_do_not_scan으로 바꾼다",
          "Rename the table to events_do_not_scan"
        ]
      ],
      "explanation": [
        "이 옵션은 쿼리 실행 전에 조건을 강제합니다. 사후 보고는 비용이 발생한 뒤에야 알리고, 파티션 삭제는 필요한 데이터까지 없앱니다.",
        "The option enforces the filter before the query runs. After-the-fact reports arrive once money is spent, and deleting partitions destroys needed data."
      ],
      "concept": "require-partition-filter",
      "reference": "https://cloud.google.com/bigquery/docs/partitioned-tables"
    },
    {
      "prompt": [
        "3년치 재처리 쿼리를 실행하기 전에 비용을 알고 싶다. BigQuery에서 실행 없이 확인하는 방법은?",
        "You want the cost of a three-year backfill query before running it. How can BigQuery tell you without executing it?"
      ],
      "choices": [
        [
          "dry run으로 처리될 바이트 추정치를 받아 범위를 조정한다",
          "Use a dry run to get the estimated bytes processed, then adjust the scope"
        ],
        [
          "LIMIT 10으로 한 번 실행해 본다",
          "Run it once with LIMIT 10"
        ],
        [
          "작은 테이블에서 실행 시간을 재 본다",
          "Time it on a small table"
        ],
        [
          "실행 후 청구서를 확인한다",
          "Run it and check the bill"
        ]
      ],
      "explanation": [
        "dry run은 쿼리를 실행하지 않고 처리 바이트를 추정해 줍니다. LIMIT 시험 실행도 전체 스캔 비용이 그대로 발생합니다.",
        "A dry run estimates bytes processed without executing. A LIMIT trial run still incurs the full scan cost."
      ],
      "concept": "bigquery-dry-run-estimate",
      "reference": "https://cloud.google.com/bigquery/docs/running-queries#dry-run"
    },
    {
      "prompt": [
        "원천에 discount 열이 추가됐지만 증분 모델 대상 테이블에는 생기지 않았다. on_schema_change를 설정하지 않은 상태다. 이유와 조치는?",
        "A discount column was added at the source but never appears in the incremental model's target. on_schema_change is unset. Why, and what to do?"
      ],
      "choices": [
        [
          "기본값 ignore 때문이므로 append_new_columns를 설정하거나, 과거 값이 필요하면 full refresh한다",
          "The default is ignore; set append_new_columns, or full-refresh if historical values are needed"
        ],
        [
          "증분 모델은 열 추가를 절대 지원하지 않는다",
          "Incremental models never support new columns"
        ],
        [
          "unique_key를 discount로 바꾼다",
          "Change unique_key to discount"
        ],
        [
          "원천에서 열을 지웠다가 다시 추가한다",
          "Drop and re-add the column at the source"
        ]
      ],
      "explanation": [
        "기본값 ignore에서는 새 열이 무시됩니다. append_new_columns는 열을 추가하지만 과거 행은 NULL로 남으므로, 과거 값이 필요하면 다시 처리해야 합니다.",
        "With the default ignore, new columns are skipped. append_new_columns adds the column but leaves historical rows NULL, so reprocessing is needed if past values matter."
      ],
      "concept": "incremental-on-schema-change",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "event_date로만 파티션된 BigQuery 테이블에서 쿼리 대부분이 'event_date = @d AND customer_id = @c'인데, 하루 파티션 전체를 읽는다. 추가할 설계는?",
        "Most queries on a BigQuery table partitioned only by event_date use 'event_date = @d AND customer_id = @c', yet read the whole day. What design should be added?"
      ],
      "choices": [
        [
          "customer_id로 클러스터링해 파티션 안에서 읽는 블록을 줄인다",
          "Cluster by customer_id to reduce blocks read within a partition"
        ],
        [
          "customer_id로 하루 단위 파티션을 하나 더 만든다",
          "Add a second daily partition on customer_id"
        ],
        [
          "customer_id마다 별도 테이블을 만든다",
          "Create a separate table per customer_id"
        ],
        [
          "쿼리에 LIMIT 1을 붙인다",
          "Add LIMIT 1 to the queries"
        ]
      ],
      "explanation": [
        "BigQuery 테이블의 파티션 열은 하나뿐이고, 클러스터링이 파티션 안의 데이터를 정렬해 블록을 건너뛰게 합니다. 고객별 테이블은 관리 비용이 폭증합니다.",
        "A BigQuery table has a single partitioning column, and clustering sorts data within partitions so blocks can be skipped. Per-customer tables explode the management cost."
      ],
      "concept": "bigquery-clustering",
      "reference": "https://cloud.google.com/bigquery/docs/clustered-tables"
    },
    {
      "prompt": [
        "전체 모델과 새 증분 모델의 대조 결과: 행 수는 같고 환불이 많은 날에만 SUM(amount)가 다르다. 증분 필터는 created_at을 쓴다. 원인은?",
        "Full vs new incremental reconciliation: row counts match, but SUM(amount) differs only on heavy-refund days. The incremental filter uses created_at. What is the cause?"
      ],
      "choices": [
        [
          "생성 후 갱신된 행(환불)이 created_at 필터에 잡히지 않으므로, 변경 시각(updated_at) 기준으로 거른다",
          "Rows updated after creation (refunds) escape a created_at filter; filter on the change timestamp (updated_at)"
        ],
        [
          "환불 데이터가 원천에서 중복됐다",
          "Refund data was duplicated at the source"
        ],
        [
          "행 수가 같으니 대조 오차로 보고 무시한다",
          "Counts match, so ignore it as reconciliation noise"
        ],
        [
          "SUM 대신 COUNT로 대조 기준을 바꾼다",
          "Switch the reconciliation metric from SUM to COUNT"
        ]
      ],
      "explanation": [
        "행 수가 같고 값만 다르면 기존 행의 갱신이 빠졌다는 신호입니다. COUNT로 기준을 바꾸면 바로 그 결함을 보지 못하게 됩니다.",
        "Equal counts with different values point to missed updates of existing rows. Switching to COUNT would hide exactly that defect."
      ],
      "concept": "reconcile-updates-change-timestamp",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "경영 대시보드가 열릴 때마다(하루 약 300회) 원시 이벤트 수십억 행을 집계한다. 신선도 목표는 09:00 기준 일간이다. 비용 설계는?",
        "An executive dashboard aggregates billions of raw events on every open (~300 times/day). The freshness target is daily by 09:00. Which cost design fits?"
      ],
      "choices": [
        [
          "09:00 전에 갱신되는 사전 집계 테이블을 만들고, 원시 데이터와의 합계를 대조한다",
          "Build a pre-aggregated table refreshed before 09:00 and reconcile its totals against raw data"
        ],
        [
          "대시보드 열람 횟수를 하루 10회로 제한한다",
          "Limit dashboard opens to ten per day"
        ],
        [
          "원시 이벤트 중 절반을 무작위로 지운다",
          "Randomly delete half of the raw events"
        ],
        [
          "대시보드가 매번 1% 샘플을 읽게 한다",
          "Have the dashboard read a 1% sample each time"
        ]
      ],
      "explanation": [
        "신선도 목표가 일간이므로 하루 한 번 집계해 반복 스캔을 없앨 수 있습니다. 샘플이나 삭제는 경영 지표의 정확성을 해칩니다.",
        "A daily freshness target lets one daily aggregation replace repeated scans. Sampling or deletion breaks the accuracy of executive metrics."
      ],
      "concept": "pre-aggregation-within-slo",
      "reference": "https://docs.getdbt.com/docs/build/materializations"
    }
  ]
} satisfies AuthoredLesson;
