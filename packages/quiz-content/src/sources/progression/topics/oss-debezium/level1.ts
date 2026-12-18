import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Debezium의 역할과 변경 이벤트의 기본 구조를 구체적으로 구별한다.",
    "Recognize Debezium's role and the basic structure of its change events with concrete distinctions."
  ],
  "example": "{\"op\":\"d\",\"before\":{\"id\":42,\"email\":\"a@x.io\"},\"after\":null,\n \"source\":{\"connector\":\"postgresql\",\"table\":\"customers\"}}",
  "questions": [
    {
      "prompt": [
        "Debezium MySQL 커넥터는 어떤 방식으로 행 변경을 알아낼까?",
        "How does the Debezium MySQL connector learn about row changes?"
      ],
      "choices": [
        [
          "서버의 binlog를 읽어 커밋된 행 변경을 이벤트로 만든다",
          "It reads the server's binlog and turns committed row changes into events"
        ],
        [
          "updated_at 열로 테이블을 주기적으로 SELECT해 차이를 찾는다",
          "It periodically SELECTs tables by an updated_at column to find differences"
        ],
        [
          "캡처할 각 테이블에 트리거를 설치해 변경을 기록한다",
          "It installs triggers on each captured table to record changes"
        ],
        [
          "매일 밤 덤프 두 개를 비교해 바뀐 행을 계산한다",
          "It compares two nightly dumps to compute changed rows"
        ]
      ],
      "explanation": [
        "Debezium은 로그 기반 CDC로, MySQL에서는 binlog를 읽습니다. 쿼리 폴링은 사이에 지워진 행이나 중간 상태를 놓칠 수 있고, Debezium은 트리거를 설치하지 않습니다.",
        "Debezium is log-based CDC; for MySQL it reads the binlog. Query polling can miss deletes and intermediate states, and Debezium does not install triggers."
      ],
      "concept": "log-based-cdc",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/mysql.html"
    },
    {
      "prompt": [
        "변경 이벤트의 op 값이 \"r\"이다. 이 이벤트는 무엇을 뜻할까?",
        "A change event has op = \"r\". What does it represent?"
      ],
      "choices": [
        [
          "스냅샷 중에 읽은 기존 행",
          "An existing row read during a snapshot"
        ],
        [
          "복제본 서버로 복제된 행",
          "A row replicated to a replica server"
        ],
        [
          "롤백으로 복원된 행",
          "A row restored by a rollback"
        ],
        [
          "커넥터가 거부한 잘못된 행",
          "An invalid row rejected by the connector"
        ]
      ],
      "explanation": [
        "op 값은 c(생성), u(수정), d(삭제), r(읽기)이고, r은 스냅샷에서 읽은 행입니다. 롤백된 변경은 이벤트로 나오지 않으므로 '복원'은 오답입니다.",
        "The op codes are c (create), u (update), d (delete) and r (read); r marks a row read in a snapshot. Rolled-back changes produce no events, so 'restored by a rollback' is wrong."
      ],
      "concept": "op-read-snapshot",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/mysql.html"
    },
    {
      "prompt": [
        "위 예시처럼 삭제 이벤트(op=d)가 도착했다. 어느 필드가 null일까?",
        "A delete event (op = d) arrives, as in the example. Which field is null?"
      ],
      "choices": [
        [
          "after",
          "after"
        ],
        [
          "before",
          "before"
        ],
        [
          "source",
          "source"
        ],
        [
          "op",
          "op"
        ]
      ],
      "explanation": [
        "삭제 후에는 남은 행 상태가 없으므로 after가 null이고, before에 삭제 전 값이 담깁니다. 생성 이벤트에서는 반대로 before가 null입니다.",
        "After a delete no row state remains, so after is null and before carries the prior values. A create event is the reverse: before is null."
      ],
      "concept": "delete-event-envelope",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html",
      "includeExample": true
    },
    {
      "prompt": [
        "기본 설정에서 기본 키가 있는 테이블의 Debezium 이벤트 키에는 무엇이 들어갈까?",
        "With default settings, what is in the key of a Debezium event for a table that has a primary key?"
      ],
      "choices": [
        [
          "그 행의 기본 키 열 값",
          "The row's primary-key column values"
        ],
        [
          "Kafka 파티션 오프셋",
          "The Kafka partition offset"
        ],
        [
          "트랜잭션 ID",
          "The transaction ID"
        ],
        [
          "이벤트마다 새로 만든 무작위 UUID",
          "A random UUID generated per event"
        ]
      ],
      "explanation": [
        "키는 테이블의 기본 키라서 같은 행의 변경이 같은 키를 갖습니다. 이벤트마다 무작위 키를 쓰면 행 단위 순서 유지와 로그 압축이 불가능해집니다.",
        "The key is the table's primary key, so changes to the same row share a key. A random per-event key would break per-row ordering and log compaction."
      ],
      "concept": "event-key-primary-key",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/mysql.html"
    },
    {
      "prompt": [
        "MySQL 커넥터의 topic.prefix가 dbserver1이다. inventory 데이터베이스 customers 테이블의 기본 토픽 이름은?",
        "A MySQL connector has topic.prefix = dbserver1. What is the default topic for table customers in database inventory?"
      ],
      "choices": [
        [
          "dbserver1.inventory.customers",
          "dbserver1.inventory.customers"
        ],
        [
          "customers",
          "customers"
        ],
        [
          "inventory.customers.dbserver1",
          "inventory.customers.dbserver1"
        ],
        [
          "dbserver1-changes",
          "dbserver1-changes"
        ]
      ],
      "explanation": [
        "기본 이름은 접두사.데이터베이스.테이블 순서입니다. 접두사를 뒤에 붙이거나 모든 테이블을 한 토픽에 넣지 않습니다.",
        "The default is prefix.database.table, in that order. The prefix is not appended at the end, and tables do not share a single topic."
      ],
      "concept": "topic-naming",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/mysql.html"
    },
    {
      "prompt": [
        "Kafka Connect 위에서 Debezium은 어떤 역할로 배포될까?",
        "When deployed on Kafka Connect, what role does Debezium play?"
      ],
      "choices": [
        [
          "데이터베이스 변경을 Kafka 토픽으로 보내는 소스 커넥터",
          "Source connectors that send database changes into Kafka topics"
        ],
        [
          "Kafka 토픽을 데이터베이스에 쓰는 싱크 커넥터 전용",
          "Sink-only connectors that write Kafka topics into databases"
        ],
        [
          "Kafka 브로커의 저장 엔진을 대체하는 구성요소",
          "A component that replaces the Kafka broker's storage engine"
        ],
        [
          "토픽에 SQL을 실행하는 질의 엔진",
          "A query engine that runs SQL over topics"
        ]
      ],
      "explanation": [
        "Debezium 커넥터는 소스 커넥터로 DB 로그를 읽어 토픽에 씁니다. 변경을 다른 시스템에 적재하는 일은 별도의 싱크가 맡습니다.",
        "Debezium connectors are source connectors: they read database logs and write to topics. Loading changes into other systems is a separate sink's job."
      ],
      "concept": "kafka-connect-source",
      "reference": "https://debezium.io/documentation/reference/stable/architecture.html"
    },
    {
      "prompt": [
        "Kafka Connect에서 실행되는 Debezium은 어디까지 읽었는지를 어디에 기록할까?",
        "Where does Debezium running on Kafka Connect record how far it has read?"
      ],
      "choices": [
        [
          "Kafka Connect가 관리하는 커넥터 오프셋 저장소",
          "The connector offset storage managed by Kafka Connect"
        ],
        [
          "각 원본 테이블에 추가한 열",
          "An extra column added to each source table"
        ],
        [
          "하위 애플리케이션의 컨슈머 그룹",
          "Downstream applications' consumer groups"
        ],
        [
          "Debezium 로그 파일에만",
          "Only in Debezium's log files"
        ]
      ],
      "explanation": [
        "소스 위치(binlog 위치나 LSN 등)는 Connect 오프셋으로 저장되고, 재시작할 때 이 값으로 이어 읽습니다. 하위 컨슈머 그룹은 토픽을 읽는 위치일 뿐 DB 로그 위치가 아닙니다.",
        "Source positions such as the binlog position or LSN are stored as Connect offsets and used to resume after a restart. Downstream consumer groups track topic reads, not database log positions."
      ],
      "concept": "connector-offsets",
      "reference": "https://debezium.io/documentation/reference/stable/architecture.html"
    },
    {
      "prompt": [
        "PostgreSQL 커넥터가 복제 슬롯을 쓰는 이유는?",
        "Why does the PostgreSQL connector use a replication slot?"
      ],
      "choices": [
        [
          "커넥터의 논리 디코딩 스트림 위치를 추적하고 필요한 WAL을 보존하려고",
          "To track its logical decoding stream position and retain the WAL it still needs"
        ],
        [
          "스냅샷 데이터 사본을 저장하려고",
          "To store copies of snapshot data"
        ],
        [
          "Kafka 인증 정보를 보관하려고",
          "To hold Kafka credentials"
        ],
        [
          "캡처 중 테이블에 쓰기 잠금을 걸려고",
          "To lock captured tables against writes"
        ]
      ],
      "explanation": [
        "슬롯은 커넥터가 확인한 위치까지 WAL이 지워지지 않게 보장합니다. 그래서 커넥터가 멈춰 있으면 WAL이 계속 쌓일 수 있습니다. 슬롯은 테이블을 잠그지 않습니다.",
        "A slot keeps WAL from being removed until the connector confirms it. That is also why WAL can pile up while the connector is stopped. Slots do not lock tables."
      ],
      "concept": "replication-slot",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "기본 설정에서 삭제 이벤트 뒤에 같은 키, null 값의 레코드가 하나 더 나온다. 이것의 목적은?",
        "By default, a delete event is followed by a record with the same key and a null value. What is it for?"
      ],
      "choices": [
        [
          "Kafka 로그 압축이 그 키의 레코드를 제거할 수 있게 하는 툼스톤",
          "A tombstone that lets Kafka log compaction remove that key's records"
        ],
        [
          "커넥터 종료 신호",
          "A connector shutdown signal"
        ],
        [
          "트랜잭션 종료 표시",
          "A transaction-end marker"
        ],
        [
          "무시해도 되는 중복 전송",
          "A duplicate send that can be ignored"
        ]
      ],
      "explanation": [
        "툼스톤은 압축 토픽에서 그 키를 지워도 된다는 표시입니다. 중복이 아니며, 트랜잭션 경계는 별도의 트랜잭션 메타데이터가 나타냅니다.",
        "The tombstone tells a compacted topic that the key may be removed. It is not a duplicate; transaction boundaries come from separate transaction metadata."
      ],
      "concept": "tombstone",
      "reference": "https://debezium.io/documentation/reference/stable/connectors/postgresql.html"
    },
    {
      "prompt": [
        "Kafka 없이 변경 이벤트를 다른 메시징 시스템으로 보내야 한다. 맞는 Debezium 배포 방식은?",
        "Change events must go to another messaging system without Kafka. Which Debezium deployment fits?"
      ],
      "choices": [
        [
          "설정한 싱크로 이벤트를 보내는 Debezium Server",
          "Debezium Server, which sends events to a configured sink"
        ],
        [
          "Kafka Connect 클러스터를 반드시 먼저 구축",
          "A Kafka Connect cluster must be built first"
        ],
        [
          "데이터베이스 안에 Debezium 플러그인 설치",
          "Installing a Debezium plugin inside the database"
        ],
        [
          "Debezium UI만 실행",
          "Running only the Debezium UI"
        ]
      ],
      "explanation": [
        "Debezium Server는 Kafka Connect 없이 커넥터를 실행하고 지원되는 메시징 싱크로 보냅니다. Kafka Connect는 Kafka를 쓸 때의 배포 방식입니다.",
        "Debezium Server runs connectors without Kafka Connect and delivers to supported messaging sinks. Kafka Connect is the deployment for Kafka."
      ],
      "concept": "debezium-server",
      "reference": "https://debezium.io/documentation/reference/stable/operations/debezium-server.html"
    }
  ]
} satisfies AuthoredLesson;
