import networkOrchestratorQuiz from "./networkBoundaries";
import protocolNexusQuiz from "./networkIntegration";
import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { question } from "../question";

// Facts and boundary conditions: RFC 791/8200 (IP), 1918 (private space),
// 1034/1035/3596 (DNS), 2131 (DHCP), 826 (ARP), 9293/5681 (TCP), 1812 (routing).
// Load balancing: https://nginx.org/en/docs/http/load_balancing.html
// TLS: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html

/** LV.1 packet-crab — IP address */
const packetCrabQuiz: readonly QuizQuestion[] = [
  question(
    ["IP 주소가 하는 일은?", "What does an IP address do?"],
    [["네트워크에서 호스트의 논리적 위치를 식별한다", "It identifies a host's logical location on a network"], ["파일의 저장 위치를 가리킨다", "It points at where a file is stored"], ["사용자의 비밀번호를 담는다", "It holds a user's password"], ["웹 페이지의 제목을 정한다", "It sets a web page title"]], 0,
    ["IP 주소는 패킷을 보낼 논리적 목적지를 나타내요. 파일 경로나 사용자의 신원과는 달라요.", "An IP address identifies a logical packet destination. It is different from a file path or a user's identity."]
  ),
  question(
    ["IPv4 주소의 길이는?", "How long is an IPv4 address?"],
    [["32비트", "32 bits"], ["64비트", "64 bits"], ["128비트", "128 bits"], ["16비트", "16 bits"]], 0,
    ["IPv4 주소는 8비트씩 네 묶음, 총 32비트예요. 192.168.0.1처럼 점으로 구분해 적어요.", "An IPv4 address has four 8-bit octets, totaling 32 bits. Dotted notation writes those octets as in 192.168.0.1."]
  ),
  question(
    ["IPv6를 사용하는 설정 파일에서 주소 표기에 해당하는 것은?", "Which value is an IPv6 address in a network configuration?"],
    ["2001:db8::1", "192.0.2.1", "https://example.com", "00:11:22:33:44:55"], 0,
    ["IPv6 주소는 128비트이며 콜론으로 구분한 16진수 표기를 사용합니다. URL, IPv4, MAC 주소 표기와 구분합니다.", "IPv6 uses 128-bit addresses written as colon-separated hexadecimal groups. Distinguish it from URL, IPv4, and MAC notation."]
  ),
  question(
    ["다음 중 IPv4에서 자기 자신에게 통신할 때 쓰는 루프백 주소는?", "Which of these is an IPv4 loopback address for communicating with the local host?"],
    ["127.0.0.1", "0.0.0.0", "255.255.255.255", "192.168.0.1"], 0,
    ["127.0.0.1로 보낸 통신은 같은 호스트 안에서 처리돼요. 0.0.0.0은 루프백 주소가 아니고, IPv6의 루프백은 ::1이에요.", "Traffic to 127.0.0.1 stays on the local host. 0.0.0.0 is not a loopback address; the IPv6 loopback is ::1."]
  ),
  question(
    ["다음 중 공용 인터넷에서 전역 라우팅하지 않는 RFC 1918 사설 IPv4 대역은?", "Which is an RFC 1918 private IPv4 block that is not globally routed on the public internet?"],
    ["192.168.0.0/16", "8.8.8.0/24", "1.1.1.0/24", "203.0.0.0/8"], 0,
    ["192.168.0.0/16은 사설 주소 대역이에요. 사설망 내부에서는 통신할 수 있지만, 이 주소를 쓰는 것만으로 보안이 보장되지는 않아요.", "192.168.0.0/16 is private address space. It works within private networks, but using a private address alone does not guarantee security."]
  ),
  question(
    ["IPv4 주소에서 네트워크 부분과 호스트 부분을 구분하는 것은?", "What separates the network and host portions of an IPv4 address?"],
    [["서브넷 마스크", "The subnet mask"], ["포트 번호", "The port number"], ["MAC 주소", "The MAC address"], ["TTL 값", "The TTL value"]], 0,
    ["서브넷 마스크의 1인 비트가 네트워크 부분을 표시해요. /24는 앞의 24비트가 네트워크 접두사라는 뜻이에요.", "The set bits in a subnet mask identify the network portion. /24 means that the first 24 bits form the network prefix."]
  ),
  question(
    ["같은 호스트의 TCP·UDP 통신에서 서비스의 종단점을 구분하는 번호는?", "Which number distinguishes service endpoints for TCP or UDP on the same host?"],
    [["포트 번호", "The port number"], ["IP 주소", "The IP address"], ["MAC 주소", "The MAC address"], ["시퀀스 번호", "The sequence number"]], 0,
    ["IP 주소가 호스트를 찾는 데 쓰인다면 포트는 그 안의 통신 종단점을 구분해요. 같은 숫자여도 TCP 포트와 UDP 포트는 별개예요.", "An IP address locates the host; a port identifies a transport endpoint on it. TCP and UDP have separate port spaces even for the same number."]
  ),
  question(["HTTPS URL에서 포트를 생략했을 때의 기본 포트는?", "What is the default port when an HTTPS URL omits the port?"], ["443", "80", "22", "53"], 0,
    ["HTTPS의 기본 포트는 443이에요. HTTP는 기본 80이며, URL에 포트를 명시하면 다른 포트도 사용할 수 있어요.", "HTTPS defaults to port 443, while HTTP defaults to 80. An explicit port in a URL can select a different port."]),
  question(
    ["사설 IP를 공인 IP로 바꿔 인터넷에 내보내는 기술은?", "Which technique maps private IPs onto a public one for internet access?"],
    ["NAT", "DHCP", "ARP", "VLAN"], 0,
    ["NAT는 경계를 지나는 패킷의 주소를 변환해요. DHCP는 주소 할당, ARP는 같은 링크의 주소 해석으로 역할이 달라요.", "NAT translates packet addresses across a network boundary. DHCP allocates addresses; ARP resolves link-layer addresses on a local link."]
  ),
  question(
    ["서버에서 IPv4 주소와 네트워크 설정을 자동으로 임대받는 방식은?", "Which protocol leases an IPv4 address and network configuration from a server?"],
    ["DHCP", "DNS", "NAT", "ICMP"], 0,
    ["DHCP는 주소를 일정 기간 임대하고 네트워크 설정을 전달해요. 이름을 주소로 찾는 DNS나 주소를 변환하는 NAT와는 달라요.", "DHCP leases an address and supplies network configuration. DNS resolves names, while NAT translates addresses."]
  ),
];

