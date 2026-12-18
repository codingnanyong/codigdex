import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Argo CD 제약을 통합해 계획하고 검증한다.",
    "Plan and verify Argo CD under combined constraints."
  ],
  "example": "Git revision -> render -> diff -> sync -> health -> business probe",
  "questions": [
    {
      "prompt": [
        "v1 앱도 24시간 유지해야 하고 v2는 새 nullable 열을 사용한다. 중단 없는 배포·복구 계획은?\n\nRollback window=24h; old app cannot read a renamed column; additive column is supported by both.",
        "v1 must remain usable for 24 hours and v2 uses a new nullable column. Which deployment/recovery plan preserves availability?\n\nRollback window=24h; old app cannot read a renamed column; additive column is supported by both."
      ],
      "choices": [
        [
          "열 추가·양 버전 계약 시험·단계 배포 후 복구 창이 지난 뒤 정리",
          "Add the column, test both contracts, deploy gradually, contract after the recovery window"
        ],
        [
          "열 이름 변경 후 v2만 배포",
          "Rename the column, then deploy only v2"
        ],
        [
          "PreSync에서 기존 열 제거 후 이전 이미지 보관",
          "Drop the old column in PreSync and retain the old image"
        ],
        [
          "전체 prune으로 초기화한 뒤 배포",
          "Prune everything and redeploy"
        ]
      ],
      "explanation": [
        "확장 먼저, 제거 나중 순서가 양 버전과 복구 창을 지킵니다. 이전 이미지 보관만으로 삭제된 열을 복구할 수는 없습니다.",
        "Expand first and contract later to preserve both versions and the recovery window. Retaining an old image cannot restore a dropped column."
      ],
      "concept": "argo-cd-l5-q1",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "장애 완화용 live 설정을 15분 유지해야 하지만 selfHeal은 켜져 있다. 감사 이력도 남겨야 한다. 실행 순서는?\n\nGit=unsafe configuration; live=verified mitigation; ordinary reconciliation would undo the mitigation.",
        "An emergency live mitigation must last 15 minutes with selfHeal enabled, and an audit trail is required. Which sequence fits?\n\nGit=unsafe configuration; live=verified mitigation; ordinary reconciliation would undo the mitigation."
      ],
      "choices": [
        [
          "재조정을 통제하고 Git에 완화를 반영한 뒤 diff·업무 검증 후 재개한다",
          "Control reconciliation, commit the mitigation, verify diff/business behavior, then resume"
        ],
        [
          "live만 변경하고 기다린다",
          "Edit only live and wait"
        ],
        [
          "Git 이력만 지우고 재개한다",
          "Delete Git history and resume"
        ],
        [
          "selfHeal을 끄면 검증도 생략한다",
          "Disable selfHeal and omit verification"
        ]
      ],
      "explanation": [
        "완화를 재조정이 되돌리지 않도록 통제하고 원하는 상태를 수정해야 합니다. 재개 전 검증과 변경 기록이 모두 필요합니다.",
        "Prevent reconciliation from undoing mitigation and correct desired state. Verification and a change record are both needed before resuming."
      ],
      "concept": "argo-cd-l5-q2",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "prune 대상 12개 중 PVC 2개는 고객 데이터다. 자동 삭제 시간을 줄이되 데이터 손실을 막으려면?\n\nA verified owner exists for each object; recovery of customer data has not been tested.",
        "Two of twelve prune candidates are PVCs with customer data. How can cleanup be automated while preventing data loss?\n\nA verified owner exists for each object; recovery of customer data has not been tested."
      ],
      "choices": [
        [
          "소유권·삭제 차이를 심사하고 데이터 리소스 보호·복구 검증 후 승인 범위를 자동화",
          "Review ownership/deletion diff, protect data resources, verify recovery, automate only the approved scope"
        ],
        [
          "12개 모두 삭제 후 장애가 나면 복구",
          "Delete all twelve and recover on incident"
        ],
        [
          "상태가 Healthy이면 PVC도 즉시 삭제",
          "Delete PVCs immediately whenever health is Healthy"
        ],
        [
          "파일명만 바꾸고 prune 진행",
          "Rename files and prune"
        ]
      ],
      "explanation": [
        "정상 상태는 삭제 안전성의 근거가 아닙니다. 데이터 보호와 실제 복구 가능성을 확인한 범위에서만 자동화해야 합니다.",
        "Health is not evidence of deletion safety. Automate only the scope whose data protection and actual recovery have been verified."
      ],
      "concept": "argo-cd-l5-q3",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
    },
    {
      "prompt": [
        "staging과 prod가 모두 latest를 참조하고 테스트 뒤 태그가 바뀌었다. 승인한 바이너리의 배포를 입증할 계획은?\n\nApproval applies to image digest D1; current latest resolves to D2.",
        "Staging and production both use latest and the tag changes after testing. Which plan proves that the approved binary was deployed?\n\nApproval applies to image digest D1; current latest resolves to D2."
      ],
      "choices": [
        [
          "D1을 고정해 승인 기록과 연결하고 실제 실행 digest를 확인한다",
          "Pin D1, link approval, and verify the running digest"
        ],
        [
          "동일 태그 문자열만 비교한다",
          "Compare only tag strings"
        ],
        [
          "staging 테스트 결과만 복사한다",
          "Copy staging test results"
        ],
        [
          "배포 시각만 보관한다",
          "Keep only deployment time"
        ]
      ],
      "explanation": [
        "가변 태그의 같은 문자열은 같은 아티팩트를 뜻하지 않습니다. 승인과 배포의 불변 식별자를 연결해야 합니다.",
        "The same mutable tag string does not identify the same artifact. Link immutable identity across approval and execution."
      ],
      "concept": "argo-cd-l5-q4",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "규제 창 밖 자동 배포는 금지지만 긴급 보안 수정은 승인 예외가 필요하다. 검증할 조합은?\n\nOrdinary developer and emergency approver are separate roles.",
        "Automatic deployment outside a regulated window is forbidden, but approved security emergencies need an exception. What must be tested together?\n\nOrdinary developer and emergency approver are separate roles."
      ],
      "choices": [
        [
          "일반 배포 거부·승인 예외 허용·예외 감사 기록",
          "Normal denial, approved exception, and exception audit record"
        ],
        [
          "창 설정 존재만 확인",
          "Only the existence of a window"
        ],
        [
          "관리자 배포 성공만 확인",
          "Only administrator deployment success"
        ],
        [
          "배포 후 모든 기록 삭제",
          "Delete all records after deployment"
        ]
      ],
      "explanation": [
        "정상 경로와 거부 경로, 승인된 예외 경로를 각각 시험해야 합니다. 예외가 일반 사용자에게 열리지 않는지도 확인합니다.",
        "Test allowed, denied, and approved-exception paths separately, including that ordinary users cannot invoke the exception."
      ],
      "concept": "argo-cd-l5-q5",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "저장소 장애가 끝났지만 앱은 이전 이미지로 서비스 중이다. 복구 완료를 선언하려면 어떤 근거가 필요한가?\n\nDesired digest=D9; running digest=D8; business probe on D9 has not run.",
        "The repository outage ends but the app still serves an old image. What evidence is needed before declaring recovery complete?\n\nDesired digest=D9; running digest=D8; business probe on D9 has not run."
      ],
      "choices": [
        [
          "D9 목표·적용·건강·실제 업무 결과를 확인하고 미처리 차이를 정리",
          "Verify D9 desired/apply/health/business results and reconcile outstanding differences"
        ],
        [
          "저장소 HTTP 200만 확인",
          "Only repository HTTP 200"
        ],
        [
          "Git fetch 성공만 확인",
          "Only successful Git fetch"
        ],
        [
          "D8가 실행 중이므로 완료",
          "Declare completion because D8 is running"
        ]
      ],
      "explanation": [
        "저장소 연결 복구와 원하는 앱 상태 복구는 다른 단계입니다. 목표 버전의 실제 업무 경로까지 확인해야 합니다.",
        "Repository connectivity and restoration of desired application state are separate. Verify the target version's business path."
      ],
      "concept": "argo-cd-l5-q6",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "신규 팀은 자신의 네임스페이스에만 배포해야 하며 다른 팀 Secret 접근도 금지다. 온보딩 인수 검사는?\n\nAppProject and Kubernetes service-account policies are both configurable.",
        "A new team may deploy only to its namespace and may not access another team's Secrets. Which onboarding acceptance test is sufficient?\n\nAppProject and Kubernetes service-account policies are both configurable."
      ],
      "choices": [
        [
          "자기 영역 허용과 타 네임스페이스 배포·Secret 읽기 거부를 두 권한 계층에서 검증",
          "Test own-scope allowance and cross-namespace deployment/Secret denials across both authorization layers"
        ],
        [
          "프로젝트 이름만 팀 이름과 맞춤",
          "Only match project and team names"
        ],
        [
          "다른 팀 배포 성공으로 연결 확인",
          "Verify connectivity by deploying into another team"
        ],
        [
          "대시보드에서 버튼만 숨김",
          "Only hide dashboard buttons"
        ]
      ],
      "explanation": [
        "경계는 UI가 아니라 실제 요청에서 지켜져야 합니다. 두 정책 계층과 허용·거부 결과를 함께 확인해야 합니다.",
        "Boundaries must hold for actual requests, not just UI controls. Verify both policy layers and allow/deny outcomes."
      ],
      "concept": "argo-cd-l5-q7",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "공유 DB와 앱을 별도 Application으로 옮긴다. 앱 삭제가 DB 삭제로 이어지면 안 되고 초기 설치 순서도 필요하다. 설계는?\n\nThe database serves three applications; application releases are independent.",
        "A shared database and app move to separate Applications. App deletion must not delete the database, and initial ordering matters. Which design fits?\n\nThe database serves three applications; application releases are independent."
      ],
      "choices": [
        [
          "DB 단일 소유·보호 수명주기와 명시적 준비 조건을 두고 앱 독립 삭제를 시험",
          "Give the database one protected lifecycle, define readiness dependencies, and test independent app deletion"
        ],
        [
          "각 앱에 DB 매니페스트를 중복 배치",
          "Duplicate the database manifest in every app"
        ],
        [
          "모든 리소스를 같은 이름으로 변경",
          "Rename all resources identically"
        ],
        [
          "앱 삭제 시험은 생략하고 설치만 확인",
          "Check installation but omit deletion tests"
        ]
      ],
      "explanation": [
        "공유 자원의 수명주기와 앱 수명주기를 분리해야 합니다. 설치 성공뿐 아니라 역방향 삭제의 영향도 시험합니다.",
        "Separate shared-resource and application lifecycles. Test deletion impact as well as installation ordering."
      ],
      "concept": "argo-cd-l5-q8",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "새 health 검사에서 degraded가 healthy로 오분류된다. sync wave가 이후 앱을 진행시키지 않는지 검증하려면?\n\nwave -1=database; wave 0=API; API must wait for verified database readiness.",
        "A new health check misclassifies degraded as healthy. How should wave-gating behavior be validated?\n\nwave -1=database; wave 0=API; API must wait for verified database readiness."
      ],
      "choices": [
        [
          "DB의 실패·준비 중·정상 고정 사례에서 API 진행 여부를 각각 검사",
          "Test API progression against fixed failed, progressing, and healthy database cases"
        ],
        [
          "정상 DB만 한 번 검사",
          "Test one healthy database"
        ],
        [
          "API 복제 수만 늘림",
          "Only increase API replicas"
        ],
        [
          "health 문자열만 Healthy로 통일",
          "Normalize every state to Healthy"
        ]
      ],
      "explanation": [
        "건강 상태 분류가 진행 조건에 쓰이므로 분류와 wave 동작을 함께 시험해야 합니다. 정상 사례만으로 실패 차단을 입증할 수 없습니다.",
        "Health classification feeds progression gates, so test both classification and wave behavior. A healthy fixture cannot prove failure blocking."
      ],
      "concept": "argo-cd-l5-q9",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
    },
    {
      "prompt": [
        "긴급 변경 속도와 Git 기반 감사 추적을 동시에 유지해야 한다. 어느 정책이 양쪽을 검증 가능하게 만드는가?\n\nEmergency edits may occur; unexplained drift older than 30 minutes is disallowed.",
        "Emergency speed and Git-based auditability are both required. Which policy makes both verifiable?\n\nEmergency edits may occur; unexplained drift older than 30 minutes is disallowed."
      ],
      "choices": [
        [
          "긴급 경로·책임자·기록·Git 환류 기한과 초과 drift 경보를 시험",
          "Test the emergency path, owner/record, Git reconciliation deadline, and overdue-drift alert"
        ],
        [
          "live 편집을 모두 영구 허용",
          "Permanently allow all live edits"
        ],
        [
          "Git 이력만 있으면 live 차이는 무시",
          "Ignore live differences whenever Git history exists"
        ],
        [
          "모든 긴급 변경을 다음 주까지 대기",
          "Delay every emergency until next week"
        ]
      ],
      "explanation": [
        "긴급 경로를 금지하지 않으면서 기록과 원하는 상태의 환류를 기한 안에 보장해야 합니다.",
        "Permit the emergency path while ensuring recorded changes return to desired state within a verified deadline."
      ],
      "concept": "argo-cd-l5-q10",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    }
  ]
} satisfies AuthoredLesson;
