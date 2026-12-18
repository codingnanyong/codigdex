import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Argo CD 경계 조건과 실패 의미를 판단한다.",
    "Reason about Argo CD limits and failure semantics."
  ],
  "example": "argocd.argoproj.io/sync-wave: '-1'",
  "questions": [
    {
      "prompt": [
        "두 배포의 상태가 아래와 같다. 주문 기능 복구를 확정할 수 있는 배포는?\n\nA: Synced, Healthy, checkout probe FAIL\nB: Synced, Healthy, checkout probe PASS; order persisted once",
        "Two deployments have the states below. Which one has evidence that ordering recovered?\n\nA: Synced, Healthy, checkout probe FAIL\nB: Synced, Healthy, checkout probe PASS; order persisted once"
      ],
      "choices": [
        [
          "B만",
          "B only"
        ],
        [
          "A만",
          "A only"
        ],
        [
          "둘 다",
          "Both"
        ],
        [
          "둘 다 아님",
          "Neither"
        ]
      ],
      "explanation": [
        "동기화와 리소스 건강만으로 주문의 업무 불변식을 입증할 수 없습니다. B는 실제 주문과 저장 결과까지 확인했습니다.",
        "Sync and resource health do not prove the ordering invariant. Only B verifies the business probe and persisted outcome."
      ],
      "concept": "argo-cd-l4-q1",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "Git은 v7이고 selfHeal이 켜져 있다. 운영자가 live 이미지만 v6로 바꾼 뒤 재조정이 수행되면?\n\ndesired image=v7; live image=v6; no excluded image field",
        "Git specifies v7 and selfHeal is enabled. An operator changes only the live image to v6; reconciliation then runs. What follows?\n\ndesired image=v7; live image=v6; no excluded image field"
      ],
      "choices": [
        [
          "live가 v7로 돌아갈 수 있다",
          "Live can return to v7"
        ],
        [
          "v6가 새 Git 이력이 된다",
          "v6 becomes new Git history"
        ],
        [
          "Git과 live가 모두 자동 v6가 된다",
          "Both Git and live automatically become v6"
        ],
        [
          "v6 변경이 영구 잠금이 된다",
          "The v6 edit permanently locks reconciliation"
        ]
      ],
      "explanation": [
        "긴급 live 변경만으로 원하는 상태를 바꾸지는 않습니다. 재조정은 Git의 v7을 다시 적용할 수 있습니다.",
        "A live emergency edit does not change desired state. Reconciliation can restore Git's v7."
      ],
      "concept": "argo-cd-l4-q2",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
    },
    {
      "prompt": [
        "같은 sync에서 ConfigMap 적용은 성공했고 Deployment 적용은 권한 오류였다. 우선 검증할 상태는?\n\nConfigMap=new; Deployment=old; sync=Failed",
        "In one sync, ConfigMap apply succeeds and Deployment apply is denied. Which state should be checked first?\n\nConfigMap=new; Deployment=old; sync=Failed"
      ],
      "choices": [
        [
          "새 설정과 이전 앱이 공존하는 부분 적용",
          "Partial apply: new configuration with old application"
        ],
        [
          "모든 리소스가 이전 상태로 복원됨",
          "Every resource reverted"
        ],
        [
          "Git의 새 커밋이 삭제됨",
          "The new Git commit was deleted"
        ],
        [
          "모든 트래픽이 자동 차단됨",
          "All traffic was automatically blocked"
        ]
      ],
      "explanation": [
        "리소스 여러 개의 적용은 하나의 데이터베이스 트랜잭션이 아닙니다. 부분 적용 시 설정과 앱의 조합을 실제로 검사해야 합니다.",
        "Applying multiple resources is not one database transaction. Inspect the actual application/configuration combination after partial failure."
      ],
      "concept": "argo-cd-l4-q3",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "운영 Git 경로가 실수로 비었고 자동 prune이 켜져 있다. allowEmpty=false와 true의 차이로 옳은 것은?\n\nThe application previously managed resources; no other safeguards are assumed.",
        "A production Git path accidentally becomes empty with automated pruning enabled. What distinguishes allowEmpty=false from true?\n\nThe application previously managed resources; no other safeguards are assumed."
      ],
      "choices": [
        [
          "false는 빈 목표로 전부 제거하는 자동 sync를 보호한다",
          "false protects against automatic removal to an empty target"
        ],
        [
          "false면 리소스 한 개 삭제도 항상 금지된다",
          "false always prohibits deleting even one resource"
        ],
        [
          "true는 Git 변경을 되돌린다",
          "true reverts Git changes"
        ],
        [
          "둘 다 빈 목표와 무관하다",
          "Neither relates to an empty target"
        ]
      ],
      "explanation": [
        "allowEmpty 보호와 일반 prune 동작은 구분해야 합니다. 빈 목표를 허용하면 전체 삭제 위험을 별도로 검토해야 합니다.",
        "The allowEmpty safeguard differs from ordinary pruning. Allowing an empty target requires separate review of full deletion risk."
      ],
      "concept": "argo-cd-l4-q4",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
    },
    {
      "prompt": [
        "PreSync 작업이 열을 삭제한 뒤 앱 적용이 실패했다. 앱 이미지를 이전 버전으로 돌리면 확정되는 것은?\n\nThe old image requires the dropped column; no database restore has run.",
        "A PreSync job drops a column, then application apply fails. What is established by switching back to the previous image?\n\nThe old image requires the dropped column; no database restore has run."
      ],
      "choices": [
        [
          "이전 이미지와 변경된 스키마의 비호환이 남는다",
          "The old image remains incompatible with the changed schema"
        ],
        [
          "데이터베이스 열도 자동 복구된다",
          "The database column is automatically restored"
        ],
        [
          "이전 앱이 반드시 정상이다",
          "The previous app must be healthy"
        ],
        [
          "PreSync 성공이 취소된다",
          "PreSync success is undone"
        ]
      ],
      "explanation": [
        "후크의 외부 부작용은 이미지 변경으로 취소되지 않습니다. 스키마 복구 또는 호환 버전의 복구 경로가 필요합니다.",
        "Changing an image does not undo a hook's external effects. Recovery needs a compatible application/schema combination or a schema restore."
      ],
      "concept": "argo-cd-l4-q5",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
    },
    {
      "prompt": [
        "replicas 차이를 무시하도록 설정한 뒤 live가 3에서 0으로 바뀌었다. diff만으로 서비스 상태를 판정하면 생기는 빈틈은?\n\nNo separate availability probe is configured.",
        "The replicas field is excluded from differences and live replicas change from 3 to 0. What gap results from judging service state using diff alone?\n\nNo separate availability probe is configured."
      ],
      "choices": [
        [
          "해당 차이가 숨겨져 중단을 놓칠 수 있다",
          "The excluded difference can hide the outage"
        ],
        [
          "설정이 Git에 자동 반영된다",
          "The edit is automatically committed to Git"
        ],
        [
          "제외된 필드가 자동으로 암호화된다",
          "The excluded field is encrypted"
        ],
        [
          "replicas 값이 자동 3으로 잠긴다",
          "The replicas value is locked to 3"
        ]
      ],
      "explanation": [
        "차이 제외는 상태를 건강하게 만드는 기능이 아닙니다. 실제 가용성 감시와 제외 범위 검토가 별도로 필요합니다.",
        "Ignoring a difference does not make the state healthy. Availability monitoring and review of exclusion scope remain necessary."
      ],
      "concept": "argo-cd-l4-q6",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "AppProject는 prod 배포를 허용하지만 대상 클러스터의 서비스 계정은 Deployment 생성 권한이 없다. 결과는?\n\nBoth the project policy and Kubernetes RBAC are enforced.",
        "AppProject permits production deployment, but the target service account cannot create Deployments. What follows?\n\nBoth the project policy and Kubernetes RBAC are enforced."
      ],
      "choices": [
        [
          "Kubernetes 권한 거부로 적용 실패",
          "Apply fails at Kubernetes authorization"
        ],
        [
          "프로젝트 허용만으로 생성 성공",
          "Project permission alone guarantees success"
        ],
        [
          "프로젝트가 클러스터 관리자 권한을 부여",
          "The project grants cluster-admin"
        ],
        [
          "Git 작성자 권한으로 대신 실행",
          "The Git author's rights are used instead"
        ]
      ],
      "explanation": [
        "프로젝트 정책과 Kubernetes 권한은 각각 통과해야 합니다. 한 계층의 허용이 다른 계층의 거부를 취소하지 않습니다.",
        "Project policy and Kubernetes authorization must both pass. Permission at one layer does not override denial at the other."
      ],
      "concept": "argo-cd-l4-q7",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "Secret의 data 값이 base64이고 저장소 읽기 권한자는 많다. 비밀 노출을 검증하는 재현으로 맞는 것은?\n\nThe repository stores the Secret manifest without an additional encryption system.",
        "A Secret's data is base64 and many users can read the repository. Which reproduction correctly checks exposure?\n\nThe repository stores the Secret manifest without an additional encryption system."
      ],
      "choices": [
        [
          "값을 base64 디코딩해 원문 접근을 확인한다",
          "Decode base64 and verify plaintext access"
        ],
        [
          "Synced 표시만 확인한다",
          "Check only the Synced indicator"
        ],
        [
          "파일 확장자를 바꿔 다시 읽는다",
          "Rename the extension and read it again"
        ],
        [
          "복제 수를 늘려 비밀성을 확인한다",
          "Increase replicas to test secrecy"
        ]
      ],
      "explanation": [
        "base64는 암호화가 아닙니다. 저장소 접근자가 원문을 얻을 수 있으므로 별도의 비밀 관리 경계가 필요합니다.",
        "Base64 is not encryption. Repository readers can recover plaintext, so a separate secret-management boundary is required."
      ],
      "concept": "argo-cd-l4-q8",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "sync window가 닫힌 시각에 이미 실행 중인 앱의 고객 요청은 어떻게 되는가?\n\nNo ingress, application, or network policy is changed.",
        "A sync window closes while the application is already running. What happens to customer requests?\n\nNo ingress, application, or network policy is changed."
      ],
      "choices": [
        [
          "동기화 제한과 별개로 기존 앱이 계속 처리할 수 있다",
          "The running app can continue serving independently of sync restrictions"
        ],
        [
          "요청이 자동 모두 차단된다",
          "All requests are automatically blocked"
        ],
        [
          "요청마다 Git 승인을 요구한다",
          "Every request requires Git approval"
        ],
        [
          "모든 Pod가 삭제된다",
          "All Pods are deleted"
        ]
      ],
      "explanation": [
        "sync window는 배포 동기화 정책입니다. 실행 중 앱의 트래픽 차단 정책과 혼동하면 안 됩니다.",
        "A sync window governs deployment synchronization, not traffic policy for the running application."
      ],
      "concept": "argo-cd-l4-q9",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "두 Application이 같은 ConfigMap을 서로 다른 값으로 관리한다. 변경이 번갈아 덮이는 것을 막는 설계는?\n\napp A: MODE=blue; app B: MODE=green; both reconcile automatically",
        "Two Applications manage the same ConfigMap with different values. Which design prevents alternating overwrites?\n\napp A: MODE=blue; app B: MODE=green; both reconcile automatically"
      ],
      "choices": [
        [
          "ConfigMap 소유자를 하나로 정하고 소비 앱은 참조한다",
          "Assign one owner and have consumer applications reference it"
        ],
        [
          "두 앱의 재조정 주기만 같게 한다",
          "Only equalize reconciliation intervals"
        ],
        [
          "값의 이름만 길게 바꾼다",
          "Only make the value names longer"
        ],
        [
          "Healthy 상태를 저장해 충돌을 해결한다",
          "Save the Healthy indicator to resolve ownership"
        ]
      ],
      "explanation": [
        "같은 리소스에 상충하는 원하는 상태가 둘이면 주기 조정으로 해결되지 않습니다. 소유권을 분리해야 합니다.",
        "Two conflicting desired states for one resource are not resolved by scheduling intervals. Separate ownership."
      ],
      "concept": "argo-cd-l4-q10",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    }
  ]
} satisfies AuthoredLesson;
