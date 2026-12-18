import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "재연결, 경합, 분할, 크기 한도 같은 경계 조건에서 ZooKeeper 보장이 어디까지인지 검증한다.",
    "Verify where ZooKeeper guarantees hold at boundaries: reconnects, races, partitions, and size limits."
  ],
  "example": "create -e -s /election/n- \"\"\n-> Created /election/n-0000000012\n(ConnectionLoss on a retry path)",
  "questions": [
    {
      "prompt": [
        "순차 임시 노드 create 중 ConnectionLoss가 났다. 그대로 재시도하면 생길 수 있는 문제와 대처는?",
        "A sequential ephemeral create hits ConnectionLoss. What risk does a blind retry carry, and what handles it?"
      ],
      "choices": [
        [
          "첫 생성이 성공했을 수 있어 노드가 중복된다. 이름에 GUID를 넣고 재연결 후 자식 목록에서 확인한다",
          "The first create may have succeeded, causing duplicates; embed a GUID and check children after reconnect"
        ],
        [
          "ConnectionLoss는 실패가 확정된 것이므로 그냥 재시도한다",
          "ConnectionLoss means it definitely failed; just retry"
        ],
        [
          "서버가 자동으로 중복을 제거한다",
          "The server deduplicates automatically"
        ],
        [
          "세션이 반드시 만료되므로 새 세션에서 만든다",
          "The session is always expired; recreate in a new session"
        ]
      ],
      "explanation": [
        "ConnectionLoss가 나면 요청의 성공 여부를 알 수 없다. 순차 노드는 이름이 매번 달라 중복을 알아채기 어려우므로 공식 레시피는 GUID 접두어를 쓴다.",
        "ConnectionLoss leaves the outcome unknown. Sequential names differ, so the recipes use a GUID prefix to detect duplicates."
      ],
      "concept": "connectionloss-guid",
      "reference": "https://zookeeper.apache.org/doc/current/recipes.html"
    },
    {
      "prompt": [
        "세션 타임아웃 30초인 클라이언트가 10초간 끊겼다가 다른 서버에 재연결했다. 상태는?",
        "A client with a 30s session timeout is disconnected for 10s, then reconnects to a different server. State?"
      ],
      "choices": [
        [
          "같은 세션이 유지되어 임시 노드가 남고, watch도 다시 등록된다",
          "Same session survives; ephemerals remain and watches are re-registered"
        ],
        [
          "새 서버에서는 반드시 새 세션이 만들어진다",
          "A new server always means a new session"
        ],
        [
          "임시 노드는 남지만 watch는 모두 사라진다",
          "Ephemerals remain but all watches are lost"
        ],
        [
          "임시 노드는 삭제되고 세션은 유지된다",
          "Ephemerals are deleted but the session survives"
        ]
      ],
      "explanation": [
        "타임아웃 안에 재연결하면 서버가 바뀌어도 세션은 유효하다. 클라이언트 라이브러리가 watch를 다시 등록하고, 필요하면 발동시킨다.",
        "Within the timeout the session stays valid across servers, and the client library re-registers watches, triggering them if needed."
      ],
      "concept": "disconnect-vs-expire",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "/election 자식이 n-0000000003, n-0000000006뿐이다. 이 번호 차이가 데이터 유실을 뜻하나?",
        "/election's only children are n-0000000003 and n-0000000006. Does the gap indicate lost data?"
      ],
      "choices": [
        [
          "아니다. 다른 자식 생성·삭제로 카운터가 진행되므로 번호는 연속을 보장하지 않고 순서만 의미 있다",
          "No. Other child creates/deletes advance the counter; numbers aren't gapless, only order matters"
        ],
        [
          "그렇다. 4번과 5번 노드가 유실되었다",
          "Yes. Nodes 4 and 5 were lost"
        ],
        [
          "그렇다. 카운터가 손상되었다",
          "Yes. The counter is corrupted"
        ],
        [
          "알 수 없으므로 서버를 재시작해 확인한다",
          "Unknown; restart servers to check"
        ]
      ],
      "explanation": [
        "순차 번호는 같은 부모 안에서 고유하고 증가하지만 연속적이지는 않다. 예를 들어 세션 만료로 삭제된 노드가 번호 사이의 빈칸을 만든다.",
        "Sequence numbers are unique and increasing, not consecutive; deleted (e.g., expired) nodes leave gaps."
      ],
      "concept": "sequence-gaps",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "A가 zk1을 통해 쓰기를 성공했다. 직후 B가 뒤처진 zk3에서 읽는다. B가 반드시 새 값을 보게 하려면?",
        "Client A's write succeeds via zk1. Right after, client B reads from lagging zk3. How can B be sure to see the new value?"
      ],
      "choices": [
        [
          "읽기 전에 sync를 호출해 연결 서버를 리더와 맞춘다",
          "Call sync before the read to catch its server up with the leader"
        ],
        [
          "이미 보장된다. 쓰기 성공은 모든 서버 반영을 뜻한다",
          "It's already guaranteed; success means every server applied it"
        ],
        [
          "B가 같은 경로를 두 번 읽는다",
          "B reads the path twice"
        ],
        [
          "B의 세션 타임아웃을 줄인다",
          "Lower B's session timeout"
        ]
      ],
      "explanation": [
        "커밋은 과반에만 반영되므로 zk3는 아직 뒤처져 있을 수 있다. 같은 서버에서 두 번 읽어도 최신이 보장되지 않는다. sync를 호출하면 그 뒤의 읽기는 sync 시점까지의 쓰기를 본다.",
        "Commits reach only a majority, so zk3 may lag; rereading the same server doesn't help. sync makes later reads see prior writes."
      ],
      "concept": "sync-before-read",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "/flag가 없을 때 exists watch를 걸었다. 클라이언트가 끊긴 사이 /flag가 생성되었다가 곧 삭제되었다. 재연결 후 결과는?",
        "An exists watch is set on absent /flag. While the client is disconnected, /flag is created then deleted. After reconnect?"
      ],
      "choices": [
        [
          "이벤트를 놓칠 수 있으므로 설계가 현재 상태 재확인으로 이를 견뎌야 한다",
          "The event can be missed; the design must tolerate it by re-checking state"
        ],
        [
          "NodeCreated와 NodeDeleted가 차례로 전달된다",
          "NodeCreated then NodeDeleted are delivered"
        ],
        [
          "NodeCreated만 전달된다",
          "Only NodeCreated is delivered"
        ],
        [
          "세션이 만료된다",
          "The session expires"
        ]
      ],
      "explanation": [
        "공식 문서가 밝힌 예외다. 끊긴 동안 생겼다가 사라진 노드에 대한 존재 watch는 놓칠 수 있다. watch는 변경 기록이 아니라 다시 읽으라는 신호로 다뤄야 한다.",
        "A documented exception: an existence watch can be missed if the node is created and deleted while disconnected. Treat watches as hints, not change logs."
      ],
      "concept": "watch-missed-disconnect",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "투표 서버 5대가 3대와 2대로 분할되었다. 읽기 전용 모드는 켜져 있지 않다. 2대 쪽에 연결된 클라이언트는?",
        "5 voters split into groups of 3 and 2; read-only mode is not enabled. Clients connected on the 2-server side?"
      ],
      "choices": [
        [
          "그 서버들이 요청 처리를 멈추므로 클라이언트는 3대 쪽으로 재연결해야 한다",
          "Those servers stop serving; clients must reconnect to the 3-server side"
        ],
        [
          "읽기는 계속되고 쓰기만 막힌다",
          "Reads continue, only writes block"
        ],
        [
          "2대 쪽도 새 리더를 뽑아 독립 운영한다",
          "The 2 side elects its own leader and runs independently"
        ],
        [
          "두 쪽 모두 쓰기를 받고 나중에 병합한다",
          "Both sides accept writes and merge later"
        ]
      ],
      "explanation": [
        "과반이 없는 서버는 클라이언트를 받지 않는다. 그래서 split-brain이 생기지 않는다. 이 그룹이 읽기를 계속하려면 읽기 전용 모드를 따로 켜야 한다.",
        "Servers without a majority refuse clients, preventing split-brain. Serving reads there requires explicitly enabled read-only mode."
      ],
      "concept": "partition-minority",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperAdmin.html"
    },
    {
      "prompt": [
        "리더 역할의 클라이언트가 Disconnected 이벤트를 받았다. 세션 타임아웃은 30초다. 안전한 가정은?",
        "A client acting as leader receives Disconnected; session timeout is 30s. What is the safe assumption?"
      ],
      "choices": [
        [
          "앙상블이 세션을 만료시킬 수 있으므로 재연결로 세션이 확인될 때까지 리더 전용 작업을 멈춘다",
          "The ensemble may expire the session; pause leader-only work until reconnection confirms it"
        ],
        [
          "Expired 이벤트를 받기 전까지 리더 권한은 확실하다",
          "Leadership is certain until an Expired event arrives"
        ],
        [
          "Disconnected는 곧 리더 권한 상실이 확정된 것이다",
          "Disconnected means leadership is definitely lost"
        ],
        [
          "30초가 지날 때까지 리더 작업을 계속한다",
          "Keep leading until exactly 30s pass"
        ]
      ],
      "explanation": [
        "만료는 앙상블이 판정하고, 클라이언트는 재연결할 때에야 알게 된다. 그 사이 다른 노드가 리더가 될 수 있다. 반대로 Disconnected만으로 상실이 확정되지도 않는다.",
        "Expiry is decided by the ensemble and learned only on reconnect, so another node may lead meanwhile; Disconnected alone doesn't confirm loss either."
      ],
      "concept": "leader-on-disconnect",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "한 세션에서 비동기로 setData(/cfg, \"A\")를 보내고 곧바로 setData(/cfg, \"B\")를 보냈다. 둘 다 성공했다. 최종 값은?",
        "One session sends async setData(/cfg, \"A\") then immediately setData(/cfg, \"B\"). Both succeed. Final value?"
      ],
      "choices": [
        [
          "B",
          "B"
        ],
        [
          "A",
          "A"
        ],
        [
          "먼저 도착한 서버에 따라 다르다",
          "Depends on which server got it first"
        ],
        [
          "알 수 없으므로 multi를 써야만 정해진다",
          "Undefined; only multi makes it deterministic"
        ]
      ],
      "explanation": [
        "한 클라이언트의 업데이트는 보낸 순서대로 적용된다(순차 일관성). 그래서 B가 마지막이다.",
        "A client's updates are applied in the order sent (sequential consistency), so B is last."
      ],
      "concept": "client-fifo-order",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperOver.html"
    },
    {
      "prompt": [
        "version 4에 getData watch를 걸었다. 그 직후 다른 클라이언트가 v5, v6으로 빠르게 두 번 바꿨다. 받을 이벤트와 다시 읽은 값은?",
        "A getData watch is set at version 4. Another client quickly changes it to v5 then v6. Events received, and value on re-read?"
      ],
      "choices": [
        [
          "이벤트 하나를 받고, 다시 읽으면 v6(또는 그 이후)을 본다",
          "One event; the re-read returns v6 (or later)"
        ],
        [
          "이벤트 두 개를 받고 v5와 v6을 차례로 본다",
          "Two events, seeing v5 then v6"
        ],
        [
          "이벤트 하나를 받고 v5를 본다",
          "One event, re-read shows v5"
        ],
        [
          "변경이 너무 빨라 이벤트가 없다",
          "No event because changes were too fast"
        ]
      ],
      "explanation": [
        "일회성 watch는 첫 변경에서 한 번 발동하고, 그 사이의 변경은 따로 알리지 않는다. 다시 읽으면 현재 값을 받는다. 클라이언트는 이벤트를 먼저 받고 그 뒤에 새 데이터를 본다.",
        "A one-time watch fires once; intermediate changes aren't reported separately, and the re-read returns the current value. Clients see the event before the new data."
      ],
      "concept": "watch-coalescing",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "jute.maxbuffer는 기본값(약 1MB)이다. 1.5MB 데이터로 setData를 하면?",
        "jute.maxbuffer is at its default (~1MB). A client calls setData with 1.5MB of data. Outcome?"
      ],
      "choices": [
        [
          "요청 크기 한도를 넘어 거부된다",
          "Rejected for exceeding the request size limit"
        ],
        [
          "자동으로 압축되어 저장된다",
          "Stored after automatic compression"
        ],
        [
          "앞 1MB만 저장되고 나머지는 잘린다",
          "The first 1MB is stored, the rest truncated"
        ],
        [
          "저장되지만 경고 로그만 남는다",
          "Stored with only a warning logged"
        ]
      ],
      "explanation": [
        "ZooKeeper는 데이터를 잘라 내거나 압축하지 않는다. 한도를 넘으면 실패하며, 한도는 모든 서버와 클라이언트에서 함께 다뤄야 하는 설정이다.",
        "ZooKeeper neither truncates nor compresses; oversize requests fail, and the limit must be handled consistently across servers and clients."
      ],
      "concept": "jute-maxbuffer-limit",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperAdmin.html"
    }
  ]
} satisfies AuthoredLesson;
