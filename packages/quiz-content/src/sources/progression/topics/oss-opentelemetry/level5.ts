import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "OpenTelemetry 제약을 통합해 계획하고 검증한다.",
    "Plan and verify OpenTelemetry under combined constraints."
  ],
  "example": "verify propagation, loss and overhead under load",
  "questions": [
    {
      "prompt": [
        "SLO는 전체 요청 비율이 필요하고 저장 비용 때문에 trace는 5%만 보존한다. 올바른 신호 조합은?\n\nError traces may be preferentially retained; transaction details have a separate authorized store.",
        "SLOs need population request ratios while storage permits retaining only 5% of traces. Which signal design fits?\n\nError traces may be preferentially retained; transaction details have a separate authorized store."
      ],
      "choices": [
        [
          "전체 저카디널리티 metric과 진단용 trace를 분리하고 누락·비용을 함께 검증",
          "Separate full bounded-cardinality metrics from diagnostic traces and verify loss/cost together"
        ],
        [
          "표본 trace 비율을 전체 SLO로 사용",
          "Use sampled trace ratios as the population SLO"
        ],
        [
          "모든 사용자 ID를 metric label로 추가",
          "Put every user ID in metric labels"
        ],
        [
          "성공 trace를 삭제하면 오류율도 0으로 표기",
          "Report zero error rate after deleting success traces"
        ]
      ],
      "explanation": [
        "집계의 모집단과 진단 표본을 구분해야 비용 절약이 잘못된 SLO로 이어지지 않습니다.",
        "Separate the aggregation population from diagnostic samples so cost reduction cannot distort SLOs."
      ],
      "concept": "opentelemetry-l5-q1",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "상관 추적은 유지하되 외부 호출에 개인정보를 보내면 안 된다. 설계·검증 조합은?\n\nInternal context includes request correlation and a raw email baggage field.",
        "Correlation must remain while personal data must not propagate to external calls. Which design/test combination fits?\n\nInternal context includes request correlation and a raw email baggage field."
      ],
      "choices": [
        [
          "허용된 상관 식별자만 전파하고 baggage 필터·비밀 주입 fixture로 외부 누출을 시험",
          "Propagate only allowed correlation identifiers and test baggage filtering/external leakage with synthetic secret fixtures"
        ],
        [
          "email을 base64로 전파",
          "Propagate base64-encoded email"
        ],
        [
          "컨텍스트를 모든 외부 로그에 복사",
          "Copy context into every external log"
        ],
        [
          "전파를 끄고 전체 요청 본문을 전송",
          "Disable context and send full request bodies"
        ]
      ],
      "explanation": [
        "상관 관계와 민감한 내용은 분리할 수 있습니다. 실제 외부 경로의 허용 목록을 검증해야 합니다.",
        "Correlation can be separated from sensitive contents. Verify allowlisting on actual external paths."
      ],
      "concept": "opentelemetry-l5-q2",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "1000개 용량의 빈 큐에 초당 200개 유입, 100개 전송이다. 15초 장애를 버티려면 무엇을 바꿔야 하는가?\n\nAssume constant rates; no other storage; drops begin when capacity is reached.",
        "An empty queue holds 1,000 items, receives 200/s, and sends 100/s. What must change to sustain fifteen seconds?\n\nAssume constant rates; no other storage; drops begin when capacity is reached."
      ],
      "choices": [
        [
          "10초에 차므로 용량·전송·유입을 조정하고 초과 부하를 시험",
          "It fills in ten seconds; adjust capacity/export/ingress and test overload"
        ],
        [
          "15초 동안 항상 충분",
          "It is always sufficient for fifteen seconds"
        ],
        [
          "전송률만 0으로 낮춤",
          "Only lower export rate to zero"
        ],
        [
          "큐 이름만 변경",
          "Only rename the queue"
        ]
      ],
      "explanation": [
        "순증가 100개/초이므로 10초에 가득 찹니다. 큐 존재만으로 장애 목표를 만족하지 않습니다.",
        "Net growth is 100/s, filling capacity in ten seconds. Having a queue does not establish the outage target."
      ],
      "concept": "opentelemetry-l5-q3",
      "reference": "https://opentelemetry.io/docs/concepts/context-propagation/"
    },
    {
      "prompt": [
        "분당 6만 요청 중 드문 오류 원인을 조사하려 한다. head 단계에서 대부분 버리면 tail의 오류 보존도 제한된다. 계획은?\n\nTrace cost and Collector memory are bounded; error sampling policy must be measurable.",
        "Rare error diagnosis is needed among 60,000 requests/minute. Aggressive head dropping also limits tail retention. Which plan fits?\n\nTrace cost and Collector memory are bounded; error sampling policy must be measurable."
      ],
      "choices": [
        [
          "head·tail 순서와 유입량·메모리·오류 보존율을 고정 부하로 비교",
          "Compare head/tail ordering, ingress, memory, and retained error coverage under fixed load"
        ],
        [
          "head에서 버린 trace도 tail이 복구한다고 가정",
          "Assume tail restores head-dropped traces"
        ],
        [
          "오류 표본 수만 높으면 전체 비용 무시",
          "Ignore total cost when error sample count rises"
        ],
        [
          "성공 metric까지 제거",
          "Remove success metrics too"
        ]
      ],
      "explanation": [
        "샘플링 위치는 비용과 진단 범위를 함께 바꿉니다. 실제 유입과 보존율을 같이 측정합니다.",
        "Sampling placement changes both cost and diagnostic coverage; measure actual ingress and retention together."
      ],
      "concept": "opentelemetry-l5-q4",
      "reference": "https://opentelemetry.io/docs/collector/configuration/"
    },
    {
      "prompt": [
        "SDK 업그레이드로 span 구조가 달라질 수 있다. 연결성과 CPU 예산을 함께 인수할 시험은?\n\nCritical path: HTTP→queue→worker; instrumentation overhead must remain <=3% CPU.",
        "An SDK upgrade may change span structure. Which acceptance test covers continuity and CPU budget together?\n\nCritical path: HTTP→queue→worker; instrumentation overhead must remain <=3% CPU."
      ],
      "choices": [
        [
          "대표 경로·오류·비동기 전파와 고정 부하의 CPU·지연·드롭을 버전별 비교",
          "Compare representative paths/errors/async propagation and CPU/latency/drops under fixed load across versions"
        ],
        [
          "span 개수만 비교",
          "Compare only span counts"
        ],
        [
          "새 버전 번호만 확인",
          "Only check the new version number"
        ],
        [
          "관측 비용을 업무 비용에서 제외",
          "Exclude telemetry overhead from service cost"
        ]
      ],
      "explanation": [
        "구조 연결과 계측 부하는 독립된 요구이므로 둘 다 같은 조건으로 검증해야 합니다.",
        "Structural continuity and instrumentation overhead are separate requirements; verify both under matched conditions."
      ],
      "concept": "opentelemetry-l5-q5",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "두 exporter로 복제 전송하는 경로에서 한 backend가 느려졌다. 전체 수신을 막지 않고 손실 범위를 알기 위한 확인은?\n\nEach exporter has configurable queue/retry limits; the other backend remains healthy.",
        "One backend slows in a two-exporter path. What verification supports continued reception and known loss scope?\n\nEach exporter has configurable queue/retry limits; the other backend remains healthy."
      ],
      "choices": [
        [
          "분기별 큐·역압·재시도·드롭과 정상 분기의 지속 여부를 장애 주입으로 확인",
          "Fault-test per-branch queues/backpressure/retries/drops and continuity of the healthy branch"
        ],
        [
          "느린 backend 성공으로만 전체 판단",
          "Judge the whole path only from the slow backend"
        ],
        [
          "수신 ACK만으로 양쪽 저장 완료 선언",
          "Declare both stored from receiver ACK alone"
        ],
        [
          "모든 backend 오류를 숨김",
          "Hide all backend errors"
        ]
      ],
      "explanation": [
        "분기 하나의 장애가 다른 경로에 주는 영향과 끝까지의 전달 범위를 실제로 검증해야 합니다.",
        "Verify cross-branch effects and actual end-to-end delivery scope under failure."
      ],
      "concept": "opentelemetry-l5-q6",
      "reference": "https://opentelemetry.io/docs/concepts/context-propagation/"
    },
    {
      "prompt": [
        "민감값 제거 processor와 exporter를 새로 구성했다. 유출 방지와 추적 진단을 모두 확인하는 시험은?\n\nSynthetic tokens are inserted into attributes, events, and baggage; correlation must survive.",
        "A sensitive-data processor and exporter are reconfigured. Which test checks leakage prevention and useful diagnostics together?\n\nSynthetic tokens are inserted into attributes, events, and baggage; correlation must survive."
      ],
      "choices": [
        [
          "모든 입력 위치에 비밀 fixture를 주입해 최종 backend의 누락과 허용 상관 필드 보존을 확인",
          "Inject secret fixtures at each input location and inspect final backend redaction plus allowed correlation fields"
        ],
        [
          "설정 파일에 processor 이름 존재만 확인",
          "Only check that the processor name exists"
        ],
        [
          "수신 로그의 비밀만 삭제",
          "Delete secrets only from receiver logs"
        ],
        [
          "최종 저장은 생략하고 화면만 확인",
          "Skip final storage and inspect only the screen"
        ]
      ],
      "explanation": [
        "설정의 존재가 실제 순서와 적용 범위를 입증하지 않습니다. 최종 저장을 기준으로 확인합니다.",
        "Configuration presence does not prove ordering or scope; verify final stored output."
      ],
      "concept": "opentelemetry-l5-q7",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "Collector ACK 후 즉시 장애가 나도 관측 손실 목표를 검증해야 한다. 어떤 비교가 필요한가?\n\nThe design can use persistent storage; ACK alone is not defined as final backend commit.",
        "Observation-loss targets must hold through a crash immediately after Collector ACK. What comparison is required?\n\nThe design can use persistent storage; ACK alone is not defined as final backend commit."
      ],
      "choices": [
        [
          "고정 식별 자료의 송신·수신·재시작·최종 저장을 대사하고 중복·유실을 분리",
          "Reconcile identified fixtures across send/receive/restart/final storage and distinguish duplicates from loss"
        ],
        [
          "ACK 개수만 서비스 성공으로 집계",
          "Count ACKs alone as end-to-end success"
        ],
        [
          "재시작 후 수신기 포트만 확인",
          "Check only the receiver port after restart"
        ],
        [
          "최종 저장이 늦으면 모든 ACK 삭제",
          "Delete all ACK records if storage is delayed"
        ]
      ],
      "explanation": [
        "복구 후 살아 있는 프로세스와 내구성은 다릅니다. 자료 단위로 끝까지 대사해야 합니다.",
        "A live process after recovery is not durability. Reconcile identified observations end to end."
      ],
      "concept": "opentelemetry-l5-q8",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "파이프라인 변경 후 요청 trace는 있으나 로그와 연결되지 않는다. 같은 trace ID를 전역 상수로 넣자는 제안의 대안은?\n\nConcurrent requests must remain distinct; async work must retain the right context.",
        "After a pipeline change, request traces no longer correlate with logs. What replaces the proposal to use one global constant trace ID?\n\nConcurrent requests must remain distinct; async work must retain the right context."
      ],
      "choices": [
        [
          "요청별 컨텍스트의 생성·비동기 전달·로그 주입을 고정 동시 요청으로 검증",
          "Verify per-request context creation, async propagation, and log injection with fixed concurrent requests"
        ],
        [
          "전역 ID로 모두 합치기",
          "Merge everything under a global ID"
        ],
        [
          "각 로그마다 무관한 새 ID 생성",
          "Generate an unrelated new ID for every log"
        ],
        [
          "로그 시각이 같으면 같은 요청으로 간주",
          "Treat identical timestamps as one request"
        ]
      ],
      "explanation": [
        "연결성 회복이 요청 격리를 깨뜨려서는 안 됩니다.",
        "Restoring correlation must not break isolation between requests."
      ],
      "concept": "opentelemetry-l5-q9",
      "reference": "https://opentelemetry.io/docs/concepts/signals/"
    },
    {
      "prompt": [
        "backend 이관에서 화면상 trace 수는 같지만 일부 service 관계가 달라졌다. 완료 기준은?\n\nSampling and retention policies may differ between backends.",
        "Trace counts match after backend migration, but some service relationships differ. What completion criterion is appropriate?\n\nSampling and retention policies may differ between backends."
      ],
      "choices": [
        [
          "같은 식별 fixture·정책·기간에서 span 관계·리소스·오류·손실·권한을 대조",
          "Reconcile span relationships/resources/errors/loss/permissions using identified fixtures and matched policies/windows"
        ],
        [
          "개수만 같으면 완료",
          "Complete when counts match"
        ],
        [
          "더 예쁜 화면을 정답으로 선택",
          "Choose the prettier display"
        ],
        [
          "기존 backend를 먼저 삭제",
          "Delete the old backend first"
        ]
      ],
      "explanation": [
        "개수 일치는 의미·연결·보존의 동등성을 보장하지 않습니다.",
        "Equal counts do not establish equivalent meaning, topology, or retention."
      ],
      "concept": "opentelemetry-l5-q10",
      "reference": "https://opentelemetry.io/docs/collector/configuration/"
    }
  ]
} satisfies AuthoredLesson;
