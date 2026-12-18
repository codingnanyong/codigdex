import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "명명·전송·facet·운영 제약을 함께 고려해 실행 계획과 검증 방법을 고른다",
    "Integrate naming, transport, facet and operational constraints into an actionable plan with verification"
  ],
  "example": "plan: naming.md -> file transport in CI (validate vs schemaURL) -> http transport (async, retries)\ncheck: runId(START)==runId(terminal); parent.run.runId == orchestrator runId",
  "questions": [
    {
      "prompt": [
        "스케줄러가 섞인 40개 파이프라인에 계보를 도입한다. 그래프가 처음부터 일관되게 이어지려면 첫 단계는?",
        "Adding lineage to 40 pipelines across mixed schedulers. For a consistent graph from day one, what comes first?"
      ],
      "choices": [
        [
          "job·dataset namespace와 이름 규칙을 먼저 정하고 file/console transport로 이벤트를 검증한 뒤 HTTP로 전환한다",
          "Agree on job/dataset namespace and naming rules, validate events via file/console transport, then switch to HTTP"
        ],
        [
          "아무 이름으로 일단 보내고 나중에 그래프를 고친다",
          "Send events with any names now and fix the graph later"
        ],
        [
          "COMPLETE 이벤트만 보내 부하를 줄인다",
          "Send only COMPLETE events to reduce load"
        ],
        [
          "모든 정보를 사용자 정의 facet으로 표현한다",
          "Express everything as custom facets"
        ]
      ],
      "explanation": [
        "식별자가 어긋나면 노드가 갈라져 나중에 정리하기 어렵다. 이름 규칙을 먼저 정하고 로컬 transport로 검증하면 위험이 작다. COMPLETE만 보내면 실행 중 상태와 실패 추적을 잃는다.",
        "Mismatched identifiers split nodes and are costly to clean up later. Fixing naming first and validating with a local transport is low-risk. Sending only COMPLETE loses in-flight state and failure tracking."
      ],
      "concept": "rollout-plan",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "mart.revenue 수치가 이상하다. 어떤 상류 변화와 어떤 실행이 원인인지 찾는 계획은?",
        "mart.revenue numbers look wrong. What plan finds the responsible upstream change and run?"
      ],
      "choices": [
        [
          "mart.revenue를 출력한 실행에서 inputs를 거슬러 올라가며, 각 실행의 facet(오류·예약 시각·통계)을 정상 실행과 비교한다",
          "Walk back from runs that output mart.revenue through their inputs, comparing each run's facets (errors, nominal time, stats) with a healthy run"
        ],
        [
          "하류 대시보드부터 다시 만든다",
          "Rebuild downstream dashboards first"
        ],
        [
          "모든 작업의 runId를 새로 발급한다",
          "Re-issue runIds for every job"
        ],
        [
          "job.name을 바꿔 새 그래프를 만든다",
          "Rename jobs to start a fresh graph"
        ]
      ],
      "explanation": [
        "원인 분석은 출력→실행→입력 방향의 상류 탐색과 실행 간 비교가 핵심이다. 식별자를 바꾸면 비교할 이력 자체가 끊긴다.",
        "Root cause analysis means walking upstream output→run→input and comparing runs. Changing identifiers would cut the very history needed for comparison."
      ],
      "concept": "upstream-root-cause",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "sql job facet에 고객 이메일 리터럴이 그대로 담긴다. 테이블 계보는 유지해야 한다. 적절한 선택은?",
        "The sql job facet contains literal customer emails. Table lineage must be kept. What is the right choice?"
      ],
      "choices": [
        [
          "생산자가 그 facet을 생략하거나 리터럴을 가리도록 설정하고, inputs·outputs는 그대로 보낸다",
          "Configure the producer to omit that facet or redact literals, still sending inputs and outputs"
        ],
        [
          "계보 전송을 전부 끈다",
          "Turn off lineage emission entirely"
        ],
        [
          "이메일을 run facet으로 옮긴다",
          "Move the emails into a run facet"
        ],
        [
          "원문 그대로 두고 백엔드 접근만 막는다",
          "Keep the raw text and only restrict backend access"
        ]
      ],
      "explanation": [
        "Facet은 선택적이라 민감한 facet만 빼도 핵심 계보는 유지된다. 전체를 끄면 계보 목적을 잃고, 다른 facet으로 옮기면 노출이 그대로다.",
        "Facets are optional, so dropping the sensitive one keeps core lineage. Disabling everything defeats the purpose, and moving the data to another facet keeps the exposure."
      ],
      "concept": "facet-redaction",
      "reference": "https://openlineage.io/docs/spec/facets/job-facets/sql"
    },
    {
      "prompt": [
        "스트리밍 작업들이 매초 RUNNING을 보내 백엔드가 버거워한다. 상태 추적은 유지해야 한다. 계획은?",
        "Streaming jobs send RUNNING every second and overload the backend. State tracking must stay. What is the plan?"
      ],
      "choices": [
        [
          "START와 종료 이벤트는 유지하고 RUNNING 간격을 늘린 뒤 백엔드 부하와 실행 상태를 확인한다",
          "Keep START and terminal events, lengthen the RUNNING interval, then verify backend load and run state"
        ],
        [
          "START를 생략한다",
          "Skip START"
        ],
        [
          "RUNNING마다 새 runId를 쓴다",
          "Use a new runId per RUNNING"
        ],
        [
          "모든 스트리밍 작업을 한 job 이름으로 합친다",
          "Merge all streaming jobs under one job name"
        ]
      ],
      "explanation": [
        "RUNNING은 중간 갱신이라 빈도를 줄여도 수명주기는 유지된다. START를 빼거나 runId를 바꾸면 실행 식별이 깨지고, 작업을 합치면 계보가 섞인다.",
        "RUNNING is an intermediate update, so lowering its frequency keeps the lifecycle. Dropping START or changing runIds breaks run identity, and merging jobs mixes lineage."
      ],
      "concept": "running-frequency",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "계보 백엔드가 멈춰도 데이터 파이프라인은 멈추면 안 된다. 생산자 쪽 설계와 검증은?",
        "Pipelines must not stop when the lineage backend is down. What producer design and verification fit?"
      ],
      "choices": [
        [
          "전송 실패를 기록만 하고 작업 결과와 분리한 뒤, 스테이징에서 백엔드를 끈 채 작업이 성공하는지 확인한다",
          "Log emission failures without affecting job outcome, and verify in staging by stopping the backend while jobs still succeed"
        ],
        [
          "전송 실패 시 작업을 FAIL로 끝낸다",
          "Fail the job whenever emission fails"
        ],
        [
          "START를 보내지 않아 실패 가능성을 줄인다",
          "Skip START to reduce failure chances"
        ],
        [
          "백엔드가 살아날 때까지 작업을 대기시킨다",
          "Block the job until the backend recovers"
        ]
      ],
      "explanation": [
        "계보는 관측 데이터이므로 전송 장애가 본 작업을 막으면 안 된다. 장애를 실제로 재현해 검증해야 하고, 이벤트를 빼는 것은 안정성 대책이 아니라 정보 손실이다.",
        "Lineage is observational, so emission outages should not block the job. Verify by actually reproducing the outage; dropping events is data loss, not resilience."
      ],
      "concept": "non-blocking-emission",
      "reference": "https://openlineage.io/docs/client/python"
    },
    {
      "prompt": [
        "오케스트레이터 태스크가 별도 엔진 작업을 띄운다. 두 실행이 한 흐름으로 보여야 한다. 계획과 검증은?",
        "An orchestrator task launches a separate engine job. Both runs must show as one flow. Plan and check?"
      ],
      "choices": [
        [
          "엔진 실행 이벤트에 태스크 실행을 가리키는 parent facet을 넣고, 그 runId·job이 태스크 이벤트와 일치하는지 확인한다",
          "Add a parent facet on the engine run pointing to the task run, and verify its runId and job match the task's events"
        ],
        [
          "두 실행이 같은 runId를 공유한다",
          "Make both runs share one runId"
        ],
        [
          "엔진 작업을 태스크의 output 데이터셋으로 적는다",
          "List the engine job as the task's output dataset"
        ],
        [
          "두 작업 이름을 똑같이 맞춘다",
          "Give both jobs the same name"
        ]
      ],
      "explanation": [
        "실행 계층은 parent facet으로 표현한다. runId를 공유하면 두 실행이 하나로 뭉개지고, 작업은 데이터셋이 아니므로 outputs에 둘 수 없다.",
        "Run hierarchy is expressed with the parent facet. Sharing a runId collapses two runs into one, and jobs are not datasets, so they cannot be outputs."
      ],
      "concept": "cross-system-parent",
      "reference": "https://openlineage.io/docs/spec/job-hierarchy"
    },
    {
      "prompt": [
        "데이터 소유 팀 정보를 계보에 남기려 한다. 표준 facet이 맞는 경우도, 아닌 경우도 있다. 좋은 방침은?",
        "You want data-owner info in lineage. A standard facet may or may not fit. What is a good policy?"
      ],
      "choices": [
        [
          "맞는 표준 facet(예: ownership)이 있으면 쓰고, 부족한 부분만 접두사 붙은 사용자 facet과 공개 스키마로 보완한다",
          "Use a fitting standard facet (e.g. ownership) where it exists, and fill only the gaps with prefixed custom facets with published schemas"
        ],
        [
          "항상 사용자 facet만 쓴다",
          "Always use custom facets only"
        ],
        [
          "소유자를 job.name에 넣는다",
          "Put the owner in job.name"
        ],
        [
          "소유자를 dataset namespace에 넣는다",
          "Put the owner in the dataset namespace"
        ]
      ],
      "explanation": [
        "표준 facet은 여러 소비자가 같은 의미로 읽는다. 무조건 사용자 facet만 쓰면 호환성을 잃고, 식별자에 넣으면 소유자가 바뀔 때 노드가 갈라진다.",
        "Standard facets are read consistently by many consumers. Custom-only loses interoperability, and embedding the owner in identifiers splits nodes when ownership changes."
      ],
      "concept": "standard-vs-custom-facet",
      "reference": "https://openlineage.io/docs/spec/facets/"
    },
    {
      "prompt": [
        "품질 검사 결과를 계보와 함께 남겨, 어떤 입력이 어떤 실행에서 검사를 통과했는지 보려 한다. 계획은?",
        "You want quality check results alongside lineage, showing which input passed checks in which run. Plan?"
      ],
      "choices": [
        [
          "해당 실행 이벤트의 입력 데이터셋에 dataQualityAssertions facet을 붙이고, 그 facet이 올바른 runId 아래 보이는지 확인한다",
          "Attach a dataQualityAssertions facet to the input dataset on that run's event, and verify it appears under the correct runId"
        ],
        [
          "결과를 errorMessage run facet에 넣는다",
          "Put results into the errorMessage run facet"
        ],
        [
          "검사 결과를 job 이름 뒤에 붙인다",
          "Append results to the job name"
        ],
        [
          "runId 없는 별도 이벤트로 보낸다",
          "Send results as a separate event without a runId"
        ]
      ],
      "explanation": [
        "검사는 특정 실행이 읽은 특정 데이터셋에 대한 것이므로 그 입력의 facet으로 붙여야 맥락이 남는다. 오류 facet은 통과한 검사를 실패처럼 보이게 한다.",
        "A check concerns a specific dataset read by a specific run, so attaching it to that input keeps the context. An error facet would make passing checks look like failures."
      ],
      "concept": "data-quality-assertions",
      "reference": "https://openlineage.io/docs/spec/facets/dataset-facets/data_quality_assertions"
    },
    {
      "prompt": [
        "아직 실행된 적 없는 데이터셋의 스키마를 미리 계보 시스템에 등록하려 한다. 가짜 실행을 만들지 않으려면?",
        "You want to register a dataset's schema before any run has touched it, without inventing a fake run. How?"
      ],
      "choices": [
        [
          "실행 없이 데이터셋 메타데이터를 보내는 DatasetEvent를 쓴다",
          "Use a DatasetEvent, which carries dataset metadata without a run"
        ],
        [
          "가짜 runId로 START와 COMPLETE를 보낸다",
          "Send START and COMPLETE with a fake runId"
        ],
        [
          "schemaURL에 테이블 스키마를 넣는다",
          "Put the table schema into schemaURL"
        ],
        [
          "빈 job 이름으로 RunEvent를 보낸다",
          "Send a RunEvent with an empty job name"
        ]
      ],
      "explanation": [
        "명세에는 실행과 무관한 정적 메타데이터용 DatasetEvent·JobEvent가 있다. 가짜 실행은 실행 이력과 통계를 오염시키고, schemaURL은 이벤트 형식 버전용이다.",
        "The spec has DatasetEvent and JobEvent for run-independent static metadata. A fake run pollutes run history and stats, and schemaURL is for the event format version."
      ],
      "concept": "static-dataset-event",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "자체 생산자 코드를 CI에서 검증하려 한다. 회귀를 가장 잘 잡는 조합은?",
        "You want CI to verify a home-built producer. Which combination best catches regressions?"
      ],
      "choices": [
        [
          "file transport로 이벤트를 모아 명세 스키마로 검증하고, START와 종료 이벤트의 runId 일치와 명명 규칙을 단언한다",
          "Collect events via file transport, validate them against the spec schema, and assert matching runIds across START/terminal and the naming rules"
        ],
        [
          "백엔드 UI 화면을 눈으로 확인한다",
          "Eyeball the backend UI"
        ],
        [
          "이벤트 개수만 센다",
          "Count events only"
        ],
        [
          "producer 필드만 확인한다",
          "Check only the producer field"
        ]
      ],
      "explanation": [
        "스키마 검증은 형식을, runId·이름 단언은 계보가 실제로 이어지는지를 확인한다. 개수나 한 필드만 보면 앞서 본 runId 분리나 이름 흔들림 같은 결함을 놓친다.",
        "Schema validation checks the format, and runId and naming assertions check that lineage actually connects. Counting events or checking one field misses defects like split runIds or drifting names."
      ],
      "concept": "producer-ci-validation",
      "reference": "https://openlineage.io/docs/client/python"
    }
  ]
} satisfies AuthoredLesson;
