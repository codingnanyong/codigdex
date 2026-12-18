import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "가용성·일관성·운영 제약을 함께 따져 실행 가능한 ZooKeeper 설계와 검증 방법을 고른다.",
    "Weigh availability, consistency, and operational constraints to choose an actionable ZooKeeper plan and its verification."
  ],
  "example": "| need              | constraint             |\n| leader for 50 pods| no herd on failover    |\n| 3 data centers    | survive 1 DC loss      |\n| remote reads      | keep write latency     |",
  "questions": [
    {
      "prompt": [
        "50개 인스턴스 중 리더 하나를 뽑아야 한다. 리더가 죽었을 때 50개가 한꺼번에 깨어나는 일(herd)을 피해야 한다. 계획과 검증은?",
        "50 instances need one leader, and failover must avoid waking all 50 at once (herd). Plan and verification?"
      ],
      "choices": [
        [
          "임시 순차 노드를 만들고 가장 작은 번호가 리더가 되며, 각자 바로 앞 노드만 watch한다. 리더를 종료해 후속자 하나만 알림받는지 확인한다",
          "Ephemeral sequential nodes; smallest leads; each watches only its predecessor. Kill the leader and confirm only its successor is notified"
        ],
        [
          "모두 /election에 getChildren watch를 걸고 변경마다 최소값을 계산한다",
          "All watch /election with getChildren and recompute the minimum on each change"
        ],
        [
          "영구 노드 /leader를 먼저 만드는 쪽이 리더가 되고, 리더가 종료 시 지운다",
          "First to create persistent /leader wins and deletes it on shutdown"
        ],
        [
          "모두 1초마다 /leader를 폴링한다",
          "All poll /leader every second"
        ]
      ],
      "explanation": [
        "모두가 getChildren watch를 걸면 변경마다 전원이 깨어난다. 영구 노드는 리더가 비정상 종료하면 남아 버린다. 폴링은 부하만 늘린다.",
        "A shared children watch wakes everyone; a persistent node is left behind on a crash; polling only adds load."
      ],
      "concept": "leader-election-recipe",
      "reference": "https://zookeeper.apache.org/doc/current/recipes.html"
    },
    {
      "prompt": [
        "투표 서버 5대를 데이터센터(DC) 3곳에 배치한다. 어느 DC 하나를 잃어도 쓰기를 계속해야 한다. 배치와 검증은?",
        "Place 5 voting servers across 3 data centers so losing any one DC keeps writes working. Placement and verification?"
      ],
      "choices": [
        [
          "2/2/1로 배치하고 DC마다 차단 훈련을 해서 남은 3대 이상이 쿼럼을 유지하는지 확인한다",
          "Place 2/2/1 and run a blackout drill per DC, confirming ≥3 remain in quorum"
        ],
        [
          "3/2/0으로 배치하고 주 DC 장애만 시험한다",
          "Place 3/2/0 and test only the primary DC"
        ],
        [
          "5대를 한 DC에 두고 나머지 DC에는 Observer를 둔다",
          "Put all 5 in one DC with observers elsewhere"
        ],
        [
          "4/1/0으로 배치해 주 DC 지연을 최소화한다",
          "Place 4/1/0 to minimize primary-DC latency"
        ]
      ],
      "explanation": [
        "2/2/1이면 어느 DC를 잃어도 3대 이상이 남는다. 다른 배치는 3대 이상이 있는 DC를 잃으면 쿼럼이 깨지고, Observer는 투표하지 않는다.",
        "With 2/2/1, any single DC loss leaves ≥3. The others lose quorum with their big DC, and observers don't vote."
      ],
      "concept": "multi-dc-quorum",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperAdmin.html"
    },
    {
      "prompt": [
        "원격 리전에 읽기 클라이언트가 많다. 쓰기 지연을 늘리지 않고 그 리전의 읽기를 확장하려면? 검증은?",
        "A remote region has many read clients. How can reads scale there without raising write latency? Verification?"
      ],
      "choices": [
        [
          "원격 리전에 Observer를 추가하고, 쓰기 지연은 그대로인 채 읽기 연결이 옮겨 갔는지 측정한다",
          "Add observers in the remote region; measure that write latency is unchanged and reads moved"
        ],
        [
          "원격 리전에 투표 서버 2대를 추가한다",
          "Add two voting servers in the remote region"
        ],
        [
          "리더를 원격 리전으로 옮긴다",
          "Move the leader to the remote region"
        ],
        [
          "원격 클라이언트마다 매 읽기 전에 sync를 호출한다",
          "Have remote clients call sync before every read"
        ]
      ],
      "explanation": [
        "원격 투표 서버는 쿼럼 커밋에 WAN 왕복을 더한다. Observer는 투표 없이 읽기를 처리한다. 매번 sync를 부르면 지연만 늘어난다.",
        "Remote voters add WAN round-trips to commits; observers serve reads without voting. Syncing every read adds latency."
      ],
      "concept": "observers-remote-reads",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperObservers.html"
    },
    {
      "prompt": [
        "DB 호스트와 포트는 항상 함께 바뀌어야 한다. 클라이언트가 둘이 섞인 상태를 보면 안 되고 변경을 놓쳐도 안 된다. 설계는?",
        "DB host and port must change together; clients must never see a mix or miss a change. Design?"
      ],
      "choices": [
        [
          "두 값을 한 znode에 담고(또는 multi로 함께 갱신), 클라이언트는 읽을 때마다 watch를 다시 등록하며 version으로 적용 여부를 판단한다",
          "Keep both in one znode (or update via multi); clients re-watch on each read and apply by version"
        ],
        [
          "두 znode를 순서대로 setData하고 각각 watch한다",
          "setData two znodes sequentially and watch each"
        ],
        [
          "두 값을 임시 노드에 둔다",
          "Keep them in ephemeral nodes"
        ],
        [
          "클라이언트가 10초마다 두 노드를 폴링한다",
          "Clients poll both nodes every 10s"
        ]
      ],
      "explanation": [
        "따로 갱신하면 두 쓰기 사이에 섞인 상태가 보인다. 폴링은 늦고 부하가 크다. 단일 znode 읽기는 데이터 전체를 원자적으로 돌려준다.",
        "Separate updates expose a mixed state between writes; polling is slow and costly. A single-znode read is atomic."
      ],
      "concept": "atomic-config-update",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "서비스 디스커버리에서 인스턴스는 임시 노드로 등록하고 클라이언트는 목록을 watch한다. 세션 만료 뒤 인스턴스가 목록에서 계속 빠져 있는 문제를 막으려면?",
        "Service discovery: instances register ephemeral nodes; clients watch the list. How do you stop instances staying missing after session expiry?"
      ],
      "choices": [
        [
          "Expired를 받으면 새 세션을 만들어 임시 노드를 다시 생성하고, 세션 강제 만료 시험으로 재등록을 확인한다",
          "On Expired, open a new session and recreate the ephemeral node; test by forcing expiry"
        ],
        [
          "등록을 영구 노드로 바꾼다",
          "Switch registrations to persistent nodes"
        ],
        [
          "세션 타임아웃을 최대로 늘려 만료가 없게 한다",
          "Max out the timeout so expiry never happens"
        ],
        [
          "클라이언트가 목록에 없는 인스턴스도 계속 호출한다",
          "Clients keep calling instances absent from the list"
        ]
      ],
      "explanation": [
        "만료된 세션은 되살릴 수 없으므로 앱이 다시 등록해야 한다. 영구 노드는 죽은 인스턴스를 남기고, 긴 타임아웃은 장애 감지만 늦춘다.",
        "Expired sessions can't be revived, so the app must re-register. Persistent nodes leave dead entries; long timeouts delay failure detection."
      ],
      "concept": "rejoin-after-expiry",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "3대 앙상블의 설정 변경을 무중단으로 적용해야 한다. 재시작 계획과 검증은?",
        "A 3-server ensemble needs a config change applied without downtime. Restart plan and verification?"
      ],
      "choices": [
        [
          "한 번에 한 대씩 재시작하고, 그 서버가 stat/mntr에서 follower/leader로 다시 합류한 것을 확인한 뒤 다음 서버로 넘어간다",
          "Restart one server at a time, confirming via stat/mntr it rejoined as follower/leader before the next"
        ],
        [
          "세 대를 동시에 재시작한다",
          "Restart all three at once"
        ],
        [
          "두 대를 함께 재시작한 뒤 마지막 한 대를 한다",
          "Restart two together, then the last"
        ],
        [
          "ruok가 imok를 반환하면 바로 다음 서버를 재시작한다",
          "Move on as soon as ruok returns imok"
        ]
      ],
      "explanation": [
        "3대 중 2대가 동시에 내려가면 쿼럼이 깨진다. imok는 서버가 쿼럼에 다시 합류했다는 증거가 아니다.",
        "Two down of three breaks quorum, and imok doesn't prove the server rejoined the quorum."
      ],
      "concept": "rolling-restart",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperAdmin.html"
    },
    {
      "prompt": [
        "여러 팀이 한 앙상블을 공유한다. 각 팀은 자기 경로만 써야 한다. 설계와 검증은?",
        "Several teams share one ensemble; each must only touch its own subtree. Design and verification?"
      ],
      "choices": [
        [
          "팀별 chroot 경로를 쓰고 노드마다 ACL을 지정해 생성하며, getAcl과 다른 자격 증명의 접근이 NoAuth인지로 확인한다",
          "Use per-team chroots, create every node with an explicit ACL; verify with getAcl and NoAuth for other credentials"
        ],
        [
          "팀 루트 노드에만 ACL을 걸면 하위가 보호된다",
          "An ACL on each team root protects everything below"
        ],
        [
          "chroot만으로 다른 팀 접근이 차단된다",
          "chroot alone blocks other teams"
        ],
        [
          "팀마다 다른 세션 타임아웃을 준다",
          "Give each team a different session timeout"
        ]
      ],
      "explanation": [
        "chroot는 경로를 편하게 해 줄 뿐 보안 경계가 아니다. ACL은 상속되지 않으므로 노드마다 지정해야 한다.",
        "chroot is a path convenience, not a security boundary, and ACLs aren't inherited, so set them per node."
      ],
      "concept": "multi-tenant-acl",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "팀이 초당 수만 건의 작업 이벤트를 각각 znode로 만들고 지우려 한다. 쓰기 지연이 급증했다. 실행 가능한 계획은?",
        "A team creates and deletes a znode per job event at tens of thousands per second; write latency spikes. Actionable plan?"
      ],
      "choices": [
        [
          "ZooKeeper에는 소유권·리더·설정 같은 조정 상태만 두고 이벤트 본문은 별도 데이터 경로로 옮긴 뒤, 쓰기 속도와 지연을 다시 측정한다",
          "Keep only coordination state (ownership, leader, config) in ZooKeeper, move event bodies to a separate data path, then re-measure write rate and latency"
        ],
        [
          "투표 서버를 9대로 늘려 쓰기 처리량을 높인다",
          "Grow to 9 voters to raise write throughput"
        ],
        [
          "모든 이벤트를 multi 하나로 묶는다",
          "Batch every event in one multi"
        ],
        [
          "sync 호출을 늘려 지연을 줄인다",
          "Add more sync calls to cut latency"
        ]
      ],
      "explanation": [
        "모든 쓰기는 리더를 거쳐 쿼럼 커밋과 fsync를 거친다. 투표 서버를 늘리면 오히려 커밋 비용이 커진다. 거대한 multi도 요청 크기 한도에 걸린다.",
        "Every write goes through the leader, quorum and fsync; more voters raise commit cost, and huge multis hit request-size limits."
      ],
      "concept": "write-heavy-misuse",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperOver.html"
    },
    {
      "prompt": [
        "배치 작업은 워커 10개가 준비되어야 시작한다. 준비 후 죽은 워커는 수에서 빠져야 한다. 설계와 검증은?",
        "A batch must start only when 10 workers are ready, and a worker that dies afterward must stop counting. Design and verification?"
      ],
      "choices": [
        [
          "각 워커가 /barrier/job 아래 임시 자식을 만들고, 조정자가 getChildren watch로 10개가 되면 시작한다. 워커 하나를 종료해 자식이 사라지는지 확인한다",
          "Each worker creates an ephemeral child under /barrier/job; a coordinator watches getChildren and starts at 10; kill a worker to confirm its child disappears"
        ],
        [
          "워커들이 공유 카운터 znode를 1씩 올린다",
          "Workers increment a shared counter znode"
        ],
        [
          "각 워커가 영구 자식을 만든다",
          "Each worker creates a persistent child"
        ],
        [
          "조정자가 워커 서버에 ruok를 보낸다",
          "The coordinator sends ruok to worker hosts"
        ]
      ],
      "explanation": [
        "카운터와 영구 노드는 워커가 죽어도 줄지 않는다. ruok는 ZooKeeper 서버용 명령이라 워커 상태를 알려 주지 않는다. 임시 자식은 세션이 끝나면 자동으로 빠진다.",
        "Counters and persistent nodes don't shrink when a worker dies; ruok checks ZooKeeper servers, not workers. Ephemeral children drop out with the session."
      ],
      "concept": "barrier-recipe",
      "reference": "https://zookeeper.apache.org/doc/current/recipes.html"
    },
    {
      "prompt": [
        "쿼럼 상실 위험을 사람보다 먼저 알아채는 모니터링 계획은?",
        "Which monitoring plan detects quorum risk before users notice?"
      ],
      "choices": [
        [
          "각 서버의 mntr에서 server_state를 수집하고, 리더의 동기화된 팔로워 수가 과반 유지선에 가까워지면 경보한다. 팔로워 하나를 멈춰 경보를 시험한다",
          "Collect server_state from each server's mntr and alert when the leader's synced-follower count nears the majority threshold; test by stopping one follower"
        ],
        [
          "프로세스가 죽었을 때만 경보한다",
          "Alert only when a process dies"
        ],
        [
          "znode 개수가 줄면 경보한다",
          "Alert when znode count drops"
        ],
        [
          "클라이언트 오류율만 본다",
          "Watch only client error rates"
        ]
      ],
      "explanation": [
        "프로세스가 살아 있어도 쿼럼 밖일 수 있다. 클라이언트 오류는 이미 장애가 난 뒤의 신호다. mntr 상태와 동기화 팔로워 수를 보면 장애 전에 여유가 얼마 남았는지 알 수 있다.",
        "Live processes can sit outside the quorum, and client errors lag the outage; mntr state and synced followers show margin before failure."
      ],
      "concept": "quorum-monitoring",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperAdmin.html"
    }
  ]
} satisfies AuthoredLesson;
