import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "중복 전송, 상태 경계, 이름 변경, 동시 실행, 연결이 없는 영역 같은 경계 조건을 가정 아래 검증한다.",
    "Verify edge cases under stated assumptions: duplicate delivery, state boundaries, renames, concurrent runs and uninstrumented gaps."
  ],
  "example": "| runId | eventType | eventTime            |\n| 7c..  | START     | 2026-12-17T01:00:00Z |\n| 7c..  | COMPLETE  | 2026-12-17T01:10:00Z |\n| 7c..  | COMPLETE  | 2026-12-17T01:10:00Z |  <- retried delivery",
  "questions": [
    {
      "prompt": [
        "전송 재시도 때문에 같은 runId, 같은 eventTime의 COMPLETE 이벤트가 두 번 도착했다. 실행 기록에서 확인되는 결과는?",
        "A transport retry delivers the same COMPLETE event twice (same runId, same eventTime). What should the run history show?"
      ],
      "choices": [
        [
          "그 runId의 실행은 여전히 하나다",
          "Still a single run for that runId"
        ],
        [
          "COMPLETED 실행이 두 개 생긴다",
          "Two COMPLETED runs appear"
        ],
        [
          "두 번째 이벤트 때문에 작업이 하나 더 생긴다",
          "The second event creates another job"
        ],
        [
          "중복 때문에 실행이 FAILED가 된다",
          "The duplicate turns the run FAILED"
        ]
      ],
      "explanation": [
        "실행은 runId로 식별되므로 같은 runId의 이벤트는 같은 실행에 붙는다. 중복 이벤트가 새 실행이나 작업을 만들지는 않는다.",
        "Runs are identified by runId, so a repeated event attaches to the same run. It does not create a new run or job."
      ],
      "concept": "duplicate-delivery",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "알림이 Marquez에서 FAILED 상태의 실행만 센다. 운영자가 취소한 실행은 ABORT 이벤트를 보낸다. 취소된 실행도 알림에 잡힐까?",
        "An alert counts only runs whose Marquez state is FAILED. An operator-cancelled run sends an ABORT event. Will the alert count it?"
      ],
      "choices": [
        [
          "아니다 — ABORTED 상태가 되어 FAILED 기준에서 빠진다",
          "No — it becomes ABORTED and falls outside a FAILED filter"
        ],
        [
          "그렇다 — ABORT는 FAILED로 저장된다",
          "Yes — ABORT is stored as FAILED"
        ],
        [
          "그렇다 — 취소는 COMPLETED로 바뀐 뒤 실패로 센다",
          "Yes — cancellation becomes COMPLETED and is counted as failure"
        ],
        [
          "알 수 없다 — ABORT 이벤트는 저장되지 않는다",
          "Unknown — ABORT events are not stored"
        ]
      ],
      "explanation": [
        "ABORT와 FAIL은 서로 다른 종료 상태다. 취소도 알림 대상이라면 ABORTED를 따로 포함해야 한다.",
        "ABORT and FAIL are distinct terminal states. If cancellations matter, the alert must include ABORTED explicitly."
      ],
      "concept": "aborted-vs-failed",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "postgres://prod:5432와 postgres://staging:5432에 모두 shop.public.orders가 있다. prod orders의 하류 영향을 조회할 때 staging 소비자도 포함될까?",
        "shop.public.orders exists under postgres://prod:5432 and postgres://staging:5432. Does downstream impact for the prod orders include staging consumers?"
      ],
      "choices": [
        [
          "아니다 — 네임스페이스가 달라 별도 데이터셋이다",
          "No — different namespaces make them separate datasets"
        ],
        [
          "그렇다 — 이름이 같으면 하나로 합쳐진다",
          "Yes — the same name merges them"
        ],
        [
          "그렇다 — 하류 조회는 네임스페이스를 무시한다",
          "Yes — downstream queries ignore namespaces"
        ],
        [
          "staging 이벤트가 prod를 덮어써서 prod가 사라진다",
          "Staging events overwrite prod, so prod disappears"
        ]
      ],
      "explanation": [
        "데이터셋 식별자에는 네임스페이스가 포함된다. 그래서 환경별 소비자가 서로 섞이지 않는다.",
        "Dataset identity includes the namespace, which keeps each environment's consumers separate."
      ],
      "concept": "environment-isolation",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "Marquez API로 데이터셋 tmp.scratch를 DELETE했다. 데이터 웨어하우스의 실제 tmp.scratch 테이블은 어떻게 될까?",
        "You DELETE dataset tmp.scratch through the Marquez API. What happens to the real tmp.scratch table in the warehouse?"
      ],
      "choices": [
        [
          "그대로 남는다 — Marquez의 메타데이터만 숨겨진다(soft delete)",
          "Nothing — only Marquez's metadata is soft-deleted (hidden)"
        ],
        [
          "Marquez가 실제 테이블도 삭제한다",
          "Marquez drops the real table too"
        ],
        [
          "실제 테이블이 비워지고 구조만 남는다",
          "The real table is truncated but kept"
        ],
        [
          "생산자 작업이 다음 실행부터 중지된다",
          "The producing job stops running from then on"
        ]
      ],
      "explanation": [
        "Marquez는 메타데이터 저장소라 실제 데이터에 접근하지 않는다. 삭제는 Marquez 안의 기록을 숨길 뿐이다.",
        "Marquez is a metadata store with no access to your data. A delete only hides its own record."
      ],
      "concept": "soft-delete-scope",
      "reference": "https://marquezproject.github.io/marquez/openapi.html"
    },
    {
      "prompt": [
        "작업 이름이 daily_orders에서 orders_daily로 바뀐 뒤 실행 시간 추세를 보려 한다. 이름 변경 전 실행들은 어디에 있을까?",
        "A job was renamed from daily_orders to orders_daily, and you want its duration trend. Where are the runs from before the rename?"
      ],
      "choices": [
        [
          "이전 이름 daily_orders 작업 아래에 따로 남아 있다",
          "Still under the old job daily_orders, separately"
        ],
        [
          "새 작업 orders_daily로 자동으로 옮겨졌다",
          "Automatically moved to the new orders_daily job"
        ],
        [
          "이름 변경 시 삭제되었다",
          "Deleted when the name changed"
        ],
        [
          "두 작업이 하나로 합쳐져 함께 보인다",
          "The two jobs merged into one view"
        ]
      ],
      "explanation": [
        "이름이 바뀌면 다른 식별자, 곧 새 작업이 된다. 추세를 보려면 두 작업의 실행을 함께 비교해야 한다.",
        "A new name is a different identity, so it is a new job. A trend must combine the runs of both jobs."
      ],
      "concept": "job-rename",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "계보 사슬이 12단계이고 원천은 12단계 위에 있다. depth=5로 조회했더니 원천이 보이지 않는다. 이 결과로 판단할 수 있는 것은?",
        "A lineage chain is 12 hops long, with the origin 12 hops up. A query with depth=5 does not show the origin. What can you conclude?"
      ],
      "choices": [
        [
          "조회 범위가 짧은 것이니 depth를 늘려 다시 확인해야 한다",
          "The query range was too short; increase depth and check again"
        ],
        [
          "원천과의 연결이 존재하지 않는다",
          "No connection to the origin exists"
        ],
        [
          "원천 데이터셋이 삭제되었다",
          "The origin dataset was deleted"
        ],
        [
          "사슬 중간의 작업이 실패했다",
          "A job in the middle of the chain failed"
        ]
      ],
      "explanation": [
        "depth는 응답에 포함할 그래프 범위를 제한한다. 범위 밖 노드가 안 보이는 것은 연결이 없다는 증거가 아니다.",
        "depth limits how much of the graph is returned. A node beyond that range being absent is not evidence that the link is missing."
      ],
      "concept": "lineage-depth-bound",
      "reference": "https://marquezproject.github.io/marquez/openapi.html"
    },
    {
      "prompt": [
        "백필 때문에 같은 작업의 두 실행이 겹쳐 돌았고 둘 다 같은 출력 데이터셋을 썼다. 지금 보이는 데이터셋 버전을 어느 실행이 만들었는지 어떻게 확인할까?",
        "Two backfill runs of one job overlapped and both wrote the same output dataset. How do you verify which run produced the dataset version you see?"
      ],
      "choices": [
        [
          "그 데이터셋 버전이 가리키는 생성 실행(createdByRun)을 확인한다",
          "Check the run that created that dataset version (createdByRun)"
        ],
        [
          "늦게 시작한 실행이 항상 만든 것으로 본다",
          "Assume the later-starting run always produced it"
        ],
        [
          "작업 이름을 보고 판단한다",
          "Infer it from the job name"
        ],
        [
          "네임스페이스의 최근 이벤트 하나만 본다",
          "Look only at the namespace's latest event"
        ]
      ],
      "explanation": [
        "실행이 겹치면 시작 순서로 결과를 추정할 수 없다. 버전에 기록된 생성 실행이 직접적인 증거다.",
        "With overlapping runs, start order does not prove which wrote last. The creating run recorded on the version is the direct evidence."
      ],
      "concept": "concurrent-run-version",
      "reference": "https://marquezproject.github.io/marquez/openapi.html"
    },
    {
      "prompt": [
        "그래프에서 raw.events에는 상류가 없다. 이 사실만으로 가장 정확하게 말할 수 있는 것은?",
        "In the graph, raw.events has no upstream. What is the most accurate thing you can say from this alone?"
      ],
      "choices": [
        [
          "raw.events를 썼다고 Marquez에 보고한 작업이 없다",
          "No job has reported writing raw.events to Marquez"
        ],
        [
          "raw.events는 사람이 직접 만든 것이 확실하다",
          "raw.events was certainly created by hand"
        ],
        [
          "raw.events는 아무도 사용하지 않는다",
          "Nobody uses raw.events"
        ],
        [
          "Marquez가 raw.events의 이벤트를 잃어버렸다",
          "Marquez lost raw.events' events"
        ]
      ],
      "explanation": [
        "그래프는 보고된 것만 보여 준다. 상류가 없다는 것은 연동되지 않은 외부 생산자일 수도 있다는 뜻이지, 원천이 확정되었다는 뜻이 아니다.",
        "The graph shows only what was reported. No upstream may mean an uninstrumented external producer; it does not prove a true origin."
      ],
      "concept": "uninstrumented-gap",
      "reference": "https://marquezproject.ai/"
    },
    {
      "prompt": [
        "새 Marquez 배포가 이벤트를 받는지 검증하려 한다. 어느 검사가 수집부터 조회까지 전 과정을 증명할까?",
        "You need to verify that a new Marquez deployment really ingests events. Which check proves the path from ingestion to query?"
      ],
      "choices": [
        [
          "테스트 이벤트를 POST한 뒤 그 작업과 실행을 API로 다시 조회한다",
          "POST a test event, then read that job and run back through the API"
        ],
        [
          "관리 포트의 /healthcheck만 확인한다",
          "Check only /healthcheck on the admin port"
        ],
        [
          "웹 UI 첫 화면이 열리는지만 확인한다",
          "Check only that the web UI home page opens"
        ],
        [
          "PostgreSQL 컨테이너가 실행 중인지만 확인한다",
          "Check only that the PostgreSQL container is running"
        ]
      ],
      "explanation": [
        "헬스체크, UI, DB 상태는 각각 일부만 보여 준다. 쓴 것을 다시 읽어야 수집·저장·조회가 모두 확인된다.",
        "The health check, UI and database status each cover only one part. Reading back what you wrote confirms ingestion, storage and query together."
      ],
      "concept": "end-to-end-verification",
      "reference": "https://marquezproject.github.io/marquez/openapi.html"
    },
    {
      "prompt": [
        "서로 다른 두 파이프라인이 모두 네임스페이스 etl, 작업 이름 load로 이벤트를 보낸다. 실행 기록에 어떤 문제가 생기고 무엇을 고쳐야 할까?",
        "Two unrelated pipelines both emit namespace etl and job name load. What goes wrong in run history, and what must change?"
      ],
      "choices": [
        [
          "두 파이프라인의 실행이 한 작업에 섞이므로 네임스페이스나 이름을 구분해야 한다",
          "Their runs mix under one job, so the namespace or name must differ"
        ],
        [
          "두 번째 파이프라인의 이벤트가 거부된다",
          "The second pipeline's events are rejected"
        ],
        [
          "Marquez가 자동으로 load_1, load_2로 이름을 바꾼다",
          "Marquez renames them load_1 and load_2 automatically"
        ],
        [
          "runId가 다르므로 아무 문제도 없다",
          "Nothing, because their runIds differ"
        ]
      ],
      "explanation": [
        "작업은 네임스페이스+이름으로 식별된다. runId가 달라도 같은 작업의 실행으로 쌓여 기록과 입출력이 섞인다.",
        "A job is identified by namespace plus name. Different runIds still pile up as runs of the same job, mixing history and inputs/outputs."
      ],
      "concept": "job-name-collision",
      "reference": "https://openlineage.io/docs/spec/naming"
    }
  ]
} satisfies AuthoredLesson;
