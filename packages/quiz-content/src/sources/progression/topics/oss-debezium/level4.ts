import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "재시작·동시성·압축·장애 조치 경계에서 Debezium 동작을 검증한다.",
    "Verify Debezium behavior at restart, concurrency, compaction and failover boundaries."
  ],
  "example": "time  streaming          incremental snapshot (chunk ids 1-100)\nt1    -                  window opened\nt2    UPDATE id=5 -> PAID -\nt3    -                  chunk read: id=5 status=NEW\nt4    -                  window closed, chunk emitted",
  "questions": [
    {
      "prompt": [
        "위 표처럼 증분 스냅샷 창 안에서 id=5가 스트리밍으로 수정되었다. 그 청크에서 id=5는 어떻게 처리될까?",
        "As in the table, id=5 is updated by streaming inside an incremental snapshot window. How is id=5 handled for that chunk?"
      ],
      "choices": [
        [
          "스트리밍 이벤트가 이기고, 청크의 오래된 id=5 읽기는 버려진다",
          "The streamed event wins and the chunk's stale id=5 read is dropped"
        ],
        [
          "청크의 NEW 값이 나중에 나가 PAID를 덮어쓴다",
          "The chunk's NEW value is emitted later and overwrites PAID"
        ],
        [
          "두 값이 모두 나가고 순서는 보장되지 않는다",
          "Both are emitted with no ordering guarantee"
        ],
        [
          "충돌로 스냅샷이 실패한다",
          "The snapshot fails with a conflict"
        ]
      ],
      "explanation": [
        "증분 스냅샷은 창 안에서 같은 키의 로그 이벤트가 보이면 청크의 읽기 값을 버려, 오래된 값이 최신 값을 덮지 않게 합니다.",
        "Inside the window, if a log event for the same key appears, the incremental snapshot drops the chunk's read so a stale value never overwrites newer state."
      ],
      "concept": "incremental-snapshot-watermark",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html",
      "includeExample": true
    },
    {
      "prompt": [
        "두 경우의 재시작 동작으로 맞는 것은? (A) 초기 스냅샷 도중 커넥터 중단 (B) 증분 스냅샷 도중 커넥터 중단",
        "Which restart behavior is correct? (A) connector stops during the initial snapshot, (B) connector stops during an incremental snapshot."
      ],
      "choices": [
        [
          "A는 새 스냅샷을 처음부터 하고, B는 기록된 청크 이후부터 이어 간다",
          "A takes a new snapshot from the start; B continues after the recorded chunk"
        ],
        [
          "A와 B 모두 중단 위치부터 이어 간다",
          "Both A and B continue from where they stopped"
        ],
        [
          "A는 이어 가고, B는 처음부터 다시 한다",
          "A continues; B restarts from scratch"
        ],
        [
          "둘 다 스냅샷을 포기하고 스트리밍만 한다",
          "Both abandon the snapshot and only stream"
        ]
      ],
      "explanation": [
        "초기 스냅샷은 하나의 일관된 읽기라서 중단되면 새로 시작하고, 이미 보낸 r 이벤트는 중복될 수 있습니다. 증분 스냅샷은 청크 진행 상황을 오프셋에 남기므로 이어서 할 수 있습니다.",
        "The initial snapshot is one consistent read, so after an interruption it starts again and earlier r events may repeat. An incremental snapshot records chunk progress in offsets and can continue."
      ],
      "concept": "snapshot-restart-boundary",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/mysql.html"
    },
    {
      "prompt": [
        "누군가 MySQL 커넥터의 스키마 이력 토픽 보존 기간을 7일로 바꿨다. 커넥터는 30일 동안 DDL 없이 돌다가 재시작된다. 무엇을 예상할까?",
        "Someone set the MySQL connector's schema history topic retention to 7 days. It runs 30 days without DDL, then restarts. What should you expect?"
      ],
      "choices": [
        [
          "오래된 DDL 기록이 지워져 테이블 구조를 다시 만들 수 없으므로 복구가 필요하다",
          "Old DDL records are gone, so table structures cannot be rebuilt and recovery is needed"
        ],
        [
          "아무 영향이 없다. 스키마는 binlog에서 다시 읽는다",
          "No effect; schemas are re-read from the binlog"
        ],
        [
          "데이터 토픽도 함께 삭제된다",
          "Data topics are deleted too"
        ],
        [
          "커넥터가 모든 테이블을 조용히 건너뛴다",
          "The connector silently skips all tables"
        ]
      ],
      "explanation": [
        "MySQL 커넥터는 이 토픽에 쌓인 DDL을 다시 적용해 각 시점의 테이블 구조를 복원합니다. 그래서 이 토픽은 무기한 보존하고 파티션은 하나여야 합니다. DDL이 없었던 기간이어도 오래된 레코드는 만료됩니다.",
        "The MySQL connector replays the DDL in this topic to rebuild table structures at each point in time, so the topic needs unlimited retention and a single partition. Old records expire even when no new DDL happened."
      ],
      "concept": "schema-history-retention",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/mysql.html"
    },
    {
      "prompt": [
        "한 트랜잭션이 orders와 order_items를 수정했다. 두 이벤트는 서로 다른 토픽으로 간다. 컨슈머가 두 토픽 사이의 순서를 가정해도 될까?",
        "One transaction changes orders and order_items, and the events go to different topics. Can a consumer assume ordering across the two topics?"
      ],
      "choices": [
        [
          "아니다. 토픽 간 순서는 보장되지 않으므로 트랜잭션 메타데이터로 다시 묶어야 한다",
          "No; cross-topic order is not guaranteed, so regroup using transaction metadata"
        ],
        [
          "그렇다. 같은 트랜잭션이면 자동으로 순서가 맞는다",
          "Yes; the same transaction keeps them ordered automatically"
        ],
        [
          "그렇다. 파티션 번호가 같으면 순서가 맞는다",
          "Yes, if the partition numbers match"
        ],
        [
          "아니다. 그러려면 툼스톤을 꺼야 한다",
          "No, unless tombstones are disabled"
        ]
      ],
      "explanation": [
        "순서는 파티션 안에서만 보장됩니다. 서로 다른 토픽은 독립적으로 소비되므로, 트랜잭션 ID와 순서 필드가 있어야 원래 묶음을 복원할 수 있습니다.",
        "Ordering holds only within a partition. Different topics are consumed independently, so transaction IDs and order fields are needed to restore the group."
      ],
      "concept": "cross-topic-ordering",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "같은 데이터베이스에 PostgreSQL 커넥터 두 개를 slot.name=debezium으로 동시에 띄웠다. 결과는?",
        "Two PostgreSQL connectors run against one database, both with slot.name=debezium. Outcome?"
      ],
      "choices": [
        [
          "슬롯은 한 번에 한 소비자만 쓸 수 있어 두 번째가 실패한다",
          "A slot serves one consumer at a time, so the second fails"
        ],
        [
          "두 커넥터가 이벤트를 나눠 처리한다",
          "The connectors split the events between them"
        ],
        [
          "두 커넥터 모두 모든 이벤트를 받는다",
          "Both receive every event"
        ],
        [
          "두 번째가 자동으로 새 슬롯을 만든다",
          "The second auto-creates a new slot"
        ]
      ],
      "explanation": [
        "복제 슬롯은 활성 연결 하나에만 스트림을 줍니다. 커넥터마다 고유한 슬롯 이름이 필요하며, 같은 이름이면 부하 분산이 아니라 충돌이 납니다.",
        "A replication slot streams to one active connection. Each connector needs its own slot name; sharing one causes a conflict, not load balancing."
      ],
      "concept": "slot-single-consumer",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "키 9 순서: 생성 → 삭제(d와 툼스톤) → 같은 키로 재생성. 압축이 끝난 토픽에 키 9는 어떻게 남을까?",
        "Key 9 sequence: create → delete (d and tombstone) → re-create with the same key. After compaction, what remains for key 9?"
      ],
      "choices": [
        [
          "마지막 재생성 레코드가 남는다",
          "The final re-create record remains"
        ],
        [
          "툼스톤 때문에 아무것도 남지 않는다",
          "Nothing, because of the tombstone"
        ],
        [
          "첫 생성 레코드만 남는다",
          "Only the first create remains"
        ],
        [
          "세 레코드가 모두 남는다",
          "All three records remain"
        ]
      ],
      "explanation": [
        "압축은 키마다 가장 최근 레코드를 남깁니다. 툼스톤 뒤에 온 재생성이 최신 레코드이므로 지워지지 않습니다.",
        "Compaction keeps the latest record per key. The re-create came after the tombstone, so it is the latest and is not removed."
      ],
      "concept": "compaction-latest-wins",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "MySQL 주 서버가 binlog 파일 이름이 다른 복제본으로 장애 조치된다. 커넥터가 파일·위치 대신 트랜잭션 ID로 이어 가려면 무엇이 필요할까?",
        "A MySQL primary fails over to a replica with different binlog file names. What lets the connector resume by transaction identity instead of file and position?"
      ],
      "choices": [
        [
          "두 서버 모두 GTID 모드를 켠다",
          "Enable GTID mode on both servers"
        ],
        [
          "database.server.id를 새 서버와 같게 맞춘다",
          "Set database.server.id equal to the new server's ID"
        ],
        [
          "topic.prefix를 바꾼다",
          "Change topic.prefix"
        ],
        [
          "툼스톤을 끈다",
          "Disable tombstones"
        ]
      ],
      "explanation": [
        "GTID는 서버가 바뀌어도 같은 트랜잭션을 가리키므로 새 주 서버에서 위치를 다시 찾을 수 있습니다. 파일 이름과 위치는 서버마다 달라 그대로 옮길 수 없습니다.",
        "GTIDs identify the same transactions across servers, so the position can be found again on the new primary. File names and positions differ per server and do not transfer."
      ],
      "concept": "gtid-failover",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/mysql.html"
    },
    {
      "prompt": [
        "싱크가 키별 upsert를 한다. 장애 후 이미 적용한 이벤트 e1~e5가 같은 순서로 다시 온다. 행의 최종 상태와 부작용은?",
        "A sink upserts by key. After a failure, already applied events e1-e5 are redelivered in the same order. Final row state and side effects?"
      ],
      "choices": [
        [
          "최종 상태는 e5로 맞지만, 이벤트마다 보낸 알림 같은 부작용은 중복된다",
          "Final state ends at e5, but per-event side effects such as notifications repeat"
        ],
        [
          "최종 상태가 e1로 되돌아간다",
          "Final state reverts to e1"
        ],
        [
          "upsert는 중복을 거부해 아무 일도 없다",
          "Upserts reject duplicates, so nothing happens"
        ],
        [
          "최종 상태와 부작용 모두 안전하다",
          "Both state and side effects are safe"
        ]
      ],
      "explanation": [
        "순서대로 다시 적용하면 잠시 옛 값을 거쳐도 마지막에는 e5가 됩니다. 하지만 upsert는 상태만 지켜 줄 뿐 외부 알림 같은 부작용은 막지 못하므로 처리한 이벤트를 기록해 걸러야 합니다.",
        "Replaying in order may pass through old values briefly but ends at e5. Upserts protect state, not external side effects such as notifications; those need processed-event tracking."
      ],
      "concept": "idempotent-replay",
      "reference": "https://debezium.io/documentation/faq/"
    },
    {
      "prompt": [
        "table.include.list=public.order 로 설정했다. public.orders 테이블도 캡처될까?",
        "table.include.list=public.order is configured. Is table public.orders captured too?"
      ],
      "choices": [
        [
          "아니다. 패턴은 전체 식별자에 고정해서 맞추므로 public.order만 해당한다",
          "No; the pattern is anchored to the full identifier, so only public.order matches"
        ],
        [
          "그렇다. 접두사로 맞추므로 포함된다",
          "Yes; it matches as a prefix"
        ],
        [
          "그렇다. 대소문자를 무시하고 부분 일치한다",
          "Yes; it does a case-insensitive partial match"
        ],
        [
          "설정이 잘못되어 커넥터가 시작되지 않는다",
          "The config is invalid and the connector will not start"
        ]
      ],
      "explanation": [
        "include 목록의 정규식은 전체 이름에 고정해 적용되므로 부분 일치로는 잡히지 않습니다. 여러 테이블을 잡으려면 public.order.* 처럼 명시적으로 적어야 합니다.",
        "Include-list regexes are anchored to the full name, so partial matches do not count. To match more tables, write the pattern explicitly, such as public.order.*."
      ],
      "concept": "anchored-include-regex",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "PostgreSQL 초기 스냅샷이 1시간 걸리는 동안 애플리케이션이 id=3을 수정했다. 이 변경은 이벤트로 나올까?",
        "During a 1-hour PostgreSQL initial snapshot, the application updates id=3. Will that change appear as an event?"
      ],
      "choices": [
        [
          "그렇다. 스냅샷은 시작 지점 기준으로 일관되게 읽고, 그 뒤 변경은 스냅샷 후 스트리밍에서 u로 나온다",
          "Yes; the snapshot reads consistently as of its start, and the later change streams as u after the snapshot"
        ],
        [
          "아니다. 스냅샷 중의 변경은 버려진다",
          "No; changes during the snapshot are dropped"
        ],
        [
          "스냅샷이 실패하고 다시 시작한다",
          "The snapshot fails and restarts"
        ],
        [
          "수정된 값이 r 이벤트에만 반영되고 u는 없다",
          "The new value appears only in an r event, with no u"
        ]
      ],
      "explanation": [
        "커넥터는 슬롯 위치에 맞춘 일관된 스냅샷을 읽은 뒤 그 위치부터 스트리밍하므로 빈틈이 없습니다. 스냅샷 중의 쓰기 때문에 스냅샷이 실패하지는 않습니다.",
        "The connector reads a snapshot consistent with the slot position, then streams from that position, so nothing is missed. Concurrent writes do not make the snapshot fail."
      ],
      "concept": "snapshot-stream-handoff",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    }
  ]
} satisfies AuthoredLesson;
