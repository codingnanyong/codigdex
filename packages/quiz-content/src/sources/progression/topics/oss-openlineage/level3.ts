import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·이벤트·그래프 증거에서 계보 문제의 원인을 근거 있게 진단한다",
    "Diagnose lineage problems from concrete log, event and graph evidence"
  ],
  "example": "run a1.. START  job.name=load_orders_20261201\nrun b2.. COMPLETE job.name=load_orders_20261201\nWARN transport: POST /api/v1/lineage -> 401 Unauthorized",
  "questions": [
    {
      "prompt": [
        "계보 그래프에 load_orders_20261201, load_orders_20261202 같은 작업이 날마다 따로 생긴다. 가장 근거 있는 원인은?",
        "The graph shows separate jobs load_orders_20261201, load_orders_20261202, one per day. What is the best-supported cause?"
      ],
      "choices": [
        [
          "날짜를 job.name에 넣어 실행마다 다른 작업 식별자가 됐다",
          "The date is in job.name, so each run gets a different job identity"
        ],
        [
          "runId를 여러 실행이 재사용했다",
          "Several runs reused one runId"
        ],
        [
          "namespace에 producer가 빠졌다",
          "The namespace is missing the producer"
        ],
        [
          "출력 facet이 너무 많다",
          "There are too many output facets"
        ]
      ],
      "explanation": [
        "작업 식별자는 namespace+name이므로 이름이 바뀌면 새 작업이 된다. 날짜는 Run(nominalTime facet)에 둬야 한다. runId 재사용은 반대 증상, 즉 실행이 합쳐지는 증상을 낸다.",
        "Job identity is namespace + name, so a changed name is a new job. The date belongs on the Run (nominalTime facet). Reusing runIds would merge runs, the opposite symptom."
      ],
      "concept": "stable-job-name",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "UI에 한 실행이 시작만 된 실행과 완료만 된 실행 두 개로 보인다. 로그: START runId a1.., COMPLETE runId b2... 원인은?",
        "The UI shows one execution as two runs, one only started and one only completed. Log: START runId a1.., COMPLETE runId b2... Cause?"
      ],
      "choices": [
        [
          "생산자가 이벤트마다 새 runId를 만들었다",
          "The producer generated a new runId per event"
        ],
        [
          "eventType 철자가 틀렸다",
          "The eventType is misspelled"
        ],
        [
          "eventTime 순서가 뒤바뀌었다",
          "The eventTimes are out of order"
        ],
        [
          "inputs가 비어 있다",
          "The inputs are empty"
        ]
      ],
      "explanation": [
        "로그의 runId가 서로 다르니 소비자는 두 실행으로 볼 수밖에 없다. 한 실행의 모든 이벤트에 같은 runId를 재사용해야 한다. 나머지 보기는 로그에 근거가 없다.",
        "The log shows different runIds, so a consumer must treat them as two runs. Reuse one runId for all events of an execution. The other choices have no support in the log."
      ],
      "concept": "runid-reuse",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "같은 Postgres 테이블이 postgres://db:5432와 postgres://db.internal:5432 두 노드로 갈라져 있다. 원인은?",
        "The same Postgres table appears as two nodes: postgres://db:5432 and postgres://db.internal:5432. Cause?"
      ],
      "choices": [
        [
          "생산자마다 같은 서버를 다른 호스트 별칭으로 namespace에 적었다",
          "Producers wrote the same server under different host aliases in the namespace"
        ],
        [
          "열 계보 facet이 빠졌다",
          "The column lineage facet is missing"
        ],
        [
          "두 실행이 동시에 돌았다",
          "Two runs overlapped"
        ],
        [
          "테이블에 스키마가 두 개 있다",
          "The table has two schemas"
        ]
      ],
      "explanation": [
        "데이터셋 식별자가 문자열로 다르면 다른 노드가 된다. 증거는 namespace의 호스트 표기 차이다. 동시 실행이나 열 계보는 데이터셋 식별과 무관하다.",
        "Datasets with different identifier strings become different nodes. The evidence is the differing host in the namespace. Overlapping runs or column lineage do not affect dataset identity."
      ],
      "concept": "namespace-consistency",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "실행이 계속 RUNNING으로 남아 있다. 작업 로그에는 START 전송 직후 프로세스가 OOM으로 강제 종료된 기록이 있다. 증거로 말할 수 있는 것은?",
        "A run stays RUNNING forever. The job log shows the process was OOM-killed right after sending START. What does the evidence support?"
      ],
      "choices": [
        [
          "START 뒤에 COMPLETE·FAIL·ABORT 같은 종료 이벤트가 도착하지 않았다",
          "No terminal event (COMPLETE, FAIL or ABORT) arrived after START"
        ],
        [
          "START 이벤트의 producer가 잘못됐다",
          "The START event's producer was wrong"
        ],
        [
          "nominalTime facet이 빠져 상태가 안 바뀐다",
          "The missing nominalTime facet stops state changes"
        ],
        [
          "outputs를 inputs보다 먼저 적었다",
          "outputs were listed before inputs"
        ]
      ],
      "explanation": [
        "소비자는 받은 이벤트로만 상태를 안다. 프로세스가 죽어 종료 이벤트를 보내지 못하면 실행은 열린 채로 남는다. 다른 보기는 상태 전이를 결정하지 않는다.",
        "A consumer only knows state from received events. If the process dies before sending a terminal event, the run stays open. The other choices do not drive state transitions."
      ],
      "concept": "missing-terminal-event",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "클라이언트 로그: POST http://lineage:5000/api/v1/lineage -> 401 Unauthorized. 먼저 고칠 곳은?",
        "Client log: POST http://lineage:5000/api/v1/lineage -> 401 Unauthorized. What should be fixed first?"
      ],
      "choices": [
        [
          "HTTP transport의 인증 설정(예: API 키)",
          "The HTTP transport's auth configuration (e.g. an API key)"
        ],
        [
          "eventType을 OTHER로 바꾼다",
          "Change eventType to OTHER"
        ],
        [
          "job 이름을 짧게 바꾼다",
          "Shorten the job name"
        ],
        [
          "facet 수를 늘린다",
          "Add more facets"
        ]
      ],
      "explanation": [
        "401은 요청이 수신처에 도달했지만 인증이 거부됐다는 뜻이다. 이벤트 내용이 아니라 transport 자격 정보를 점검해야 한다.",
        "401 means the request reached the receiver but authentication was rejected. Check the transport's credentials, not the event content."
      ],
      "concept": "transport-auth",
      "reference": "https://openlineage.io/docs/client/python"
    },
    {
      "prompt": [
        "작업이 raw.orders를 읽는데 그래프에 raw.orders→mart.daily 간선이 없다. 받은 이벤트에는 inputs: [], outputs: [mart.daily]. 원인은?",
        "A job reads raw.orders, yet there is no raw.orders→mart.daily edge. The received event has inputs: [], outputs: [mart.daily]. Cause?"
      ],
      "choices": [
        [
          "생산자(통합)가 입력을 보고하지 않았다",
          "The producer (integration) did not report the input"
        ],
        [
          "소비자가 inputs를 버렸다",
          "The consumer discarded the inputs"
        ],
        [
          "COMPLETE 이벤트가 아니라서 간선이 숨겨졌다",
          "Edges are hidden because the event was not COMPLETE"
        ],
        [
          "열 계보가 꺼져 테이블 간선도 숨겨졌다",
          "Column lineage is off, so table edges are hidden"
        ]
      ],
      "explanation": [
        "받은 이벤트 자체에 inputs가 비어 있으므로 소비자 이전 단계에서 빠진 것이다. 테이블 간선은 inputs/outputs로 만들어지며 열 계보 여부와 관계없다.",
        "The received event already has empty inputs, so the gap occurs before the consumer. Table edges come from inputs/outputs regardless of column lineage."
      ],
      "concept": "missing-inputs",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "두 팀이 모두 cost라는 run facet을 서로 다른 구조로 보내 소비자 검증이 들쭉날쭉하다. 원인과 대처는?",
        "Two teams both send a run facet named cost with different shapes, and consumer validation is inconsistent. Cause and remedy?"
      ],
      "choices": [
        [
          "접두사 없는 사용자 facet 이름이 충돌한다. 팀별 고유 접두사와 각자의 스키마를 쓴다",
          "Unprefixed custom facet names collide; use team-unique prefixes with their own schemas"
        ],
        [
          "runId가 겹친다. 새 UUID를 만든다",
          "The runIds collide; generate new UUIDs"
        ],
        [
          "OTHER 이벤트로 보내야 한다",
          "They must be sent as OTHER events"
        ],
        [
          "schemaURL을 지워 검증을 끈다",
          "Remove schemaURL to disable validation"
        ]
      ],
      "explanation": [
        "facet은 이름으로 구분되므로 같은 이름에 다른 구조면 충돌한다. 이벤트 종류나 runId와는 무관하고, 스키마를 지우면 문제를 숨길 뿐이다.",
        "Facets are keyed by name, so one name with two shapes collides. This is unrelated to event type or runId, and removing schemas only hides the problem."
      ],
      "concept": "facet-name-collision",
      "reference": "https://openlineage.io/docs/spec/facets/custom-facets"
    },
    {
      "prompt": [
        "작업 로그에는 이벤트 JSON이 출력되지만 백엔드에는 아무것도 오지 않는다. 설정 파일: transport: {type: console}. 원인은?",
        "Event JSON appears in the job log, but the backend receives nothing. Config: transport: {type: console}. Cause?"
      ],
      "choices": [
        [
          "transport가 HTTP가 아니라 console로 설정돼 로그로만 출력된다",
          "The transport is console, not HTTP, so events only go to logs"
        ],
        [
          "백엔드가 꺼져 있다",
          "The backend is down"
        ],
        [
          "작업이 예약되지 않았다",
          "The job is not scheduled"
        ],
        [
          "dataset namespace가 틀렸다",
          "The dataset namespace is wrong"
        ]
      ],
      "explanation": [
        "이벤트가 생성돼 로그에 나오므로 작업은 돌았다. console transport는 설계상 출력만 한다. 백엔드 장애라면 연결 오류가 보였을 것이다.",
        "The events are generated and logged, so the job ran. The console transport only prints, by design. A backend outage would show connection errors."
      ],
      "concept": "console-transport",
      "reference": "https://openlineage.io/docs/client/python"
    },
    {
      "prompt": [
        "열 계보에 amount_usd←orders.amount만 있다. 같은 실행 로그에 'could not resolve table rates' 경고가 있다. 가장 근거 있는 설명은?",
        "Column lineage shows only amount_usd←orders.amount. The same run's log warns 'could not resolve table rates'. Best-supported explanation?"
      ],
      "choices": [
        [
          "추출기가 rates를 해석하지 못해 그 필드가 계보에서 빠졌다",
          "The extractor could not resolve rates, so its field was omitted from lineage"
        ],
        [
          "실행 중 rates를 실제로 읽지 않았다",
          "The run did not actually read rates"
        ],
        [
          "열 계보는 출력 열당 입력 하나만 허용한다",
          "Column lineage allows only one input per output column"
        ],
        [
          "소비자가 두 입력을 하나로 합쳤다",
          "The consumer merged two inputs into one"
        ]
      ],
      "explanation": [
        "경고는 계보 추출 단계의 실패를 보여 준다. 실행 시 데이터 접근 여부는 이 증거로 알 수 없다. 명세는 출력 열당 여러 입력 필드를 허용한다.",
        "The warning points to a failure in lineage extraction. It does not show whether the run read the data at execution time. The spec allows multiple input fields per output column."
      ],
      "concept": "extraction-gap",
      "reference": "https://openlineage.io/docs/spec/facets/dataset-facets/column_lineage_facet"
    },
    {
      "prompt": [
        "같은 runId인데 COMPLETE의 eventTime이 10:00, START가 10:05라 실행 시간이 음수로 표시된다. 두 이벤트는 다른 호스트에서 보냈다. 의심할 원인은?",
        "Same runId: COMPLETE eventTime is 10:00 and START is 10:05, so the duration shows negative. The events came from different hosts. Likely cause?"
      ],
      "choices": [
        [
          "호스트 시계가 맞지 않아 생산자가 찍은 eventTime이 어긋났다",
          "Unsynchronized host clocks skewed the producer-stamped eventTimes"
        ],
        [
          "실행이 사실 두 개다",
          "These are actually two runs"
        ],
        [
          "소비자가 도착 순서로 시간을 다시 찍었다",
          "The consumer re-stamped times by arrival order"
        ],
        [
          "nominalTime이 eventTime을 덮어썼다",
          "nominalTime overwrote eventTime"
        ]
      ],
      "explanation": [
        "eventTime은 생산자가 기록한 시각이므로 송신 호스트의 시계를 따른다. runId가 같으니 한 실행이고, nominalTime은 별도 facet이라 eventTime을 바꾸지 않는다.",
        "eventTime is stamped by the producer, so it follows the sending host's clock. The shared runId means one run, and nominalTime is a separate facet that does not change eventTime."
      ],
      "concept": "event-time-skew",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    }
  ]
} satisfies AuthoredLesson;
