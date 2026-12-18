import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "OpenTofu 제약을 통합해 계획하고 검증한다.",
    "Plan and verify OpenTofu under combined constraints."
  ],
  "example": "review -> protected saved plan -> apply -> verify",
  "questions": [
    {
      "prompt": [
        "세 팀의 CI가 같은 인프라를 변경하며 작업 복구도 필요하다. 어떤 state 운영 계약이 필요한가?\n\nConcurrent writes are possible; backups may contain secrets.",
        "Three teams' CI jobs modify the same infrastructure and need recovery. Which state operating contract fits?\n\nConcurrent writes are possible; backups may contain secrets."
      ],
      "choices": [
        [
          "검증된 잠금·접근 경계·버전 백업과 격리 복구·경쟁 실행 시험",
          "Verified locking/access boundaries/versioned backups plus isolated recovery and competing-writer tests"
        ],
        [
          "공유 파일 경로만 통일",
          "Only standardize one file path"
        ],
        [
          "각 팀이 같은 객체를 별도 state로 중복 관리",
          "Let each team independently track the same objects"
        ],
        [
          "잠금 실패 시 항상 강제 해제",
          "Always force-unlock after lock failure"
        ]
      ],
      "explanation": [
        "공유 쓰기 안전성과 비밀·복구를 함께 설계해야 합니다.",
        "Design safe shared writes together with secrecy and recovery."
      ],
      "concept": "opentofu-l5-q1",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "운영 DB 교체 plan이 나왔고 복구 목표는 20분이다. 백업은 있지만 최근 복구 시험은 45분이었다. 승인은?\n\nThe replacement may lose unpreserved data; no alternate recovery route is verified.",
        "A plan replaces production DB with a twenty-minute recovery target. Backups exist, but the latest restore took forty-five minutes. What approval decision fits?\n\nThe replacement may lose unpreserved data; no alternate recovery route is verified."
      ],
      "choices": [
        [
          "교체 영향·데이터 보존·복구 시간 경로를 개선·검증하기 전 보류",
          "Hold until impact, preservation, and a recovery-time-compliant path are verified"
        ],
        [
          "백업 파일이 있으므로 승인",
          "Approve because a backup file exists"
        ],
        [
          "plan 출력이 짧으면 승인",
          "Approve if the plan output is short"
        ],
        [
          "변경 이름만 바꿔 승인",
          "Rename the change and approve"
        ]
      ],
      "explanation": [
        "백업 존재는 목표 시간 안에 실제 복구 가능함을 입증하지 않습니다.",
        "A backup's existence does not establish recovery within the target time."
      ],
      "concept": "opentofu-l5-q2",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "모듈 주소를 바꾸면서 DB 객체와 서비스 가용성은 유지해야 한다. 안전한 이행 증거는?\n\nOnly configuration addresses change; an unintended replacement is unacceptable.",
        "A module address changes while the database object and availability must remain intact. What evidence supports safe migration?\n\nOnly configuration addresses change; an unintended replacement is unacceptable."
      ],
      "choices": [
        [
          "moved 매핑과 실제 객체 ID 유지·전체 plan의 교체 없음 및 읽기/쓰기 canary",
          "Moved mappings, stable real object IDs, no replacement in the full plan, and read/write canaries"
        ],
        [
          "모듈 이름만 같으면 충분",
          "Matching module names suffice"
        ],
        [
          "state 삭제 후 재생성",
          "Delete state and recreate"
        ],
        [
          "먼저 DB를 수동 삭제",
          "Manually delete the database first"
        ]
      ],
      "explanation": [
        "주소 이동을 객체 교체와 구분하고 실제 서비스 경로도 확인해야 합니다.",
        "Distinguish address migration from object replacement and verify the actual service path."
      ],
      "concept": "opentofu-l5-q3",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "수동 운영 중인 자원을 도입한다. 실제 권한을 보존하고 나중 재현도 가능해야 할 때 순서는?\n\nDesired configuration is incomplete; state backup and provider access are available.",
        "Existing manually operated infrastructure is being adopted. Which sequence preserves permissions and enables later reproduction?\n\nDesired configuration is incomplete; state backup and provider access are available."
      ],
      "choices": [
        [
          "구성 검토·import·전체 plan·실제 권한·백업/복구를 검증",
          "Verify configuration, import, full plan, actual permissions, and backup/recovery"
        ],
        [
          "import 성공만으로 완료",
          "Finish after import success"
        ],
        [
          "plan의 모든 변경을 무조건 적용",
          "Apply every proposed change without review"
        ],
        [
          "기존 객체를 먼저 새로 만듦",
          "Recreate the objects first"
        ]
      ],
      "explanation": [
        "객체 연결과 원하는 상태·복구의 검증은 별도 단계입니다.",
        "Binding objects and validating desired state/recovery are separate stages."
      ],
      "concept": "opentofu-l5-q4",
      "reference": "https://opentofu.org/docs/language/state/"
    },
    {
      "prompt": [
        "개발 실수가 운영 삭제로 번지지 않아야 한다. 같은 backend의 다른 workspace 이름만으로 충분하지 않을 때 필요한 설계는?\n\nThe current CI credential can edit both environments.",
        "Development mistakes must not delete production. What design is needed beyond distinct workspace names in one backend?\n\nThe current CI credential can edit both environments."
      ],
      "choices": [
        [
          "state·자격 증명·실행 승인·입력을 실제 경계로 분리하고 운영 접근 거부 시험",
          "Separate state/credentials/approval/inputs at real boundaries and test denied production access"
        ],
        [
          "워크스페이스 이름만 길게 변경",
          "Only lengthen workspace names"
        ],
        [
          "같은 관리자 키 계속 공유",
          "Continue sharing one administrator key"
        ],
        [
          "개발 plan을 운영에 그대로 apply",
          "Apply a development plan directly to production"
        ]
      ],
      "explanation": [
        "이름 구분과 권한 격리는 다릅니다. 잘못된 주체의 운영 접근을 실제로 차단해야 합니다.",
        "Naming and authorization isolation differ. Deny actual production access by the wrong principal."
      ],
      "concept": "opentofu-l5-q5",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "CI가 승인한 plan은 revision R1인데 배포 job이 최신 R2로 다시 plan하려 한다. 승인한 변경만 적용하려면?\n\nVariables, provider versions, and state assumptions also affect the plan.",
        "CI approved a plan for R1, but deployment wants to replan latest R2. How can only the approved change be applied?\n\nVariables, provider versions, and state assumptions also affect the plan."
      ],
      "choices": [
        [
          "검토된 입력·revision·환경과 plan 아티팩트를 묶고 변경 시 재검토",
          "Bind reviewed inputs/revision/environment and the plan artifact; require rereview on changes"
        ],
        [
          "R2의 새 plan을 같은 승인으로 간주",
          "Treat a new R2 plan as covered by the old approval"
        ],
        [
          "파일명만 approved로 변경",
          "Only rename the file approved"
        ],
        [
          "승인 시각만 확인",
          "Check only approval time"
        ]
      ],
      "explanation": [
        "같은 파일명이나 이전 승인이 새 입력의 변경을 승인하지는 않습니다.",
        "A filename or prior approval does not approve a newly computed change from different inputs."
      ],
      "concept": "opentofu-l5-q6",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "state에 자격 증명이 남고 감사자는 복구 능력이 필요하다. 비밀 보호와 복구를 함께 검증하는 정책은?\n\nState backups are retained; ordinary developers must not read production secrets.",
        "Credentials remain in state and auditors require recovery capability. Which policy verifies both secrecy and restoration?\n\nState backups are retained; ordinary developers must not read production secrets."
      ],
      "choices": [
        [
          "암호화·최소 접근·감사·회전과 제한된 복구 주체의 실제 복원 시험",
          "Encryption, least access, auditing, rotation, and real restoration by a restricted recovery principal"
        ],
        [
          "비밀 출력 표시만 숨김",
          "Only redact console output"
        ],
        [
          "state를 공개 저장소에 백업",
          "Back up state publicly"
        ],
        [
          "백업을 전부 없애고 복구 가능으로 표기",
          "Delete every backup and claim recoverability"
        ]
      ],
      "explanation": [
        "저장·접근·보존·복구의 서로 다른 경계를 함께 확인해야 합니다.",
        "Verify storage, access, retention, and recovery as separate boundaries."
      ],
      "concept": "opentofu-l5-q7",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "apply가 DB 생성 후 네트워크 오류로 멈췄다. 재실행 전 어떤 대사가 필요한가?\n\nThe provider may have created the object; state update confirmation is missing.",
        "Apply stops with a network error after database creation. What must be reconciled before rerunning?\n\nThe provider may have created the object; state update confirmation is missing."
      ],
      "choices": [
        [
          "실제 API 객체·state·실행 로그와 ID를 대조하고 중복 생성·고아 자원 없이 재계획",
          "Reconcile API objects/state/logs/IDs, then replan without duplicates or orphaning"
        ],
        [
          "실패이므로 실제 자원은 없다고 가정",
          "Assume no real object exists because the command failed"
        ],
        [
          "무조건 state 초기화",
          "Always initialize empty state"
        ],
        [
          "동일 자원을 다른 이름으로 추가 생성",
          "Create another object under a different name"
        ]
      ],
      "explanation": [
        "실행 실패는 외부 효과가 전혀 없었다는 뜻이 아닙니다.",
        "A failed execution does not mean no external effects occurred."
      ],
      "concept": "opentofu-l5-q8",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "클라우드 API 한도는 초당 20개이고 후보 설정의 실제 호출량은 아래와 같다. 기준과 5분 완료를 모두 만족하는 것은?\n\nA: calls/s=30, finish=2m\nB: calls/s=18, finish=4m\nC: calls/s=10, finish=8m\nD: calls/s=25, finish=3m",
        "The cloud API limit is twenty calls/s. Which measured setting satisfies that limit and completion within five minutes?\n\nA: calls/s=30, finish=2m\nB: calls/s=18, finish=4m\nC: calls/s=10, finish=8m\nD: calls/s=25, finish=3m"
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
          "C",
          "C"
        ],
        [
          "D",
          "D"
        ]
      ],
      "explanation": [
        "B만 호출 한도와 완료 시간 조건을 함께 충족합니다.",
        "Only B meets both the call-rate limit and completion-time gate."
      ],
      "concept": "opentofu-l5-q9",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "provider 업그레이드가 기본값과 교체 동작을 바꿀 수 있다. 운영 적용 전 인수 범위는?\n\nExisting state and real resources must be preserved; rollback artifacts exist.",
        "A provider upgrade may change defaults and replacement behavior. What must be accepted before production use?\n\nExisting state and real resources must be preserved; rollback artifacts exist."
      ],
      "choices": [
        [
          "변경 내역·격리 전체 plan·대표 apply·실제 권한과 복구 조합을 비교",
          "Compare changelog, isolated full plan, representative apply, actual permissions, and recovery combination"
        ],
        [
          "provider 버전 번호만 확인",
          "Only check the provider version"
        ],
        [
          "오류가 나면 모든 자원 삭제",
          "Delete every resource on error"
        ],
        [
          "업그레이드 후 state 검증 생략",
          "Omit state checks after upgrade"
        ]
      ],
      "explanation": [
        "문법 통과만으로 실제 provider 효과와 복구 호환을 입증할 수 없습니다.",
        "Syntax success does not establish real provider effects or recovery compatibility."
      ],
      "concept": "opentofu-l5-q10",
      "reference": "https://opentofu.org/docs/intro/"
    }
  ]
} satisfies AuthoredLesson;
