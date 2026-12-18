import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "여러 제약을 함께 따져 실행 가능한 Debezium 계획과 검증 방법을 고른다.",
    "Integrate multiple constraints to choose an actionable Debezium plan together with its verification."
  ],
  "example": "| need                         | constraint                 | verify                     |\n| publish OrderCreated         | no dual write              | kill app after commit      |\n| index sync w/ large text     | TOAST + deletes            | update untouched column    |\n| sink to non-Kafka bus        | restart without re-snapshot| restart and compare offset |",
  "questions": [
    {
      "prompt": [
        "주문 저장과 OrderCreated 발행이 둘 다 되거나 둘 다 안 되어야 한다. 앱은 지금 DB 커밋 후 Kafka에 따로 보낸다. 가장 좋은 계획은?",
        "Saving an order and publishing OrderCreated must succeed or fail together. The app commits to the DB, then sends to Kafka separately. Best plan?"
      ],
      "choices": [
        [
          "같은 트랜잭션에 outbox 행을 쓰고 Outbox Event Router로 발행하며, 커밋 직후 앱을 종료해 이벤트가 나오는지 확인한다",
          "Write an outbox row in the same transaction, publish it with the Outbox Event Router, and verify by killing the app right after commit"
        ],
        [
          "Kafka 전송을 재시도 루프로 감싼다",
          "Wrap the Kafka send in a retry loop"
        ],
        [
          "orders 테이블을 그대로 캡처해 내부 열을 계약으로 공개한다",
          "Capture the orders table directly and expose its internal columns as the contract"
        ],
        [
          "커밋 전에 Kafka에 먼저 보낸다",
          "Send to Kafka before the commit"
        ]
      ],
      "explanation": [
        "outbox를 쓰면 발행할 내용이 업무 데이터와 원자적으로 커밋되고, Debezium이 로그에서 가져갑니다. 재시도는 커밋 후 앱이 죽는 경우를 막지 못하고, 테이블 직접 캡처는 내부 스키마를 외부 계약으로 묶어 버립니다.",
        "With an outbox, the message commits atomically with business data and Debezium picks it up from the log. Retries cannot cover a crash after commit, and capturing tables directly couples consumers to internal schema."
      ],
      "concept": "outbox-pattern",
      "reference": "https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html"
    },
    {
      "prompt": [
        "테넌트 스키마 40개에 같은 orders 테이블이 있어 토픽이 40개 생긴다. 소비자는 토픽 하나를 원하고 키는 테넌트 사이에서 겹칠 수 있다. 계획은?",
        "40 tenant schemas each have an orders table, giving 40 topics. Consumers want one topic, and keys can collide across tenants. Plan?"
      ],
      "choices": [
        [
          "Topic Routing SMT로 한 토픽에 모으고 키 고유성 보장을 켠 채, 서로 다른 테넌트의 같은 id가 다른 키로 나오는지 확인한다",
          "Route to one topic with the Topic Routing SMT, keep key uniqueness enabled, and verify the same id from two tenants yields distinct keys"
        ],
        [
          "topic.prefix를 40개 커넥터에 같은 값으로 준다",
          "Give 40 connectors the same topic.prefix"
        ],
        [
          "키를 지우고 라운드로빈으로 보낸다",
          "Drop keys and send round-robin"
        ],
        [
          "테넌트마다 컨슈머를 40개 둔다",
          "Run 40 consumers, one per tenant"
        ]
      ],
      "explanation": [
        "토픽을 합치면 다른 테이블의 같은 키가 충돌하므로, 라우팅 SMT가 원래 테이블 식별자를 키에 더하는 옵션을 켜 둬야 합니다. 키를 없애면 행 단위 순서와 압축도 함께 잃습니다.",
        "Merging topics makes equal keys from different tables collide, so keep the routing SMT option that adds the source table identity to the key. Dropping keys also loses per-row ordering and compaction."
      ],
      "concept": "topic-routing-key-uniqueness",
      "reference": "https://debezium.io/documentation/reference/stable/transformations/topic-routing.html"
    },
    {
      "prompt": [
        "PostgreSQL products를 검색 색인과 동기화한다. 큰 description 열(TOAST)이 있고, 삭제를 반영해야 하며, 재전송도 견뎌야 한다. 계획은?",
        "Sync PostgreSQL products to a search index. It has a large TOASTed description, deletes must propagate, and redelivery must be tolerated. Plan?"
      ],
      "choices": [
        [
          "이 테이블만 REPLICA IDENTITY FULL(또는 자리표시 값 병합), d와 툼스톤으로 문서 삭제, 키별 멱등 upsert, 그리고 다른 열만 바꾸는 테스트로 검증",
          "REPLICA IDENTITY FULL for this table (or merge placeholders), delete documents on d/tombstone, idempotent upsert by key, and test by changing another column"
        ],
        [
          "after만 색인하고 삭제 이벤트는 무시한다",
          "Index only after and ignore deletes"
        ],
        [
          "매일 밤 전체 재스냅샷으로 맞춘다",
          "Reconcile with a nightly full re-snapshot"
        ],
        [
          "description을 제외하고 색인에서 검색하지 않는다",
          "Exclude description and stop searching it"
        ]
      ],
      "explanation": [
        "description을 건드리지 않은 수정에서 자리표시 값이 색인을 덮어쓰지 않아야 하고, 삭제도 반영되어야 하며, 재전송에도 안전해야 합니다. FULL은 WAL 비용이 드는 선택이므로 필요한 테이블에만 겁니다. 다른 열만 바꾸는 테스트가 TOAST 경로를 직접 검증합니다.",
        "The plan must keep placeholders from overwriting the index on updates that leave description untouched, propagate deletes and survive redelivery. FULL costs WAL, so apply it only where needed; changing another column exercises the TOAST path directly."
      ],
      "concept": "search-sync-plan",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "바쁜 PostgreSQL에서 작은 테이블 2개만 캡처하고 pgoutput 발행으로 거른다. 캡처 변경이 드물어 WAL 경보가 뜬다. 계획은?",
        "A busy PostgreSQL captures only 2 small tables through a filtered pgoutput publication. Captured changes are rare and WAL alarms fire. Plan?"
      ],
      "choices": [
        [
          "캡처되는 하트비트 테이블에 주기적으로 쓰는 하트비트 동작 쿼리를 켜고, pg_replication_slots의 지연과 비활성 슬롯에 경보를 건다",
          "Enable a heartbeat action query that writes to a captured heartbeat table, and alert on lag and inactive slots in pg_replication_slots"
        ],
        [
          "Kafka 보존 기간을 늘린다",
          "Increase Kafka retention"
        ],
        [
          "밤마다 슬롯을 삭제한다",
          "Drop the slot nightly"
        ],
        [
          "snapshot.mode를 always로 바꾼다",
          "Switch snapshot.mode to always"
        ]
      ],
      "explanation": [
        "발행이 걸러 내면 커넥터가 받는 변경 자체가 없을 수 있습니다. 캡처 테이블에 직접 쓰는 하트비트가 확인 위치를 앞으로 밀어 줍니다. 슬롯을 지우면 변경이 유실되고 재스냅샷이 필요합니다.",
        "A filtered publication may deliver nothing at all to the connector; a heartbeat that writes to a captured table moves the confirmed position forward. Dropping the slot loses changes and forces a re-snapshot."
      ],
      "concept": "heartbeat-action-query",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "MySQL binlog 보존 기간은 3일인데 Connect 정비가 가끔 5일까지 걸린다. 재스냅샷은 몇 시간짜리 비용이 크다. 계획은?",
        "MySQL binlog retention is 3 days, but Connect maintenance sometimes lasts 5 days. A re-snapshot costs many hours. Plan?"
      ],
      "choices": [
        [
          "binlog 보존을 최대 중단 시간보다 여유 있게 늘리고 커넥터 지연을 감시하며, 위치가 사라질 때만 재스냅샷하는 모드를 비상책으로 둔다",
          "Raise binlog retention above the longest outage with margin, monitor connector lag, and keep a snapshot-when-needed mode only as a fallback"
        ],
        [
          "정비할 때마다 always 모드로 전체 재스냅샷한다",
          "Re-snapshot everything with always mode after each maintenance"
        ],
        [
          "저장된 오프셋을 지워 최신 위치부터 시작한다",
          "Delete stored offsets and start from the latest position"
        ],
        [
          "커넥터를 두 개 띄워 번갈아 읽는다",
          "Run two connectors that read alternately"
        ]
      ],
      "explanation": [
        "근본 해결은 필요한 로그를 남겨 두는 것이고, 비상 모드는 이를 대신하지 못하는 안전망입니다. 오프셋을 지우면 그 사이 변경을 조용히 잃습니다.",
        "The real fix is keeping the needed log; a fallback mode is only a safety net. Deleting offsets silently loses the changes in between."
      ],
      "concept": "binlog-retention-plan",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/mysql.html"
    },
    {
      "prompt": [
        "분석팀은 웨어하우스에 평평한 행을 원하지만 삭제도 소프트 삭제로 반영해야 한다. 계획은?",
        "Analysts want flat rows in a warehouse, but deletes must still apply as soft deletes. Plan?"
      ],
      "choices": [
        [
          "ExtractNewRecordState로 평평하게 만들되 삭제를 deleted 표시가 붙은 레코드로 다시 쓰게 설정하고, 테스트 행 삭제로 표시를 확인한다",
          "Flatten with ExtractNewRecordState configured to rewrite deletes as records with a deleted marker, and verify by deleting a test row"
        ],
        [
          "기본 봉투를 그대로 적재하고 SQL로 매번 펼친다",
          "Load the raw envelope and flatten it with SQL every time"
        ],
        [
          "평평하게 만들고 삭제는 버린다",
          "Flatten and discard deletes"
        ],
        [
          "삭제를 막도록 DB 권한을 바꾼다",
          "Change database permissions to forbid deletes"
        ]
      ],
      "explanation": [
        "평평한 출력과 삭제 정보를 둘 다 지키려면 SMT의 삭제 처리 방식을 '표시를 붙여 다시 쓰기'로 골라야 합니다. 그냥 버리면 웨어하우스에 삭제된 행이 계속 남습니다.",
        "To keep both flat output and delete information, choose the SMT's rewrite-with-marker delete handling. Discarding deletes leaves removed rows in the warehouse."
      ],
      "concept": "flatten-soft-delete",
      "reference": "https://debezium.io/documentation/reference/stable/transformations/event-flattening.html"
    },
    {
      "prompt": [
        "customers.ssn 값은 DB 밖으로 나가면 안 되지만 나머지 열은 스트리밍해야 한다. 계획과 검증은?",
        "customers.ssn values must never leave the DB, but other columns must stream. Plan and verification?"
      ],
      "choices": [
        [
          "커넥터의 열 제외 목록에 ssn을 넣고, 스냅샷(r)과 u·d 이벤트의 before·after 모두에 ssn이 없는지 확인한다",
          "Add ssn to the connector's column exclude list, and verify it is absent from before and after in snapshot (r), u and d events"
        ],
        [
          "싱크에서만 ssn을 지운다",
          "Remove ssn only at the sink"
        ],
        [
          "after에서만 ssn을 지우는 사용자 정의 코드를 쓴다",
          "Write custom code that strips ssn from after only"
        ],
        [
          "토픽 ACL만 강화한다",
          "Only tighten topic ACLs"
        ]
      ],
      "explanation": [
        "소스에서 제외해야 값이 Kafka에 아예 기록되지 않습니다. before에도 값이 들어가므로 after만 지우면 샙니다. 스냅샷과 스트리밍 경로를 모두 확인해야 합니다.",
        "Excluding at the source keeps the value out of Kafka entirely. before also carries values, so stripping only after leaks it; check both the snapshot and streaming paths."
      ],
      "concept": "column-exclusion",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "Kafka Connect 클러스터를 새 클러스터로 옮긴다. 재스냅샷 없이 같은 위치에서 이어 가야 한다. 계획은?",
        "Move Debezium to a new Kafka Connect cluster and resume from the same position without re-snapshotting. Plan?"
      ],
      "choices": [
        [
          "같은 커넥터 이름과 오프셋 저장소(또는 옮긴 오프셋), 같은 슬롯을 쓰고, 첫 이벤트의 소스 위치가 이전 마지막 위치 뒤인지 확인한다",
          "Keep the connector name, the offset storage (or migrated offsets) and the slot, and verify the first event's source position follows the last one"
        ],
        [
          "이름을 새로 짓고 snapshot.mode를 initial로 둔다",
          "Rename the connector and keep snapshot.mode=initial"
        ],
        [
          "새 슬롯 이름으로 시작한다",
          "Start with a new slot name"
        ],
        [
          "오프셋 토픽을 비운 뒤 시작한다",
          "Empty the offset topic, then start"
        ]
      ],
      "explanation": [
        "오프셋은 커넥터 이름을 키로 저장되므로 이름이나 저장소가 바뀌면 처음 보는 커넥터가 되어 스냅샷부터 다시 합니다. 새 슬롯은 이전 위치를 모릅니다.",
        "Offsets are keyed by connector name, so a new name or new storage makes it a fresh connector that snapshots again. A new slot knows nothing about the old position."
      ],
      "concept": "connect-migration-offsets",
      "reference": "https://debezium.io/documentation/reference/stable/architecture.html"
    },
    {
      "prompt": [
        "2TB 테이블 캡처를 시작한다. 운영 DB는 긴 잠금이나 장시간 스냅샷을 견디기 어렵고, 새 변경은 바로 흘러야 한다. 계획은?",
        "Start capturing a 2 TB table. Production can't tolerate long locks or a long blocking snapshot, and new changes must flow immediately. Plan?"
      ],
      "choices": [
        [
          "데이터 스냅샷 없이 스트리밍을 시작한 뒤 증분 스냅샷으로 청크 단위로 기존 행을 채우고, 청크 크기를 조정하며 행 수를 대조한다",
          "Start streaming without a data snapshot, then backfill existing rows with an incremental snapshot in tuned chunks, and reconcile row counts"
        ],
        [
          "initial 모드로 하룻밤 동안 스냅샷한다",
          "Run an initial-mode snapshot overnight"
        ],
        [
          "테이블을 잠그고 덤프를 Kafka에 직접 올린다",
          "Lock the table and upload a dump to Kafka directly"
        ],
        [
          "기존 행은 포기하고 새 변경만 받는다",
          "Skip existing rows and take only new changes"
        ]
      ],
      "explanation": [
        "증분 스냅샷은 스트리밍과 함께 청크 단위로 진행되고 중단돼도 이어서 할 수 있어, 두 제약을 함께 만족합니다. 기존 행을 버리면 소비자가 불완전한 상태를 받습니다.",
        "An incremental snapshot runs in chunks alongside streaming and can continue after interruption, so it meets both constraints. Skipping existing rows leaves consumers with incomplete state."
      ],
      "concept": "large-table-backfill",
      "reference": "https://debezium.io/documentation/reference/stable/configuration/signalling.html"
    },
    {
      "prompt": [
        "Kafka가 없는 환경에서 클라우드 메시징으로 변경을 보내야 하고, 컨테이너가 재시작돼도 재스냅샷하면 안 된다. 계획은?",
        "Changes must go to a cloud messaging service with no Kafka, and container restarts must not trigger re-snapshots. Plan?"
      ],
      "choices": [
        [
          "해당 싱크로 Debezium Server를 쓰고 오프셋(필요하면 스키마 이력 포함)을 영구 저장소에 두며, 재시작 뒤 r 이벤트가 다시 나오지 않는지 확인한다",
          "Use Debezium Server with that sink, keep offsets (and schema history if required) on durable storage, and verify no r events reappear after restart"
        ],
        [
          "Debezium Server를 쓰되 오프셋을 컨테이너 임시 디스크에 둔다",
          "Use Debezium Server but keep offsets on the container's ephemeral disk"
        ],
        [
          "매번 always 모드로 시작한다",
          "Start with always mode each time"
        ],
        [
          "싱크 쪽에서 중복 r 이벤트만 거른다",
          "Only filter duplicate r events at the sink"
        ]
      ],
      "explanation": [
        "Kafka Connect가 없으면 오프셋을 어디에 저장할지 직접 정해야 합니다. 임시 디스크는 재시작 때 지워지므로 커넥터가 처음 보는 상태가 되어 다시 스냅샷합니다. 싱크에서 거르는 것은 스냅샷 비용을 줄이지 못합니다.",
        "Without Kafka Connect you choose where offsets live. An ephemeral disk is wiped on restart, so the connector looks new and snapshots again; filtering at the sink does not avoid the snapshot cost."
      ],
      "concept": "debezium-server-offsets",
      "reference": "https://debezium.io/documentation/reference/stable/operations/debezium-server.html"
    }
  ]
} satisfies AuthoredLesson;
