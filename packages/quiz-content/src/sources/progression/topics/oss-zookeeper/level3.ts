import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "오류 코드·로그·명령 출력 같은 증거로 ZooKeeper 문제를 진단한다.",
    "Diagnose ZooKeeper problems from concrete evidence: error codes, logs, and command output."
  ],
  "example": "[zk: zk1:2181] delete /app/jobs\nNode not empty: /app/jobs   (KeeperErrorCode = NotEmpty)",
  "questions": [
    {
      "prompt": [
        "delete /app/jobs가 KeeperErrorCode = NotEmpty로 실패했다. 가장 직접적인 원인은?",
        "delete /app/jobs fails with KeeperErrorCode = NotEmpty. Most direct cause?"
      ],
      "choices": [
        [
          "/app/jobs에 아직 자식 znode가 있다",
          "/app/jobs still has child znodes"
        ],
        [
          "/app/jobs에 데이터가 남아 있다",
          "/app/jobs still holds data"
        ],
        [
          "다른 세션이 /app/jobs를 잠갔다",
          "Another session locked /app/jobs"
        ],
        [
          "버전 불일치다",
          "A version mismatch"
        ]
      ],
      "explanation": [
        "delete는 자식이 없는 노드만 지운다. 데이터가 있는 것은 상관없고, 버전 불일치는 BadVersion으로 따로 보고된다.",
        "delete only removes nodes without children; data doesn't block it, and a version mismatch reports BadVersion."
      ],
      "concept": "delete-not-empty",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "create /workers/w1/task가 NoChildrenForEphemerals로 실패했다. 증거가 가리키는 것은?",
        "create /workers/w1/task fails with NoChildrenForEphemerals. What does the evidence point to?"
      ],
      "choices": [
        [
          "부모 /workers/w1이 임시 znode다",
          "The parent /workers/w1 is ephemeral"
        ],
        [
          "/workers/w1/task가 이미 있다",
          "/workers/w1/task already exists"
        ],
        [
          "부모 노드가 없다",
          "The parent doesn't exist"
        ],
        [
          "클라이언트에 CREATE 권한이 없다",
          "The client lacks CREATE permission"
        ]
      ],
      "explanation": [
        "임시 znode는 자식을 가질 수 없다. 노드가 이미 있으면 NodeExists, 부모가 없으면 NoNode, 권한이 없으면 NoAuth로 보고된다.",
        "Ephemeral znodes cannot have children. Existing node → NodeExists, missing parent → NoNode, permission → NoAuth."
      ],
      "concept": "ephemeral-no-children",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "create /app/config/db가 NoNode로 실패했다. ls /app은 [] 이다. 원인은?",
        "create /app/config/db fails with NoNode; ls /app returns []. Cause?"
      ],
      "choices": [
        [
          "부모 /app/config가 없고, 부모는 자동으로 만들어지지 않는다",
          "Parent /app/config is missing, and parents aren't auto-created"
        ],
        [
          "db 노드가 이미 다른 경로에 있다",
          "db already exists elsewhere"
        ],
        [
          "/app의 ACL이 쓰기를 막았다",
          "/app's ACL blocks writes"
        ],
        [
          "세션이 만료되었다",
          "The session expired"
        ]
      ],
      "explanation": [
        "create는 바로 위 부모가 있어야 한다. ls /app이 비어 있으므로 /app/config가 없다는 증거다. ACL 거부나 세션 만료는 각각 다른 오류 코드로 나온다.",
        "create requires the immediate parent; the empty ls proves /app/config is absent. ACL and session issues have different codes."
      ],
      "concept": "no-node-parent",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "echo stat | nc zk2 2181 이 \"This ZooKeeper instance is not currently serving requests\"를 반환한다. 무엇을 확인해야 하나?",
        "echo stat | nc zk2 2181 returns \"This ZooKeeper instance is not currently serving requests\". What should be checked?"
      ],
      "choices": [
        [
          "zk2가 쿼럼에 참여하지 못한 상태이므로 피어 연결과 리더 선출 상태를 본다",
          "zk2 isn't in an active quorum; check peer connectivity and election state"
        ],
        [
          "클라이언트 포트 2181이 잘못 설정되었다",
          "Client port 2181 is misconfigured"
        ],
        [
          "zk2의 디스크가 가득 찼다고 단정한다",
          "Conclude zk2's disk is full"
        ],
        [
          "stat 명령이 화이트리스트에 없어 거부되었다",
          "stat isn't whitelisted and was refused"
        ]
      ],
      "explanation": [
        "응답이 왔으므로 포트는 열려 있고 명령도 실행됐다. 이 메시지는 서버가 쿼럼에 속하지 못했음을 뜻한다. 디스크 문제는 이 증거만으로는 판단할 수 없다.",
        "A reply proves the port and command work. The message means the server isn't part of a quorum; disk is unsupported by this evidence."
      ],
      "concept": "not-serving-quorum",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperAdmin.html"
    },
    {
      "prompt": [
        "모니터링이 ruok에 imok를 받는데도 클라이언트 요청은 실패한다. 증거 해석으로 옳은 것은?",
        "Monitoring gets imok from ruok, yet client requests fail. Correct reading of the evidence?"
      ],
      "choices": [
        [
          "imok는 프로세스 동작만 뜻하고 쿼럼 참여를 보장하지 않으므로 stat/mntr의 서버 상태를 확인한다",
          "imok only means the process runs, not quorum membership; check server state via stat/mntr"
        ],
        [
          "imok이므로 서버는 정상이고 클라이언트 코드만 문제다",
          "imok proves the server is healthy; only client code is at fault"
        ],
        [
          "imok는 리더임을 뜻한다",
          "imok means it is the leader"
        ],
        [
          "imok는 모든 팔로워가 동기화되었음을 뜻한다",
          "imok means all followers are synced"
        ]
      ],
      "explanation": [
        "ruok는 서버가 오류 없이 실행 중인지만 확인한다. 쿼럼 참여나 리더 여부는 알려 주지 않는다.",
        "ruok checks only that the server runs in a non-error state; it says nothing about quorum or leadership."
      ],
      "concept": "ruok-limits",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperAdmin.html"
    },
    {
      "prompt": [
        "경합이 심할 때 읽기-수정-쓰기 루프의 setData가 BadVersion으로 자주 실패한다. 진단은?",
        "Under contention, a read-modify-write loop's setData often fails with BadVersion. Diagnosis?"
      ],
      "choices": [
        [
          "읽은 뒤 쓰기 전에 다른 클라이언트가 갱신했으므로 다시 읽고 재시도해야 한다",
          "Another client updated between read and write; re-read and retry"
        ],
        [
          "znode 데이터가 손상되었다",
          "The znode data is corrupted"
        ],
        [
          "세션이 만료되어 버전이 초기화되었다",
          "The session expired and reset versions"
        ],
        [
          "버전은 -1만 허용된다",
          "Only version -1 is allowed"
        ]
      ],
      "explanation": [
        "BadVersion은 낙관적 동시성 제어가 정상 동작한 결과다. 데이터 손상이나 세션 문제가 아니라 다른 클라이언트가 먼저 썼다는 뜻이다.",
        "BadVersion is optimistic concurrency working as designed, not corruption or a session issue."
      ],
      "concept": "badversion-contention",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "세션 타임아웃은 30초다. 로그에 50초 GC 정지 뒤 Expired 이벤트가 찍혔고, 리더의 임시 노드가 사라졌다. 결론은?",
        "Session timeout is 30s. Logs show a 50s GC pause followed by an Expired event; the leader's ephemeral node vanished. Conclusion?"
      ],
      "choices": [
        [
          "세션이 만료되어 임시 노드가 삭제됐으므로 새 세션을 만들고 다시 등록해야 한다",
          "The session expired and its ephemerals were deleted; open a new session and re-register"
        ],
        [
          "다른 클라이언트가 노드를 지웠다",
          "Another client deleted the node"
        ],
        [
          "재연결하면 같은 세션으로 노드가 복구된다",
          "Reconnecting will restore the node in the same session"
        ],
        [
          "ZooKeeper 데이터가 유실되었다",
          "ZooKeeper lost data"
        ]
      ],
      "explanation": [
        "Expired 이벤트가 직접적인 증거다. 만료된 세션은 되살릴 수 없으므로 새 세션이 필요하다. 임시 노드 삭제는 데이터 유실이 아니라 설계된 동작이다.",
        "The Expired event is direct evidence. Expired sessions can't be revived, and ephemeral deletion is designed behavior, not data loss."
      ],
      "concept": "session-expired-ephemeral",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "설정 감시 코드가 시작할 때 getData(watch=true)를 한 번만 호출한다. 첫 변경은 반영되지만 이후 변경은 놓친다. 원인은?",
        "Config code calls getData(watch=true) once at startup. It reacts to the first change but misses later ones. Cause?"
      ],
      "choices": [
        [
          "표준 watch는 일회성인데 이벤트 처리 후 다시 등록하지 않았다",
          "Standard watches are one-time and the code never re-registers"
        ],
        [
          "watch 이벤트가 서버에서 유실된다",
          "The server drops watch events"
        ],
        [
          "노드 version이 overflow되었다",
          "The node version overflowed"
        ],
        [
          "getChildren으로 감시해야 한다",
          "It should watch with getChildren instead"
        ]
      ],
      "explanation": [
        "첫 이벤트를 받은 뒤 watch는 사라진다. getChildren watch는 데이터 변경에 반응하지 않으므로 해결책이 아니다.",
        "After the first event the watch is gone. getChildren watches don't observe data changes."
      ],
      "concept": "watch-reregistration",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperProgrammers.html"
    },
    {
      "prompt": [
        "서버 로그에 트랜잭션 로그 fsync가 4000ms 걸렸다는 경고가 반복된다. 트랜잭션 로그는 대량 I/O를 하는 앱과 같은 디스크에 있다. 개선점은?",
        "Server logs repeatedly warn that fsync of the transaction log took ~4000 ms. The log shares a disk with a heavy-I/O app. What to improve?"
      ],
      "choices": [
        [
          "트랜잭션 로그(dataLogDir)를 전용 장치로 분리한다",
          "Move the transaction log (dataLogDir) to a dedicated device"
        ],
        [
          "tickTime을 늘려 경고를 숨긴다",
          "Raise tickTime to hide the warning"
        ],
        [
          "클라이언트 세션 타임아웃을 줄인다",
          "Shorten client session timeouts"
        ],
        [
          "스냅샷 보관 개수를 늘린다",
          "Retain more snapshots"
        ]
      ],
      "explanation": [
        "쓰기는 응답 전에 로그가 fsync되어야 하므로 디스크 경합이 곧 지연이 된다. 타임아웃이나 스냅샷 설정은 원인을 해결하지 못한다.",
        "Writes must fsync the log before acknowledging, so disk contention becomes latency; timeouts and snapshots don't fix it."
      ],
      "concept": "dedicated-txn-log",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperAdmin.html"
    },
    {
      "prompt": [
        "dataDir이 snapshot.*와 log.* 파일로 가득 찬다. 설정에는 autopurge.purgeInterval=0이 있다. 원인은?",
        "dataDir fills with snapshot.* and log.* files. The config has autopurge.purgeInterval=0. Cause?"
      ],
      "choices": [
        [
          "자동 정리가 꺼져 있어 오래된 스냅샷과 로그가 계속 쌓인다",
          "Auto-purge is disabled, so old snapshots and logs accumulate"
        ],
        [
          "snapRetainCount가 0이라 모두 보관한다",
          "snapRetainCount=0 keeps everything"
        ],
        [
          "znode 수가 한도를 넘었다",
          "znode count exceeded a limit"
        ],
        [
          "리더가 스냅샷을 팔로워에 복사한다",
          "The leader copies snapshots to followers"
        ]
      ],
      "explanation": [
        "purgeInterval이 0이면 자동 정리가 동작하지 않는다. 자동 정리를 켜거나 정리 도구를 주기적으로 실행해야 한다.",
        "purgeInterval 0 disables auto-purge; enable it or run the cleanup utility periodically."
      ],
      "concept": "autopurge-disabled",
      "reference": "https://zookeeper.apache.org/doc/current/zookeeperAdmin.html"
    }
  ]
} satisfies AuthoredLesson;
