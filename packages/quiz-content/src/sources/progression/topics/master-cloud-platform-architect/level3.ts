import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "권한·신원·비용 신호를 근거로 접근 범위를 좁히고 비용 대응 책임이 실제로 작동하는지 진단한다",
    "Narrow access from permission, identity and cost evidence, and diagnose whether cost-response ownership actually works"
  ],
  "example": "principal ci-deployer  policy: s3:* on *\nlast accessed: s3:PutObject on app-artifacts only\nbudget 100% alert 09:10 → spend still rising 11:00\nuntagged cost: 38%",
  "questions": [
    {
      "prompt": [
        "예시: ci-deployer는 모든 리소스에 s3:*를 갖지만 90일 접근 기록은 app-artifacts의 PutObject뿐이다. 다음 조치는?",
        "Example: ci-deployer has s3:* on *, but 90 days of access data show only PutObject on app-artifacts. Next step?"
      ],
      "choices": [
        [
          "접근 기록을 근거로 정책을 app-artifacts의 PutObject로 좁히고 배포를 시험한다",
          "Narrow the policy to PutObject on app-artifacts based on access data, then test deployments"
        ],
        [
          "사용 중이므로 그대로 두고 연말에 검토한다",
          "Leave it since it is in use and review at year end"
        ],
        [
          "s3:*는 유지하고 리소스만 app-*로 제한한다",
          "Keep s3:* but limit resources to app-*"
        ],
        [
          "역할을 삭제하고 개인 관리자 키로 배포한다",
          "Delete the role and deploy with a personal admin key"
        ]
      ],
      "explanation": [
        "실제 사용 근거로 권한을 줄이는 것이 최소 권한입니다. 리소스만 좁히면 삭제 같은 불필요한 동작이 남고, 개인 관리자 키는 범위를 오히려 넓힙니다.",
        "Reducing permissions to observed use is least privilege. Narrowing only resources keeps unneeded actions such as delete, and a personal admin key widens scope."
      ],
      "concept": "evidence-based-least-privilege",
      "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
    },
    {
      "prompt": [
        "CI가 클라우드 배포에 1년 만료 액세스 키를 저장소 비밀로 쓴다. 키가 포크 빌드 로그에 노출된 적이 있다. 구조적 개선은?",
        "CI deploys with a one-year access key stored as a repository secret, and it once leaked into a fork's build log. Structural improvement?"
      ],
      "choices": [
        [
          "워크로드 신원 연동으로 실행마다 짧은 수명의 자격 증명을 발급받는다",
          "Use workload identity federation to obtain short-lived credentials per run"
        ],
        [
          "키 만료를 90일로 줄이고 그대로 저장한다",
          "Shorten key expiry to 90 days and keep storing it"
        ],
        [
          "키를 base64로 인코딩해 로그에서 가린다",
          "Base64-encode the key to hide it in logs"
        ],
        [
          "키를 두 개로 나눠 두 비밀에 저장한다",
          "Split the key into two secrets"
        ]
      ],
      "explanation": [
        "장기 키는 유출되면 만료까지 유효합니다. 연동된 신원은 저장할 키 없이 짧은 수명의 토큰을 받습니다. 인코딩이나 분할은 보호가 아니며, 만료 단축도 위험 기간만 줄일 뿐입니다.",
        "A long-lived key stays valid until expiry once leaked. Federation issues short-lived tokens with no stored key. Encoding or splitting is not protection, and shorter expiry only shrinks the window."
      ],
      "concept": "workload-identity-federation",
      "reference": "https://cloud.google.com/iam/docs/workload-identity-federation"
    },
    {
      "prompt": [
        "관리자 사용자의 신원 정책은 prod-logs 버킷에 s3:DeleteBucket을 허용하지만, 계정에 적용된 SCP가 이를 명시적으로 거부한다. 요청 결과는?",
        "An admin user's identity policy allows s3:DeleteBucket on prod-logs, but an SCP on the account explicitly denies it. Result of the request?"
      ],
      "choices": [
        [
          "거부된다. 적용되는 정책 어디든 명시적 거부가 있으면 허용보다 우선한다",
          "Denied: an explicit deny in any applicable policy overrides allows"
        ],
        [
          "허용된다. 관리자의 신원 정책 허용이 우선한다",
          "Allowed: the admin's identity-policy allow wins"
        ],
        [
          "허용된다. SCP는 새로 만든 사용자에게만 적용된다",
          "Allowed: SCPs apply only to newly created users"
        ],
        [
          "버킷 정책이 없을 때만 거부된다",
          "Denied only if the bucket has no bucket policy"
        ]
      ],
      "explanation": [
        "정책 평가는 명시적 거부를 먼저 확인하며, 어느 허용도 이를 뒤집지 못합니다. 그래서 조직 수준의 가드레일이 계정 관리자 권한까지 제한할 수 있습니다.",
        "Policy evaluation checks explicit denies first, and no allow overrides them. That is why organization guardrails can limit even account admins."
      ],
      "concept": "explicit-deny-precedence",
      "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
    },
    {
      "prompt": [
        "예시: 09:10에 예산 100% 알림이 갔지만 11:00에도 지출이 계속 오른다. 팀은 예산이 지출을 막는다고 생각했다. 올바른 이해와 조치는?",
        "Example: a 100% budget alert fired at 09:10, yet spend is still rising at 11:00. The team believed budgets stop spending. Correct understanding and action?"
      ],
      "choices": [
        [
          "예산은 알림일 뿐 지출을 막지 않는다. 담당자 대응 경로나 명시적으로 설계한 자동 조치를 둔다",
          "Budgets notify but don't cap spend; set an owner response path or a deliberately designed automated action"
        ],
        [
          "알림이 갔으니 곧 자동으로 리소스가 중지된다",
          "The alert fired, so resources will stop automatically soon"
        ],
        [
          "예산 한도를 두 배로 올려 알림을 멈춘다",
          "Double the budget to stop the alerts"
        ],
        [
          "알림 기준을 100%에서 150%로 옮긴다",
          "Move the alert threshold from 100% to 150%"
        ]
      ],
      "explanation": [
        "예산 알림은 통지 수단이며 자동으로 비용을 차단하지 않습니다. 한도나 기준을 올리면 신호만 사라지고 원인은 남습니다.",
        "Budget alerts notify; they don't cap costs on their own. Raising the limit or threshold silences the signal and leaves the cause."
      ],
      "concept": "budget-alert-semantics",
      "reference": "https://cloud.google.com/billing/docs/how-to/budgets"
    },
    {
      "prompt": [
        "예시: 비용의 38%가 owner 태그 없이 집계돼 대응 팀을 정할 수 없다. 다시 생기지 않게 하려면?",
        "Example: 38% of cost has no owner tag, so no team can be assigned to respond. How do you stop it recurring?"
      ],
      "choices": [
        [
          "생성 시 owner 태그를 정책으로 요구하고 그 태그를 비용 할당 태그로 활성화한다",
          "Require owner tags at creation via policy and activate them as cost allocation tags"
        ],
        [
          "태그 없는 비용을 모든 팀에 매달 균등 배분한다",
          "Split untagged cost evenly across all teams monthly"
        ],
        [
          "분기마다 수동으로 태그를 붙이는 행사를 연다",
          "Hold a quarterly manual tagging day"
        ],
        [
          "태그 없는 리소스를 즉시 모두 삭제한다",
          "Delete every untagged resource immediately"
        ]
      ],
      "explanation": [
        "생성 시점 강제가 누락을 원천에서 막고, 비용 할당 태그로 활성화해야 청구 보고서에서 담당자를 볼 수 있습니다. 균등 배분은 책임을 흐리고 일괄 삭제는 운영 장애를 부릅니다.",
        "Enforcing tags at creation stops gaps at the source, and activating them as cost allocation tags shows owners in billing. Even splits blur accountability, and mass deletion causes outages."
      ],
      "concept": "cost-allocation-tagging",
      "reference": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html"
    },
    {
      "prompt": [
        "dev와 prod가 한 계정에 있고 dev 역할은 태그 조건으로만 prod 리소스와 구분된다. 누군가 태그를 바꿔 prod DB를 수정했다. 경계 개선은?",
        "Dev and prod share one account, and dev roles are kept off prod only by tag conditions. Someone retagged a prod DB and modified it. Boundary improvement?"
      ],
      "choices": [
        [
          "환경을 별도 계정으로 나눠 권한과 폭발 반경을 계정 경계로 제한한다",
          "Move environments into separate accounts so the account boundary limits permissions and blast radius"
        ],
        [
          "태그 조건을 두 개로 늘린다",
          "Add a second tag condition"
        ],
        [
          "prod 리소스 이름 앞에 PROD를 붙인다",
          "Prefix prod resource names with PROD"
        ],
        [
          "dev 역할 사용자를 주 1회 교육한다",
          "Train dev-role users weekly"
        ]
      ],
      "explanation": [
        "태그를 바꿀 수 있는 주체에게 태그 조건은 약한 경계입니다. 계정 분리는 기본적으로 교차 접근이 없는 강한 격리를 제공합니다. 이름 규칙과 교육은 권한을 제한하지 못합니다.",
        "Tag conditions are a weak boundary against principals who can change tags. Separate accounts give strong isolation with no cross-access by default. Naming and training don't restrict permissions."
      ],
      "concept": "account-level-isolation",
      "reference": "https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/organizing-your-aws-environment.html"
    },
    {
      "prompt": [
        "팀 A가 자기 namespace만 관리하면 되는데 ClusterRoleBinding으로 secrets 읽기 ClusterRole을 받아 모든 namespace의 비밀을 읽을 수 있다. 수정은?",
        "Team A only manages its own namespace but holds a secrets-reading ClusterRole via a ClusterRoleBinding, so it can read secrets in every namespace. Fix?"
      ],
      "choices": [
        [
          "팀 A의 namespace 안에서 RoleBinding으로 바인딩해 권한을 그 namespace로 한정한다",
          "Bind it with a RoleBinding inside team A's namespace so access is scoped to that namespace"
        ],
        [
          "ClusterRole 이름을 team-a로 바꾼다",
          "Rename the ClusterRole to team-a"
        ],
        [
          "다른 namespace의 비밀을 base64로 저장한다",
          "Store other namespaces' secrets as base64"
        ],
        [
          "ClusterRoleBinding을 하나 더 만들어 감사를 붙인다",
          "Create a second ClusterRoleBinding with auditing"
        ]
      ],
      "explanation": [
        "ClusterRoleBinding은 클러스터 전체에 권한을 주지만, 같은 ClusterRole도 RoleBinding으로 묶으면 그 namespace로 범위가 제한됩니다. Secret의 base64는 암호화가 아닙니다.",
        "A ClusterRoleBinding grants cluster-wide access, but binding the same ClusterRole via a RoleBinding limits it to that namespace. Base64 in Secrets is not encryption."
      ],
      "concept": "rbac-namespace-scoping",
      "reference": "https://kubernetes.io/docs/reference/access-authn-authz/rbac/"
    },
    {
      "prompt": [
        "dev 클러스터가 24시간 내내 사용률 5%로 돈다. 재무팀이 현재 사용량 전체를 3년 약정으로 덮자고 제안한다. 먼저 할 일은?",
        "Dev clusters run 24/7 at 5% utilization. Finance proposes a 3-year commitment covering current usage. What comes first?"
      ],
      "choices": [
        [
          "유휴 자원을 일정 기반으로 끄고 크기를 맞춘 뒤, 남은 안정적 기준 사용량만 약정한다",
          "Schedule idle resources off and rightsize, then commit only to the remaining steady baseline"
        ],
        [
          "할인율이 크므로 현재 사용량 전체를 바로 약정한다",
          "Commit to all current usage now because the discount is large"
        ],
        [
          "dev 클러스터를 prod와 합쳐 사용률을 높인다",
          "Merge dev clusters into prod to raise utilization"
        ],
        [
          "약정 없이 다음 해까지 지켜본다",
          "Make no change and observe for another year"
        ]
      ],
      "explanation": [
        "낭비를 약정하면 사용하지 않는 용량을 3년간 고정 지불합니다. 먼저 수요를 줄이고 남은 기준선만 약정해야 합니다. dev와 prod 합병은 환경 경계를 깨뜨립니다.",
        "Committing to waste locks in unused capacity for three years. Reduce demand first, then commit to the remaining baseline. Merging dev into prod breaks the environment boundary."
      ],
      "concept": "rightsize-before-commit",
      "reference": "https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/"
    },
    {
      "prompt": [
        "DB 비밀번호가 컨테이너 이미지 빌드 시 ENV로 들어가 이미지 레지스트리 읽기 권한자 모두가 볼 수 있고, 교체에는 재빌드가 필요하다. 개선은?",
        "The DB password is baked into the container image as ENV at build time, visible to anyone who can read the registry, and rotation requires a rebuild. Improvement?"
      ],
      "choices": [
        [
          "비밀 관리자에 저장해 런타임에 워크로드 신원으로 읽고 이미지 재빌드 없이 교체한다",
          "Store it in a secrets manager, read it at runtime with workload identity, and rotate without rebuilding"
        ],
        [
          "Dockerfile에서 ENV 줄을 주석 처리해 숨긴다",
          "Comment out the ENV line in the Dockerfile to hide it"
        ],
        [
          "레지스트리를 private으로 바꾸고 이미지에 그대로 둔다",
          "Make the registry private and keep the secret in the image"
        ],
        [
          "비밀번호를 더 길게 만든다",
          "Use a longer password"
        ]
      ],
      "explanation": [
        "이미지에 들어간 값은 레이어와 메타데이터에 남아 이미지 접근자 모두에게 노출됩니다. 런타임 조회는 접근을 워크로드로 제한하고 교체를 독립시킵니다.",
        "Values baked into an image persist in layers and metadata for anyone with image access. Runtime retrieval limits access to the workload and decouples rotation."
      ],
      "concept": "runtime-secret-retrieval",
      "reference": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
    },
    {
      "prompt": [
        "IdP 장애 때 운영 접근이 막힐까 봐 공용 관리자 계정을 모두가 아는 비밀번호로 상시 열어 두자는 제안이 나왔다. 더 나은 비상 접근 설계는?",
        "To avoid lockout during an IdP outage, someone proposes an always-on shared admin account with a widely known password. Better emergency-access design?"
      ],
      "choices": [
        [
          "소수의 비상 계정을 강한 인증으로 보관하고, 사용 시 경보와 감사, 사후 검토를 거치게 한다",
          "Keep a few emergency accounts with strong authentication; any use triggers alerts, audit and post-use review"
        ],
        [
          "모든 엔지니어에게 상시 전역 관리자 권한을 준다",
          "Give every engineer permanent global admin"
        ],
        [
          "비상 계정을 만들지 않고 IdP 복구만 기다린다",
          "Create no emergency account and wait for the IdP to recover"
        ],
        [
          "비상 계정 사용 기록을 남기지 않아 대응 속도를 높인다",
          "Disable logging on emergency accounts for faster response"
        ]
      ],
      "explanation": [
        "비상 접근은 필요하지만 공유 비밀번호와 상시 권한은 남용 위험이 큽니다. 강한 인증과 사용 감지·감사를 통해 예외 경로도 통제 안에 둡니다.",
        "Emergency access is needed, but shared passwords and standing privilege invite abuse. Strong authentication plus use detection and audit keeps the exception path controlled."
      ],
      "concept": "break-glass-access",
      "reference": "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access"
    }
  ]
} satisfies AuthoredLesson;