/** LV.2 router-weaver — DNS */
const routerWeaverQuiz: readonly QuizQuestion[] = [
  question(
    ["브라우저가 도메인 이름에 대응하는 IP 주소를 알아내려 한다. 이때 DNS의 역할은?", "A browser needs the IP addresses associated with a domain name. What is DNS responsible for?"],
    [["도메인 이름을 IP 주소로 변환한다", "It translates a domain name into an IP address"], ["패킷의 경로를 선택한다", "It chooses a packet's route"], ["데이터를 암호화한다", "It encrypts data"], ["대역폭을 나눈다", "It divides bandwidth"]], 0,
    ["DNS는 이름에 연결된 레코드를 조회해요. 주소 조회 외에도 메일 서버 정보 등을 제공하며, 실제 패킷 경로를 고르는 역할은 라우팅이에요.", "DNS looks up records associated with names, including addresses and mail information. Routing, rather than DNS, selects packet paths."]
  ),
  question(["도메인을 IPv4 주소에 연결하는 DNS 레코드는?", "Which DNS record maps a domain to an IPv4 address?"], ["A", "MX", "TXT", "NS"], 0,
    ["A 레코드는 이름에 IPv4 주소를 연결해요. IPv6 주소를 넣으려면 AAAA 레코드를 사용해요.", "An A record associates a name with an IPv4 address. IPv6 addresses use AAAA records instead."]),
  question(["도메인을 다른 도메인 이름에 연결하는 레코드는?", "Which record points one domain name at another?"], ["CNAME", "A", "AAAA", "SOA"], 0,
    ["CNAME은 별칭 이름을 정식 이름에 연결해요. IP 주소 자체를 적는 A·AAAA 레코드와 구분하세요.", "A CNAME maps an alias to a canonical name. A and AAAA records hold addresses rather than an alias target."]),
  question(["메일 서버를 지정하는 DNS 레코드는?", "Which DNS record designates a mail server?"], ["MX", "A", "PTR", "SRV"], 0,
    ["MX 레코드는 해당 도메인의 메일을 받을 서버 이름과 우선순위를 알려줘요. 서버의 IP 주소는 별도로 조회해요.", "An MX record names a domain's mail exchanger and its preference. The server's address is resolved separately."]),
  question(["도메인을 IPv6 주소에 연결하는 레코드는?", "Which record maps a domain to an IPv6 address?"], ["AAAA", "A", "CNAME", "NS"], 0,
    ["AAAA 레코드는 128비트 IPv6 주소를 담아요. A는 IPv4, CNAME은 다른 이름으로의 별칭이에요.", "An AAAA record holds a 128-bit IPv6 address. A is for IPv4, while CNAME points to another name."]),
  question(
    ["DNS 레코드의 TTL이 뜻하는 것은?", "What does a DNS record's TTL mean?"],
    [["응답을 캐시해도 되는 시간", "How long the answer may be cached"], ["요청의 최대 크기", "The maximum request size"], ["서버까지의 홉 수", "The hop count to the server"], ["도메인의 만료일", "The domain's expiry date"]], 0,
    ["DNS의 TTL은 레코드의 캐시 유효 시간을 초 단위로 나타내요. IP 패킷의 홉 제한이나 도메인 등록 만료일과는 다른 값이에요.", "A DNS TTL expresses a record's cache lifetime in seconds. It is different from an IP packet's hop limit or domain registration expiry."]
  ),
  question(
    ["권한 DNS의 주소는 바뀌었지만 재귀 리졸버는 이전 응답을 준다. 이전 레코드의 TTL이 남아 있다면 흔한 원인은?", "The authoritative address changed, but a recursive resolver still returns the old answer. Its cached TTL has not expired. What explains this?"],
    [["이전 응답이 TTL 동안 캐시에 남아 있다", "The old answer stays cached for the TTL"], ["레코드가 삭제됐기 때문이다", "The record was deleted"], ["서버가 재시작되지 않아서다", "The server was not restarted"], ["도메인이 만료됐기 때문이다", "The domain expired"]], 0,
    ["권한 서버의 수정은 이미 저장된 캐시를 즉시 지우지 않아요. 리졸버가 가진 이전 응답의 남은 TTL을 확인해 보세요.", "Changing an authoritative record does not immediately erase existing caches. Check the remaining TTL on the resolver's cached answer."]
  ),
  question(
    ["클라이언트를 대신해 DNS 계층에 질의하고 결과를 캐시하는 재귀 서버는?", "Which recursive DNS server queries the hierarchy and caches answers on behalf of clients?"],
    [["재귀 리졸버", "A recursive resolver"], ["프록시", "A proxy"], ["게이트웨이", "A gateway"], ["스위치", "A switch"]], 0,
    ["재귀 리졸버는 캐시를 확인하고 필요하면 다른 DNS 서버에 질의해 답을 구해요. 권한 서버는 자신이 담당하는 영역의 정보를 제공해요.", "A recursive resolver checks its cache and queries other DNS servers as needed. An authoritative server supplies information for its own zone."]
  ),
  question(
    ["도메인 이름 최상위에 있는 서버는?", "Which servers sit at the very top of the DNS hierarchy?"],
    [["루트 네임 서버", "The root name servers"], ["로컬 리졸버", "Local resolvers"], ["권한 없는 캐시 서버", "Non-authoritative caches"], ["CDN 엣지 노드", "CDN edge nodes"]], 0,
    ["루트 네임 서버는 DNS 이름 공간의 최상위를 담당해요. 보통 최상위 도메인의 서버를 안내하며 모든 웹사이트 주소를 직접 보관하지는 않아요.", "Root name servers serve the top of the DNS namespace. They usually refer queries to top-level-domain servers rather than storing every website's address."]
  ),
  question(
    ["A·MX 같은 DNS 레코드 종류를 지정해 응답을 조사하는 명령은?", "Which command queries and inspects specific DNS record types such as A or MX?"],
    ["dig", "ping", "netstat", "ifconfig"], 0,
    ["dig example.com A처럼 레코드 종류를 지정할 수 있어요. ping은 주로 ICMP 응답을 확인하므로 DNS 레코드 조사와 목적이 달라요.", "A command such as dig example.com A requests a specific record type. ping primarily checks ICMP responses rather than inspecting DNS records."]
  ),
];

