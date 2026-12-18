import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 설정·숫자·호출 순서로 ZooKeeper의 실제 결과를 예측한다.",
    "Predict ZooKeeper outcomes from small configs, numbers, and call sequences."
  ],
  "example": "tickTime=2000\ninitLimit=10\nsyncLimit=5\nserver.1=zk1:2888:3888\nserver.2=zk2:2888:3888\nserver.3=zk3:2888:3888",
  "questions": [
    {
      "prompt": [
        "투표 서버 5대와 Observer 2대로 구성했다. 쓰기를 계속하려면 투표 서버가 최대 몇 대까지 동시에 실패해도 되나?",
        "An ensemble has 5 voting servers and 2 observers. How many voters can fail at once while writes continue?"
      ],
      "choices": [
        [
          "2대",
          "2"
        ],
        [
          "3대",
          "3"
        ],
        [
          "1대",
          "1"
        ],
        [
          "4대",
          "4"
        ]
      ],
      "explanation": [
        "쿼럼은 투표 서버 5대 중 3대다. Observer는 투표하지 않으므로 허용 실패 수를 늘리지 못한다.",
        "Quorum is 3 of 5 voters. Observers don't vote, so they don't raise fault tolerance."
      ],
      "concept": "quorum-sizing-observers",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperObservers.html"
    },
    {
      "prompt": [
        "3대 앙상블을 4대로 늘려 2대 동시 실패를 견디려 한다. 결과는?",
        "A team grows a 3-server ensemble to 4 so it can survive 2 simultaneous failures. Result?"
      ],
      "choices": [
        [
          "여전히 1대만 견딘다. 쿼럼이 3이 되기 때문이다",
          "Still tolerates only 1; quorum becomes 3"
        ],
        [
          "2대 실패를 견딘다",
          "Tolerates 2 failures"
        ],
        [
          "0대만 견딘다. 짝수는 동작하지 않는다",
          "Tolerates 0; even sizes don't run"
        ],
        [
          "2대 실패 시 읽기 전용으로 전환된다",
          "Switches to read-only after 2 failures"
        ]
      ],
      "explanation": [
        "4대의 과반은 3이므로 1대만 잃을 수 있다. 짝수 구성도 동작은 하지만, 서버만 늘고 허용 실패 수는 그대로다.",
        "Majority of 4 is 3, so only one may fail. Even sizes work but add a server without adding tolerance."
      ],
      "concept": "even-ensemble-size",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperAdmin.html"
    },
    {
      "prompt": [
        "tickTime=2000이고 세션 타임아웃 최소·최대값은 기본값이다. 클라이언트가 60000ms를 요청하면 협상 결과는?",
        "tickTime=2000 with default min/max session timeouts. A client requests 60000 ms. Negotiated value?"
      ],
      "choices": [
        [
          "40000ms",
          "40000 ms"
        ],
        [
          "60000ms",
          "60000 ms"
        ],
        [
          "4000ms",
          "4000 ms"
        ],
        [
          "20000ms",
          "20000 ms"
        ]
      ],
      "explanation": [
        "기본 범위는 2×tickTime부터 20×tickTime까지, 즉 4초~40초다. 상한을 넘는 요청은 40초로 낮춰진다.",
        "Defaults bound timeouts to 2×tickTime–20×tickTime (4s–40s). Requests above the max are capped at 40s."
      ],
      "concept": "session-timeout-negotiation",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperAdmin.html"
    },
    {
      "prompt": [
        "/locks 아래 마지막 순차 자식이 lock-0000000007이다. 그 뒤 다른 자식 변경 없이 같은 접두어로 순차 생성하면 이름은?",
        "The last sequential child under /locks is lock-0000000007. With no other child changes, what name does the next sequential create get?"
      ],
      "choices": [
        [
          "lock-0000000008",
          "lock-0000000008"
        ],
        [
          "lock-8",
          "lock-8"
        ],
        [
          "lock-0000000007-1",
          "lock-0000000007-1"
        ],
        [
          "lock-0000000000",
          "lock-0000000000"
        ]
      ],
      "explanation": [
        "순차 번호는 부모의 카운터를 따라 1 증가하고 10자리로 0을 채운다. 0부터 다시 시작하지 않는다.",
        "The parent's counter increments by one and is zero-padded to 10 digits; it doesn't restart."
      ],
      "concept": "sequential-counter",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "A가 version 4를 읽었다. 그 사이 B가 setData로 version 5를 만들었다. A가 setData(path, data, 4)를 호출하면?",
        "Client A read version 4. Client B then set data, making version 5. A calls setData(path, data, 4). Outcome?"
      ],
      "choices": [
        [
          "BadVersion 오류로 실패하고 데이터는 그대로다",
          "Fails with BadVersion; data unchanged"
        ],
        [
          "성공하고 version은 6이 된다",
          "Succeeds; version becomes 6"
        ],
        [
          "A의 값이 저장되고 version은 4로 되돌아간다",
          "A's value is stored and version reverts to 4"
        ],
        [
          "두 값이 병합된다",
          "Both values are merged"
        ]
      ],
      "explanation": [
        "조건부 쓰기는 기대 version이 현재 version과 같을 때만 성공한다. 그래서 늦게 온 덮어쓰기를 막는다.",
        "Conditional writes succeed only if the expected version matches, preventing lost updates."
      ],
      "concept": "conditional-version",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "multi로 [create /a, create /a/b, setData /missing]를 실행했다. /missing은 없다. /a는?",
        "multi runs [create /a, create /a/b, setData /missing]; /missing does not exist. What about /a?"
      ],
      "choices": [
        [
          "만들어지지 않는다. multi 전체가 실패한다",
          "Not created; the whole multi fails"
        ],
        [
          "/a와 /a/b만 만들어진다",
          "/a and /a/b are created"
        ],
        [
          "/a만 만들어진다",
          "Only /a is created"
        ],
        [
          "/missing이 자동 생성된 뒤 모두 성공한다",
          "/missing is auto-created and all succeed"
        ]
      ],
      "explanation": [
        "multi는 원자적이라 하나라도 실패하면 전체가 적용되지 않는다. setData가 노드를 만들어 주지도 않는다.",
        "multi is atomic: one failure aborts all. setData never creates nodes."
      ],
      "concept": "multi-atomicity",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "위 예시(tickTime=2000, initLimit=10)에서 팔로워가 리더에 연결해 동기화를 마쳐야 하는 시간 한도는?",
        "Using the example (tickTime=2000, initLimit=10), how long may a follower take to connect and sync with the leader?"
      ],
      "choices": [
        [
          "20초",
          "20 seconds"
        ],
        [
          "10초",
          "10 seconds"
        ],
        [
          "2초",
          "2 seconds"
        ],
        [
          "10분",
          "10 minutes"
        ]
      ],
      "explanation": [
        "initLimit은 밀리초가 아니라 tick 단위다. 10 × 2000ms = 20초다.",
        "initLimit is measured in ticks, not ms: 10 × 2000 ms = 20 s."
      ],
      "concept": "init-limit-ticks",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperAdmin.html",
      "includeExample": true
    },
    {
      "prompt": [
        "연결 문자열이 \"zk1:2181,zk2:2181/app\"이다. 클라이언트가 create /locks를 하면 실제 경로는?",
        "Connect string is \"zk1:2181,zk2:2181/app\". The client calls create /locks. Actual server path?"
      ],
      "choices": [
        [
          "/app/locks",
          "/app/locks"
        ],
        [
          "/locks",
          "/locks"
        ],
        [
          "/zk2:2181/app/locks",
          "/zk2:2181/app/locks"
        ],
        [
          "경로 형식 오류로 실패한다",
          "Fails as a malformed path"
        ]
      ],
      "explanation": [
        "연결 문자열 끝의 경로는 chroot라서 모든 경로가 /app 기준으로 해석된다. 클라이언트 코드에서는 /locks로 보인다.",
        "The trailing path is a chroot; all paths resolve under /app while the client still sees /locks."
      ],
      "concept": "chroot-connect-string",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "/jobs/42가 없을 때 exists(\"/jobs/42\", watch=true)를 호출했다. 이후 다른 클라이언트가 그 노드를 만들면?",
        "exists(\"/jobs/42\", watch=true) is called while the node is absent. Another client then creates it. What happens?"
      ],
      "choices": [
        [
          "watch가 NodeCreated 이벤트로 발동한다",
          "The watch fires with NodeCreated"
        ],
        [
          "노드가 없었으므로 watch가 등록되지 않았다",
          "No watch was registered since the node was absent"
        ],
        [
          "NodeDataChanged 이벤트가 온다",
          "A NodeDataChanged event arrives"
        ],
        [
          "NodeChildrenChanged 이벤트가 온다",
          "A NodeChildrenChanged event arrives"
        ]
      ],
      "explanation": [
        "exists는 없는 노드에도 watch를 걸 수 있고, 생성 시 NodeCreated가 발동한다. getData는 없는 노드에 watch를 걸 수 없다.",
        "exists can watch an absent node and fires NodeCreated on creation; getData cannot watch a missing node."
      ],
      "concept": "exists-watch-created",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "/workers에 getChildren watch를 걸었다. 이후 /workers/w1의 데이터만 setData로 바뀌면?",
        "A getChildren watch is set on /workers. Then only /workers/w1's data changes via setData. What fires?"
      ],
      "choices": [
        [
          "아무 watch도 발동하지 않는다",
          "No watch fires"
        ],
        [
          "NodeChildrenChanged가 발동한다",
          "NodeChildrenChanged fires"
        ],
        [
          "/workers에 NodeDataChanged가 발동한다",
          "NodeDataChanged fires on /workers"
        ],
        [
          "/workers/w1에 NodeDataChanged가 발동한다",
          "NodeDataChanged fires on /workers/w1"
        ]
      ],
      "explanation": [
        "자식 watch는 자식이 추가·삭제될 때만 발동한다. 자식 데이터 변경을 보려면 그 자식에 getData watch가 따로 있어야 한다.",
        "Child watches fire on child creation/deletion only. Observing w1's data requires its own getData watch."
      ],
      "concept": "children-watch-scope",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    }
  ]
} satisfies AuthoredLesson;
