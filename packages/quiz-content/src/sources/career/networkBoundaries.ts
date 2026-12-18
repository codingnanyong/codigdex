import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { question } from "../question";

const questions = [
  question(
    [
      "목적지가 같은 서브넷 밖이고 기본 경로만 있다. 첫 이더넷 프레임의 목적지 MAC은?\n\nIPv4 Ethernet host; gateway reachable on local link; no proxy ARP.",
      "Destination is outside the subnet and only a default route matches. Whose MAC is used for the first Ethernet frame?\n\nIPv4 Ethernet host; gateway reachable on local link; no proxy ARP."
    ],
    [
      [
        "게이트웨이 MAC",
        "Gateway MAC"
      ],
      [
        "최종 원격 서버 MAC",
        "Final remote-server MAC"
      ],
      [
        "DNS 서버 MAC 항상",
        "Always DNS-server MAC"
      ],
      [
        "자기 MAC",
        "Own MAC"
      ]
    ],
    0,
    [
      "IP 목적지는 원격 서버지만 링크 프레임은 다음 홉 게이트웨이로 보냅니다.",
      "The IP destination remains remote, but the link frame goes to the next-hop gateway."
    ]
  ),
  question(
    [
      "동일 VLAN에서 학습한 MAC의 포트가 P2다. 정상 unicast 프레임은?\n\nFrame enters P1; P2 differs; no filtering or port isolation.",
      "Within one VLAN, a learned destination MAC maps to P2. What happens to a normal unicast frame?\n\nFrame enters P1; P2 differs; no filtering or port isolation."
    ],
    [
      [
        "P2로 전달",
        "Forward to P2"
      ],
      [
        "모든 VLAN으로 flood",
        "Flood all VLANs"
      ],
      [
        "DNS 조회 후 결정",
        "Decide after DNS lookup"
      ],
      [
        "무조건 기본 게이트웨이",
        "Always forward to gateway"
      ]
    ],
    0,
    [
      "학습한 목적지는 같은 VLAN의 MAC 테이블로 전달합니다.",
      "A learned destination is forwarded using that VLAN's MAC table."
    ]
  ),
  question(
    [
      "더 구체적 경로의 metric은 크고 기본 경로 metric은 작다. 선택은?\n\nDestination 10.1.2.7; routes: 10.1.2.0/24 metric 100; 0.0.0.0/0 metric 1; same table.",
      "A more-specific route has a larger metric than the default. Which route wins?\n\nDestination 10.1.2.7; routes: 10.1.2.0/24 metric 100; 0.0.0.0/0 metric 1; same table."
    ],
    [
      [
        "/24",
        "/24"
      ],
      [
        "/0",
        "/0"
      ],
      [
        "항상 둘 다",
        "Always both"
      ],
      [
        "어느 것도 아님",
        "Neither"
      ]
    ],
    0,
    [
      "같은 라우팅 표에서는 metric 비교 전 최장 접두사를 우선합니다.",
      "Within this routing table, longest-prefix matching precedes metric choice."
    ]
  ),
  question(
    [
      "최장 접두사로 목적지 10.1.2.42를 보낼 경로는?\n\n10.0.0.0/8 -> A; 10.1.0.0/16 -> B; 10.1.2.0/24 -> C",
      "Which route wins longest-prefix matching for 10.1.2.42?\n\n10.0.0.0/8 -> A; 10.1.0.0/16 -> B; 10.1.2.0/24 -> C"
    ],
    [
      [
        "C",
        "C"
      ],
      [
        "A",
        "A"
      ],
      [
        "B",
        "B"
      ],
      [
        "모두 동일",
        "All equal"
      ]
    ],
    0,
    [
      "가장 구체적인 /24가 선택됩니다.",
      "The most-specific /24 route wins."
    ]
  ),
  question(
    [
      "동일 링크의 ARP 응답만 위조해도 IP의 실제 소유자가 증명되지 않는 이유는?\n\nAn attacker on the same Ethernet link can send forged ARP messages.",
      "Why does an ARP reply alone not authenticate the real owner of an IP?\n\nAn attacker on the same Ethernet link can send forged ARP messages."
    ],
    [
      [
        "주소 매핑 응답과 인증된 신원은 다름",
        "An address mapping reply is not authenticated identity"
      ],
      [
        "ARP가 모든 인증서를 검사",
        "ARP validates all certificates"
      ],
      [
        "MAC은 위조 불가",
        "MAC addresses cannot be spoofed"
      ],
      [
        "ARP는 항상 TLS 암호화",
        "ARP always uses TLS"
      ]
    ],
    0,
    [
      "ARP 주소 해석을 강한 신원 인증으로 취급해서는 안 됩니다.",
      "Do not treat ARP resolution as strong identity authentication."
    ]
  ),
  question(
    [
      "ping 성공, TCP 443 즉시 refused다. 어느 경계부터 조사하는가?\n\nSame server IP; ICMP reply received; no timeout.",
      "Ping succeeds but TCP 443 immediately returns refused. Which boundary first?\n\nSame server IP; ICMP reply received; no timeout."
    ],
    [
      [
        "수신 서비스·명시적 reject 규칙",
        "Listening service and explicit reject rules"
      ],
      [
        "DNS 전파만",
        "Only DNS propagation"
      ],
      [
        "전원 완전 꺼짐",
        "Complete power loss"
      ],
      [
        "CDN 캐시만",
        "Only CDN cache"
      ]
    ],
    0,
    [
      "IP 응답은 특정 TCP 포트의 수신을 보장하지 않습니다.",
      "IP reachability does not prove a particular TCP listener exists."
    ]
  ),
  question(
    [
      "신규 TCP만 차단했는데 기존 연결은 계속된다. 가능한 원인은?\n\nStateful firewall has an earlier ESTABLISHED allow rule.",
      "New TCP connections are blocked but established ones continue. What can explain this?\n\nStateful firewall has an earlier ESTABLISHED allow rule."
    ],
    [
      [
        "기존 연결 상태 허용 규칙",
        "Established-connection state rule"
      ],
      [
        "방화벽은 포트 검사 불가",
        "Firewall cannot inspect ports"
      ],
      [
        "TCP는 연결 상태 없음",
        "TCP has no connection state"
      ],
      [
        "새 DNS 레코드 필요",
        "New DNS record required"
      ]
    ],
    0,
    [
      "규칙 순서와 연결 추적 상태도 유효 정책에 영향을 줍니다.",
      "Rule order and tracked connection state affect effective policy."
    ]
  ),
  question(
    [
      "VLAN만 분리했는데 라우터가 두 VLAN 사이 모든 트래픽을 허용한다. 보안 결론은?\n\nRequirement: guest devices must not reach internal services.",
      "VLANs are separate but a router permits all inter-VLAN traffic. What follows?\n\nRequirement: guest devices must not reach internal services."
    ],
    [
      [
        "L2 분리만으로 L3 접근 차단은 보장되지 않음",
        "L2 separation alone does not block L3 access"
      ],
      [
        "VLAN이면 모든 접근 자동 차단",
        "VLANs automatically block all access"
      ],
      [
        "같은 스위치면 VLAN 무효",
        "VLANs never work on one switch"
      ],
      [
        "라우팅 허용은 DNS만 허용",
        "Routing permits only DNS"
      ]
    ],
    0,
    [
      "브로드캐스트 분리와 라우팅 접근 제어는 별개입니다.",
      "Broadcast-domain separation differs from routed access control."
    ]
  ),
  question(
    [
      "작은 ping은 되지만 큰 TLS 응답이 멎는다. PMTUD ICMP가 차단됐으면 조사할 것은?\n\nPath has a lower MTU than the sender assumes.",
      "Small pings work but large TLS responses stall. PMTUD-related ICMP is blocked. What should be investigated?\n\nPath has a lower MTU than the sender assumes."
    ],
    [
      [
        "경로 MTU·필요 ICMP·패킷 크기별 재현",
        "Path MTU, required ICMP, packet-size reproduction"
      ],
      [
        "인증서 이름만",
        "Only certificate name"
      ],
      [
        "DNS TTL만",
        "Only DNS TTL"
      ],
      [
        "서버 파일 확장자",
        "Server file extension"
      ]
    ],
    0,
    [
      "작은 패킷 성공은 경로 MTU 경계에서 큰 패킷 성공을 보장하지 않습니다.",
      "Small-packet success does not prove larger packets survive the path MTU."
    ]
  ),
  question(
    [
      "IP·DNS·TCP·TLS는 성공하지만 API만 500이다. 다음 조사는?\n\nRequest reaches application logs with a database exception.",
      "IP, DNS, TCP, and TLS succeed but API returns 500. What next?\n\nRequest reaches application logs with a database exception."
    ],
    [
      [
        "애플리케이션·의존성 경계",
        "Application and dependency boundary"
      ],
      [
        "랜 케이블 교체만",
        "Only replace Ethernet cable"
      ],
      [
        "모든 DNS 삭제",
        "Delete all DNS"
      ],
      [
        "ARP 캐시만 반복 초기화",
        "Only repeatedly clear ARP cache"
      ]
    ],
    0,
    [
      "관측된 성공 구간을 지나 실제 실패가 있는 계층으로 좁힙니다.",
      "Use successful layers to narrow investigation to the observed failure."
    ]
  )
] satisfies readonly QuizQuestion[];

export default questions;
