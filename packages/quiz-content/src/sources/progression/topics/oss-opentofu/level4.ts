import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "OpenTofu 경계 조건과 실패 의미를 판단한다.",
    "Reason about OpenTofu limits and failure semantics."
  ],
  "example": "sensitive != absent from state",
  "questions": [
    {
      "prompt": [
        "같은 state에 두 apply가 동시에 접근한다. backend가 locking을 지원하지 않는다. 먼저 필요한 조치는?\n\nBoth jobs can modify the same cloud objects; neither is merely a read-only plan.",
        "Two applies target one state concurrently, but the backend does not support locking. What is needed first?\n\nBoth jobs can modify the same cloud objects; neither is merely a read-only plan."
      ],
      "choices": [
        [
          "실행 직렬화 또는 검증된 locking backend",
          "Serialize execution or use a verified locking backend"
        ],
        [
          "state 파일 이름 표시만 변경",
          "Only change the displayed state name"
        ],
        [
          "두 job 모두 -lock=false로 실행",
          "Run both with -lock=false"
        ],
        [
          "같은 변수이면 경쟁이 없다고 가정",
          "Assume equal variables eliminate races"
        ]
      ],
      "explanation": [
        "state는 공용 쓰기 대상이므로 이름이나 입력 동일성으로 동시 실행을 안전하게 만들 수 없습니다.",
        "State is a shared write target; names or identical inputs do not make concurrent writers safe."
      ],
      "concept": "opentofu-l4-q1",
      "reference": "https://opentofu.org/docs/language/values/variables/"
    },
    {
      "prompt": [
        "job A가 실행 중인 lock을 job B가 강제로 해제하려 한다. 발생할 수 있는 문제는?\n\nA still has valid cloud API access and can continue writing state.",
        "Job B proposes forcibly releasing a lock while job A is still running. What can result?\n\nA still has valid cloud API access and can continue writing state."
      ],
      "choices": [
        [
          "여러 쓰기 주체가 생겨 state·실제 자원 불일치",
          "Multiple writers and divergence between state and real objects"
        ],
        [
          "A의 작업이 자동 롤백",
          "A automatically rolls back"
        ],
        [
          "원본 코드가 자동 병합",
          "Source code automatically merges"
        ],
        [
          "잠금 해제가 항상 자원 백업",
          "Unlocking always backs up resources"
        ]
      ],
      "explanation": [
        "잠금 해제는 다른 실행을 중단시키지 않습니다. 실행 소유권과 생존 여부를 확인해야 합니다.",
        "Unlocking does not stop another execution. Establish ownership and whether the writer is still active."
      ],
      "concept": "opentofu-l4-q2",
      "reference": "https://opentofu.org/docs/language/state/locking/"
    },
    {
      "prompt": [
        "for_each 키를 사용자 배열의 위치에서 안정된 ID로 바꾼 뒤 삭제·생성 계획이 나왔다. 실제 같은 자원을 유지하려면?\n\nExisting objects already match the desired configuration except for their addresses.",
        "Changing for_each keys from list positions to stable IDs produces destroy/create actions. How can the same real objects be preserved?\n\nExisting objects already match the desired configuration except for their addresses."
      ],
      "choices": [
        [
          "주소 이동 매핑과 전체 plan의 의도치 않은 교체 여부를 검증",
          "Verify moved-address mappings and absence of unintended replacement in the full plan"
        ],
        [
          "계획을 검토하지 않고 적용",
          "Apply without reviewing the plan"
        ],
        [
          "모든 state를 삭제",
          "Delete all state"
        ],
        [
          "클라우드 자원 이름만 임의 변경",
          "Arbitrarily rename cloud objects"
        ]
      ],
      "explanation": [
        "구성 주소 변경과 실제 객체 교체를 분리해 다뤄야 합니다.",
        "Separate configuration-address changes from replacement of real objects."
      ],
      "concept": "opentofu-l4-q3",
      "reference": "https://opentofu.org/docs/language/state/locking/"
    },
    {
      "prompt": [
        "출력에 sensitive=true를 붙였다. state를 읽을 수 있는 사람이 비밀 원문을 얻지 못한다고 단정할 수 없는 이유는?\n\nState still stores the sensitive value; state-file access is unrestricted in this scenario.",
        "An output is marked sensitive=true. Why is that not enough to claim state readers cannot obtain secret contents?\n\nState still stores the sensitive value; state-file access is unrestricted in this scenario."
      ],
      "choices": [
        [
          "표시 숨김과 저장·접근 보호는 별개",
          "Display redaction differs from storage/access protection"
        ],
        [
          "sensitive가 값을 자동 삭제",
          "sensitive automatically deletes the value"
        ],
        [
          "state에는 비밀이 절대 없음",
          "State can never contain secrets"
        ],
        [
          "출력 이름이 권한을 부여",
          "Output names grant authorization"
        ]
      ],
      "explanation": [
        "저장 값의 접근 경계와 암호화·보존을 따로 확인해야 합니다.",
        "Verify storage access, encryption, and retention separately."
      ],
      "concept": "opentofu-l4-q4",
      "reference": "https://opentofu.org/docs/cli/commands/plan/"
    },
    {
      "prompt": [
        "저장한 plan 파일을 공개 아티팩트로 올리려 한다. 비밀이 들어 있는지 확인할 범위는?\n\nThe plan was built from secret-bearing inputs and private state.",
        "A saved plan is about to become a public artifact. What secrecy boundary must be checked?\n\nThe plan was built from secret-bearing inputs and private state."
      ],
      "choices": [
        [
          "파일 자체의 민감 데이터·다운로드 권한·보존 기간",
          "Sensitive data in the file, download permissions, and retention"
        ],
        [
          "터미널에서 가려졌으니 공개 가능",
          "Publish because terminal output was redacted"
        ],
        [
          "파일 확장자만 검사",
          "Only inspect the extension"
        ],
        [
          "압축되면 비밀이 사라짐",
          "Compression removes secrets"
        ]
      ],
      "explanation": [
        "화면 표시 정책만으로 plan 파일의 비밀성을 판단할 수 없습니다.",
        "Console display policy does not establish saved-plan confidentiality."
      ],
      "concept": "opentofu-l4-q5",
      "reference": "https://opentofu.org/docs/cli/commands/plan/"
    },
    {
      "prompt": [
        "prevent_destroy가 있던 resource 블록을 구성에서 통째로 제거했다. 삭제 보호를 확정하려면?\n\nThe prior state still knows the object; the next full plan is not yet reviewed.",
        "A resource block containing prevent_destroy is removed entirely from configuration. What must be checked before claiming deletion protection?\n\nThe prior state still knows the object; the next full plan is not yet reviewed."
      ],
      "choices": [
        [
          "새 plan의 삭제 동작과 구성 밖의 보존 정책을 검증",
          "Inspect deletion in the new plan and any external retention policy"
        ],
        [
          "예전 설정이 영원히 자동 보호한다고 가정",
          "Assume the old setting protects it forever"
        ],
        [
          "이름만 남아 있으면 보호 성공",
          "A retained name proves protection"
        ],
        [
          "보호가 있으니 plan 생략",
          "Skip the plan because protection once existed"
        ]
      ],
      "explanation": [
        "제거된 구성의 lifecycle 규칙이 계속 적용된다고 가정하면 안 됩니다.",
        "Do not assume a lifecycle rule in removed configuration continues to apply."
      ],
      "concept": "opentofu-l4-q6",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "create_before_destroy로 교체하려는데 같은 이름의 자원은 동시에 하나만 만들 수 있다. 계획의 빈틈은?\n\nThe old object still exists and must keep serving until replacement is ready.",
        "Replacement uses create_before_destroy, but the provider permits only one object with that exact name. What is the gap?\n\nThe old object still exists and must keep serving until replacement is ready."
      ],
      "choices": [
        [
          "동시 생성 이름·용량 제약을 별도 해결해야 함",
          "Concurrent naming/capacity constraints need a separate solution"
        ],
        [
          "메타 인자가 이름 제약을 자동 제거",
          "The meta-argument removes naming constraints"
        ],
        [
          "기존 객체가 자동 이름 변경",
          "The old object is automatically renamed"
        ],
        [
          "새 객체가 필요 없어짐",
          "A new object is no longer needed"
        ]
      ],
      "explanation": [
        "생성 순서를 바꿔도 provider의 고유 이름 조건은 사라지지 않습니다.",
        "Changing creation order does not remove provider naming constraints."
      ],
      "concept": "opentofu-l4-q7",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "어제 state를 복원했지만 클라우드 DB는 오늘 데이터가 들어 있다. 무엇이 복구된 것인가?\n\nNo cloud snapshot restore or provider change operation has run.",
        "Yesterday's state is restored, but the cloud database contains today's data. What was restored?\n\nNo cloud snapshot restore or provider change operation has run."
      ],
      "choices": [
        [
          "도구의 자원 추적 기록, 실제 DB 데이터 복구와는 별개",
          "The tool's tracking record, separately from actual database recovery"
        ],
        [
          "클라우드 DB의 모든 데이터",
          "Every database row in the cloud"
        ],
        [
          "모든 외부 API 상태",
          "Every external API state"
        ],
        [
          "어제 앱 이미지가 자동 실행",
          "Yesterday's app image automatically runs"
        ]
      ],
      "explanation": [
        "state 복원은 현실의 자원 상태를 시간을 되돌려 복원하는 작업과 다릅니다.",
        "Restoring state differs from restoring real resources to a prior point in time."
      ],
      "concept": "opentofu-l4-q8",
      "reference": "https://opentofu.org/docs/language/state/"
    },
    {
      "prompt": [
        "특정 resource만 -target으로 apply한 뒤 다른 의존 자원은 미검증이다. 완료 확인은?\n\nThe change affects a shared network and application dependencies.",
        "A targeted apply completes, while dependent resources remain unverified. What completes the consistency check?\n\nThe change affects a shared network and application dependencies."
      ],
      "choices": [
        [
          "전체 구성 plan·실제 의존 경로로 의도치 않은 차이를 확인",
          "Review the full-configuration plan and actual dependency paths for unintended differences"
        ],
        [
          "target 성공만 보고 종료",
          "Close after targeted success"
        ],
        [
          "항상 다음 배포도 같은 target만 사용",
          "Always use that same target for every later deployment"
        ],
        [
          "state 파일을 수동으로 비움",
          "Manually empty state"
        ]
      ],
      "explanation": [
        "부분 실행의 성공은 전체 구성의 일관성을 보장하지 않습니다.",
        "Successful partial execution does not establish full-configuration consistency."
      ],
      "concept": "opentofu-l4-q9",
      "reference": "https://opentofu.org/docs/cli/commands/plan/"
    },
    {
      "prompt": [
        "기존 버킷을 import했지만 설정은 기본 공개 권한을 제안한다. 이후 plan을 확인해야 하는 이유는?\n\nThe real bucket is private; import only binds its identity to state.",
        "An existing bucket is imported, but configuration proposes a public access default. Why must the subsequent plan be reviewed?\n\nThe real bucket is private; import only binds its identity to state."
      ],
      "choices": [
        [
          "import만으로 모든 원하는 HCL이 완성되지 않기 때문",
          "Import does not by itself establish complete correct desired configuration"
        ],
        [
          "import가 실제 데이터를 모두 암호화하기 때문",
          "Import encrypts all real data"
        ],
        [
          "기존 권한이 항상 무시되기 때문",
          "Existing permissions are always ignored"
        ],
        [
          "state에 들어오면 외부 자원은 사라지기 때문",
          "External resources disappear once in state"
        ]
      ],
      "explanation": [
        "기존 객체를 추적하는 것과 올바른 원하는 구성을 정의하는 것은 다릅니다.",
        "Tracking an existing object differs from defining correct desired configuration."
      ],
      "concept": "opentofu-l4-q10",
      "reference": "https://opentofu.org/docs/language/state/"
    }
  ]
} satisfies AuthoredLesson;