/** LV.3 packet-relay — TCP */
const packetRelayQuiz: readonly QuizQuestion[] = [
  question(
    ["TCP가 제공하는 것은?", "What does TCP provide?"],
    [["순서 있는 바이트 스트림과 손실 복구", "An ordered byte stream with loss recovery"], ["가장 빠른 무보장 전송", "The fastest possible delivery with no guarantees"], ["데이터 암호화", "Data encryption"], ["도메인 이름 변환", "Domain name translation"]], 0,
    ["TCP는 바이트 순서와 손실 복구를 관리해요. 연결이 영구적으로 끊겨도 전달을 보장하는 것은 아니며, 암호화는 TLS 같은 별도 계층이 맡아요.", "TCP manages byte ordering and recovery from loss. It cannot ensure delivery after a permanent connection failure, and encryption belongs to a separate layer such as TLS."]
  ),
  question(
    ["TCP 연결을 여는 3단계 과정을 부르는 말은?", "What is the three-step process that opens a TCP connection called?"],
    [["3-way 핸드셰이크", "The three-way handshake"], ["브로드캐스트", "A broadcast"], ["폴링", "Polling"], ["멀티플렉싱", "Multiplexing"]], 0,
    ["일반적인 TCP 연결은 세 번의 메시지 교환으로 양쪽의 초기 시퀀스 번호를 확인해요. TCP 연결을 여는 과정과 TLS 협상은 구분해야 해요.", "The usual TCP opening exchanges three messages to acknowledge both initial sequence numbers. Opening TCP and negotiating TLS are separate steps."]
  ),
  question(
    ["클라이언트가 TCP 연결을 시작하고 서버가 응답하는 일반적인 핸드셰이크 순서는?", "What is the usual TCP handshake order when a client opens a connection and a server responds?"],
    ["SYN → SYN-ACK → ACK", "ACK → SYN → SYN-ACK", "SYN → ACK → SYN-ACK", "SYN-ACK → SYN → ACK"], 0,
    ["클라이언트의 SYN에 서버가 SYN-ACK으로 답하고, 클라이언트가 ACK으로 확인해요. SYN은 연결 시작, ACK은 수신 확인을 나타내요.", "The client sends SYN, the server replies with SYN-ACK, and the client acknowledges with ACK. SYN opens the exchange; ACK acknowledges receipt."]
  ),
  question(
    ["TCP와 달리 UDP의 특징은?", "How does UDP differ from TCP?"],
    [["순서와 도착을 보장하지 않지만 오버헤드가 작다", "It guarantees neither order nor delivery, but has less overhead"], ["항상 더 안전하다", "It is always more secure"], ["연결을 반드시 먼저 맺는다", "It always establishes a connection first"], ["재전송을 자동으로 한다", "It retransmits automatically"]], 0,
    ["UDP 자체에는 연결 협상이나 순서 보장·자동 재전송이 없어요. 필요한 신뢰성 처리는 응용 프로토콜이 추가할 수 있으며 UDP가 항상 빠르거나 안전한 것은 아니에요.", "UDP itself has no connection handshake, ordering guarantee or automatic retransmission. Applications can add reliability; UDP is not automatically faster or more secure."]
  ),
  question(
    ["통화 앱이 일부 음성 손실을 허용하고 재전송 대기보다 낮은 지연을 우선한다. 앱에서 전송 제어를 설계할 때 적합한 기반은?", "A call app tolerates some audio loss and prioritizes low latency over waiting for retransmission. Which transport is a suitable basis for application-controlled delivery?"],
    ["UDP", "TCP", "FTP", "SMTP"], 0,
    ["이 조건에서는 UDP 위에서 손실·지연 처리를 설계할 수 있어요. 실시간 서비스가 언제나 UDP만 쓰는 것은 아니며, FTP·SMTP는 전송 계층 프로토콜이 아니에요.", "Under these conditions, the app can manage loss and delay over UDP. Real-time services do not always use only UDP; FTP and SMTP are application protocols."]
  ),
  question(
    ["IPv4 패킷이 라우팅 루프를 무한히 도는 것을 제한하는 헤더 필드는?", "Which IPv4 header field limits a packet's lifetime in a routing loop?"],
    ["TTL", "MTU", "MSS", "CRC"], 0,
    ["라우터는 IPv4의 TTL을 줄이고 값이 소진되면 패킷을 버려요. IPv6에서는 Hop Limit이 이 역할을 하며, DNS 레코드의 TTL과는 의미가 달라요.", "Routers decrement the IPv4 TTL and discard packets when it is exhausted. IPv6 uses Hop Limit; a DNS record's TTL has a different meaning."]
  ),
  question(
    ["네트워크 혼잡을 감지해 전송 속도를 조절하는 TCP 기능은?", "Which TCP feature slows transmission when the network is congested?"],
    [["혼잡 제어", "Congestion control"], ["오류 정정 부호", "Error-correcting codes"], ["포트 포워딩", "Port forwarding"], ["로드 밸런싱", "Load balancing"]], 0,
    ["혼잡 제어는 네트워크 경로의 혼잡 신호를 보고 전송량을 조절해요. 수신 버퍼의 여유를 따르는 흐름 제어와 구분하세요.", "Congestion control adjusts sending in response to network congestion. Flow control instead follows the receiver's available capacity."]
  ),
  question(
    ["네트워크 경로에는 여유가 있지만 TCP 수신 버퍼가 가득 차 간다. 수신 윈도에 맞춰 송신량을 제한하는 기능은?", "The path has spare capacity, but a TCP receiver's buffer is filling. Which feature limits sending according to the advertised receive window?"],
    [["흐름 제어", "Flow control"], ["혼잡 제어", "Congestion control"], ["분할 전송", "Fragmentation"], ["재정렬", "Reordering"]], 0,
    ["수신 측이 알린 윈도는 받아들일 수 있는 데이터 양을 나타내요. 송신 측은 이 한도와 별도로 네트워크 혼잡도 고려해야 해요.", "The advertised receive window represents receiver capacity. The sender must also obey a separate congestion limit for the network."]
  ),
  question(
    ["대상 호스트가 ICMP Echo 요청에 응답하는지 확인하는 명령은?", "Which command checks whether a host replies to ICMP Echo requests?"],
    ["ping", "dig", "chmod", "curl -X POST"], 0,
    ["ping은 ICMP Echo 요청과 응답으로 왕복을 확인해요. 응답이 없어도 ICMP가 차단됐을 수 있으므로 웹 서비스 장애라고 단정할 수는 없어요.", "ping checks an ICMP Echo round trip. Missing replies may reflect ICMP filtering, so they do not by themselves prove that a web service is down."]
  ),
  question(
    ["TTL 또는 Hop Limit을 점차 늘린 탐사로 목적지까지의 중간 홉을 조사하는 명령은?", "Which command probes intermediate hops using increasing TTL or Hop Limit values?"],
    ["traceroute", "ping", "nslookup", "netcat"], 0,
    ["traceroute는 중간 장비의 응답으로 경로를 추정해요. 일부 홉의 무응답은 탐사 차단일 수 있고, 실제 애플리케이션 경로나 돌아오는 경로와 다를 수도 있어요.", "traceroute infers hops from probe responses. A missing hop may filter probes, and application traffic or the return path may follow a different route."]
  ),
];

const networkQuiz: readonly (readonly QuizQuestion[])[] = [
  packetCrabQuiz,
  routerWeaverQuiz,
  packetRelayQuiz,
  networkOrchestratorQuiz,
  protocolNexusQuiz,
];

export default networkQuiz;
