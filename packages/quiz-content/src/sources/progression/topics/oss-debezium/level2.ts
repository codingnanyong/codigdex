import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 설정과 SQL 예시로 Debezium이 내보낼 이벤트와 결과를 예측한다.",
    "Apply small configurations and SQL examples to predict the events and outcomes Debezium produces."
  ],
  "example": "connector.class=io.debezium.connector.postgresql.PostgresConnector\ntopic.prefix=shop\ntable.include.list=public.orders\nsnapshot.mode=initial",
  "questions": [
    {
      "prompt": [
        "위 설정으로 처음 시작한다. orders에 행이 3개 있고 시작 후 1개가 INSERT된다. 어떤 이벤트가 나올까?",
        "The connector above starts for the first time. orders has 3 rows, and 1 row is INSERTed after startup. Which events appear?"
      ],
      "choices": [
        [
          "op=r 3개 뒤에 op=c 1개",
          "Three op=r events, then one op=c"
        ],
        [
          "op=c 1개만",
          "Only one op=c"
        ],
        [
          "op=c 4개",
          "Four op=c events"
        ],
        [
          "op=r 3개만, 이후 스트리밍 없음",
          "Only three op=r events, then no streaming"
        ]
      ],
      "explanation": [
        "initial 모드는 기존 행을 스냅샷(r)으로 읽은 뒤 로그 스트리밍으로 넘어가 새 INSERT를 c로 보냅니다. 스냅샷만 하고 멈추는 것은 별도 모드입니다.",
        "Initial mode reads existing rows as snapshot reads (r), then streams the log and emits the new INSERT as c. Snapshot-then-stop is a different mode."
      ],
      "concept": "snapshot-initial",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html",
      "includeExample": true
    },
    {
      "prompt": [
        "위 설정에서 public.customers에 행을 INSERT하면 결과는?",
        "With the config above, a row is INSERTed into public.customers. What happens?"
      ],
      "choices": [
        [
          "캡처 대상이 아니므로 이벤트가 나오지 않는다",
          "No event is emitted because the table is not captured"
        ],
        [
          "shop.public.customers 토픽에 c 이벤트가 나온다",
          "A c event appears on shop.public.customers"
        ],
        [
          "orders 토픽에 섞여서 나온다",
          "It appears mixed into the orders topic"
        ],
        [
          "커넥터가 오류로 멈춘다",
          "The connector stops with an error"
        ]
      ],
      "explanation": [
        "table.include.list에 맞는 테이블만 캡처됩니다. 목록 밖의 변경은 오류 없이 걸러질 뿐 다른 토픽으로 보내지지 않습니다.",
        "Only tables matching table.include.list are captured. Changes outside the list are filtered out without error and are not sent to another topic."
      ],
      "concept": "table-include-list",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html",
      "includeExample": true
    },
    {
      "prompt": [
        "캡처 중인 orders에서 UPDATE orders SET id=8 WHERE id=7 로 기본 키를 바꿨다. 기본 설정에서 예상되는 이벤트는?",
        "In captured orders, UPDATE orders SET id=8 WHERE id=7 changes the primary key. What events are expected by default?"
      ],
      "choices": [
        [
          "키 7의 삭제 이벤트와 툼스톤, 그다음 키 8의 생성 이벤트",
          "A delete event and tombstone for key 7, then a create event for key 8"
        ],
        [
          "키 8로 된 u 이벤트 하나",
          "One u event keyed by 8"
        ],
        [
          "키 7로 된 u 이벤트 하나",
          "One u event keyed by 7"
        ],
        [
          "아무 이벤트도 없음",
          "No events"
        ]
      ],
      "explanation": [
        "키가 바뀌면 이전 키와 새 키가 다른 레코드이므로 이전 키를 삭제하고 새 키를 생성하는 이벤트로 나뉩니다. u 하나로 보내면 이전 키가 압축 토픽에 남게 됩니다.",
        "When the key changes, the old and new keys are different records, so Debezium emits a delete for the old key and a create for the new one. A single u event would leave the old key in a compacted topic."
      ],
      "concept": "primary-key-update",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "New Record State Extraction SMT(ExtractNewRecordState)를 적용했다. status를 바꾼 u 이벤트의 값은 어떻게 보일까?",
        "The New Record State Extraction SMT (ExtractNewRecordState) is applied. What does the value of a u event that changed status look like?"
      ],
      "choices": [
        [
          "after 행의 열들이 최상위에 펼쳐진 레코드",
          "A record with the after row's columns at the top level"
        ],
        [
          "before 행의 열들만 담긴 레코드",
          "A record containing only the before row's columns"
        ],
        [
          "before/after/source가 그대로 있는 원래 봉투",
          "The original envelope with before/after/source intact"
        ],
        [
          "바뀐 status 열 하나만 담긴 레코드",
          "A record containing only the changed status column"
        ]
      ],
      "explanation": [
        "이 SMT는 복잡한 봉투에서 after 상태를 꺼내 평평한 행으로 만듭니다. Debezium 이벤트는 바뀐 열만 담는 diff가 아니라 행 전체 상태를 담습니다.",
        "This SMT extracts the after state from the envelope into a flat row. Debezium events carry the full row state, not a diff of changed columns."
      ],
      "concept": "event-flattening",
      "reference": "https://debezium.io/documentation/reference/stable/transformations/event-flattening.html"
    },
    {
      "prompt": [
        "provide.transaction.metadata=true다. 한 트랜잭션이 orders 2행과 payments 1행(둘 다 캡처 대상)을 INSERT했다. 무엇이 나올까?",
        "provide.transaction.metadata=true. One transaction INSERTs 2 orders rows and 1 payments row, both captured. What is produced?"
      ],
      "choices": [
        [
          "트랜잭션 토픽에 BEGIN·END가 나오고 END는 이벤트 3개를 보고하며, 각 데이터 이벤트에 같은 트랜잭션 ID가 붙는다",
          "BEGIN and END on the transaction topic, END reports 3 events, and each data event carries the same transaction ID"
        ],
        [
          "세 행을 합친 이벤트 하나",
          "One combined event containing all three rows"
        ],
        [
          "각 테이블 토픽에 BEGIN 이벤트가 따로 생긴다",
          "A separate BEGIN event inside each table topic"
        ],
        [
          "트랜잭션이 아직 진행 중으로 표시된 이벤트 3개만",
          "Only three events marked as still in progress"
        ]
      ],
      "explanation": [
        "데이터 이벤트는 테이블별 토픽에 따로 나가고, 경계는 별도 트랜잭션 토픽의 BEGIN/END로 표시됩니다. 행들을 이벤트 하나로 묶지는 않습니다.",
        "Data events still go to their per-table topics; the boundary is marked by BEGIN/END on a separate transaction topic. Rows are not merged into one event."
      ],
      "concept": "transaction-metadata",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "shop.public.orders 토픽은 파티션 6개, 기본 파티셔닝이다. id=7 행이 두 번 연속 수정되었다. 컨슈머가 보는 순서는?",
        "Topic shop.public.orders has 6 partitions with default partitioning. Row id=7 is updated twice in a row. What order does a consumer see?"
      ],
      "choices": [
        [
          "같은 키라 같은 파티션에 들어가 커밋 순서대로 보인다",
          "Same key, same partition, so they appear in commit order"
        ],
        [
          "라운드로빈이라 순서가 바뀔 수 있다",
          "Round-robin may reorder them"
        ],
        [
          "op 종류별로 다른 파티션에 들어간다",
          "They go to different partitions by op type"
        ],
        [
          "파티션이 하나일 때만 순서가 보장된다",
          "Order is only guaranteed with a single partition"
        ]
      ],
      "explanation": [
        "키가 기본 키라서 같은 행의 이벤트는 같은 파티션에 순서대로 쌓입니다. 순서 보장에 필요한 것은 단일 파티션이 아니라 행 단위(키 단위)의 순서입니다.",
        "The key is the primary key, so one row's events land in order in the same partition. What matters is per-key ordering, not a single partition."
      ],
      "concept": "per-key-ordering",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "amount는 DECIMAL(10,2)이고 값은 12.50이다. decimal.handling.mode=precise이고 스키마 없는 JSON으로 읽으면 무엇이 보일까?",
        "amount is DECIMAL(10,2) with value 12.50. With decimal.handling.mode=precise, read as schemaless JSON, what appears?"
      ],
      "choices": [
        [
          "스케일 없는 값 1250을 바이트로 인코딩한 base64 문자열(예: \"BOI=\")",
          "A base64 string of the unscaled value 1250 encoded as bytes (e.g. \"BOI=\")"
        ],
        [
          "숫자 12.5",
          "The number 12.5"
        ],
        [
          "문자열 \"12.50\"",
          "The string \"12.50\""
        ],
        [
          "null",
          "null"
        ]
      ],
      "explanation": [
        "precise는 정밀도를 지키려고 바이트로 인코딩하며, 스케일은 스키마에 들어 있습니다. 읽기 쉬운 숫자나 문자열이 필요하면 double이나 string 모드를 고릅니다.",
        "Precise mode keeps exactness by encoding bytes, with the scale in the schema. Choose double or string mode if consumers need a readable number or text."
      ],
      "concept": "decimal-handling",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "PostgreSQL 커넥터에 heartbeat.interval.ms=10000을 설정했다. 캡처 테이블은 한 시간 동안 조용하지만 다른 테이블은 바쁘다. 무엇이 달라질까?",
        "A PostgreSQL connector sets heartbeat.interval.ms=10000. Captured tables are quiet for an hour while other tables are busy. What changes?"
      ],
      "choices": [
        [
          "하트비트 레코드가 주기적으로 나가 오프셋을 커밋하고 처리한 최신 LSN을 보고할 기회가 생긴다",
          "Heartbeat records are emitted periodically, giving chances to commit offsets and report the latest processed LSN"
        ],
        [
          "10초마다 orders를 다시 스냅샷한다",
          "orders is re-snapshotted every 10 seconds"
        ],
        [
          "orders에 가짜 u 이벤트가 생긴다",
          "Fake u events appear for orders"
        ],
        [
          "복제 슬롯이 10초마다 닫혔다 열린다",
          "The replication slot closes and reopens every 10 seconds"
        ]
      ],
      "explanation": [
        "캡처 대상 변경이 없으면 커밋할 오프셋도 없어 WAL 확인 위치가 멈출 수 있는데, 하트비트가 이를 보완합니다. 하트비트는 데이터 이벤트를 만들거나 재스냅샷하지 않습니다.",
        "With no captured changes there is no offset to commit, so the confirmed WAL position can stall; heartbeats address that. They do not fabricate data events or re-snapshot."
      ],
      "concept": "heartbeat-interval",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "tombstones.on.delete=false다. DELETE FROM orders WHERE id=9 실행 후 토픽에 나오는 것은?",
        "tombstones.on.delete=false. After DELETE FROM orders WHERE id=9, what appears on the topic?"
      ],
      "choices": [
        [
          "op=d 삭제 이벤트 하나만",
          "Only the op=d delete event"
        ],
        [
          "툼스톤 하나만",
          "Only a tombstone"
        ],
        [
          "아무것도 없음",
          "Nothing"
        ],
        [
          "after가 null인 u 이벤트",
          "A u event with after = null"
        ]
      ],
      "explanation": [
        "이 설정은 삭제 이벤트 뒤의 툼스톤만 끕니다. 삭제 자체는 여전히 op=d로 보고되므로, 압축 토픽에서 그 키를 정리하려면 툼스톤이 필요합니다.",
        "This setting only turns off the tombstone after the delete. The delete is still reported as op=d; a compacted topic needs tombstones to remove the key."
      ],
      "concept": "tombstones-on-delete",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "initial 모드 커넥터가 스냅샷을 끝내고 하루 동안 스트리밍한 뒤 정상 재시작되었다. 오프셋은 남아 있다. 다음 동작은?",
        "An initial-mode connector finished its snapshot, streamed for a day, then restarted cleanly with offsets intact. What happens next?"
      ],
      "choices": [
        [
          "저장된 오프셋부터 스트리밍을 이어 가고 다시 스냅샷하지 않는다",
          "It resumes streaming from the stored offset without re-snapshotting"
        ],
        [
          "모든 테이블을 다시 스냅샷한다",
          "It re-snapshots all tables"
        ],
        [
          "로그의 가장 처음부터 다시 읽는다",
          "It re-reads the log from its very beginning"
        ],
        [
          "재시작 이후의 변경만 읽고 중간 변경은 건너뛴다",
          "It reads only changes after restart and skips the gap"
        ]
      ],
      "explanation": [
        "initial은 완료된 스냅샷 기록이 없을 때만 스냅샷합니다. 오프셋이 있으면 그 위치부터 이어 가므로 멈춘 동안의 변경도 빠지지 않습니다.",
        "Initial mode snapshots only when no completed snapshot is recorded. With offsets present it resumes from that position, so changes made while it was stopped are not skipped."
      ],
      "concept": "resume-from-offset",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    }
  ]
} satisfies AuthoredLesson;
