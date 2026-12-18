import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "상태 전이·식별·호환성·동시 실행의 경계 조건을 가정에 맞게 검증한다",
    "Verify edge cases of state transitions, identity, compatibility and concurrency under stated assumptions"
  ],
  "example": "runId 7f.. : START(10:00) -> OTHER(10:03, +acme_cost) -> COMPLETE(10:09)\nbackfill: daily_etl runId r1 nominal=12-01 || runId r2 nominal=12-02",
  "questions": [
    {
      "prompt": [
        "START 뒤에 추가 facet만 담은 OTHER 이벤트가 왔다. 아직 다른 이벤트는 없다. 실행 상태는?",
        "After START, an OTHER event with only extra facets arrives. No other events yet. What is the run's state?"
      ],
      "choices": [
        [
          "여전히 시작된(진행 중) 상태",
          "Still started (in progress)"
        ],
        [
          "완료",
          "Completed"
        ],
        [
          "실패",
          "Failed"
        ],
        [
          "OTHER로 새 실행이 생김",
          "A new run created by OTHER"
        ]
      ],
      "explanation": [
        "OTHER는 상태를 바꾸지 않고 메타데이터만 더한다. 종료로 착각하기 쉽지만 상태 전이는 RUNNING·COMPLETE·FAIL·ABORT로만 일어난다.",
        "OTHER adds metadata without changing state. It is easy to mistake for a terminal event, but transitions happen only via RUNNING, COMPLETE, FAIL or ABORT."
      ],
      "concept": "other-event",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "운영자가 끝나기 전에 실행을 의도적으로 취소했다. 오류는 없었다. 보낼 종료 이벤트는?",
        "An operator deliberately cancels a run before it finishes. Nothing errored. Which terminal event should be sent?"
      ],
      "choices": [
        [
          "ABORT",
          "ABORT"
        ],
        [
          "FAIL",
          "FAIL"
        ],
        [
          "errorMessage facet을 붙인 COMPLETE",
          "COMPLETE with an errorMessage facet"
        ],
        [
          "OTHER",
          "OTHER"
        ]
      ],
      "explanation": [
        "ABORT는 중단, FAIL은 오류로 인한 실패다. 오류가 없는 취소를 FAIL로 보내면 실패 통계가 왜곡되고, OTHER는 실행을 끝내지 못한다.",
        "ABORT means stopped; FAIL means failed with an error. Reporting an error-free cancel as FAIL skews failure stats, and OTHER does not end the run."
      ],
      "concept": "abort-vs-fail",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "이전 버전 기준으로 만든 소비자가 모르는 이름의 facet이 든 이벤트를 받았다. 핵심 계보(job·inputs·outputs)는 유효하다. 기대 동작은?",
        "A consumer built for an older version receives an event with an unknown facet. Core lineage (job, inputs, outputs) is valid. Expected behavior?"
      ],
      "choices": [
        [
          "모르는 facet은 무시하거나 보관하고 핵심 계보는 처리한다",
          "Ignore or store the unknown facet and still process the core lineage"
        ],
        [
          "이벤트 전체를 거부한다",
          "Reject the whole event"
        ],
        [
          "작업 이름이 바뀐 것으로 처리한다",
          "Treat it as a job rename"
        ],
        [
          "실행을 FAIL로 표시한다",
          "Mark the run as FAIL"
        ]
      ],
      "explanation": [
        "Facet은 선택적 확장이고 _schemaURL로 스스로를 설명하므로, 모르는 facet 때문에 필수 계보를 잃을 이유가 없다. 거부하면 확장성이 사라진다.",
        "Facets are optional, self-describing extensions (via _schemaURL), so an unknown one should not cost the required lineage. Rejecting would defeat extensibility."
      ],
      "concept": "unknown-facet-tolerance",
      "reference": "https://openlineage.io/docs/spec/facets/"
    },
    {
      "prompt": [
        "정리 작업이 DROP TABLE tmp.stage를 실행했다. 이 변화를 계보에 남기는 방법은?",
        "A cleanup job runs DROP TABLE tmp.stage. How should lineage capture this change?"
      ],
      "choices": [
        [
          "tmp.stage를 output으로 두고 lifecycleStateChange facet을 DROP으로 표시한다",
          "List tmp.stage as an output with a lifecycleStateChange facet of DROP"
        ],
        [
          "이벤트에서 tmp.stage를 아예 뺀다",
          "Omit tmp.stage from the event entirely"
        ],
        [
          "tmp.stage를 input으로만 적는다",
          "List tmp.stage only as an input"
        ],
        [
          "errorMessage run facet으로 남긴다",
          "Record it in an errorMessage run facet"
        ]
      ],
      "explanation": [
        "삭제는 작업이 데이터셋에 가한 변화이므로 output에 상태 변경 facet으로 표현한다. 빼 버리면 누가 지웠는지 추적할 수 없고, 오류 facet은 정상 삭제를 실패처럼 보이게 한다.",
        "A drop is a change the job made to a dataset, so it is an output with a state-change facet. Omitting it loses who dropped it, and an error facet makes a normal drop look like a failure."
      ],
      "concept": "lifecycle-state-change",
      "reference": "https://openlineage.io/docs/spec/facets/dataset-facets/lifecycle_state_change"
    },
    {
      "prompt": [
        "백필로 daily_etl의 12-01, 12-02 실행이 동시에 돈다. 소비자가 둘을 구분하는 기준은?",
        "Backfill runs daily_etl for 12-01 and 12-02 concurrently. How does a consumer keep them apart?"
      ],
      "choices": [
        [
          "같은 작업 식별자에 서로 다른 runId(날짜는 nominalTime)",
          "The same job identity with distinct runIds (dates in nominalTime)"
        ],
        [
          "날짜별로 다른 job.name",
          "Different job.name per date"
        ],
        [
          "eventTime 순서만으로",
          "eventTime ordering alone"
        ],
        [
          "실행마다 다른 job namespace",
          "A different job namespace per run"
        ]
      ],
      "explanation": [
        "겹치는 실행은 runId로 나뉜다. 이벤트가 섞여 도착하면 eventTime만으로는 어느 실행 것인지 알 수 없고, 작업 이름을 바꾸면 이력이 쪼개진다.",
        "Overlapping runs are separated by runId. When events interleave, eventTime alone cannot tell which run they belong to, and renaming the job fragments its history."
      ],
      "concept": "concurrent-runs",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "네트워크 재시도로 COMPLETE가 START보다 먼저 도착했다. 소비자가 신뢰해야 할 기준은?",
        "Due to network retries, COMPLETE arrives before START. What should the consumer rely on?"
      ],
      "choices": [
        [
          "runId로 묶고 eventType·eventTime으로 순서를 정한다",
          "Group by runId and order by eventType and eventTime"
        ],
        [
          "도착 순서",
          "Arrival order"
        ],
        [
          "producer URI",
          "The producer URI"
        ],
        [
          "schemaURL",
          "schemaURL"
        ]
      ],
      "explanation": [
        "전송 순서는 보장되지 않으므로 도착 순서로 상태를 정하면 완료된 실행이 다시 시작된 것처럼 보인다. 이벤트에 담긴 runId·eventType·eventTime이 기준이다.",
        "Delivery order is not guaranteed, so arrival order could make a finished run look restarted. Use the runId, eventType and eventTime carried in the events."
      ],
      "concept": "out-of-order-events",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "소비자가 들어온 이벤트의 명세 호환성을 판단하려 한다. 이벤트의 schemaURL이 알려 주는 것은?",
        "A consumer checks whether an incoming event is compatible. What does the event's schemaURL tell it?"
      ],
      "choices": [
        [
          "이벤트가 따르는 OpenLineage 명세 스키마 버전",
          "Which OpenLineage spec schema version the event conforms to"
        ],
        [
          "이벤트를 업로드할 주소",
          "Where to upload the event"
        ],
        [
          "출력 테이블의 열 스키마",
          "The output table's column schema"
        ],
        [
          "생산자 소스 코드 저장소",
          "The producer's source repository"
        ]
      ],
      "explanation": [
        "schemaURL은 이벤트 형식 버전을 가리킨다. 테이블 열 구조는 schema 데이터셋 facet, 생산자 정보는 producer 필드의 몫이다.",
        "schemaURL points to the event format version. Table columns belong to the schema dataset facet, and producer identity to the producer field."
      ],
      "concept": "schema-url",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "한 작업은 테이블 이름 warehouse.orders로, 다른 작업은 물리 경로 s3://lake/warehouse/orders로 같은 데이터를 가리킨다. 두 식별자를 이어 주는 것은?",
        "One job refers to table warehouse.orders, another to physical path s3://lake/warehouse/orders, for the same data. What relates the two identifiers?"
      ],
      "choices": [
        [
          "symlinks 데이터셋 facet",
          "The symlinks dataset facet"
        ],
        [
          "columnLineage facet",
          "The columnLineage facet"
        ],
        [
          "parent run facet",
          "The parent run facet"
        ],
        [
          "두 작업의 job.name 통일",
          "Making both jobs use one job.name"
        ]
      ],
      "explanation": [
        "symlinks는 한 데이터셋의 다른 식별자를 기록한다. 열 계보는 열 사이 관계이고 parent는 실행 계층이므로 데이터셋 동일성을 표현하지 못한다.",
        "symlinks records alternate identifiers of one dataset. Column lineage links columns and parent links runs; neither expresses dataset identity."
      ],
      "concept": "symlinks",
      "reference": "https://openlineage.io/docs/spec/facets/dataset-facets/symlinks"
    },
    {
      "prompt": [
        "START에 출력 schema facet을 보냈고 COMPLETE에는 outputStatistics만 보냈다. 같은 runId다. 소비자가 schema를 잃는가?",
        "START carried the output's schema facet; COMPLETE carried only outputStatistics, same runId. Does the consumer lose the schema?"
      ],
      "choices": [
        [
          "아니다. 한 실행의 이벤트 메타데이터는 누적되도록 설계됐다",
          "No; metadata across one run's events is designed to accumulate"
        ],
        [
          "그렇다. 마지막 이벤트가 전체를 대체한다",
          "Yes; the last event replaces everything"
        ],
        [
          "그렇다. schema는 COMPLETE에만 유효하다",
          "Yes; schema is only valid on COMPLETE"
        ],
        [
          "아니다. 단 START를 다시 보내야 한다",
          "No, but START must be re-sent"
        ]
      ],
      "explanation": [
        "실행 수명주기 이벤트는 정보를 단계별로 덧붙이는 방식이라 매번 모든 facet을 반복할 필요가 없다. 마지막 이벤트가 전체를 대체한다고 가정하면 생산자가 과도하게 중복 전송하게 된다.",
        "Lifecycle events add information incrementally, so every facet need not be repeated. Assuming the last event replaces everything would push producers into heavy duplication."
      ],
      "concept": "cumulative-events",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "두 팀이 각자 ingest라는 이름의 작업을 운영한다. 그래프에서 섞이지 않게 하려면?",
        "Two teams each run a job named ingest. How do you keep them from merging in the graph?"
      ],
      "choices": [
        [
          "팀별로 다른 job namespace를 쓴다",
          "Use a different job namespace per team"
        ],
        [
          "실행마다 다른 runId를 쓴다",
          "Use different runIds per run"
        ],
        [
          "producer URI만 다르게 한다",
          "Only make the producer URIs differ"
        ],
        [
          "두 팀의 데이터셋 namespace만 다르게 한다",
          "Only make the teams' dataset namespaces differ"
        ]
      ],
      "explanation": [
        "작업 식별자는 namespace+name이므로 이름이 같다면 namespace가 달라야 한다. runId는 실행을, producer는 생성 코드를 구분할 뿐 작업 식별자가 아니다.",
        "Job identity is namespace + name, so same-named jobs need different namespaces. runId distinguishes runs and producer distinguishes emitting code; neither is job identity."
      ],
      "concept": "job-namespace",
      "reference": "https://openlineage.io/docs/spec/naming"
    }
  ]
} satisfies AuthoredLesson;
