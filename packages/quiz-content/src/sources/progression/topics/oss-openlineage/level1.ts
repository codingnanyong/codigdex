import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작업(Job)·실행(Run)·데이터셋(Dataset)·Facet과 이벤트 필드의 역할을 구체적으로 구분한다",
    "Recognize the roles of Job, Run, Dataset, facets and core event fields with concrete distinctions"
  ],
  "example": "{\"eventType\":\"START\",\"eventTime\":\"2026-12-01T00:07:00Z\",\"run\":{\"runId\":\"0193...a1\"},\"job\":{\"namespace\":\"etl\",\"name\":\"load_orders\"},\"inputs\":[{\"namespace\":\"postgres://db:5432\",\"name\":\"shop.public.orders\"}],\"outputs\":[],\"producer\":\"https://github.com/acme/etl\"}",
  "questions": [
    {
      "prompt": [
        "매일 밤 도는 load_orders가 이번 주에 세 번 실행됐다. OpenLineage 기준으로 Job과 Run은 몇 개인가?",
        "Nightly load_orders ran three times this week. In OpenLineage terms, how many Jobs and Runs exist?"
      ],
      "choices": [
        [
          "Job 1개, Run 3개",
          "1 Job, 3 Runs"
        ],
        [
          "Job 3개, Run 3개",
          "3 Jobs, 3 Runs"
        ],
        [
          "Job 1개, Run 1개",
          "1 Job, 1 Run"
        ],
        [
          "Job 3개, Run 1개",
          "3 Jobs, 1 Run"
        ]
      ],
      "explanation": [
        "Job은 반복되는 작업 정의이고 Run은 그 한 번의 실행이다. 실행할 때마다 Job을 새로 만든다고 생각하기 쉽지만, 정의는 하나이고 runId만 세 개다.",
        "A Job is the recurring definition and a Run is one execution. It is tempting to count a new Job per execution, but there is one definition with three runIds."
      ],
      "concept": "job-vs-run",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "한 실행의 START 이벤트와 COMPLETE 이벤트를 같은 실행으로 묶어 주는 필드는?",
        "Which field ties one execution's START and COMPLETE events together?"
      ],
      "choices": [
        [
          "run.runId",
          "run.runId"
        ],
        [
          "eventTime",
          "eventTime"
        ],
        [
          "job.name",
          "job.name"
        ],
        [
          "producer",
          "producer"
        ]
      ],
      "explanation": [
        "같은 실행의 모든 이벤트는 같은 runId(UUID)를 쓴다. job.name은 모든 실행이 공유하므로 실행을 구분하지 못하고, eventTime은 이벤트마다 다르다.",
        "All events of one execution share the same runId (UUID). job.name is shared by every run of the job, so it cannot distinguish runs, and eventTime differs per event."
      ],
      "concept": "run-id",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "어떤 이벤트에 \"eventType\":\"FAIL\"이 들어 있다. 이것이 알려 주는 것은?",
        "An event carries \"eventType\":\"FAIL\". What does it report?"
      ],
      "choices": [
        [
          "실행이 실패로 끝났다는 종료 상태",
          "The run ended unsuccessfully (a terminal state)"
        ],
        [
          "실행이 막 시작됐다는 상태",
          "The run has just started"
        ],
        [
          "출력 데이터셋이 삭제됐다는 사실",
          "An output dataset was deleted"
        ],
        [
          "이벤트 JSON 형식이 잘못됐다는 검증 오류",
          "The event JSON failed schema validation"
        ]
      ],
      "explanation": [
        "FAIL은 COMPLETE·ABORT와 함께 실행 수명주기의 종료 상태다. 이벤트 자체의 형식 오류나 데이터셋 삭제를 뜻하지 않는다.",
        "FAIL is a terminal run state alongside COMPLETE and ABORT. It describes the run, not a malformed event or a dataset deletion."
      ],
      "concept": "run-state-fail",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "작업이 읽기만 하는 shop.public.orders 테이블은 RunEvent의 어디에 기록해야 하나?",
        "A job only reads table shop.public.orders. Where in the RunEvent should it be listed?"
      ],
      "choices": [
        [
          "inputs 배열",
          "The inputs array"
        ],
        [
          "outputs 배열",
          "The outputs array"
        ],
        [
          "job.facets",
          "job.facets"
        ],
        [
          "run.facets",
          "run.facets"
        ]
      ],
      "explanation": [
        "읽는 데이터셋은 inputs, 쓰는 데이터셋은 outputs에 둔다. Facet은 추가 메타데이터 자리이지 계보 간선을 만드는 입력 목록이 아니다.",
        "Datasets read go in inputs and datasets written go in outputs. Facets carry extra metadata; they are not where lineage edges come from."
      ],
      "concept": "inputs-outputs",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "OpenLineage에서 하나의 데이터셋을 고유하게 식별하는 것은?",
        "What uniquely identifies a Dataset in OpenLineage?"
      ],
      "choices": [
        [
          "namespace와 name의 조합",
          "Its namespace together with its name"
        ],
        [
          "그것을 쓴 실행의 runId",
          "The runId of the run that wrote it"
        ],
        [
          "이벤트의 producer URI",
          "The event's producer URI"
        ],
        [
          "마지막으로 관측된 eventTime",
          "The last observed eventTime"
        ]
      ],
      "explanation": [
        "데이터셋 식별자는 namespace+name이다. runId로 식별하면 같은 테이블이 실행마다 다른 노드가 되어 계보가 이어지지 않는다.",
        "Datasets are identified by namespace + name. Identifying by runId would make the same table a different node per run and break the graph."
      ],
      "concept": "dataset-identity",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "이벤트의 producer 필드에는 무엇을 담는가?",
        "What does the event's producer field contain?"
      ],
      "choices": [
        [
          "이벤트를 만든 코드·통합을 가리키는 URI",
          "A URI identifying the code or integration that emitted the event"
        ],
        [
          "이벤트를 받는 계보 저장소의 주소",
          "The address of the backend that receives the event"
        ],
        [
          "작업을 예약한 사용자 이름",
          "The name of the user who scheduled the job"
        ],
        [
          "출력 데이터가 저장된 위치",
          "The storage location of the output data"
        ]
      ],
      "explanation": [
        "producer는 생성 주체(예: 통합의 저장소 URL)를 식별한다. 수신처 주소는 클라이언트 transport 설정이지 이벤트 필드가 아니다.",
        "producer identifies the emitter, such as an integration's repository URL. The receiving address is transport configuration, not an event field."
      ],
      "concept": "producer-field",
      "reference": "https://openlineage.io/docs/spec/producers"
    },
    {
      "prompt": [
        "테이블의 열 이름과 타입을 담은 schema facet은 어디에 붙는가?",
        "Where does a schema facet listing a table's column names and types belong?"
      ],
      "choices": [
        [
          "해당 데이터셋의 facets",
          "On that dataset's facets"
        ],
        [
          "run.facets",
          "On run.facets"
        ],
        [
          "job.facets",
          "On job.facets"
        ],
        [
          "이벤트 최상위 필드",
          "As a top-level event field"
        ]
      ],
      "explanation": [
        "열 구조는 데이터셋의 속성이므로 데이터셋 facet이다. 실행마다 바뀌는 정보(run)나 작업 정의(job)에 붙이면 해당 테이블과 연결되지 않는다.",
        "Column structure describes the dataset, so it is a dataset facet. Attaching it to the run or job would disconnect it from the table it describes."
      ],
      "concept": "dataset-facet-schema",
      "reference": "https://openlineage.io/docs/spec/facets/dataset-facets/schema"
    },
    {
      "prompt": [
        "작업이 실행하는 SQL 문장 자체를 기록하는 sql facet은 어떤 대상의 facet인가?",
        "The sql facet records the query a job executes. Which entity does it belong to?"
      ],
      "choices": [
        [
          "Job",
          "The Job"
        ],
        [
          "입력 Dataset",
          "An input Dataset"
        ],
        [
          "Run",
          "The Run"
        ],
        [
          "이벤트의 producer",
          "The event's producer"
        ]
      ],
      "explanation": [
        "쿼리는 작업 정의를 설명하므로 job facet이다. 쿼리가 입력 테이블을 언급한다고 해서 데이터셋 facet이 되지는 않는다.",
        "The query describes the job definition, so it is a job facet. Mentioning an input table does not make it a dataset facet."
      ],
      "concept": "job-facet-sql",
      "reference": "https://openlineage.io/docs/spec/facets/job-facets/sql"
    },
    {
      "prompt": [
        "팀이 이벤트를 발생시키지만 수신 백엔드를 설정하지 않았다. OpenLineage 자체는 계보를 어디에 저장하나?",
        "A team emits events but configured no receiving backend. Where does OpenLineage itself store the lineage?"
      ],
      "choices": [
        [
          "저장하지 않는다. 명세는 이벤트 형식만 정의하고 저장은 소비자가 한다",
          "Nowhere; the spec defines the event format and a consumer stores it"
        ],
        [
          "생산자 프로세스의 내장 데이터베이스",
          "In a built-in database inside the producer process"
        ],
        [
          "schemaURL이 가리키는 서버",
          "On the server referenced by schemaURL"
        ],
        [
          "출력 데이터셋 파일 안",
          "Inside the output dataset files"
        ]
      ],
      "explanation": [
        "OpenLineage는 표준 이벤트 형식과 클라이언트를 제공하는 명세다. 저장·조회는 별도 소비자 몫이고, schemaURL은 스키마 버전 문서일 뿐이다.",
        "OpenLineage is a specification with clients for a standard event format. Storage is a consumer's job, and schemaURL only points to the schema version."
      ],
      "concept": "spec-not-storage",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "00:00에 예약된 일일 작업이 실제로 00:07에 시작했다. 00:00이라는 예약 시각을 담는 곳은?",
        "A daily job scheduled for 00:00 actually starts at 00:07. Where is the scheduled 00:00 recorded?"
      ],
      "choices": [
        [
          "nominalTime run facet의 nominalStartTime",
          "nominalStartTime in the nominalTime run facet"
        ],
        [
          "START 이벤트의 eventTime",
          "The START event's eventTime"
        ],
        [
          "job.name 뒤에 붙인 날짜",
          "A date suffix on job.name"
        ],
        [
          "출력 데이터셋의 name",
          "The output dataset's name"
        ]
      ],
      "explanation": [
        "eventTime은 이벤트가 실제로 일어난 00:07이다. 예약 시각은 nominalTime facet에 따로 둔다. 날짜를 job 이름에 넣으면 실행마다 다른 작업이 된다.",
        "eventTime is when the event actually occurred (00:07). The scheduled time goes in the nominalTime facet. Putting the date in the job name would create a new job per run."
      ],
      "concept": "nominal-time",
      "reference": "https://openlineage.io/docs/spec/facets/run-facets/nominal_time"
    }
  ]
} satisfies AuthoredLesson;
