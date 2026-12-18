import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "ZooKeeper의 역할(znode, 세션, watch, 앙상블)을 구체적 차이로 구분한다.",
    "Recognize ZooKeeper roles (znodes, sessions, watches, ensemble) through concrete distinctions."
  ],
  "example": "create -e /workers/w1 \"host-a:8080\"\nstat /workers/w1  -> ephemeralOwner = 0x1000a2b3c4d0000",
  "questions": [
    {
      "prompt": [
        "모든 서비스가 200MB 모델 파일의 최신본을 알아야 한다. ZooKeeper를 쓰는 올바른 방식은?",
        "Every service must know the latest 200MB model file. How should ZooKeeper be used?"
      ],
      "choices": [
        [
          "파일은 별도 저장소에 두고, znode에는 위치와 버전만 저장한다",
          "Keep the file elsewhere; store only its location and version in a znode"
        ],
        [
          "파일을 1MB 조각으로 나눠 여러 znode에 저장한다",
          "Split the file into 1MB chunks across many znodes"
        ],
        [
          "jute.maxbuffer를 크게 올려 znode 하나에 저장한다",
          "Raise jute.maxbuffer and store it in one znode"
        ],
        [
          "파일을 임시 znode에 저장해 자동 정리되게 한다",
          "Store it in an ephemeral znode so it cleans up automatically"
        ]
      ],
      "explanation": [
        "znode는 작은 조정 데이터용이며 모든 쓰기가 쿼럼 복제·로그 기록된다. 조각 분할이나 한도 상향은 이 비용을 키울 뿐이다.",
        "Znodes hold small coordination data, and every write is quorum-replicated and logged. Chunking or raising the limit only multiplies that cost."
      ],
      "concept": "znode-small-data",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "워커가 죽거나 연결이 끊겨 세션이 만료되면 등록이 자동으로 사라져야 한다. 어떤 znode가 맞나?",
        "A worker's registration must disappear automatically when its session expires. Which znode type fits?"
      ],
      "choices": [
        [
          "임시(ephemeral) znode",
          "Ephemeral znode"
        ],
        [
          "영구(persistent) znode",
          "Persistent znode"
        ],
        [
          "영구 순차(persistent sequential) znode",
          "Persistent sequential znode"
        ],
        [
          "ACL이 world:anyone인 영구 znode",
          "Persistent znode with world:anyone ACL"
        ]
      ],
      "explanation": [
        "임시 znode는 만든 세션이 끝나면 삭제된다. 순차 여부나 ACL은 생명주기를 바꾸지 않는다.",
        "Ephemeral znodes are deleted when their creating session ends. Sequential flags and ACLs don't change lifecycle."
      ],
      "concept": "ephemeral-lifecycle",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "create -s /locks/lock- 로 순차 노드를 만들었다. 이름 뒤에 붙는 것은?",
        "A sequential node is created with prefix /locks/lock-. What is appended to the name?"
      ],
      "choices": [
        [
          "부모 노드가 관리하는 단조 증가 카운터(10자리, 0 채움)",
          "A monotonically increasing counter kept by the parent (10 digits, zero-padded)"
        ],
        [
          "생성한 세션 ID",
          "The creating session's ID"
        ],
        [
          "서버의 myid 값",
          "The server's myid value"
        ],
        [
          "생성 시각의 유닉스 타임스탬프",
          "The Unix timestamp of creation"
        ]
      ],
      "explanation": [
        "순차 번호는 같은 부모 아래에서 고유하고 증가한다. 세션 ID는 ephemeralOwner에 있지 이름에 붙지 않는다.",
        "Sequence numbers are unique and increasing within a parent. The session ID lives in ephemeralOwner, not the name."
      ],
      "concept": "sequential-znode-naming",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "getData로 표준 watch를 걸었고 첫 변경 알림을 받았다. 이후 변경도 알림받으려면?",
        "A standard watch set via getData fired on the first change. How does the client hear about later changes?"
      ],
      "choices": [
        [
          "다시 읽으면서 watch를 새로 등록한다",
          "Register a new watch, typically while re-reading"
        ],
        [
          "아무것도 안 해도 계속 알림이 온다",
          "Nothing; notifications keep arriving"
        ],
        [
          "세션을 새로 만들어야 한다",
          "It must create a new session"
        ],
        [
          "노드를 삭제했다가 다시 만든다",
          "Delete and recreate the node"
        ]
      ],
      "explanation": [
        "표준 watch는 한 번만 발동한다. 세션을 바꿀 필요는 없고, 읽을 때 watch를 다시 걸면 된다.",
        "Standard watches are one-time triggers. No new session is needed; re-set the watch when reading."
      ],
      "concept": "one-time-watch",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "클라이언트가 팔로워 서버에 연결해 getData를 호출했다. 읽은 값의 특성은?",
        "A client connected to a follower calls getData. What does the read reflect?"
      ],
      "choices": [
        [
          "그 서버의 로컬 상태로, 리더보다 약간 뒤처질 수 있다",
          "That server's local state, possibly slightly behind the leader"
        ],
        [
          "항상 리더를 거친 최신 커밋 값이다",
          "Always the newest committed value via the leader"
        ],
        [
          "쿼럼 과반의 서버에 물어 투표한 값이다",
          "A value voted on by a quorum of servers"
        ],
        [
          "마지막 스냅샷 시점의 값이다",
          "The value as of the last snapshot"
        ]
      ],
      "explanation": [
        "읽기는 연결된 서버가 로컬에서 처리한다. 쿼럼 합의는 쓰기에만 필요하므로 읽기는 빠르지만 잠시 오래된 값일 수 있다.",
        "Reads are served locally by the connected server. Quorum agreement applies to writes, so reads are fast but may be briefly stale."
      ],
      "concept": "local-reads",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperOver.html"
    },
    {
      "prompt": [
        "Observer 서버의 역할로 옳은 것은?",
        "Which describes an Observer server?"
      ],
      "choices": [
        [
          "앙상블 상태를 복제하지만 투표하지 않아 쿼럼 크기를 늘리지 않고 읽기를 확장한다",
          "Replicates state but doesn't vote, scaling reads without enlarging the quorum"
        ],
        [
          "리더 선출에 투표하지만 클라이언트는 받지 않는다",
          "Votes in elections but accepts no clients"
        ],
        [
          "리더가 죽으면 즉시 리더가 되는 대기 서버다",
          "A standby that instantly becomes leader on failure"
        ],
        [
          "쓰기를 직접 커밋해 리더 부하를 줄인다",
          "Commits writes itself to offload the leader"
        ]
      ],
      "explanation": [
        "Observer는 쓰기를 리더에 전달하고 커밋을 받아 적용할 뿐 투표하지 않는다. 그래서 리더가 될 수 없다.",
        "Observers forward writes to the leader and apply commits but never vote, so they cannot become leader."
      ],
      "concept": "observer-role",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperObservers.html"
    },
    {
      "prompt": [
        "/app/config 영구 znode에 대해 옳은 것은?",
        "Which is true of a persistent znode /app/config?"
      ],
      "choices": [
        [
          "데이터를 가지면서 동시에 자식 znode도 가질 수 있다",
          "It can hold data and also have child znodes"
        ],
        [
          "데이터 또는 자식 중 하나만 가질 수 있다",
          "It may hold either data or children, not both"
        ],
        [
          "자식을 가지려면 디렉터리 타입으로 만들어야 한다",
          "It must be created as a directory type to have children"
        ],
        [
          "경로 이름을 rename으로 바꿀 수 있다",
          "Its path can be changed with a rename operation"
        ]
      ],
      "explanation": [
        "ZooKeeper 네임스페이스는 파일과 디렉터리를 구분하지 않는다. 영구 znode는 데이터와 자식을 함께 가질 수 있고, rename 연산은 없다.",
        "The namespace has no file/directory split. Persistent znodes can carry data and children, and there is no rename operation."
      ],
      "concept": "hierarchical-namespace",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperOver.html"
    },
    {
      "prompt": [
        "/secure에 제한 ACL을 걸었다. 이후 열린 ACL로 만든 /secure/token은 보호되는가?",
        "/secure has a restrictive ACL. A child /secure/token is created with an open ACL. Is it protected?"
      ],
      "choices": [
        [
          "아니다. ACL은 노드마다 따로 적용되며 자식에 상속되지 않는다",
          "No. ACLs apply per node and are not inherited"
        ],
        [
          "그렇다. 부모 ACL이 자식에 상속된다",
          "Yes. The parent's ACL is inherited"
        ],
        [
          "그렇다. 부모 READ 권한 없이는 경로를 탐색할 수 없다",
          "Yes. Without parent READ the path can't be traversed"
        ],
        [
          "자식 생성 자체가 항상 거부된다",
          "Creating the child is always rejected"
        ]
      ],
      "explanation": [
        "ACL은 재귀적이지 않다. 경로를 아는 클라이언트는 부모 권한과 상관없이 자식의 ACL로 접근할 수 있다.",
        "ACLs are not recursive. A client that knows the path is checked only against the child's own ACL."
      ],
      "concept": "acl-not-recursive",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "stat 결과가 ephemeralOwner = 0x0 이다. 의미는?",
        "stat shows ephemeralOwner = 0x0. What does it mean?"
      ],
      "choices": [
        [
          "임시 노드가 아닌 영구 노드다",
          "The znode is not ephemeral (it is persistent)"
        ],
        [
          "소유 세션이 방금 만료되었다",
          "Its owning session just expired"
        ],
        [
          "슈퍼유저가 만든 노드다",
          "It was created by the superuser"
        ],
        [
          "세션 0번이 만든 임시 노드다",
          "It is ephemeral, owned by session 0"
        ]
      ],
      "explanation": [
        "ephemeralOwner는 임시 노드일 때만 소유 세션 ID를 담고, 아니면 0이다. 세션이 만료되면 임시 노드는 아예 사라진다.",
        "ephemeralOwner holds the owner session ID only for ephemeral nodes; otherwise it is zero. An expired session's ephemeral node is deleted outright."
      ],
      "concept": "stat-ephemeral-owner",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "앙상블에서 쓰기 요청이 커밋되는 조건은?",
        "When is a write committed in a ZooKeeper ensemble?"
      ],
      "choices": [
        [
          "리더를 통해 정렬된 후 투표 서버의 과반(쿼럼)이 수락했을 때",
          "After the leader orders it and a majority (quorum) of voting servers accepts it"
        ],
        [
          "클라이언트가 연결된 서버가 디스크에 기록했을 때",
          "When the client's connected server writes it to disk"
        ],
        [
          "모든 서버가 빠짐없이 수락했을 때",
          "When every server accepts it"
        ],
        [
          "Observer를 포함한 서버 절반이 수락했을 때",
          "When half the servers, including observers, accept it"
        ]
      ],
      "explanation": [
        "쓰기는 리더로 전달되어 순서가 정해지고 과반 투표로 커밋된다. 전원 동의는 필요 없고, Observer는 투표하지 않는다.",
        "Writes are forwarded to the leader, ordered, and committed by majority vote. Unanimity isn't needed, and observers don't vote."
      ],
      "concept": "quorum-commit",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperInternals.html"
    }
  ]
} satisfies AuthoredLesson;
