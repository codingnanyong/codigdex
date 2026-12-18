import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·이벤트·API 응답 같은 구체적인 증거로 Marquez 계보 문제의 원인을 진단하고, 증거가 뒷받침하지 않는 결론은 피한다.",
    "Diagnose Marquez lineage problems from concrete evidence such as logs, events and API responses, without claiming more than the evidence supports."
  ],
  "example": "producer A outputs: {\"namespace\":\"postgres://db:5432\",\"name\":\"shop.public.orders\"}\nconsumer B inputs:  {\"namespace\":\"postgres://db.internal:5432\",\"name\":\"shop.public.orders\"}\nUI: two separate orders nodes, no edge A -> B",
  "questions": [
    {
      "prompt": [
        "생산자는 postgres://db:5432, 소비자는 postgres://db.internal:5432로 같은 테이블 shop.public.orders를 보고한다. UI에 orders 노드가 두 개다. 원인은?",
        "The producer reports shop.public.orders under postgres://db:5432; the consumer uses postgres://db.internal:5432. The UI shows two orders nodes. Why?"
      ],
      "choices": [
        [
          "데이터셋 네임스페이스가 달라 서로 다른 데이터셋으로 기록됐다",
          "The dataset namespaces differ, so they were recorded as different datasets"
        ],
        [
          "Marquez가 하루가 지난 작업 간 연결을 지운다",
          "Marquez deletes cross-job edges after a day"
        ],
        [
          "두 작업이 같은 작업 네임스페이스에 있어야 연결된다",
          "Two jobs must share a job namespace to be linked"
        ],
        [
          "Marquez를 재시작해야 노드가 합쳐진다",
          "Marquez must restart before nodes merge"
        ]
      ],
      "explanation": [
        "같은 물리 테이블이라도 호스트 별칭이 다르면 네임스페이스 문자열이 달라 별도 노드가 된다. 생산자들의 네임스페이스 이름을 하나로 맞춰야 한다.",
        "Even for the same physical table, different host aliases give different namespace strings and therefore separate nodes. Align the producers' naming."
      ],
      "concept": "naming-mismatch",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "한 실행이 이틀째 RUNNING이다. GET /api/v1/events/lineage에는 그 runId의 START 이벤트만 있다. 증거로 말할 수 있는 것은?",
        "A run has shown RUNNING for two days. GET /api/v1/events/lineage holds only a START event for that runId. What does the evidence support?"
      ],
      "choices": [
        [
          "그 runId의 종료 이벤트(COMPLETE/FAIL/ABORT)가 Marquez에 도착하지 않았다",
          "No terminal event (COMPLETE/FAIL/ABORT) for that runId reached Marquez"
        ],
        [
          "작업이 지금도 실제로 실행 중이다",
          "The job is definitely still executing"
        ],
        [
          "Marquez가 시간 초과로 실행을 중단했다",
          "Marquez aborted the run after a timeout"
        ],
        [
          "PostgreSQL이 종료 이벤트를 잃어버렸다",
          "PostgreSQL lost the terminal event"
        ]
      ],
      "explanation": [
        "상태는 받은 이벤트로만 정해진다. 작업이 아직 실행 중인지, 종료 이벤트를 보내지 못했는지는 이 증거만으로 구분할 수 없다.",
        "State comes only from received events. This evidence alone cannot tell a still-running job from one that never sent its terminal event."
      ],
      "concept": "missing-terminal-event",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "한 번 실행했는데 Marquez에 실행이 두 개 보인다. 이벤트를 보니 START의 runId는 a1…, COMPLETE의 runId는 b2…다. 원인은?",
        "One execution shows as two runs in Marquez. The START event has runId a1… and the COMPLETE has runId b2…. What is the cause?"
      ],
      "choices": [
        [
          "생산자가 이벤트마다 새 runId를 만들어 같은 실행으로 묶이지 않았다",
          "The producer generated a new runId per event, so they were not tied together"
        ],
        [
          "두 이벤트의 시계가 어긋났다",
          "The two events' clocks were skewed"
        ],
        [
          "작업 네임스페이스가 서로 다르다",
          "The job namespaces differ"
        ],
        [
          "계보 조회 depth가 너무 작다",
          "The lineage query depth is too small"
        ]
      ],
      "explanation": [
        "실행은 runId로 묶인다. 증거에서 달라진 값은 runId뿐이므로 한 실행의 모든 이벤트에 같은 runId를 써야 한다.",
        "Runs are keyed by runId. The only differing field in the evidence is the runId, so all events of one execution must reuse it."
      ],
      "concept": "runid-reuse",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "직접 만든 생산자가 \"runId\":\"run-42\"를 담아 POST /api/v1/lineage를 호출했더니 4xx 검증 오류가 났다. 가장 직접적인 원인은?",
        "A custom producer POSTs to /api/v1/lineage with \"runId\":\"run-42\" and gets a 4xx validation error. What is the most direct cause?"
      ],
      "choices": [
        [
          "runId가 UUID 형식이 아니다",
          "The runId is not a UUID"
        ],
        [
          "API 포트가 틀렸다",
          "The API port is wrong"
        ],
        [
          "outputs 배열이 비어 있다",
          "The outputs array is empty"
        ],
        [
          "작업 이름에 밑줄이 들어 있다",
          "The job name contains an underscore"
        ]
      ],
      "explanation": [
        "OpenLineage에서 runId는 UUID여야 한다. 포트가 틀렸다면 Marquez의 검증 응답이 아니라 연결 오류가 나고, outputs는 비어 있어도 된다.",
        "OpenLineage requires runId to be a UUID. A wrong port gives a connection error rather than a Marquez validation response, and empty outputs are allowed."
      ],
      "concept": "runid-uuid",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "클라이언트 로그: 'Connection refused: localhost:5000'. curl localhost:5001/healthcheck도 실패하지만 localhost:3000의 UI 페이지는 열린다. 증거가 가리키는 것은?",
        "Client log: 'Connection refused: localhost:5000'. curl localhost:5001/healthcheck also fails, yet the UI page at localhost:3000 loads. What does this point to?"
      ],
      "choices": [
        [
          "Marquez API 서버가 그 포트에서 실행 중이지 않다",
          "The Marquez API server is not running on those ports"
        ],
        [
          "이벤트 JSON 형식이 잘못됐다",
          "The event JSON is malformed"
        ],
        [
          "대상 네임스페이스가 아직 없다",
          "The target namespace does not exist yet"
        ],
        [
          "UI가 이벤트를 받아야 하는데 거부했다",
          "The UI should ingest events and refused them"
        ]
      ],
      "explanation": [
        "연결 거부는 요청 내용을 보기 전, 듣고 있는 서버가 없다는 뜻이다. API와 관리 포트가 모두 응답하지 않으므로 API 프로세스를 확인해야 한다.",
        "Connection refused means nothing is listening, before any request is read. Both the API and admin ports are silent, so check the API process."
      ],
      "concept": "api-unreachable",
      "reference": "https://github.com/MarquezProject/marquez"
    },
    {
      "prompt": [
        "UI의 데이터셋 화면에 열 목록이 비어 있다. 그 데이터셋이 나온 이벤트들에는 facets가 {}로만 들어 있다. 원인은?",
        "A dataset page in the UI shows no columns. Every event mentioning that dataset has facets: {}. What is the cause?"
      ],
      "choices": [
        [
          "생산자가 schema 패싯을 보내지 않았다",
          "The producer did not send a schema facet"
        ],
        [
          "Marquez는 세 번 실행된 뒤에야 열을 보여 준다",
          "Marquez only shows columns after three runs"
        ],
        [
          "실제 테이블이 비어 있다",
          "The actual table is empty"
        ],
        [
          "데이터셋에 태그가 없다",
          "The dataset has no tags"
        ]
      ],
      "explanation": [
        "열 정보는 schema 패싯에서만 온다. 패싯이 비어 있으므로 열도 없다. 테이블의 행 수나 태그는 관계없다.",
        "Columns come only from the schema facet. With empty facets there are no columns; row counts and tags are irrelevant."
      ],
      "concept": "missing-schema-facet",
      "reference": "https://openlineage.io/docs/spec/facets/dataset-facets/schema"
    },
    {
      "prompt": [
        "작업 transform은 보이지만 상류 데이터셋이 하나도 없다. 그 작업의 모든 이벤트가 \"inputs\": []이다. 가장 타당한 결론은?",
        "Job transform appears but has no upstream datasets. All of its events contain \"inputs\": []. What is the most supported conclusion?"
      ],
      "choices": [
        [
          "생산자 연동이 입력 데이터셋을 보고하지 않고 있다",
          "The producer integration is not reporting input datasets"
        ],
        [
          "depth=20으로는 입력을 볼 수 없다",
          "depth=20 is too shallow to show inputs"
        ],
        [
          "Marquez는 다른 네임스페이스의 입력을 숨긴다",
          "Marquez hides inputs from other namespaces"
        ],
        [
          "UI 캐시를 지우면 입력이 나타난다",
          "Clearing the UI cache will reveal inputs"
        ]
      ],
      "explanation": [
        "보고된 입력이 없으므로 그래프에도 상류 연결이 없다. depth나 캐시는 받지 않은 연결을 만들어 낼 수 없다.",
        "No inputs were reported, so the graph has no upstream edges. Neither depth nor caching can create edges that were never received."
      ],
      "concept": "empty-inputs",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "테이블 단위 계보는 보이는데, 특정 열의 열 단위 계보 조회는 비어 있다. 그 작업 이벤트의 출력에는 schema 패싯만 있다. 원인은?",
        "Table-level lineage is visible, but column lineage for a field is empty. The job's output events carry only a schema facet. What is the cause?"
      ],
      "choices": [
        [
          "columnLineage 패싯이 보고되지 않았다",
          "No columnLineage facet was reported"
        ],
        [
          "schema 패싯이 열 계보를 막는다",
          "The schema facet blocks column lineage"
        ],
        [
          "열 계보는 depth=1에서만 동작한다",
          "Column lineage works only at depth=1"
        ],
        [
          "열 이름이 대문자여야 한다",
          "Column names must be uppercase"
        ]
      ],
      "explanation": [
        "schema 패싯은 열 목록일 뿐이다. 열 간 출처는 columnLineage 패싯이 있어야 기록된다.",
        "A schema facet only lists columns. Field-to-field origins are recorded only when a columnLineage facet is sent."
      ],
      "concept": "missing-column-lineage-facet",
      "reference": "https://openlineage.io/docs/spec/facets/dataset-facets/column_lineage_facet"
    },
    {
      "prompt": [
        "START eventTime이 2026-12-17T10:00:00+09:00, COMPLETE가 2026-12-17T01:05:00Z다. 동료가 시계 오류라고 한다. 증거로 판단하면?",
        "START eventTime is 2026-12-17T10:00:00+09:00 and COMPLETE is 2026-12-17T01:05:00Z. A colleague suspects clock skew. What does the evidence show?"
      ],
      "choices": [
        [
          "오류가 아니다 — 같은 기준으로 바꾸면 5분 뒤에 끝났다",
          "No error — converted to one offset, the run ended 5 minutes later"
        ],
        [
          "COMPLETE가 START보다 9시간 앞서 있다",
          "COMPLETE is 9 hours before START"
        ],
        [
          "시간대가 섞여 Marquez가 이벤트를 거부한다",
          "Mixed offsets make Marquez reject the events"
        ],
        [
          "실행 시간이 9시간 5분이다",
          "The run took 9 hours and 5 minutes"
        ]
      ],
      "explanation": [
        "10:00+09:00은 01:00Z와 같은 순간이다. 오프셋이 명시된 시각은 비교할 수 있으므로 시계 오류의 증거가 없다.",
        "10:00+09:00 is the same instant as 01:00Z. Timestamps with explicit offsets compare correctly, so there is no evidence of skew."
      ],
      "concept": "event-time-offsets",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "UI에 작업이 하나도 없다. 그런데 GET /api/v1/namespaces에는 food_delivery가 있고 그 아래에 작업이 있다. UI는 default 네임스페이스를 보고 있다. 원인은?",
        "The UI shows no jobs, but GET /api/v1/namespaces lists food_delivery with jobs in it. The UI is set to the default namespace. What is the cause?"
      ],
      "choices": [
        [
          "UI가 이벤트가 기록된 것과 다른 네임스페이스를 보고 있다",
          "The UI is viewing a different namespace than the one events used"
        ],
        [
          "이벤트가 저장되지 않았다",
          "The events were not stored"
        ],
        [
          "food_delivery의 작업은 승인 전까지 숨겨진다",
          "Jobs in food_delivery stay hidden until approved"
        ],
        [
          "default 네임스페이스는 삭제해야 한다",
          "The default namespace must be deleted"
        ]
      ],
      "explanation": [
        "API가 food_delivery의 작업을 반환하므로 저장은 됐다. UI에서 네임스페이스를 food_delivery로 바꾸면 보인다.",
        "The API returns jobs in food_delivery, so they were stored. Switching the UI to food_delivery shows them."
      ],
      "concept": "namespace-selection",
      "reference": "https://marquezproject.github.io/marquez/openapi.html"
    }
  ]
} satisfies AuthoredLesson;
