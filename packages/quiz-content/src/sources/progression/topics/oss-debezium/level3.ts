import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·설정·이벤트 증거로 Debezium 문제의 원인을 진단한다.",
    "Diagnose Debezium problems from concrete log, configuration and event evidence."
  ],
  "example": "WARN  connector=shop-cdc stored binlog position mysql-bin.000120 not found on server\nSHOW BINARY LOGS -> mysql-bin.000140 ... mysql-bin.000152\nSELECT slot_name, active FROM pg_replication_slots; -> debezium | f",
  "questions": [
    {
      "prompt": [
        "MySQL 커넥터가 10일 멈췄다가 재시작했다. 저장된 위치가 binlog.000120인데 서버에는 000140부터만 있다. 가장 근거 있는 진단은?",
        "A MySQL connector restarts after 10 days down. Its stored position is binlog.000120, but the server only has files from 000140. Best-supported diagnosis?"
      ],
      "choices": [
        [
          "저장된 위치의 binlog가 이미 정리되어 그 위치부터 이어 읽을 수 없다",
          "The binlog at the stored position was purged, so it cannot resume from there"
        ],
        [
          "topic.prefix가 다른 커넥터와 충돌한다",
          "topic.prefix collides with another connector"
        ],
        [
          "JSON 변환기 설정이 틀렸다",
          "The JSON converter is misconfigured"
        ],
        [
          "테이블에 기본 키가 없다",
          "A table lacks a primary key"
        ]
      ],
      "explanation": [
        "필요한 binlog 파일이 서버에 없으므로 빠진 변경을 복원할 수 없습니다. 다시 스냅샷하거나 그에 맞는 복구 모드로 처리해야 합니다. 토픽 이름이나 변환기 문제로는 파일이 사라지지 않습니다.",
        "The required binlog files are gone, so the missed changes cannot be recovered; a new snapshot or a matching recovery mode is needed. Topic or converter issues do not remove files."
      ],
      "concept": "binlog-purged",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/mysql.html"
    },
    {
      "prompt": [
        "PostgreSQL 디스크가 92%다. 커넥터는 3주 전 중지되었고, pg_replication_slots의 debezium 슬롯은 active=f이며 restart_lsn이 오래되었다. 원인은?",
        "PostgreSQL disk is 92%. The connector was stopped 3 weeks ago; slot debezium in pg_replication_slots shows active=f with an old restart_lsn. Cause?"
      ],
      "choices": [
        [
          "비활성 슬롯이 확인되지 않은 WAL을 계속 보존하고 있다",
          "The inactive slot keeps retaining unconfirmed WAL"
        ],
        [
          "Kafka 토픽 보존 기간이 너무 길다",
          "Kafka topic retention is too long"
        ],
        [
          "툼스톤이 너무 많이 생성되었다",
          "Too many tombstones were produced"
        ],
        [
          "스냅샷 모드가 always로 되어 있다",
          "snapshot.mode is set to always"
        ]
      ],
      "explanation": [
        "슬롯은 소비자가 확인할 때까지 WAL을 지우지 않습니다. 커넥터를 다시 돌리거나, 재스냅샷을 감수하고 슬롯을 제거해야 합니다. Kafka 보존 기간은 DB 디스크와 관계없습니다.",
        "A slot keeps WAL until the consumer confirms it. Resume the connector, or drop the slot and accept a re-snapshot. Kafka retention does not use database disk."
      ],
      "concept": "inactive-slot-wal",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "PostgreSQL 삭제 이벤트의 before에 id만 있고 다른 열은 없다. 테이블의 REPLICA IDENTITY는 DEFAULT다. 해석은?",
        "A PostgreSQL delete event's before has only id and no other columns. The table's REPLICA IDENTITY is DEFAULT. Interpretation?"
      ],
      "choices": [
        [
          "DEFAULT는 이전 값으로 키 열만 기록하므로, 전체 이전 값이 필요하면 FULL로 바꿔야 한다",
          "DEFAULT logs only key columns as old values; switch to FULL if full prior values are required"
        ],
        [
          "이벤트가 전송 중 잘렸다",
          "The event was truncated in transit"
        ],
        [
          "column.exclude.list가 모든 열을 지웠다",
          "column.exclude.list removed all columns"
        ],
        [
          "스냅샷 이벤트라서 그렇다",
          "It happens because it is a snapshot event"
        ]
      ],
      "explanation": [
        "이전 값에 어떤 열이 담기는지는 PostgreSQL 복제 식별 설정이 정합니다. 증거가 DEFAULT와 일치하므로 전송 손상을 가정할 근거가 없습니다. FULL은 WAL을 늘리는 비용이 있습니다.",
        "Which old values are logged is controlled by PostgreSQL replica identity. The evidence matches DEFAULT, so there is no basis for assuming transport damage. FULL costs extra WAL."
      ],
      "concept": "replica-identity",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "PostgreSQL u 이벤트에서 바뀌지 않은 큰 text 열이 __debezium_unavailable_value로 온다. 다른 열은 정상이다. 원인은?",
        "In PostgreSQL u events, an unchanged large text column shows __debezium_unavailable_value; other columns are fine. Cause?"
      ],
      "choices": [
        [
          "바뀌지 않은 TOAST 값은 WAL에 없어 Debezium이 자리표시 값을 넣었다",
          "Unchanged TOASTed values are not in the WAL, so Debezium inserted a placeholder"
        ],
        [
          "열 인코딩이 손상되었다",
          "The column encoding is corrupted"
        ],
        [
          "decimal.handling.mode가 잘못되었다",
          "decimal.handling.mode is wrong"
        ],
        [
          "열이 필터로 제외되었다",
          "The column was excluded by a filter"
        ]
      ],
      "explanation": [
        "큰 값이 바뀌지 않으면 PostgreSQL이 WAL에 다시 쓰지 않기 때문에 자리표시 값이 들어갑니다. 해결책은 REPLICA IDENTITY FULL이나 소비 쪽에서 이전 값과 병합하는 것입니다. 필터로 제외된 열은 아예 나타나지 않습니다.",
        "PostgreSQL does not rewrite an unchanged large value into the WAL, so a placeholder appears. Fixes are REPLICA IDENTITY FULL or merging with prior state on the consumer side. An excluded column would be absent entirely."
      ],
      "concept": "toast-placeholder",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "커넥터 하나만 실행 중이었는데 작업이 강제 종료되었다. 재시작 뒤 종료 직전 이벤트들이 같은 소스 위치로 두 번 나타난다. 가장 타당한 설명은?",
        "A single connector's task was killed abruptly. After restart, events just before the kill appear twice with the same source position. Most plausible explanation?"
      ],
      "choices": [
        [
          "오프셋 커밋 전에 종료되어 마지막 커밋 위치부터 다시 보낸 최소 1회 전달",
          "At-least-once delivery: it stopped before committing offsets and resent from the last committed position"
        ],
        [
          "데이터베이스가 같은 트랜잭션을 두 번 커밋했다",
          "The database committed the same transaction twice"
        ],
        [
          "Kafka 파티션이 복제되면서 메시지가 복사되었다",
          "Kafka partition replication copied the messages"
        ],
        [
          "스냅샷 모드가 바뀌었다",
          "The snapshot mode changed"
        ]
      ],
      "explanation": [
        "Debezium은 장애 후 중복이 생길 수 있는 최소 1회 전달을 보장합니다. 소스 위치가 같다는 것은 DB가 두 번 쓴 게 아니라 재전송이라는 증거이므로, 소비자는 멱등이어야 합니다.",
        "Debezium is at-least-once, so duplicates can follow a failure. A matching source position shows a resend, not a double write by the database; consumers must be idempotent."
      ],
      "concept": "at-least-once",
      "reference": "https://debezium.io/documentation/faq/"
    },
    {
      "prompt": [
        "MySQL 커넥터가 시작하지 못한다. SHOW VARIABLES 결과 binlog_format=STATEMENT다. 조치는?",
        "A MySQL connector fails to start. SHOW VARIABLES shows binlog_format=STATEMENT. Action?"
      ],
      "choices": [
        [
          "binlog_format을 ROW로 설정한다",
          "Set binlog_format to ROW"
        ],
        [
          "tasks.max를 늘린다",
          "Increase tasks.max"
        ],
        [
          "툼스톤을 켠다",
          "Enable tombstones"
        ],
        [
          "topic.prefix를 바꾼다",
          "Change topic.prefix"
        ]
      ],
      "explanation": [
        "커넥터는 행 단위 변경을 읽어야 하므로 ROW 형식이 필요합니다. STATEMENT 형식에는 SQL문만 있고 행 값이 없습니다. 작업 수나 토픽 설정으로는 로그 형식이 바뀌지 않습니다.",
        "The connector needs row-level changes, so it requires ROW format. STATEMENT format holds SQL text without row values. Task or topic settings do not change the log format."
      ],
      "concept": "binlog-row-format",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/mysql.html"
    },
    {
      "prompt": [
        "같은 MySQL 서버를 읽는 커넥터 두 개가 번갈아 끊긴다. 둘 다 database.server.id=184054다. 원인은?",
        "Two connectors reading the same MySQL server keep disconnecting each other. Both use database.server.id=184054. Cause?"
      ],
      "choices": [
        [
          "복제 클라이언트 ID가 겹쳐 서버가 이전 연결을 끊는다",
          "Their replication client IDs collide, so the server drops the earlier connection"
        ],
        [
          "두 커넥터의 토픽이 겹친다",
          "Their topics overlap"
        ],
        [
          "binlog가 정리되었다",
          "The binlog was purged"
        ],
        [
          "슬롯 이름이 같다",
          "They share a slot name"
        ]
      ],
      "explanation": [
        "MySQL 커넥터는 복제 클라이언트로 붙으므로 서버 ID가 클러스터 안에서 고유해야 합니다. 슬롯은 PostgreSQL 개념이라 여기에 해당하지 않습니다.",
        "The MySQL connector joins as a replication client, so its server ID must be unique in the cluster. Slots are a PostgreSQL concept and do not apply here."
      ],
      "concept": "mysql-server-id",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/mysql.html"
    },
    {
      "prompt": [
        "압축(compact) 토픽을 몇 달 뒤 처음부터 읽은 새 서비스에 고객 42가 전혀 없다. 고객 42는 예전에 삭제되었다. 판단은?",
        "A new service reads a compacted topic from the start months later and never sees customer 42, who was deleted long ago. Verdict?"
      ],
      "choices": [
        [
          "삭제와 툼스톤 뒤 압축이 그 키를 제거한 예상된 결과다",
          "Expected: compaction removed the key after the delete and tombstone"
        ],
        [
          "Debezium이 삭제 이벤트를 놓쳤다",
          "Debezium missed the delete event"
        ],
        [
          "토픽이 손상되었다",
          "The topic is corrupted"
        ],
        [
          "스냅샷이 고객 42를 건너뛰었다",
          "The snapshot skipped customer 42"
        ]
      ],
      "explanation": [
        "툼스톤이 남아 있는 기간이 지나면 압축이 그 키의 레코드를 모두 지웁니다. 삭제 사실 자체가 필요한 소비자는 그 기간 안에 읽거나 압축하지 않는 토픽을 써야 합니다.",
        "After the tombstone retention period, compaction removes all records for the key. Consumers that need the delete itself must read within that window or use a non-compacted topic."
      ],
      "concept": "compaction-deletes",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "신호 테이블에 execute-snapshot 행을 넣었는데 아무 일도 없다. 그 신호 테이블은 table.include.list에 없다. 진단은?",
        "An execute-snapshot row was inserted into the signal table, but nothing happens. The signal table is not in table.include.list. Diagnosis?"
      ],
      "choices": [
        [
          "소스 신호 채널은 신호 테이블의 캡처된 변경을 읽으므로, 캡처 대상이 아니면 신호를 보지 못한다",
          "The source signal channel reads the signal table's captured changes, so an uncaptured signal table is never seen"
        ],
        [
          "신호는 커넥터 재시작 후에만 적용된다",
          "Signals apply only after a connector restart"
        ],
        [
          "증분 스냅샷은 PostgreSQL에서 지원되지 않는다",
          "Incremental snapshots are unsupported on PostgreSQL"
        ],
        [
          "신호 행에 툼스톤이 필요하다",
          "The signal row needs a tombstone"
        ]
      ],
      "explanation": [
        "소스 채널 방식에서는 신호도 변경 스트림으로 전달되므로 신호 테이블이 캡처 대상이어야 합니다. 재시작을 기다린다고 신호가 적용되지는 않습니다.",
        "With the source channel, signals travel through the change stream, so the signal table must be captured. Waiting for a restart does not make the signal apply."
      ],
      "concept": "signal-table-capture",
      "reference": "https://debezium.io/documentation/reference/stable/configuration/signalling.html"
    },
    {
      "prompt": [
        "기본 키가 없는 audit_log 테이블의 이벤트 키가 모두 null이다. 행 단위 순서와 압축이 필요하다. 진단과 조치는?",
        "Events from audit_log, which has no primary key, all have a null key. Per-row ordering and compaction are needed. Diagnosis and action?"
      ],
      "choices": [
        [
          "기본 키가 없어 키가 비므로 message.key.columns로 키 열을 지정한다",
          "No primary key means no key; define key columns with message.key.columns"
        ],
        [
          "변환기가 키를 지웠으므로 변환기를 바꾼다",
          "The converter dropped the key; change the converter"
        ],
        [
          "툼스톤을 끄면 키가 생긴다",
          "Disabling tombstones creates keys"
        ],
        [
          "파티션 수를 1로 줄이면 해결된다",
          "Reducing partitions to 1 fixes it"
        ]
      ],
      "explanation": [
        "기본 키가 없는 테이블은 키가 없으므로 지정한 열로 키를 만들어야 합니다. 파티션을 하나로 줄여도 압축할 키가 생기지 않습니다.",
        "A table without a primary key has no key, so key columns must be specified. A single partition still gives compaction no key to work with."
      ],
      "concept": "message-key-columns",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    }
  ]
} satisfies AuthoredLesson;
