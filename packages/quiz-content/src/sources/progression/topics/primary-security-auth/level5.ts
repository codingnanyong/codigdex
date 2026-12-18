import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "필요한 접근, 위험, 운영 조건을 함께 따져 검증 가능한 최소 권한 계획을 세워요.",
    "Weigh access needs, risk and operations together to build a least-privilege plan you can verify."
  ],
  "example": "principal    | needs                         | has now\nci-deploy    | put files in acme-releases/app/* | long-lived admin keys\nreport-job   | read orders                   | DB owner role\napp-pod      | get ConfigMap app-config      | cluster-admin binding",
  "questions": [
    {
      "prompt": [
        "CI 작업은 s3://acme-releases/app/*에 빌드 파일을 올리기만 해요. 지금은 저장소 시크릿에 둔 장기 관리자 키를 써요. 가장 좋은 계획은?",
        "A CI job only uploads build files to s3://acme-releases/app/*. It now uses long-lived admin keys stored as repo secrets. Best plan?"
      ],
      "choices": [
        [
          "OIDC 연동으로 acme-releases/app/*에 s3:PutObject만 허용한 역할을 쓰고, 삭제나 다른 버킷 쓰기가 거부되는지 확인한다",
          "Federate CI via OIDC to a role allowing only s3:PutObject on acme-releases/app/*, then verify delete or other-bucket writes are denied"
        ],
        [
          "관리자 키는 유지하고 매달 교체한다",
          "Keep the admin keys and rotate them monthly"
        ],
        [
          "AmazonS3FullAccess를 가진 IAM 사용자 키로 바꾼다",
          "Switch to an IAM user key with AmazonS3FullAccess"
        ],
        [
          "관리자 키를 암호화 변수로 옮기고 main 브랜치만 쓰게 한다",
          "Move the admin keys to an encrypted variable used only on main"
        ]
      ],
      "explanation": [
        "교체나 저장 위치 변경은 권한 범위를 줄이지 못해요. 단기 자격 증명과 필요한 동작·경로만 허용한 역할을 함께 써야 하고, 거부 테스트로 확인해요.",
        "Rotation or better storage does not shrink scope. Combine short-lived credentials with a role limited to the needed action and path, and prove it with denial tests."
      ],
      "concept": "ci-scoped-short-lived-role",
      "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
    },
    {
      "prompt": [
        "운영 버킷에서 관리자는 신원 정책으로 s3:*를 가져요. 요구: break-glass 역할 외에는 누구도 객체를 삭제하지 못하고, 관리자의 다른 접근은 유지해요. 계획은?",
        "Admins have s3:* on a prod bucket via an identity policy. Requirement: nobody but a break-glass role may delete objects; admins keep all other access. Plan?"
      ],
      "choices": [
        [
          "break-glass 역할을 뺀 모두에게 s3:DeleteObject를 명시적 Deny하는 버킷 정책을 넣고, 관리자(거부)와 break-glass(허용)로 삭제를 시험한다",
          "Add a bucket policy that explicitly denies s3:DeleteObject to all but the break-glass role, then test delete as admin (denied) and break-glass (allowed)"
        ],
        [
          "관리자 허용 정책에서 s3:DeleteObject만 빼고 다른 주체는 그대로 둔다",
          "Remove s3:DeleteObject from the admin allow policy only, leaving other principals as they are"
        ],
        [
          "버킷 버전 관리만 켠다",
          "Only turn on bucket versioning"
        ],
        [
          "관리자에게 삭제하지 말라고 공지하고 매달 감사한다",
          "Tell admins not to delete and audit monthly"
        ]
      ],
      "explanation": [
        "명시적 Deny는 어떤 Allow보다 우선해 모든 주체에 한 번에 적용돼요. 한 정책에서 빼는 것은 다른 경로의 허용을 막지 못하고, 버전 관리는 삭제 자체를 막지 않아요.",
        "An explicit Deny overrides every Allow and covers all principals at once. Editing one allow policy leaves other grants, and versioning does not prevent deletion."
      ],
      "concept": "explicit-deny-guardrail",
      "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
    },
    {
      "prompt": [
        "한 Postgres DB에서 앱은 주문을 읽고 쓰고, 보고 작업은 읽기만 하고, 마이그레이션은 배포 때 스키마를 바꿔요. 지금은 모두 소유자 역할을 써요. 계획은?",
        "In one Postgres DB, the app reads/writes orders, a reporting job only reads, and migrations change the schema at deploy. All use the owner role today. Plan?"
      ],
      "choices": [
        [
          "앱(해당 테이블 SELECT/INSERT/UPDATE), 보고(SELECT), 배포 때만 쓰는 마이그레이터(스키마 소유) 세 역할로 나누고, 앱 역할의 DROP TABLE이 실패하는지 확인한다",
          "Split into app (SELECT/INSERT/UPDATE on its tables), reporting (SELECT), and a deploy-only migrator owning the schema; verify DROP TABLE fails as app"
        ],
        [
          "공유 역할 하나에서 SUPERUSER만 뺀다",
          "Keep one shared role and only remove SUPERUSER"
        ],
        [
          "모두 소유자 역할을 쓰되 쿼리 로그를 남긴다",
          "Keep everyone on the owner role but log queries"
        ],
        [
          "같은 소유자 역할에 작업별 비밀번호를 따로 둔다",
          "Give each job its own password for the same owner role"
        ]
      ],
      "explanation": [
        "작업마다 필요한 권한이 다르니 역할을 나눠야 해요. 로그나 비밀번호 분리는 권한을 줄이지 못하고, 소유자는 SUPERUSER가 없어도 테이블을 지울 수 있어요.",
        "Each job needs different rights, so split roles. Logging or separate passwords grant the same power, and an owner can drop tables even without SUPERUSER."
      ],
      "concept": "database-role-separation",
      "reference": "https://www.postgresql.org/docs/current/sql-grant.html"
    },
    {
      "prompt": [
        "파드는 shop 네임스페이스의 ConfigMap app-config를 get만 하면 돼요. 지금은 cluster-admin에 묶인 ServiceAccount로 실행돼요. 계획은?",
        "A pod only needs get on ConfigMap app-config in namespace shop. It runs as a ServiceAccount bound to cluster-admin. Plan?"
      ],
      "choices": [
        [
          "전용 ServiceAccount, get과 resourceNames:[app-config]만 있는 Role, shop의 RoleBinding을 만들고 kubectl auth can-i --as=system:serviceaccount:shop:<sa>로 확인한다",
          "Create a dedicated ServiceAccount, a Role with get and resourceNames:[app-config], and a RoleBinding in shop; check with kubectl auth can-i --as=system:serviceaccount:shop:<sa>"
        ],
        [
          "모든 configmap get을 허용하는 ClusterRole과 ClusterRoleBinding을 쓴다",
          "Use a ClusterRole allowing get on all configmaps with a ClusterRoleBinding"
        ],
        [
          "cluster-admin은 유지하고 토큰 자동 마운트만 끈다",
          "Keep cluster-admin but disable token automounting"
        ],
        [
          "shop 네임스페이스의 default ServiceAccount를 그대로 쓴다",
          "Just use the default ServiceAccount in shop"
        ]
      ],
      "explanation": [
        "Role과 RoleBinding은 한 네임스페이스로, resourceNames는 객체 하나로 범위를 좁혀요. 토큰 마운트를 끄면 필요한 읽기도 못 하고, can-i로 결과를 확인할 수 있어요.",
        "A Role and RoleBinding scope to one namespace and resourceNames to one object. Disabling the token breaks the needed read, and can-i verifies the result."
      ],
      "concept": "kubernetes-scoped-rbac",
      "reference": "https://kubernetes.io/docs/reference/access-authn-authz/rbac/"
    },
    {
      "prompt": [
        "이미지가 포트 80을 열려고 root로 실행돼요. 요구: 외부 포트는 80 그대로, 권한은 최소로. 계획은?",
        "An image runs as root only so the app can listen on port 80. Requirement: keep external port 80 with minimal privileges. Plan?"
      ],
      "choices": [
        [
          "비root 사용자로 8080에서 듣게 하고 컨테이너나 서비스에서 80→8080으로 연결한 뒤, id -u가 0이 아닌지 확인한다",
          "Run as a non-root user on 8080, map 80->8080 at the container or service level, and verify id -u is not 0"
        ],
        [
          "root는 유지하고 파일 시스템만 읽기 전용으로 둔다",
          "Keep root and only make the filesystem read-only"
        ],
        [
          "--privileged로 실행한다",
          "Run with --privileged"
        ],
        [
          "컨테이너 안 사용자에게 sudo를 준다",
          "Grant the container user sudo"
        ]
      ],
      "explanation": [
        "포트 매핑으로 외부 80을 지키면서 프로세스는 낮은 권한으로 돌 수 있어요. 읽기 전용만으로는 root 권한이 남고, sudo와 privileged는 권한을 오히려 늘려요.",
        "Port mapping keeps external 80 while the process runs unprivileged. Read-only alone still leaves root, and sudo or --privileged add power."
      ],
      "concept": "container-non-root",
      "reference": "https://docs.docker.com/build/building/best-practices/#user"
    },
    {
      "prompt": [
        "당직 엔지니어는 1년에 몇 번 장애 때만 운영 DB 쓰기가 필요해요. 감사 요건은 상시 권한 금지와 사용 기록이에요. 계획은?",
        "On-call engineers need prod DB write only a few times a year during incidents. Auditors require no standing access and a record of each use. Plan?"
      ],
      "choices": [
        [
          "승인을 받아 시간 제한으로 올리고 자동 만료·기록되게 한 뒤, 만료 후 권한이 사라지는지 시험한다",
          "Grant time-boxed elevation on approval that expires automatically and is logged; test that access disappears after expiry"
        ],
        [
          "당직 그룹에 영구 쓰기 역할을 준다",
          "Give the on-call group a permanent write role"
        ],
        [
          "팀 채팅에 공유 break-glass 비밀번호를 둔다",
          "Keep a shared break-glass password in the team chat"
        ],
        [
          "당직 주간 내내 쓰기 권한을 준다",
          "Grant write access for the whole on-call week"
        ]
      ],
      "explanation": [
        "필요한 순간에만 권한이 생기고 자동으로 회수돼야 두 요건을 함께 만족해요. 주 단위 부여도 상시 권한이고, 공유 비밀번호는 누가 썼는지 남지 않아요.",
        "Access that exists only when needed and expires automatically satisfies both requirements. A week-long grant is still standing access, and a shared password hides who used it."
      ],
      "concept": "just-in-time-access",
      "reference": "https://csrc.nist.gov/glossary/term/least_privilege"
    },
    {
      "prompt": [
        "pull_request 워크플로는 코드를 체크아웃하고 테스트만 돌리는데 쓰기 권한 토큰을 물려받아요. 계획은?",
        "A pull_request workflow only checks out code and runs tests, but it inherits a token with write permissions. Plan?"
      ],
      "choices": [
        [
          "워크플로 수준에 permissions: contents: read를 두고, push 단계가 실패하는지 확인한다",
          "Set permissions: contents: read at the workflow level and confirm a push step would fail"
        ],
        [
          "저장소 시크릿에서 GITHUB_TOKEN을 삭제한다",
          "Delete GITHUB_TOKEN from the repository secrets"
        ],
        [
          "repo 범위의 개인 PAT로 바꾼다",
          "Replace it with a personal PAT that has repo scope"
        ],
        [
          "실패를 줄이려고 permissions: write-all을 둔다",
          "Set permissions: write-all to avoid flaky failures"
        ]
      ],
      "explanation": [
        "GITHUB_TOKEN은 자동 발급돼 시크릿에서 지울 수 없고, permissions 키로 범위를 줄여요. 개인 PAT는 더 넓고 수명도 길어요.",
        "GITHUB_TOKEN is issued automatically and cannot be deleted from secrets; the permissions key narrows it. A personal PAT is broader and longer-lived."
      ],
      "concept": "workflow-token-permissions",
      "reference": "https://docs.github.com/en/actions/security-guides/automatic-token-authentication"
    },
    {
      "prompt": [
        "계정 전체 범위의 결제 API 키가 2시간 전 공개 저장소에 푸시됐어요. 서비스는 멈추면 안 돼요. 가장 좋은 순서는?",
        "A payment API key with full-account scope was pushed to a public repo 2 hours ago. The service must stay up. Best order?"
      ],
      "choices": [
        [
          "범위를 좁힌 새 키를 즉시 발급·배포하고 유출 키를 폐기한 뒤, 노출 기간의 사용 기록을 검토한다",
          "Immediately issue and deploy a narrowly scoped replacement, revoke the leaked key, then review provider logs for use during exposure"
        ],
        [
          "git 이력에서 키를 지우면 폐기는 필요 없다",
          "Rewrite git history to remove the key; no revocation needed"
        ],
        [
          "저장소를 비공개로 바꾸고 키는 유지한다",
          "Make the repository private and keep the key"
        ],
        [
          "키를 폐기하고 하루 기다린 뒤 새 키를 발급한다",
          "Revoke the key, wait a day, then issue a new one"
        ]
      ],
      "explanation": [
        "공개된 키는 이미 복사됐을 수 있어 이력 정리나 비공개 전환으로는 부족해요. 교체로 중단을 피하고, 폐기 후 로그로 피해를 확인해요.",
        "A published key may already be copied, so history rewrites or going private are not enough. Swap first to avoid downtime, revoke, then check logs for misuse."
      ],
      "concept": "leaked-secret-response",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "같은 VPC에서 order-svc는 payment-svc의 POST /charges만 호출하면 돼요. 지금은 VPC 안 어떤 호스트든 payment-svc에 닿아요. 계획은?",
        "In one VPC, order-svc needs only POST /charges on payment-svc. Today any VPC host can reach payment-svc. Plan?"
      ],
      "choices": [
        [
          "mTLS 같은 워크로드 신원으로 호출자를 인증하고 경로별로 인가해, 다른 서비스가 403을 받는지 확인한다",
          "Authenticate callers by workload identity such as mTLS and authorize per route, then verify another service gets 403"
        ],
        [
          "VPC CIDR 안의 호출자는 모두 신뢰한다",
          "Trust any caller within the VPC CIDR"
        ],
        [
          "모든 서비스가 같은 API 키 하나를 공유한다",
          "Have every service share one API key"
        ],
        [
          "payment-svc를 더 큰 서브넷으로 옮긴다",
          "Move payment-svc to a larger subnet"
        ]
      ],
      "explanation": [
        "네트워크 위치만으로 신뢰하지 않는 것이 제로 트러스트예요. 공유 키는 누가 호출했는지 구분하지 못하고 경로 제한도 못 해요.",
        "Zero trust means location alone earns no trust. A shared key cannot tell callers apart or restrict them to one route."
      ],
      "concept": "service-identity-per-route",
      "reference": "https://csrc.nist.gov/pubs/sp/800/207/final"
    },
    {
      "prompt": [
        "앱이 사용자 캘린더에서 바쁨/한가함 시간만 보여 줘요. 나중에 일정 생성 기능을 넣을 수도 있어요. 지금 요청할 범위는?",
        "Your app shows a user's free/busy times from their calendar. You may add event creation later. Which scopes do you request now?"
      ],
      "choices": [
        [
          "지금은 읽기 전용(free/busy) 범위만 요청하고, 쓰기는 기능을 낼 때 따로 요청한다",
          "Request only a read-only (free/busy) scope now and ask for write when that feature ships"
        ],
        [
          "두 번 동의받지 않도록 지금 읽기·쓰기 전체를 요청한다",
          "Request full read/write now to avoid a second consent"
        ],
        [
          "사용자에게 캘린더 비밀번호를 받는다",
          "Ask users for their calendar password"
        ],
        [
          "관리자 도메인 전체 위임을 받는다",
          "Obtain an admin domain-wide delegation"
        ]
      ],
      "explanation": [
        "OAuth 범위는 접근을 필요한 만큼만 제한하는 수단이에요. 미래 기능을 위해 미리 넓게 받으면 토큰 유출 피해가 커지고, 비밀번호 수집은 위임의 목적에 어긋나요.",
        "OAuth scopes exist to limit access to what is needed. Requesting broadly for future features enlarges leak damage, and collecting passwords defeats delegation."
      ],
      "concept": "minimal-oauth-scope",
      "reference": "https://www.rfc-editor.org/rfc/rfc6749#section-3.3"
    }
  ]
} satisfies AuthoredLesson;
