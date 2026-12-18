import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "가용성·중복·오류·재처리·규정·운영 제약을 함께 고려해 실행 계획과 검증 방법을 고른다.",
    "Weigh availability, duplicates, errors, reprocessing, compliance and operations to choose an actionable plan and its verification."
  ],
  "example": "| need            | setting / action                         | verify                        |\n| no stall on bad | errors.tolerance=all + DLQ + ctx headers | inject bad record → DLQ count |\n| no duplicates   | upsert by key in sink                    | restart task → row count same |",
  "questions": [
    {
      "prompt": [
        "워커 1대(standalone)를 운영 환경으로 옮긴다. 워커 하나가 죽어도 계속 돌아야 한다. 가장 맞는 계획과 검증은?",
        "You are moving a single standalone worker to production. The pipeline must survive one worker failing. Best plan and verification?"
      ],
      "choices": [
        [
          "같은 group.id·내부 토픽을 쓰는 분산 워커 3대(토픽은 복제·압축, 설정 토픽은 파티션 1개) 구성 후 워커 하나를 내려 재배정 확인",
          "Run 3 distributed workers sharing group.id and internal topics (replicated, compacted, 1-partition config topic); stop one and confirm reassignment"
        ],
        [
          "standalone 워커 3대를 같은 오프셋 파일로 실행",
          "Run 3 standalone workers on the same offset file"
        ],
        [
          "tasks.max만 늘리고 워커 1대 유지",
          "Keep one worker and just raise tasks.max"
        ],
        [
          "분산 워커 3대에 서로 다른 group.id",
          "Run 3 distributed workers with different group.ids"
        ]
      ],
      "explanation": [
        "장애 조치에는 같은 클러스터의 분산 워커와 견고한 내부 토픽이 필요하고, 실제로 워커를 내려 확인해야 합니다. standalone 여러 대나 서로 다른 group.id로는 작업이 넘어가지 않습니다.",
        "Failover needs distributed workers in one cluster plus durable internal topics, confirmed by actually stopping a worker. Several standalone workers, or different group.ids, never hand work over."
      ],
      "concept": "plan-ha-cluster",
      "reference": "https://kafka.apache.org/documentation/#connect_running"
    },
    {
      "prompt": [
        "DB 싱크는 at-least-once로 동작하고, 커넥터는 exactly-once를 지원하지 않는다. 재시작 뒤에도 중복 행이 없어야 한다. 계획은?",
        "A DB sink runs at-least-once, and the connector has no exactly-once support. Restarts must not create duplicate rows. Plan?"
      ],
      "choices": [
        [
          "레코드 키 기반 upsert(멱등 쓰기)로 바꾸고, 태스크를 강제 재시작해 행 수가 같은지 확인",
          "Switch to key-based upsert (idempotent writes); force a task restart and confirm the row count is unchanged"
        ],
        [
          "offset.flush.interval.ms를 1로 줄여 중복을 0으로 만든다",
          "Cut offset.flush.interval.ms to 1 to eliminate duplicates"
        ],
        [
          "errors.tolerance=all로 중복을 무시한다",
          "Ignore duplicates with errors.tolerance=all"
        ],
        [
          "tasks.max=1로 중복을 막는다",
          "Prevent duplicates with tasks.max=1"
        ]
      ],
      "explanation": [
        "at-least-once에서는 재전달을 피할 수 없으므로, 같은 레코드를 다시 써도 결과가 같도록 만들어야 합니다. 커밋 주기를 줄여도 중복 창이 좁아질 뿐이고, tolerance는 중복과 관계없습니다.",
        "Redelivery cannot be avoided under at-least-once, so rewriting a record must produce the same result. Shorter commit intervals only narrow the duplicate window, and tolerance has nothing to do with duplicates."
      ],
      "concept": "plan-idempotent-sink",
      "reference": "https://kafka.apache.org/documentation/#connect_overview"
    },
    {
      "prompt": [
        "가끔 깨진 레코드가 싱크를 멈춘다. 멈추지 않으면서 잘못된 레코드를 잃지도 말아야 한다. 계획은?",
        "Occasional malformed records stop a sink. It must not stall, and bad records must not be lost. Plan?"
      ],
      "choices": [
        [
          "tolerance=all + DLQ + 컨텍스트 헤더, DLQ 증가를 알림. 깨진 레코드를 주입해 DLQ로 가는지 확인",
          "tolerance=all + DLQ + context headers, alert on DLQ growth; inject a bad record and confirm it reaches the DLQ"
        ],
        [
          "tolerance=all만 설정",
          "Set only tolerance=all"
        ],
        [
          "tolerance=none 유지하고 실패 때마다 수동 재시작",
          "Keep tolerance=none and restart manually on each failure"
        ],
        [
          "컨버터를 꺼서 오류를 피한다",
          "Disable the converter to avoid the error"
        ]
      ],
      "explanation": [
        "tolerance=all만 쓰면 레코드가 조용히 사라지고, none이면 매번 멈춥니다. DLQ와 헤더는 원인 정보를 보존하고, 주입 테스트로 실제 동작을 확인합니다.",
        "tolerance=all alone loses records silently, and none stalls every time. A DLQ with headers keeps failure context, and an injection test proves the path works."
      ],
      "concept": "plan-dlq-error-handling",
      "reference": "https://kafka.apache.org/documentation/#connect_errorreporting"
    },
    {
      "prompt": [
        "Kafka 3.6 이상. 싱크 버그를 고친 뒤 토픽에 보존된 데이터를 처음부터 다시 써야 한다. 설정과 이름은 그대로 둔다. 계획은?",
        "Kafka 3.6+. After fixing a sink bug, retained topic data must be rewritten from the start. Keep the name and config. Plan?"
      ],
      "choices": [
        [
          "PUT /stop → DELETE /offsets로 재설정 → resume. GET /offsets와 대상 재적재 수로 확인",
          "PUT /stop → reset with DELETE /offsets → resume; verify via GET /offsets and the reloaded row count"
        ],
        [
          "PUT /pause 후 PATCH /offsets",
          "PUT /pause, then PATCH /offsets"
        ],
        [
          "태스크 restart만 수행",
          "Just restart the tasks"
        ],
        [
          "tasks.max를 바꿔 처음부터 읽게 한다",
          "Change tasks.max to make it reread from the start"
        ]
      ],
      "explanation": [
        "오프셋 변경과 재설정은 STOPPED 상태에서만 허용되므로 pause로는 부족합니다. 태스크 재시작이나 tasks.max 변경은 커밋된 오프셋부터 이어 읽을 뿐입니다.",
        "Offset alteration and reset are allowed only while STOPPED, so pausing is not enough. Restarting tasks or changing tasks.max just resumes from the committed offsets."
      ],
      "concept": "plan-reprocess-sink",
      "reference": "https://kafka.apache.org/documentation/#connect_rest"
    },
    {
      "prompt": [
        "싱크 지연이 증가한다. 토픽은 파티션 4개, tasks.max=4, 대상은 쓰기 여유가 있다. 키 순서가 중요하다. 계획은?",
        "Sink lag is rising. The topic has 4 partitions, tasks.max=4, and the destination has spare write capacity. Key order matters. Plan?"
      ],
      "choices": [
        [
          "파티션 증설의 키 재배치 영향을 감수할지 정한 뒤 파티션과 tasks.max를 함께 늘리고 파티션별 지연을 확인",
          "Decide whether key remapping from added partitions is acceptable, then raise partitions and tasks.max together and watch per-partition lag"
        ],
        [
          "tasks.max만 16으로 올린다",
          "Raise only tasks.max to 16"
        ],
        [
          "errors.tolerance=all로 바꾼다",
          "Switch to errors.tolerance=all"
        ],
        [
          "워커를 재시작해 지연을 초기화한다",
          "Restart workers to reset the lag"
        ]
      ],
      "explanation": [
        "파티션 4개에서는 태스크 4개가 상한이라 tasks.max만 올리면 놀고 있는 태스크만 늘어납니다. 파티션을 늘리면 이후 레코드의 키-파티션 매핑이 바뀌므로 순서 영향을 먼저 판단해야 합니다.",
        "With 4 partitions, 4 tasks is the ceiling, so raising only tasks.max adds idle tasks. Adding partitions changes the key-to-partition mapping for later records, so weigh the ordering impact first."
      ],
      "concept": "plan-scale-sink",
      "reference": "https://kafka.apache.org/documentation/#connect_connectorsandtasks"
    },
    {
      "prompt": [
        "규정상 email 필드는 Kafka에 한 번도 저장되면 안 된다. 소스 커넥터가 DB에서 읽고, 싱크가 분석 저장소에 쓴다. 계획은?",
        "Compliance says the email field must never be stored in Kafka. A source reads from a DB; a sink writes to analytics. Plan?"
      ],
      "choices": [
        [
          "소스 커넥터의 SMT(ReplaceField exclude=email)로 제거하고, 토픽을 소비해 필드가 없는지 확인",
          "Drop it with an SMT on the source connector (ReplaceField exclude=email), then consume the topic to confirm it is absent"
        ],
        [
          "싱크 커넥터에서 제거",
          "Remove it in the sink connector"
        ],
        [
          "싱크 DLQ로 email 레코드를 분리",
          "Divert email records to the sink DLQ"
        ],
        [
          "value.converter를 schemas.enable=false로",
          "Set value.converter schemas.enable=false"
        ]
      ],
      "explanation": [
        "싱크에서 제거하면 Kafka 토픽에는 이미 저장된 뒤입니다. 변환은 소스 쪽에서 Kafka에 쓰기 전에 적용해야 하며, 컨버터 옵션은 필드를 제거하지 않습니다.",
        "Removing it in the sink means it already landed in Kafka. The transform must run on the source side, before the write; converter options never remove fields."
      ],
      "concept": "plan-pii-source-smt",
      "reference": "https://kafka.apache.org/documentation/#connect_transforms"
    },
    {
      "prompt": [
        "분산 클러스터의 커넥터 플러그인을 새 버전으로 올린다. 태스크는 어느 워커에나 배치될 수 있다. 계획은?",
        "You are upgrading a connector plugin on a distributed cluster. Tasks can land on any worker. Plan?"
      ],
      "choices": [
        [
          "모든 워커의 plugin.path에 같은 새 버전을 설치하고 하나씩 재시작하며, 매번 GET /connector-plugins와 상태 확인",
          "Install the same new version in every worker's plugin.path, restart one at a time, checking GET /connector-plugins and status each time"
        ],
        [
          "워커 하나에만 설치",
          "Install it on only one worker"
        ],
        [
          "모든 워커를 동시에 중지 후 일부만 업그레이드",
          "Stop all workers at once and upgrade some"
        ],
        [
          "커넥터 설정의 topics만 변경",
          "Change only the connector's topics setting"
        ]
      ],
      "explanation": [
        "태스크가 어느 워커로든 갈 수 있으므로 버전이 섞이면 동작이 일관되지 않습니다. 순차 재시작은 가용성을 지키고, 재시작마다 로드 목록과 상태로 검증합니다.",
        "Tasks can move to any worker, so mixed versions behave inconsistently. A rolling restart preserves availability, and each step is verified with the plugin list and status."
      ],
      "concept": "plan-plugin-upgrade",
      "reference": "https://kafka.apache.org/documentation/#connect_plugindiscovery"
    },
    {
      "prompt": [
        "Connect 운영 알림을 설계한다. 태스크 실패, 처리 지연, 건너뛴 오류를 모두 잡아야 한다. 가장 맞는 조합은?",
        "Design Connect alerts that catch failed tasks, processing delay and skipped errors. Which combination fits?"
      ],
      "choices": [
        [
          "태스크 FAILED 상태, 싱크 소비자 그룹 지연, DLQ 토픽 유입량",
          "Task FAILED state, sink consumer group lag and DLQ topic inflow"
        ],
        [
          "커넥터 상태만",
          "Connector state only"
        ],
        [
          "워커 JVM 프로세스 존재 여부만",
          "Only whether the worker JVM is up"
        ],
        [
          "REST API 응답 시간만",
          "Only REST API response time"
        ]
      ],
      "explanation": [
        "커넥터가 RUNNING이어도 태스크는 실패할 수 있습니다. 지연은 상태에 드러나지 않고, tolerance=all의 건너뛴 오류는 DLQ 유입으로만 보입니다. 세 신호가 서로 다른 실패를 잡습니다.",
        "A connector can be RUNNING while a task fails. Lag never shows in status, and errors skipped under tolerance=all appear only as DLQ inflow. Each of the three signals catches a different failure."
      ],
      "concept": "plan-monitoring-signals",
      "reference": "https://kafka.apache.org/documentation/#connect_administration"
    },
    {
      "prompt": [
        "Kafka 3.5 이상. 주말 동안 싱크 대상 DB를 점검한다. 쓰기는 없어야 하고, 설정과 오프셋은 유지하며, 태스크 자원도 반납해야 한다. 계획은?",
        "Kafka 3.5+. The sink's DB is down for weekend maintenance. No writes, keep config and offsets, and release task resources. Plan?"
      ],
      "choices": [
        [
          "PUT /stop으로 STOPPED 확인 → 점검 후 resume, 지연이 줄어드는지 확인",
          "PUT /stop and confirm STOPPED; after maintenance resume and watch lag drain"
        ],
        [
          "PUT /pause만 한다",
          "Just PUT /pause"
        ],
        [
          "DELETE 후 재생성",
          "DELETE it, then recreate it"
        ],
        [
          "tasks.max=0으로 설정",
          "Set tasks.max=0"
        ]
      ],
      "explanation": [
        "pause는 태스크를 할당된 채로 두어 자원을 반납하지 않습니다. DELETE는 설정을 지웁니다. stop은 설정과 오프셋을 유지하면서 태스크를 내리고, 재개 후 지연 감소로 검증합니다.",
        "pause keeps tasks assigned and holds their resources, and DELETE erases the config. stop keeps config and offsets while shutting tasks down; draining lag after resume confirms it worked."
      ],
      "concept": "plan-stop-vs-pause",
      "reference": "https://kafka.apache.org/documentation/#connect_rest"
    },
    {
      "prompt": [
        "DB 비밀번호가 GET /connectors/x/config 응답에 평문으로 보인다. 커넥터는 계속 인증해야 한다. 계획은?",
        "A DB password shows in plain text in GET /connectors/x/config. The connector must keep authenticating. Plan?"
      ],
      "choices": [
        [
          "워커에 설정 제공자(예: FileConfigProvider)를 두고 ${file:경로:키} 참조로 바꾼 뒤, config 응답에 참조만 보이는지 확인",
          "Configure a config provider (e.g. FileConfigProvider) on workers, switch to a ${file:path:key} reference, and confirm the config response shows only the reference"
        ],
        [
          "비밀번호를 커넥터 이름에 넣는다",
          "Put the password in the connector name"
        ],
        [
          "REST API를 끄고 standalone으로 전환",
          "Disable the REST API and switch to standalone"
        ],
        [
          "SMT로 비밀번호 필드를 마스킹",
          "Mask the password field with an SMT"
        ]
      ],
      "explanation": [
        "설정 제공자는 비밀값을 설정 밖에 두고 실행 시점에 해석하므로 REST 응답에는 참조만 남습니다. SMT는 데이터 레코드를 바꿀 뿐 커넥터 설정을 가리지 못합니다.",
        "A config provider keeps the secret outside the config and resolves it at runtime, so the REST response shows only the reference. SMTs change data records, not connector configuration."
      ],
      "concept": "plan-externalize-secrets",
      "reference": "https://kafka.apache.org/documentation/#connect_configuring"
    }
  ]
} satisfies AuthoredLesson;
