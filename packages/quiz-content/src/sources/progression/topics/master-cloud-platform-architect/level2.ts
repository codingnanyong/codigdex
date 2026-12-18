import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "실패 영역·트래픽 전환·과부하 제어가 실제로 장애를 가두는지 수치와 로그로 진단한다",
    "Diagnose from metrics and logs whether failure domains, failover and overload controls actually contain a failure"
  ],
  "example": "zone  ready  p99     5xx\na     0/6    -       -\nb     6/6    950ms   7%\nc     6/6    210ms   0.2%\nretry: 1 try + 3 retries at each of 3 layers",
  "questions": [
    {
      "prompt": [
        "세 계층이 각각 요청을 최대 4번(1회 + 재시도 3회) 시도한다. 하위 서비스가 모두 실패할 때 사용자 요청 하나가 만드는 최악의 백엔드 호출 수와 대책은?",
        "Three layers each make up to 4 attempts (1 try + 3 retries). If the bottom service always fails, what is the worst-case backend call count per user request, and the fix?"
      ],
      "choices": [
        [
          "64회. 한 계층에서만 재시도하고 재시도 예산을 둔다",
          "64; retry at a single layer with a retry budget"
        ],
        [
          "12회. 재시도에 지터만 추가한다",
          "12; just add jitter to retries"
        ],
        [
          "64회. 모든 계층의 타임아웃을 늘린다",
          "64; raise timeouts at every layer"
        ],
        [
          "4회. 바꿀 필요가 없다",
          "4; nothing needs to change"
        ]
      ],
      "explanation": [
        "시도 횟수는 계층마다 곱해져 4×4×4=64가 됩니다. 지터는 시점을 흩을 뿐 횟수를 줄이지 않고, 타임아웃 증가는 자원 점유를 늘립니다.",
        "Attempts multiply across layers: 4×4×4=64. Jitter spreads timing but doesn't reduce the count, and longer timeouts hold resources longer."
      ],
      "concept": "retry-amplification",
      "reference": "https://sre.google/sre-book/addressing-cascading-failures/"
    },
    {
      "prompt": [
        "DB가 2분간 멈춘 뒤 복구되자 모든 클라이언트가 정확히 1초 간격으로 동시에 재시도해 DB가 다시 넘어졌다. 바꿀 재시도 정책은?",
        "After a 2-minute DB outage, every client retried at exactly 1-second intervals in sync and knocked the DB over again. Which retry policy should change?"
      ],
      "choices": [
        [
          "지수 백오프에 지터를 더해 재시도 시점을 분산한다",
          "Use exponential backoff with jitter to spread retry timing"
        ],
        [
          "고정 지연을 1초에서 500ms로 줄인다",
          "Shorten the fixed delay from 1s to 500ms"
        ],
        [
          "회복을 빨리 감지하도록 재시도 횟수를 늘린다",
          "Increase retry count to detect recovery sooner"
        ],
        [
          "503을 받으면 지연 없이 즉시 재시도한다",
          "Retry immediately without delay on 503"
        ]
      ],
      "explanation": [
        "고정 간격은 클라이언트를 같은 순간에 모아 부하 급증을 만듭니다. 지터는 시점을 흩고 백오프는 총 압력을 낮춥니다. 간격 단축이나 횟수 증가는 부하를 키웁니다.",
        "Fixed intervals synchronize clients into load spikes. Jitter spreads timing and backoff lowers total pressure; shorter delays or more retries add load."
      ],
      "concept": "backoff-with-jitter",
      "reference": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
    },
    {
      "prompt": [
        "모든 파드의 liveness probe가 공유 DB를 조회한다. DB가 40초 느려지자 모든 파드가 동시에 재시작되어 장애가 길어졌다. 더 나은 probe 설계는?",
        "Every pod's liveness probe queries the shared database. The DB slowed for 40s and all pods restarted at once, extending the outage. Better probe design?"
      ],
      "choices": [
        [
          "liveness 검사는 프로세스 자체 상태만 보게 해 의존성 지연이 전체 재시작을 일으키지 않게 한다",
          "Keep liveness checks local to the process so a dependency slowdown can't restart every pod"
        ],
        [
          "liveness 타임아웃을 줄여 재시작을 더 빨리 일으킨다",
          "Shorten the liveness timeout so restarts happen sooner"
        ],
        [
          "캐시와 큐도 liveness 검사에 추가한다",
          "Add the cache and queue to the liveness check too"
        ],
        [
          "readiness probe를 없애고 liveness만 쓴다",
          "Remove readiness probes and rely only on liveness"
        ]
      ],
      "explanation": [
        "공유 의존성을 liveness에 넣으면 그 의존성의 지연이 모든 인스턴스의 동시 재시작으로 번집니다. 재시작은 DB를 고치지 못하고 수용 능력만 줄입니다.",
        "Putting a shared dependency in liveness turns its slowdown into simultaneous restarts everywhere. Restarts don't fix the DB; they only remove capacity."
      ],
      "concept": "probe-dependency-isolation",
      "reference": "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/"
    },
    {
      "prompt": [
        "노드 풀 업그레이드 중 drain이 checkout 복제본 3개를 영역이 달랐는데도 1분 안에 모두 축출했다. 자발적 중단을 제한하는 제어는?",
        "During a node pool upgrade, drains evicted all 3 checkout replicas within a minute even though they spanned zones. Which control limits voluntary disruption?"
      ],
      "choices": [
        [
          "축출 시 존중되는 PodDisruptionBudget, 예: minAvailable: 2",
          "A PodDisruptionBudget honored by eviction, e.g. minAvailable: 2"
        ],
        [
          "terminationGracePeriodSeconds를 늘린다",
          "Increase terminationGracePeriodSeconds"
        ],
        [
          "liveness probe의 초기 지연을 늘린다",
          "Lengthen the liveness probe's initial delay"
        ],
        [
          "배포 전략을 Recreate로 바꾼다",
          "Switch the deployment strategy to Recreate"
        ]
      ],
      "explanation": [
        "영역 분산은 비자발적 장애를 다루지만 운영자가 일으키는 축출은 막지 못합니다. PDB는 eviction API가 동시 중단 수를 제한하게 합니다. 종료 유예는 각 파드의 종료 시간만 늘립니다.",
        "Zone spread handles involuntary failures but not operator-driven evictions. A PDB makes the eviction API limit concurrent disruptions; a grace period only lengthens each shutdown."
      ],
      "concept": "pod-disruption-budget",
      "reference": "https://kubernetes.io/docs/concepts/workloads/pods/disruptions/"
    },
    {
      "prompt": [
        "트래픽이 세 영역에 고르게 분산되고 각 영역 CPU가 75%다. 한 영역이 실패해 남은 두 영역으로 고르게 옮겨지면? 자동 확장은 몇 분 걸린다고 가정한다.",
        "Traffic is spread evenly over 3 zones, each at 75% CPU. If one zone fails and its traffic shifts evenly to the other two, what happens? Assume autoscaling takes minutes."
      ],
      "choices": [
        [
          "남은 영역에 약 112.5% 부하가 걸려 과부하된다. 영역당 약 66% 이하로 여유를 둬야 한다",
          "Survivors need ~112.5% capacity and overload; keep each zone at or below ~66%"
        ],
        [
          "남은 영역도 75%로 유지된다",
          "Survivors stay at 75%"
        ],
        [
          "정확히 100%가 되어 문제없다",
          "They reach exactly 100%, which is fine"
        ],
        [
          "자동 확장이 즉시 부족분을 채운다",
          "Autoscaling instantly covers the gap"
        ]
      ],
      "explanation": [
        "75%×3÷2=112.5%입니다. 확장 없이 한 영역 손실을 견디려면 미리 N+1 여유를 둬야 하며, 장애 순간에 새 용량 확보에 의존하면 안 됩니다.",
        "75%×3÷2 = 112.5%. Surviving a zone loss without scaling needs N+1 headroom provisioned in advance, not reliance on new capacity during the failure."
      ],
      "concept": "static-stability-headroom",
      "reference": "https://aws.amazon.com/builders-library/static-stability-using-availability-zones/"
    },
    {
      "prompt": [
        "과부하 중 checkout과 추천 위젯이 같은 서버를 쓴다. 수용 능력은 정상의 60%다. 어떤 부하 차단 정책이 사용자 피해를 가장 줄이나?",
        "During overload, checkout and a recommendation widget share servers, and capacity is 60% of normal. Which shedding policy minimizes user harm?"
      ],
      "choices": [
        [
          "요청 중요도를 표시하고 추천 같은 낮은 우선순위 요청부터 거절한다",
          "Tag request criticality and reject low-priority requests such as recommendations first"
        ],
        [
          "모든 요청을 무제한 큐에 넣어 결국 처리한다",
          "Put every request into an unbounded queue and process it eventually"
        ],
        [
          "유형과 무관하게 40%를 무작위로 거절한다",
          "Reject 40% at random regardless of type"
        ],
        [
          "모든 요청의 타임아웃을 두 배로 늘린다",
          "Double the timeout for every request"
        ]
      ],
      "explanation": [
        "무작위 거절은 checkout도 잃고, 무제한 큐는 지연과 메모리를 키워 결국 모두 실패합니다. 타임아웃 증가는 자원을 더 오래 붙잡습니다. 중요도 기반 차단이 핵심 경로를 지킵니다.",
        "Random rejection also drops checkouts; unbounded queues grow latency and memory until everything fails; longer timeouts hold resources. Criticality-based shedding protects the key path."
      ],
      "concept": "criticality-load-shedding",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "프런트엔드는 사용자에게 2초 안에 응답해야 하지만 하위 결제 호출의 타임아웃은 30초다. 결제가 멈추자 프런트 스레드가 고갈됐다. 맞는 조치는?",
        "The frontend must answer users within 2s, but its downstream payment call times out after 30s. When payment hung, frontend threads ran out. Correct action?"
      ],
      "choices": [
        [
          "호출자 마감 시간보다 짧은 타임아웃을 두고 남은 마감 시간을 하위 호출로 전파한다",
          "Set timeouts shorter than the caller's deadline and propagate the remaining deadline downstream"
        ],
        [
          "스레드 풀을 두 배로 늘린다",
          "Double the thread pool"
        ],
        [
          "결제 타임아웃을 60초로 늘려 실패를 줄인다",
          "Raise the payment timeout to 60s to reduce failures"
        ],
        [
          "결제 실패 시 프런트에서 즉시 3회 재시도한다",
          "Retry payment 3 times immediately from the frontend"
        ]
      ],
      "explanation": [
        "이미 사용자가 포기한 뒤까지 기다리는 호출은 자원만 소모합니다. 스레드를 늘려도 고갈 시점만 늦추고, 긴 타임아웃과 즉시 재시도는 연쇄 실패를 키웁니다.",
        "Waiting past the point the user has given up only burns resources. More threads delay exhaustion, while longer timeouts and immediate retries feed the cascade."
      ],
      "concept": "deadline-propagation",
      "reference": "https://sre.google/sre-book/addressing-cascading-failures/"
    },
    {
      "prompt": [
        "예시 표: 영역 a는 0/6, 영역 b는 health check를 통과하지만 p99 950ms, 5xx 7%, 영역 c는 정상이며 전체 트래픽을 감당할 여유가 있다. 결정은?",
        "Example table: zone a is 0/6; zone b passes health checks but has p99 950ms and 7% 5xx; zone c is healthy with headroom for all traffic. Decision?"
      ],
      "choices": [
        [
          "b도 성능 저하 상태로 보고 트래픽을 c로 옮긴 뒤 b의 원인을 조사한다",
          "Treat b as degraded too, shift traffic to c, then investigate b"
        ],
        [
          "b는 health check를 통과했으니 a의 트래픽만 b와 c로 나눈다",
          "b passes health checks, so split only a's traffic across b and c"
        ],
        [
          "b의 인스턴스를 늘려 오류율을 희석한다",
          "Add instances in b to dilute its error rate"
        ],
        [
          "a 복구가 끝날 때까지 아무것도 옮기지 않는다",
          "Move nothing until a is restored"
        ]
      ],
      "explanation": [
        "이진 health check를 통과해도 지연과 오류율이 나쁘면 부분 장애(gray failure)입니다. c가 여유 있으므로 b를 비우는 것이 사용자 영향을 줄입니다. 인스턴스 추가는 원인이 영역에 있으면 효과가 없습니다.",
        "Passing a binary health check while latency and errors are bad is a gray failure. With headroom in c, draining b reduces user impact; adding instances won't help if the cause is zonal."
      ],
      "concept": "gray-failure-traffic-shift",
      "reference": "https://sre.google/sre-book/load-balancing-datacenter/",
      "includeExample": true
    },
    {
      "prompt": [
        "앱 서버는 세 영역에 있지만 세션 저장소는 영역 a의 단일 인스턴스이고 기능 플래그 서비스도 a에만 있다. a 장애 영향을 평가하면?",
        "App servers run in three zones, but the session store is one instance in zone a and the feature-flag service also runs only in a. How should a zone-a failure be assessed?"
      ],
      "choices": [
        [
          "공유 의존성이 a에 묶여 있어 전체 서비스가 멈출 수 있다. 의존성마다 실패 영역을 분석한다",
          "Shared dependencies pinned to a can stop the whole service; analyze the failure domain of every dependency"
        ],
        [
          "앱 서버가 세 영역에 있으므로 용량 1/3만 잃는다",
          "App servers span three zones, so only a third of capacity is lost"
        ],
        [
          "세션은 캐시라서 장애와 무관하다",
          "Sessions are a cache, so the failure is irrelevant"
        ],
        [
          "a의 앱 서버 수를 줄이면 위험이 사라진다",
          "Reducing app servers in a removes the risk"
        ]
      ],
      "explanation": [
        "격리는 가장 약한 공유 의존성이 결정합니다. 앱 계층의 분산은 단일 영역에 있는 상태 저장소나 제어 서비스의 실패를 막지 못합니다.",
        "Isolation is set by the weakest shared dependency. Spreading the app tier doesn't protect against a single-zone stateful store or control service."
      ],
      "concept": "shared-dependency-failure-domain",
      "reference": "https://aws.amazon.com/builders-library/static-stability-using-availability-zones/"
    },
    {
      "prompt": [
        "운영 환경에서 영역 장애 실험을 계획한다. 결함 주입 전에 반드시 정해야 할 것은?",
        "You plan a zone-failure experiment in production. What must be defined before injecting the fault?"
      ],
      "choices": [
        [
          "정상 상태 지표와, 넘으면 실험을 자동 중단할 정지 조건",
          "A steady-state metric and stop conditions that automatically halt the experiment when breached"
        ],
        [
          "실험 후 작성할 회고 문서의 템플릿",
          "The template for the post-experiment retrospective"
        ],
        [
          "실패할 경우를 대비한 모든 경보의 일시 해제",
          "Muting all alerts in case the experiment fails"
        ],
        [
          "모든 영역을 동시에 끄는 최대 범위",
          "The maximum scope: stopping all zones at once"
        ]
      ],
      "explanation": [
        "정상 상태와 중단 조건이 없으면 실험이 실제 장애로 번져도 멈출 근거가 없습니다. 경보를 끄면 피해를 못 보고, 범위를 최대로 잡으면 폭발 반경이 커집니다.",
        "Without a steady state and stop conditions, nothing halts an experiment that becomes a real outage. Muting alerts hides harm, and maximum scope widens the blast radius."
      ],
      "concept": "experiment-stop-conditions",
      "reference": "https://docs.aws.amazon.com/fis/latest/userguide/stop-conditions.html"
    }
  ]
} satisfies AuthoredLesson;
