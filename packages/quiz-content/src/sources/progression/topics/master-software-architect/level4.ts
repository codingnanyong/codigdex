import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "품질 목표를 수치로 판정하고, 성능·가용성·일관성 사이의 절충을 측정 근거로 결정합니다.",
    "Judge quality targets numerically and decide performance, availability and consistency trade-offs from measured evidence."
  ],
  "example": "| metric | value | SLO      |\n| mean   | 120ms |          |\n| p95    | 410ms | < 300ms  |\n| p99    | 2.4s  |          |\nload: 200 rps · deps: 3 × 99.9%",
  "questions": [
    {
      "prompt": [
        "체크아웃 목표는 200rps에서 p95 < 300ms입니다. 200rps 측정 결과: 평균 120ms, p95 410ms, p99 2.4초. 판정은?",
        "Checkout SLO: p95 < 300ms at 200 rps. Measured at 200 rps: mean 120ms, p95 410ms, p99 2.4s. What is the verdict?"
      ],
      "choices": [
        [
          "목표 위반: p95가 300ms를 넘는다",
          "Violated: p95 exceeds 300ms"
        ],
        [
          "충족: 평균이 120ms다",
          "Met: the mean is 120ms"
        ],
        [
          "충족: 높은 것은 p99뿐이다",
          "Met: only p99 is high"
        ],
        [
          "판단 불가: p50 값이 없다",
          "Undecidable without p50"
        ]
      ],
      "explanation": [
        "평균은 꼬리 지연을 가립니다. 목표가 해당 부하의 p95로 정의되었으니 측정된 p95만으로 판정할 수 있고, 410ms는 위반입니다.",
        "The mean hides tail latency. The target is defined on p95 at that load, so the measured p95 alone decides it: 410ms violates it."
      ],
      "concept": "percentile-slo-verdict",
      "reference": "https://sre.google/sre-book/service-level-objectives/"
    },
    {
      "prompt": [
        "체크아웃에 초당 200건이 꾸준히 도착하고, 요청 하나가 서비스 안에 평균 0.5초 머뭅니다. 동시에 처리 중인 요청은 대략 몇 개일까요?",
        "Checkout receives a steady 200 rps, and each request spends 0.5s in the service on average. About how many requests are in flight concurrently?"
      ],
      "choices": [
        [
          "약 100개",
          "About 100"
        ],
        [
          "약 50개",
          "About 50"
        ],
        [
          "약 200개",
          "About 200"
        ],
        [
          "약 400개",
          "About 400"
        ]
      ],
      "explanation": [
        "동시 요청 수는 도착률 × 평균 체류 시간(리틀의 법칙)으로 200 × 0.5 = 100입니다. rps를 그대로 동시 요청 수로 보면 체류 시간을 빠뜨리며, 작업자가 50개라면 대기열이 생깁니다.",
        "Concurrency equals arrival rate × average time in system (Little's law): 200 × 0.5 = 100. Reading rps as concurrency ignores time in system; 50 workers would queue."
      ],
      "concept": "littles-law-capacity",
      "reference": "https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/capacity-planning"
    },
    {
      "prompt": [
        "의존 서비스가 느려지자 각 클라이언트가 실패한 호출을 즉시 3번 재시도해 의존 서비스의 부하가 약 4배가 되었고 장애가 깊어졌습니다. 맞는 변경은?",
        "A dependency slows down. Each client retries failed calls 3 times immediately, so dependency load rises about 4x and the outage deepens. Which change fits?"
      ],
      "choices": [
        [
          "지수 백오프와 지터, 재시도 예산이나 회로 차단기를 둔다",
          "Use exponential backoff with jitter plus a retry budget or circuit breaker"
        ],
        [
          "재시도 횟수를 5회로 늘린다",
          "Raise retries to 5"
        ],
        [
          "재시도를 한꺼번에 병렬로 보낸다",
          "Send the retries in parallel at once"
        ],
        [
          "모든 호출의 시간 제한을 10ms로 줄인다",
          "Cut every call's timeout to 10ms"
        ]
      ],
      "explanation": [
        "즉시 재시도는 이미 과부하인 의존 서비스에 부하를 곱합니다. 간격을 벌리고 지터로 동기화를 깨며, 실패가 이어지면 호출을 멈춰야 회복할 여지가 생깁니다.",
        "Immediate retries multiply load on an overloaded dependency. Spacing with jitter breaks synchronization, and stopping calls during sustained failure gives it room to recover."
      ],
      "concept": "retry-backoff-budget",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/retry"
    },
    {
      "prompt": [
        "느린 월간 보고서 질의가 공유 DB 연결 50개를 모두 점유해, 체크아웃이 연결을 기다리다 시간 초과됩니다. 장애를 격리하는 설계는?",
        "Slow monthly-report queries hold all 50 shared DB connections, so checkout times out waiting for a connection. Which design isolates the failure?"
      ],
      "choices": [
        [
          "보고서와 체크아웃에 분리된 연결 풀(격벽)을 둔다",
          "Give reporting and checkout separate connection pools (bulkheads)"
        ],
        [
          "공유 풀 크기를 200으로 늘린다",
          "Grow the shared pool to 200"
        ],
        [
          "체크아웃의 연결 대기 시간 제한을 늘린다",
          "Lengthen checkout's connection wait timeout"
        ],
        [
          "체크아웃 결과를 캐시한다",
          "Cache checkout results"
        ]
      ],
      "explanation": [
        "풀을 키워도 느린 질의가 결국 다시 모두 차지하고 DB 부하만 커집니다. 작업 종류별로 자원을 나눠야 한 작업의 고갈이 다른 작업으로 번지지 않습니다.",
        "A bigger pool is eventually consumed by slow queries too and adds DB load. Partitioning resources per workload stops one workload's exhaustion from spreading."
      ],
      "concept": "bulkhead-isolation",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead"
    },
    {
      "prompt": [
        "주소 조회는 TTL 60초의 cache-aside를 씁니다. 사용자가 배송지를 바꾸고 새로 고치자 옛 주소가 보입니다. 요구: 사용자는 자기 수정을 즉시 봐야 합니다. 해결책은?",
        "Addresses use cache-aside with a 60s TTL. A user updates their shipping address, reloads, and sees the old one. Requirement: users see their own edits. Fix?"
      ],
      "choices": [
        [
          "쓰기 시 해당 캐시 항목을 무효화해 다음 읽기가 원본을 가져오게 한다",
          "Invalidate that entry on write so the next read fetches from the source"
        ],
        [
          "TTL을 5초로 줄인다",
          "Lower the TTL to 5s"
        ],
        [
          "캐시 앞에 두 번째 캐시 계층을 둔다",
          "Add a second cache layer in front"
        ],
        [
          "TTL을 늘려 적중률을 높인다",
          "Raise the TTL to increase hit rate"
        ]
      ],
      "explanation": [
        "TTL을 줄여도 5초 동안은 옛 값이 보여 요구를 보장하지 못합니다. 자기 쓰기를 즉시 읽어야 한다면 쓰기 경로에서 항목을 무효화해야 합니다.",
        "A shorter TTL still shows stale data for 5s and cannot guarantee the requirement. Read-your-own-writes needs invalidating the entry on the write path."
      ],
      "concept": "cache-invalidation-on-write",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside"
    },
    {
      "prompt": [
        "09:00에 홈 화면 카탈로그 캐시가 만료되자, 동시 미스 5,000건이 모두 DB를 조회해 DB가 포화됩니다. 이 현상을 겨냥한 완화책은?",
        "At 09:00 the cached homepage catalog expires; 5,000 concurrent misses all query the database, which saturates. Which mitigation targets this?"
      ],
      "choices": [
        [
          "같은 키의 미스를 한 번의 재계산으로 합치고 만료를 분산하거나 미리 갱신한다",
          "Coalesce misses for a key into one recompute and stagger or pre-refresh expiry"
        ],
        [
          "DB 읽기 복제본을 하나 추가한다",
          "Add one database read replica"
        ],
        [
          "캐시 TTL을 절반으로 줄인다",
          "Halve the cache TTL"
        ],
        [
          "캐시 미스 때 클라이언트에 오류를 돌려준다",
          "Return errors to clients on cache miss"
        ]
      ],
      "explanation": [
        "TTL을 줄이면 같은 폭주가 더 자주 일어납니다. 문제는 동시 미스가 각각 원본을 치는 것이므로 재계산을 하나로 모아야 합니다.",
        "A shorter TTL makes the same surge more frequent. The issue is concurrent misses each hitting the source, so coalesce recomputation into one."
      ],
      "concept": "cache-stampede",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching"
    },
    {
      "prompt": [
        "특가 행사로 주문이 평소의 10배로 몰립니다. 팀이 DB를 보호하려고 주문 처리 앞에 대기열을 둡니다. 이제 다시 합의해야 할 요구는?",
        "A flash sale brings 10x peak orders. The team puts a queue before order processing to protect the database. Which requirement must now be renegotiated?"
      ],
      "choices": [
        [
          "요청 안에서 최종 주문 확정을 동기로 돌려주는 요구",
          "Returning final order confirmation synchronously within the request"
        ],
        [
          "주문 데이터를 영구 저장해야 하는 요구",
          "Persisting order data durably"
        ],
        [
          "결제 금액을 정확히 계산하는 요구",
          "Computing payment amounts exactly"
        ],
        [
          "인증된 사용자만 주문하게 하는 요구",
          "Allowing only authenticated users to order"
        ]
      ],
      "explanation": [
        "대기열은 부하를 평탄하게 만드는 대신 처리 시점을 늦춥니다. 지속성·정확성·인증은 그대로 지킬 수 있지만 즉시 확정 응답은 '접수 후 알림'으로 바꿔야 합니다.",
        "A queue smooths load by delaying processing. Durability, accuracy and auth still hold, but immediate confirmation must become accept-then-notify."
      ],
      "concept": "queue-load-leveling-tradeoff",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling"
    },
    {
      "prompt": [
        "체크아웃이 세 서비스를 직렬로 호출하며, 각 서비스는 독립적으로 99.9% 가용합니다. 체크아웃 자체를 제외하면 기대할 복합 가용성은?",
        "Checkout calls three services in series; each is independently 99.9% available. Ignoring checkout itself, what composite availability should you expect?"
      ],
      "choices": [
        [
          "약 99.7%",
          "About 99.7%"
        ],
        [
          "99.9%",
          "99.9%"
        ],
        [
          "약 99.97%",
          "About 99.97%"
        ],
        [
          "약 99.0%",
          "About 99.0%"
        ]
      ],
      "explanation": [
        "직렬 의존은 가용성이 곱해집니다: 0.999³ ≈ 0.997. 한 서비스의 값을 그대로 쓰면 과대평가하게 되고, 중복 구성이 없으니 그보다 높아질 수 없습니다.",
        "Serial dependencies multiply: 0.999³ ≈ 0.997. Using one service's value overestimates, and without redundancy it cannot be higher."
      ],
      "concept": "composite-availability",
      "reference": "https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics"
    },
    {
      "prompt": [
        "부하 시험이 200rps에서 p95 180ms로 통과했지만, 모든 요청이 상품 id 42를 썼고 캐시를 미리 데워 두었습니다. 이 결과가 근거로 부족한 이유는?",
        "A load test hit 200 rps with p95 180ms, but every request used product id 42 and the cache was warmed first. Why is this insufficient evidence?"
      ],
      "choices": [
        [
          "실제 키 분포와 냉시작이 빠져 캐시 적중률이 부풀려졌다",
          "It lacks the real key distribution and cold start, inflating the cache hit rate"
        ],
        [
          "시험 시간이 10분보다 짧았다",
          "It ran shorter than 10 minutes"
        ],
        [
          "부하를 400rps로 높이지 않았다",
          "Load was not raised to 400 rps"
        ],
        [
          "세 번 반복해 평균을 내지 않았다",
          "It was not repeated three times and averaged"
        ]
      ],
      "explanation": [
        "같은 조건으로 더 길게, 더 세게, 더 여러 번 돌려도 단일 키라는 왜곡은 그대로입니다. 운영과 비슷한 데이터 분포와 캐시 상태로 시험해야 목표를 검증할 수 있습니다.",
        "Running longer, harder or more often keeps the single-key distortion. Only production-like data distribution and cache states validate the target."
      ],
      "concept": "representative-load-test",
      "reference": "https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/performance-test"
    },
    {
      "prompt": [
        "과부하 중 체크아웃과 상품 추천이 같은 용량을 나눠 씁니다. 매출은 체크아웃에 달려 있고 추천은 선택 기능입니다. 맞는 정책은?",
        "During overload, checkout and product recommendations share capacity. Revenue depends on checkout; recommendations are optional. Which policy fits?"
      ],
      "choices": [
        [
          "추천 요청을 먼저 줄이거나 빈 결과로 대체해 체크아웃 용량을 지킨다",
          "Shed or stub recommendations first to preserve checkout capacity"
        ],
        [
          "모든 요청을 같은 비율로 무작위 거절한다",
          "Reject all requests randomly at the same rate"
        ],
        [
          "제한 없는 대기열에 모든 요청을 넣는다",
          "Put every request into an unbounded queue"
        ],
        [
          "모든 서비스가 같은 비율로 확장될 때까지 기다린다",
          "Wait until all services scale up equally"
        ]
      ],
      "explanation": [
        "무작위 거절은 핵심 거래와 부가 기능을 같은 가치로 다루고, 제한 없는 대기열은 지연만 키웁니다. 과부하에서는 중요도가 낮은 작업부터 줄여야 합니다.",
        "Random rejection values critical and optional work equally, and an unbounded queue only grows latency. Under overload, shed lower-priority work first."
      ],
      "concept": "priority-load-shedding",
      "reference": "https://sre.google/sre-book/handling-overload/"
    }
  ]
} satisfies AuthoredLesson;
