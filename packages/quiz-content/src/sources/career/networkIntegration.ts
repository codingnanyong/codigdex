import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { question } from "../question";

const questions = [
  question(
    [
      "A가 빠지고 B만 남는다. B 처리량 600/s, 유입 900/s다. 가용성을 위한 계획은?\n\nNo queued work can disappear; a balancer alone adds no compute.",
      "After A fails, only B remains at 600 requests/s against 900 incoming. Which availability plan fits?\n\nNo queued work can disappear; a balancer alone adds no compute."
    ],
    [
      [
        "잔여 용량 확장·수용 제어·대기열과 복구 검증",
        "Add surviving capacity, admission control, queueing, and recovery checks"
      ],
      [
        "분배 알고리즘 이름만 변경",
        "Only rename the balancing algorithm"
      ],
      [
        "B를 두 번 등록하면 용량 두 배",
        "Register B twice to double capacity"
      ],
      [
        "헬스 체크 성공만으로 충분",
        "A passing health check is sufficient"
      ]
    ],
    0,
    [
      "분산은 용량을 만들지 않습니다. 장애 후 실제 수용량과 과부하 처리를 검증합니다.",
      "Balancing does not create capacity; validate surviving capacity and overload handling."
    ]
  ),
  question(
    [
      "동일 사양 A/B에 round robin을 쓰지만 A만 느리다. 새 연결 수는 같고 A 요청은 오래 지속된다. 다음 판단은?\n\nNeed lower tail latency; requests vary greatly in duration.",
      "Round robin sends equal new requests to A/B, but A has longer-lived work. What should guide the next policy?\n\nNeed lower tail latency; requests vary greatly in duration."
    ],
    [
      [
        "활성 연결·실제 작업 비용을 측정하고 후보 정책 비교",
        "Measure active work/cost and compare candidate policies"
      ],
      [
        "요청 수가 같으니 지연도 같다고 간주",
        "Assume equal count means equal latency"
      ],
      [
        "순환 순서만 뒤집으면 해결",
        "Reverse the round-robin order"
      ],
      [
        "A의 DNS 이름만 변경",
        "Only rename A in DNS"
      ]
    ],
    0,
    [
      "동일 요청 수가 동일 부하를 의미하지 않습니다. 실제 지연과 작업량으로 검증합니다.",
      "Equal request counts need not mean equal load; validate actual work and latency."
    ]
  ),
  question(
    [
      "least-connections가 B를 골랐지만 느리다. 무엇을 추가로 봐야 하는가?\n\nA:20 cheap keep-alive connections; B:2 CPU-heavy jobs; equal configured weights.",
      "Least-connections selects B but it is slow. What extra evidence matters?\n\nA:20 cheap keep-alive connections; B:2 CPU-heavy jobs; equal configured weights."
    ],
    [
      [
        "연결별 작업 비용·CPU·응답 지연",
        "Work cost per connection, CPU, response latency"
      ],
      [
        "연결 수만 절대 부하 지표로 간주",
        "Treat count as a complete load measure"
      ],
      [
        "모든 연결을 같은 비용으로 고정 가정",
        "Assume every connection has equal cost"
      ],
      [
        "TLS 인증서 이름만 확인",
        "Only inspect certificate names"
      ]
    ],
    0,
    [
      "연결 수는 대리 지표이므로 작업 비용과 서비스 목표를 함께 봅니다.",
      "Connection count is a proxy; assess work cost and service goals."
    ]
  ),
  question(
    [
      "health endpoint는 200인데 주문은 DB 오류다. 목표가 실패 대상 제거라면?\n\nDo not eject every instance for one brief shared-dependency glitch.",
      "Health endpoint is 200 while orders fail on database access. How should checks improve?\n\nDo not eject every instance for one brief shared-dependency glitch."
    ],
    [
      [
        "준비 상태·실제 요청 신호·실패 임계·복구 조건 설계",
        "Design readiness, real-request signals, failure thresholds, and recovery criteria"
      ],
      [
        "모든 공유 DB 오류에 전 인스턴스 즉시 제거",
        "Immediately eject every instance for any shared DB error"
      ],
      [
        "정적 HTML 200만 영구 사용",
        "Use static HTML 200 forever"
      ],
      [
        "CPU 0이면 건강하다고 판단",
        "Treat zero CPU as healthy"
      ]
    ],
    0,
    [
      "검사 의미와 실패·회복 정책을 함께 설계해야 과도한 제거도 줄입니다.",
      "Design useful checks and failure/recovery policy to avoid both missed failures and mass ejection."
    ]
  ),
  question(
    [
      "/api는 API 그룹, /images는 이미지 그룹이며 외부부터 백엔드까지 암호화가 필요하다. 구성은?\n\nGateway may inspect HTTP paths.",
      "/api and /images need separate groups plus encryption to the backend. Which design fits?\n\nGateway may inspect HTTP paths."
    ],
    [
      [
        "TLS 종료 L7 경로 분기와 검증된 백엔드 TLS",
        "L7 path routing with TLS termination and validated backend TLS"
      ],
      [
        "HTTP를 보지 않는 L4만으로 경로 분기",
        "Route paths with L4 alone without HTTP inspection"
      ],
      [
        "TLS 종료 후 항상 평문 백엔드",
        "Always use plaintext after termination"
      ],
      [
        "DNS만으로 URL 경로 분리",
        "Separate URL paths with DNS alone"
      ]
    ],
    0,
    [
      "HTTP 경로 분기와 구간별 TLS 요구를 함께 충족해야 합니다.",
      "Meet both HTTP path-routing and per-hop encryption requirements."
    ]
  ),
  question(
    [
      "sticky 서버 장애 후 로그인 상태를 유지해야 한다. 핵심 설계와 시험은?\n\nCurrent sessions live only in per-target memory.",
      "Sessions must survive loss of their sticky target. Which design and test fit?\n\nCurrent sessions live only in per-target memory."
    ],
    [
      [
        "공유·복제 상태 전략과 대상 상실 복구 시험",
        "Shared/replicated state strategy and target-loss recovery test"
      ],
      [
        "affinity 쿠키 TTL만 늘림",
        "Only extend affinity-cookie TTL"
      ],
      [
        "round robin 이름만 변경",
        "Only rename round robin"
      ],
      [
        "서버 한 대로 축소",
        "Reduce to one server"
      ]
    ],
    0,
    [
      "라우팅 고정은 상태 보존이 아닙니다. 상태의 장애 경계를 검증합니다.",
      "Routing affinity is not state durability; test the state's failure boundary."
    ]
  ),
  question(
    [
      "서버 제거 시 12초 요청이 끊긴다. 정상 요청을 살릴 전환 계획은?\n\nNew traffic can be stopped; requests finish within the known bound.",
      "Twelve-second requests break when a target is removed. Which cutover preserves them?\n\nNew traffic can be stopped; requests finish within the known bound."
    ],
    [
      [
        "신규 분배 중지·drain·충분한 대기 후 종료",
        "Stop new routing, drain, wait sufficiently, then terminate"
      ],
      [
        "기존 연결 모두 즉시 reset",
        "Reset all connections immediately"
      ],
      [
        "DNS TTL만 0",
        "Only set DNS TTL zero"
      ],
      [
        "health 경로만 삭제",
        "Only delete the health path"
      ]
    ],
    0,
    [
      "대상 제거와 진행 요청 종료를 구분해야 합니다.",
      "Separate removing a target from completing in-flight work."
    ]
  ),
  question(
    [
      "TLS를 LB에서 종료하지만 백엔드 인증서 검증은 꺼져 있다. 내부 암호화·서버 신원 요구를 만족하려면?\n\nBackend TLS exists but an impostor certificate is accepted.",
      "TLS terminates at the LB, but backend certificate verification is off. How can internal encryption and server identity both be met?\n\nBackend TLS exists but an impostor certificate is accepted."
    ],
    [
      [
        "신뢰 체인·호스트 신원 검증과 잘못된 인증서 거부 시험",
        "Validate trust/hostname and test rejection of wrong certificates"
      ],
      [
        "암호화만 있으면 신원 검증 생략",
        "Skip identity checks if encryption exists"
      ],
      [
        "인증서 이름만 로그 출력",
        "Only log certificate name"
      ],
      [
        "TLS를 백엔드에서 제거",
        "Remove backend TLS"
      ]
    ],
    0,
    [
      "암호화된 연결만으로 의도한 상대의 신원이 확인되지는 않습니다.",
      "Encryption alone does not authenticate the intended peer."
    ]
  ),
  question(
    [
      "failover 후 결제 재시도가 중복 청구된다. 장애 전환의 완료 기준은?\n\nResponses can be lost after commit; routing recovery alone works.",
      "Payment retries after failover cause duplicate charges. What completes recovery design?\n\nResponses can be lost after commit; routing recovery alone works."
    ],
    [
      [
        "안정 요청 키·결과 조정·장애 중 중복 검사",
        "Stable operation keys, reconciliation, duplicate checks during failure"
      ],
      [
        "다른 서버에 새 결제 생성",
        "Create a new payment on another server"
      ],
      [
        "상태 코드만 200으로 수정",
        "Only change status to 200"
      ],
      [
        "분배 정책만 random으로 변경",
        "Only switch balancing to random"
      ]
    ],
    0,
    [
      "연결 복구와 업무 효과의 정확성은 함께 검증해야 합니다.",
      "Validate connection recovery and correctness of business effects together."
    ]
  ),
  question(
    [
      "CDN에 개인 주문 응답이 공용 캐시됐다. 지연 개선을 유지하며 누출을 막을 계획은?\n\nStatic assets may remain public; orders require per-user authorization.",
      "A CDN publicly caches private order responses. How can leakage stop while preserving useful caching?\n\nStatic assets may remain public; orders require per-user authorization."
    ],
    [
      [
        "개인 응답 캐시 정책·기존 객체 purge·교차 사용자 시험",
        "Fix private-response caching, purge exposed objects, test across users"
      ],
      [
        "모든 응답 공용 TTL 연장",
        "Extend public TTL for all responses"
      ],
      [
        "인증 쿠키만 UI에서 숨김",
        "Only hide auth cookies in UI"
      ],
      [
        "파일 이름만 변경",
        "Only rename files"
      ]
    ],
    0,
    [
      "공용 정적 캐시와 개인 응답의 저장·권한 경계를 분리합니다.",
      "Separate public static caching from private-response storage and authorization."
    ]
  )
] satisfies readonly QuizQuestion[];

export default questions;
